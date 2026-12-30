import type { APIRoute } from "astro";
import { availability } from "../../features/availability/server";
const clients = new Map<string, { until: number; count: number }>();
export const GET: APIRoute = async ({ url, clientAddress }) => {
  const reply = (status: number, data: unknown) =>
    Response.json(data, {
      status,
      headers: { "Cache-Control": "private, no-store" },
    });
  const now = Date.now();
  for (const [key, value] of clients)
    if (value.until <= now) clients.delete(key);
  const limit = clients.get(clientAddress) ?? { until: now + 60000, count: 0 };
  if (++limit.count > 90 || clients.size >= 5000)
    return reply(429, {
      error: "Espera un momento antes de volver a consultar.",
    });
  clients.set(clientAddress, limit);
  try {
    const result = await availability(url.searchParams);
    return result
      ? reply(200, result)
      : reply(400, { error: "Revisa el mes y los filtros." });
  } catch {
    return reply(503, { error: "No se pudo consultar la disponibilidad." });
  }
};
