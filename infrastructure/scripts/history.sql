BEGIN;
CREATE OR REPLACE FUNCTION cdr_slug_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.slug_history := NULL;
  ELSE
    NEW.slug_history := OLD.slug_history;
    IF OLD.slug IS DISTINCT FROM NEW.slug AND OLD.status = 'published' AND OLD.visible AND OLD.slug IS NOT NULL THEN
      NEW.slug_history := concat_ws(',', OLD.slug_history, OLD.slug);
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
DO $$
DECLARE target text;
BEGIN
  FOREACH target IN ARRAY ARRAY['services','facilities','blog_posts','promotions'] LOOP
    EXECUTE format('CREATE OR REPLACE TRIGGER cdr_slug_history BEFORE INSERT OR UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION cdr_slug_history()',target);
  END LOOP;
END;
$$;
COMMIT;
