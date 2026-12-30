import type { APIRoute } from "astro";
import { getMedia } from "../../lib/directus";
export const GET: APIRoute = async ({ params, url, request }) => {
  const width = Number(url.searchParams.get("w") || 960);
  if (![240, 480, 768, 960, 1280, 1536, 1942].includes(width))
    return new Response(null, { status: 400 });
  return (
    (await getMedia(params.id || "", width, request).catch(() => null)) ??
    new Response(null, { status: 404 })
  );
};
