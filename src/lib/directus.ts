import { videoTypes } from "./hero";
import {
  createDirectus,
  rest,
  staticToken,
  readSingleton,
  readItems,
  readAssetRaw,
  readFiles,
} from "@directus/sdk";
import { z } from "zod";
import { cache } from "./cache";
const env = process.env;
const url = env.DIRECTUS_URL || "http://127.0.0.1:" + (env.CMS_PORT || 8055);
const client = createDirectus(url, {
  globals: {
    fetch: (input, init) =>
      fetch(input, { ...init, signal: AbortSignal.timeout(4000) }),
  },
})
  .with(staticToken(env.DIRECTUS_TOKEN || ""))
  .with(rest());
const text = z.string().nullable();
const file = z.uuid().nullable();
const page = z.record(z.string(), z.union([text, z.boolean(), z.number()]));
const site = z.object({
  business_name: z.string(),
  logo: file,
  phone: text,
  whatsapp: text,
  email: text,
  address: text,
  city: text,
  region: text,
  description: text,
  quote_label: text,
  instagram_url: text,
  facebook_url: text,
  google_maps_url: text,
  footer_text: text,
  default_seo_title: text,
  default_seo_description: text,
  default_og_image: file,
  favicon: file,
  privacy_policy: text,
  business_hours: text,
});
const route = { slug: z.string().regex(/^[a-z0-9-]+$/), slug_history: text };
const metadata = { seo_title: text, seo_description: text, og_image: file };
const article = z.object({
  ...route,
  ...metadata,
  title: text,
  excerpt: text,
  content: text,
  author: text,
  cover_image: file,
  published_at: text,
});
const info = z.object({
  ...metadata,
  page_key: z.string(),
  title: z.string(),
  description: text,
  content: text,
});
const item = z.object({
  id: z.number(),
  name: z.string(),
  ...route,
  short_description: text,
  description: text,
  hero_image: file,
  featured: z.boolean().nullable(),
  seo_title: text,
  seo_description: text,
  og_image: file.optional(),
  benefits: text.optional(),
  features: text.optional(),
  confirmed_capacity: z.number().nullable().optional(),
});
const measure = z.number().positive().nullish().catch(null);
const facility = item.extend({
  is_room: z.boolean().nullish(),
  length_m: measure,
  width_m: measure,
  height_m: measure,
  area_m2: measure,
  banquet_capacity: measure,
  auditorium_capacity: measure,
  equipment: text,
  climate: text,
  accessibility: text,
});
export type Room = z.infer<typeof facility>;
export type Item = z.infer<typeof item>;
const sections = [
  "hero",
  "introduction",
  "services",
  "rooms",
  "facilities",
  "amenities",
  "highlights",
  "availability",
  "gallery",
  "promotions",
  "testimonials",
  "faqs",
  "contact",
];
const homeFields = [
  ..."boutique_title boutique_description boutique_intro boutique_cta boutique_secondary boutique_experiences boutique_rooms boutique_facilities boutique_question boutique_park_image boutique_pool_image boutique_event_image".split(
    " ",
  ),
  ...sections.flatMap((s) => [
    s + "_title",
    s + "_enabled",
    ...(s === "highlights" ? [] : [s + "_description"]),
  ]),
  ..."hero_eyebrow hero_image hero_mobile_image hero_video hero_video_poster hero_primary_cta_label hero_primary_cta_url hero_secondary_cta_label hero_secondary_cta_url introduction_image services_cta_label facilities_cta_label gallery_cta_label contact_cta_label availability_image availability_cta_label seo_title seo_description og_title og_description og_image".split(
    " ",
  ),
];
const itemFields = Object.keys(item.shape).filter(
  (k) =>
    !["benefits", "og_image", "features", "confirmed_capacity"].includes(k),
);
async function rows<T extends z.ZodObject>(
  name: string,
  schema: T,
  fields = Object.keys(schema.shape),
) {
  const data = await client.request(
    readItems(name, {
      fields,
      sort: ["sort", "id"],
      limit: -1,
      filter: { status: { _eq: "published" }, visible: { _eq: true } },
    }),
  );
  return z.array(schema).parse(data);
}
export const getContent = cache(
  async () => {
    if (!env.DIRECTUS_TOKEN) throw Error("Falta configurar el CMS");
    const [
      pages,
      articles,
      settings,
      home,
      services,
      facilities,
      nav,
      amenities,
      highlights,
      faqs,
      gallery,
      quotes,
      promos,
      files,
      relations,
    ] = await Promise.all([
      rows("site_pages", info),
      rows("blog_posts", article),
      client.request(
        readSingleton("site_settings", { fields: Object.keys(site.shape) }),
      ),
      client.request(readSingleton("home_page", { fields: homeFields })),
      rows("services", item, [...itemFields, "og_image", "benefits"]),
      rows(
        "facilities",
        facility,
        Object.keys(facility.shape).filter(
          (k) => k !== "og_image" && k !== "benefits",
        ),
      ),
      rows("navigation", z.object({ label: text, url: text, location: text })),
      rows(
        "amenities",
        z.object({ title: text, icon: text, description: text }),
      ).catch(() => {
        console.warn("No se pudieron cargar las comodidades de portada.");
        return [];
      }),
      rows("highlights", z.object({ title: text, subtitle: text, icon: text })),
      rows(
        "faqs",
        z.object({
          question: text,
          answer: text,
          service_id: z.number().nullable(),
        }),
      ),
      rows(
        "gallery_items",
        z.object({
          file,
          thumbnail: file,
          title: text,
          alt_text: text,
          category: text,
          service_id: z.number().nullable(),
          facility_id: z.number().nullable(),
        }),
      ),
      rows("testimonials", z.object({ author_name: text, content: text })),
      rows(
        "promotions",
        z.object({
          title: text,
          description: text,
          image: file,
          ...route,
          ...metadata,
          call_to_action: text,
          related_service: z.number().nullable(),
          start_date: text,
          end_date: text,
        }),
      ),
      client.request(
        readFiles({
          fields: ["id", "title", "type", "width", "height"],
          limit: -1,
        }),
      ),
      client.request(
        readItems("service_facilities", {
          fields: ["service_id", "facility_id"],
          limit: -1,
        }),
      ),
    ]);
    const raw = page.parse(home);
    const h: Record<string, string> = Object.fromEntries(
      Object.entries(raw).map(([k, v]) => [k, v ? String(v) : ""]),
    );
    const media = new Map(
      files.map((f) => [
        f.id,
        {
          type: f.type || "",
          title: f.title || "",
          portrait: Number(f.height) > Number(f.width),
        },
      ]),
    );
    const today = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "America/Santiago",
    }).format(new Date());
    const promotions = promos.filter(
      (p) =>
        (!p.start_date || p.start_date <= today) &&
        (!p.end_date || p.end_date >= today),
    );
    const links = z
      .array(
        z.object({
          service_id: z.number().nullable(),
          facility_id: z.number().nullable(),
        }),
      )
      .parse(relations);
    return {
      pages,
      articles: articles.filter(
        (a) =>
          a.title &&
          a.content &&
          (!a.published_at || Date.parse(a.published_at) <= Date.now()),
      ),
      site: site.parse(settings),
      h,
      services,
      facilities,
      rooms: facilities.filter((f) => f.is_room),
      nav,
      amenities: amenities.filter((a) => a.title?.trim()),
      highlights,
      faqs,
      gallery: gallery.filter((g) => g.file && media.has(g.file)),
      quotes: quotes.filter((q) => q.content?.trim()),
      promotions,
      media,
      links,
    };
  },
  z.coerce
    .number()
    .int()
    .min(0)
    .max(300)
    .parse(env.CACHE_SECONDS ?? 120),
);
export type Content = Awaited<ReturnType<typeof getContent>>;
export async function getMedia(id: string, width: number, request?: Request) {
  const data = await getContent();
  const type = data.media.get(id)?.type;
  if (!type) return null;
  if (videoTypes.has(type)) {
    const range = request?.headers.get("range");
    const headers = new Headers({
      Authorization: "Bearer " + env.DIRECTUS_TOKEN,
    });
    if (range && /^bytes=(?:[0-9]+-[0-9]*|-[0-9]+)$/.test(range))
      headers.set("Range", range);
    const response = await fetch(
      new URL("/assets/" + encodeURIComponent(id), url),
      { headers, signal: request?.signal, redirect: "error" },
    );
    if (![200, 206, 416].includes(response.status)) {
      await response.body?.cancel();
      return null;
    }
    const out = new Headers({
      "Content-Type": type,
      "Cache-Control": "private, max-age=120",
      "X-Content-Type-Options": "nosniff",
    });
    for (const key of ["accept-ranges", "content-length", "content-range"]) {
      const value = response.headers.get(key);
      if (value) out.set(key, value);
    }
    return new Response(response.body, {
      status: response.status,
      headers: out,
    });
  }
  if (!type.startsWith("image/")) return null;
  const stream = await client.request(
    readAssetRaw(id, {
      width,
      format: "webp",
      quality: 85,
      withoutEnlargement: true,
    }),
  );
  return new Response(stream, {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "private, max-age=120",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
export async function getLogo() {
  const id = (await getContent()).site.logo;
  return id ? (await getMedia(id, 240))?.body : null;
}
