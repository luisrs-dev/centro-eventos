import { z } from "zod";
import { localDate, move, zone, grid } from "./dates";
const slug = z.string().regex(/^[a-z0-9-]{1,100}$/);
const params = z
  .object({
    month: z.string().regex(/^20\d\d-(0[1-9]|1[0-2])$/),
    mode: slug.optional(),
    resource: slug.optional(),
    service: slug.optional(),
  })
  .strict();
const options = z.array(z.object({ slug, name: z.string() }));
const schema = z.object({
  month: z.string(),
  timezone: z.literal(zone),
  days: z.array(z.string()).max(31),
  resources: options,
  modes: options,
});
export type CalendarData = z.infer<typeof schema>;
export function validQuery(query: URLSearchParams) {
  const parsed = params.safeParse(Object.fromEntries(query));
  const first = localDate().slice(0, 7);
  return (
    parsed.success &&
    Object.keys(parsed.data).length === query.size &&
    parsed.data.month >= first &&
    parsed.data.month <= move(first, 18)
  );
}
export async function availability(query: URLSearchParams) {
  if (!validQuery(query)) return null;
  const { DIRECTUS_URL, CMS_PORT, DIRECTUS_TOKEN } = process.env;
  if (!DIRECTUS_TOKEN) throw Error("CMS no configurado");
  const res = await fetch(
    (DIRECTUS_URL || "http://127.0.0.1:" + (CMS_PORT || 8055)) +
      "/cdr-calendar?" +
      query,
    {
      headers: { Authorization: "Bearer " + DIRECTUS_TOKEN },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    },
  );
  if (res.status === 400) return null;
  if (!res.ok) throw Error("Consulta no disponible");
  const result = schema.parse(await res.json());
  const dates = grid(result.month).dates;
  if (
    result.month !== query.get("month") ||
    result.days.some((d) => !dates.includes(d) || d < localDate())
  )
    throw Error("Respuesta no válida");
  return result;
}
