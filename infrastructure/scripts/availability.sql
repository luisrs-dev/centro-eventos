BEGIN;
CREATE SCHEMA IF NOT EXISTS cdr;
CREATE TABLE IF NOT EXISTS cdr.write_guard (id boolean PRIMARY KEY CHECK(id), revision bigint NOT NULL);
INSERT INTO cdr.write_guard VALUES(true,0) ON CONFLICT DO NOTHING;
CREATE UNIQUE INDEX IF NOT EXISTS cdr_extra_resource ON booking_resources (booking_id,resource_id);
CREATE INDEX IF NOT EXISTS cdr_times ON bookings (start_at,end_at);
CREATE INDEX IF NOT EXISTS cdr_rule_lookup ON availability_rules (resource_id,rental_mode_id);

DO $$
BEGIN
 IF NOT EXISTS(SELECT FROM pg_constraint WHERE conname='cdr_booking_interval') THEN
 ALTER TABLE availability_rules ADD CONSTRAINT cdr_hours CHECK (
   day_of_week BETWEEN 1 AND 7 AND start_time<end_time AND valid_from<=valid_until);
 ALTER TABLE resource_compatibility_rules ADD CONSTRAINT cdr_distinct_spaces CHECK(resource_id<>related_resource_id);
 ALTER TABLE resources ADD CONSTRAINT cdr_capacity CHECK(capacity>0);
 END IF;
 IF EXISTS(SELECT FROM pg_constraint WHERE conrelid='bookings'::regclass AND conname='cdr_booking_interval' AND pg_get_constraintdef(oid) LIKE '%hold_expires_at%') THEN
 ALTER TABLE bookings DROP CONSTRAINT cdr_booking_interval;
 END IF;
 IF NOT EXISTS(SELECT FROM pg_constraint WHERE conname='cdr_booking_interval') THEN
 ALTER TABLE bookings ADD CONSTRAINT cdr_booking_interval CHECK (
   end_at>start_at AND status IN ('draft','pending','confirmed','blocked','cancelled','completed','expired')
   AND adult_count>=0 AND child_count>=0);
 END IF;
END $$;

-- Una reserva puede comprometer varios espacios en el mismo intervalo.
CREATE OR REPLACE VIEW cdr.occupied AS
SELECT b.id,b.start_at,b.end_at,b.rental_mode_id,r.resource_id
FROM bookings b CROSS JOIN LATERAL (
 SELECT b.resource_id UNION SELECT x.resource_id FROM booking_resources x WHERE x.booking_id=b.id
) r
WHERE b.status IN ('confirmed','blocked');

CREATE OR REPLACE FUNCTION cdr.incompatible(a int,am int,b int,bm int)
RETURNS boolean LANGUAGE sql STABLE AS $$
 SELECT a=b OR am<>bm
 OR EXISTS(SELECT FROM rental_modes WHERE id=am AND exclusive)
 OR EXISTS(SELECT FROM resources WHERE id IN (a,b) AND whole_site)
 OR NOT EXISTS(SELECT FROM resource_compatibility_rules
   WHERE active AND rental_mode_id=am
   AND ((resource_id=a AND related_resource_id=b) OR (resource_id=b AND related_resource_id=a)))
$$;

-- Las excepciones por fecha y servicio reemplazan al horario general.
CREATE OR REPLACE FUNCTION cdr.slots(d date,r int,m int,s int)
RETURNS TABLE(opens timestamptz,closes timestamptz,usable boolean)
LANGUAGE sql STABLE AS $$
 WITH ranked AS (
 SELECT *,dense_rank() OVER(ORDER BY
   coalesce(valid_from=d AND valid_until=d,false) DESC,
   (service_id IS NOT NULL) DESC,(valid_from IS NOT NULL OR valid_until IS NOT NULL) DESC,
   (day_of_week IS NOT NULL) DESC) AS priority
 FROM availability_rules
 WHERE resource_id=r AND rental_mode_id=m AND (service_id IS NULL OR service_id=s)
 AND (valid_from IS NULL OR valid_from<=d) AND (valid_until IS NULL OR valid_until>=d)
 AND (day_of_week IS NULL OR day_of_week=extract(isodow FROM d))
 )
 SELECT (CASE WHEN all_day THEN d::timestamp ELSE d+start_time END) AT TIME ZONE 'America/Santiago',(CASE WHEN all_day THEN (d+1)::timestamp ELSE d+end_time END) AT TIME ZONE 'America/Santiago',
 bool_and(enabled) OVER () FROM ranked WHERE priority=1
$$;

-- Serializar todas las escrituras que afectan la ocupación, incluso desde el panel.
CREATE OR REPLACE FUNCTION cdr.serialize() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
 UPDATE cdr.write_guard SET revision=revision+1 WHERE id;
 RETURN NULL;
END $$;
CREATE OR REPLACE FUNCTION cdr.validate() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE target int; reservation bookings;
BEGIN
 IF TG_TABLE_NAME='bookings' THEN target:=NEW.id;
 ELSIF TG_TABLE_NAME='booking_resources' AND TG_OP<>'DELETE' THEN target:=NEW.booking_id;
 END IF;
 IF target IS NOT NULL THEN
 SELECT * INTO reservation FROM bookings WHERE id=target;
 -- El administrador puede registrar compromisos internos fuera del horario publicado.
 IF reservation.status ='confirmed' AND EXISTS(
 SELECT FROM cdr.occupied o JOIN resources r ON r.id=o.resource_id WHERE o.id=target
 AND r.capacity IS NOT NULL AND coalesce(reservation.adult_count,0)+coalesce(reservation.child_count,0)>r.capacity)
 THEN RAISE EXCEPTION 'Se supera el aforo del espacio' USING ERRCODE='23514'; END IF;
 END IF;
 IF EXISTS(SELECT FROM cdr.occupied a JOIN cdr.occupied b ON a.id<b.id
  AND a.start_at<b.end_at AND b.start_at<a.end_at
  WHERE (target IS NULL OR target IN (a.id,b.id))
 
  AND cdr.incompatible(a.resource_id,a.rental_mode_id,b.resource_id,b.rental_mode_id))
 THEN RAISE EXCEPTION 'Conflicto entre reservas o bloqueos' USING ERRCODE='23P01'; END IF;
 RETURN NULL;
END $$;
DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['bookings','booking_resources','resources','rental_modes','resource_compatibility_rules','availability_rules'] LOOP
 EXECUTE format('CREATE OR REPLACE TRIGGER cdr_lock BEFORE INSERT OR UPDATE OR DELETE ON %I FOR EACH STATEMENT EXECUTE FUNCTION cdr.serialize()',t);
 EXECUTE format('CREATE OR REPLACE TRIGGER cdr_check AFTER INSERT OR UPDATE OR DELETE ON %I FOR EACH ROW EXECUTE FUNCTION cdr.validate()',t);
 END LOOP;
END $$;

CREATE OR REPLACE FUNCTION cdr_calendar(first_day date,space_slug text,mode_slug text,event_slug text)
RETURNS jsonb LANGUAGE plpgsql STABLE AS $$
DECLARE today date:=(statement_timestamp() AT TIME ZONE 'America/Santiago')::date;
event_id int;
BEGIN
 IF first_day<date_trunc('month',today) OR first_day>date_trunc('month',today)+interval '18 months' THEN RETURN NULL; END IF;
 SELECT id INTO event_id FROM services WHERE slug=event_slug AND status='published' AND visible;
 IF (event_slug IS NOT NULL AND event_id IS NULL)
 OR (space_slug IS NOT NULL AND NOT EXISTS(SELECT FROM resources WHERE slug=space_slug AND active))
 OR (mode_slug IS NOT NULL AND NOT EXISTS(SELECT FROM rental_modes WHERE slug=mode_slug AND active))
 THEN RETURN NULL; END IF;
 RETURN (
 WITH dates AS (
 SELECT first_day+n AS d FROM generate_series(0,(first_day+interval '1 month')::date-first_day-1) n
 ), candidates AS (
 SELECT d,r.id AS resource,m.id AS mode,m.requires_confirmation,slot.*
 FROM dates CROSS JOIN resources r CROSS JOIN rental_modes m
 CROSS JOIN LATERAL cdr.slots(d,r.id,m.id,event_id) slot
 WHERE r.active AND m.active AND (space_slug IS NULL OR space_slug=r.slug) AND (mode_slug IS NULL OR mode_slug=m.slug)
 ), available AS (
 SELECT DISTINCT d FROM candidates
 WHERE usable AND NOT requires_confirmation AND opens>statement_timestamp() AND closes>opens
 AND NOT EXISTS(SELECT FROM cdr.occupied b WHERE b.start_at<closes AND opens<b.end_at
 AND cdr.incompatible(resource,mode,b.resource_id,b.rental_mode_id))
 )
 SELECT jsonb_build_object('month',to_char(first_day,'YYYY-MM'),'timezone','America/Santiago',
 'days',coalesce(jsonb_agg(to_char(d,'YYYY-MM-DD') ORDER BY d),'[]'::jsonb),
 'resources',COALESCE((SELECT jsonb_agg(jsonb_build_object('name',name,'slug',slug) ORDER BY name) FROM resources WHERE active),'[]'::jsonb),
 'modes',COALESCE((SELECT jsonb_agg(jsonb_build_object('name',name,'slug',slug) ORDER BY name) FROM rental_modes WHERE active AND NOT requires_confirmation),'[]'::jsonb))
 FROM available);
END $$;
COMMIT;
