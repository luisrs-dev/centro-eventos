import type { Content } from "./directus";
type Route = { slug: string; slug_history: string | null };
export function previous(items: Route[], slug: string) {
  if (items.some((i) => i.slug === slug)) return;
  return items.findLast((i) => i.slug_history?.split(",").includes(slug))?.slug;
}
export function pageList(data: Content) {
  return data.pages.filter(
    (p) =>
      !(
        (p.page_key === "blog" && !data.articles.length) ||
        (p.page_key === "promociones" && !data.promotions.length)
      ),
  );
}
export function paths(data: Content) {
  const urls = new Set(["/", "/servicios", "/instalaciones"]);
  if (data.rooms.length) urls.add("/salones");
  for (const p of pageList(data)) urls.add("/" + p.page_key);
  for (const [prefix, items] of Object.entries({
    servicios: data.services,
    instalaciones: data.facilities.filter((f) => !f.is_room),
    salones: data.rooms,
    blog: data.articles,
    promociones: data.promotions,
  })) {
    if (urls.has("/" + prefix))
      for (const i of items) urls.add("/" + prefix + "/" + i.slug);
  }
  return [...urls];
}
export function origin(url: URL) {
  return new URL(process.env.SITE_URL || url.origin).origin;
}
