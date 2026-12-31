import type { APIRoute } from "astro";
import { inquiry } from "../../features/boutique/inquiry";
import { availability } from "../../features/availability/server";
import { getContent } from "../../lib/directus";
import { origin } from "../../lib/seo";
const clients = new Map<string, { expires: number; count: number }>();
export const POST: APIRoute = async ({ request, url, clientAddress }) => {
  const reply = (status: number, message: string, reference?: string) =>
    Response.json(
      { message, reference },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  if (
    request.headers.get("origin") !== origin(url) ||
    request.headers.get("content-type")?.split(";")[0] !== "application/json"
  )
    return reply(403, "Origen no permitido.");
  if (
    !request.headers.get("content-length") ||
    Number(request.headers.get("content-length")) > 10000
  )
    return reply(413, "Revisa el tamaño del formulario.");
  const now = Date.now();
  for (const [key, value] of clients)
    if (value.expires < now) clients.delete(key);
  const key = process.env.SITE_URL?.startsWith("https://")
    ? request.headers.get("x-forwarded-for") || clientAddress
    : clientAddress;
  const entry = clients.get(key) || { count: 0, expires: now + 60000 };
  if (++entry.count > 6 || clients.size >= 5000)
    return reply(429, "Espera un minuto antes de volver a intentarlo.");
  clients.set(key, entry);
  const result = inquiry.safeParse(await request.json().catch(() => null));
  if (!result.success)
    return reply(400, "Revisa la fecha y los datos de contacto.");
  const q = result.data;
  try {
    const data = await getContent();
    const event = data.services.find((s) => s.slug === q.service);
    const space = data.facilities.find((s) => s.slug === q.space);
    if (!event || (q.space && !space))
      return reply(400, "Revisa el servicio y el espacio.");
    if (q.date) {
      const calendar = await availability(
        new URLSearchParams({ month: q.date.slice(0, 7), service: q.service }),
      );
      if (!calendar?.days.includes(q.date))
        return reply(
          409,
          "La fecha ya no está disponible. Elige otra o déjala en blanco para pedir alternativas.",
        );
    }
    const { DIRECTUS_URL, CMS_PORT, DIRECTUS_TOKEN } = process.env;
    if (!DIRECTUS_TOKEN) throw Error();
    const reference = "CDR-" + q.id.replaceAll("-", "");
    const saved = await fetch(
      (DIRECTUS_URL || "http://127.0.0.1:" + (CMS_PORT || 8055)) +
        "/cdr-inquiries",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + DIRECTUS_TOKEN,
        },
        body: JSON.stringify({
          reference_code: reference,
          event_name: event.name,
          space: space?.name,
          preferred_date: q.date,
          guests: q.guests,
          full_name: q.name,
          phone: q.phone,
          email: q.email,
          comments: q.comments,
          consent: q.consent,
        }),
        signal: AbortSignal.timeout(10000),
      },
    );
    if (saved.status !== 204) throw Error();
    return reply(201, "Solicitud recibida", reference);
  } catch {
    return reply(
      503,
      "No pudimos verificar el envío. Inténtalo de nuevo con los mismos datos.",
    );
  }
};
