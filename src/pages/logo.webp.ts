import type { APIRoute } from "astro";
import { getLogo } from "../lib/directus";
export const GET: APIRoute = async () => {
  const logo = await getLogo().catch(() => null);
  return logo
    ? new Response(logo, {
        headers: {
          "Content-Type": "image/webp",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      })
    : new Response(null, { status: 404 });
};
