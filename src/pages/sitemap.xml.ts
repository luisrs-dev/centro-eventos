import type { APIRoute } from "astro";
import { getContent } from "../lib/directus";
import { paths, origin } from "../lib/seo";
export const GET: APIRoute = async ({ url }) => {
  const data = await getContent().catch(() => null);
  if (!data) return new Response(null, { status: 503 });
  const entries = paths(data)
    .map((path) => "<url><loc>" + origin(url) + path + "</loc></url>")
    .join("");
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      entries +
      "</urlset>",
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
