import { boutique } from "./boutique.mjs";
import { seedAmenities, upgradeAmenities } from "./amenities.mjs";
import { seedRooms } from "./rooms.mjs";
import { administration, reservations } from "./reservations.mjs";
import { seedPages } from "./pages.mjs";
import { seedCommercial } from "./content.mjs";
import { login } from "./api.mjs";
import { names, fields, single, editorial } from "./schema.mjs";
const {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  EDITOR_EMAIL,
  EDITOR_PASSWORD,
  DIRECTUS_TOKEN,
} = process.env;
if (!EDITOR_PASSWORD || !DIRECTUS_TOKEN) throw Error("Revisa .env");
const request = await login(ADMIN_EMAIL, ADMIN_PASSWORD);
const collections = await request("/collections");
const relations = await request("/relations");
for (const [collection, translation] of Object.entries(names)) {
  const meta = {
    singleton: single(collection),
    translations: [{ language: "es-ES", translation }],
    ...(editorial(collection) ? { sort_field: "sort" } : {}),
  };
  const specs = fields(collection);
  const exists = collections.some((c) => c.collection === collection);
  if (!exists)
    await request("/collections", {
      collection,
      meta,
      schema: {},
      fields: specs.map((s) => ({
        field: s.field,
        type: s.type,
        schema: s.schema,
        meta: s.meta,
      })),
    });
  const current = await request("/fields/" + collection);
  for (const { field, type, schema, meta, target } of specs) {
    if (!current.some((f) => f.field === field))
      await request("/fields/" + collection, { field, type, schema, meta });
    if (
      target &&
      !relations.some((r) => r.collection === collection && r.field === field)
    )
      await request("/relations", {
        collection,
        field,
        related_collection: target,
        schema: { on_delete: "SET NULL" },
        meta: {},
      });
  }
  console.log(translation);
}
async function ensure(path, data, key = "name") {
  return (
    (
      await request(
        "/" +
          path +
          "?filter[" +
          key +
          "][_eq]=" +
          encodeURIComponent(data[key]),
      )
    )[0] ?? request("/" + path, data)
  );
}
const folder = await ensure("folders", { name: "Publicados CDR" });
for (const editor of [true, false]) {
  const name = editor ? "Editor de contenido CDR" : "Lectura web CDR";
  const role = await ensure("roles", { name, icon: "article" });
  const policy = await ensure("policies", {
    name,
    app_access: editor,
    admin_access: false,
    roles: [{ role: role.id }],
  });
  const permissions = await request(
    "/permissions?limit=-1&filter[policy][_eq]=" + policy.id,
  );
  for (const collection of [
    ...Object.keys(names),
    "directus_files",
    "directus_folders",
  ]) {
    if (!editor && collection === "directus_folders") continue;
    const actions = editor
      ? ["read", "update", ...(single(collection) ? [] : ["create"])]
      : ["read"];
    for (const action of actions) {
      const filter = editor
        ? {}
        : collection === "directus_files"
          ? { folder: { _eq: folder.id } }
          : editorial(collection)
            ? { status: { _eq: "published" }, visible: { _eq: true } }
            : {};
      const data = {
        collection,
        policy: policy.id,
        action,
        permissions: filter,
        fields: ["*"],
      };
      const found = permissions.find(
        (p) => p.collection === collection && p.action === action,
      );
      if (!found) await request("/permissions", data);
      else if (JSON.stringify(found.permissions) !== JSON.stringify(filter))
        await request(
          "/permissions/" + found.id,
          { permissions: filter },
          "PATCH",
        );
    }
  }
  await ensure(
    "users",
    {
      email: editor ? EDITOR_EMAIL : "web@example.com",
      role: role.id,
      language: "es-ES",
      ...(editor ? { password: EDITOR_PASSWORD } : { token: DIRECTUS_TOKEN }),
    },
    "email",
  );
}
for (const [collection, data] of Object.entries({
  site_settings: {
    business_name: "Complejo Don Roberto",
    address: "Kilómetro 7, camino a Yerbas Buenas",
    city: "Linares",
    region: "Maule",
    country: "Chile",
    timezone: "America/Santiago",
    whatsapp: "+56965895557",
    instagram_url: "https://www.instagram.com/complejodonroberto/",
  },
  home_page: {
    hero_enabled: true,
    hero_title: "Grandes momentos merecen un gran lugar.",
    services_enabled: true,
    services_title: "Servicios",
    facilities_enabled: true,
    facilities_title: "Instalaciones",
  },
})) {
  const path = "/items/" + collection;
  if (!(await request(path))?.id) await request(path, data, "PATCH");
}
for (const [collection, titles] of Object.entries({
  services: [
    "Paseos de curso",
    "Matrimonios",
    "Cumpleaños infantiles",
    "Cumpleaños de adultos",
    "Eventos empresariales",
    "Reuniones familiares",
    "Baby showers",
    "Revelaciones de género",
    "Celebraciones especiales",
    "Actividades recreativas",
    "Cursos de natación",
    "Eventos de temporada",
  ],
  facilities: [
    "Piscinas",
    "Salón Josefina",
    "Salón Vicente",
    "Áreas verdes",
    "Parrillas y quinchos",
    "Cancha de fútbol",
    "Juegos infantiles",
    "Dinosaurio",
  ],
})) {
  const path = "/items/" + collection;
  if ((await request(path + "?limit=1")).length) continue;
  await request(
    path,
    titles.map((name, sort) => ({
      name,
      sort,
      slug: name
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .toLowerCase()
        .replaceAll(" ", "-"),
      status: "published",
      visible: true,
      ...(collection === "services"
        ? { seasonal: name === "Cursos de natación" }
        : {}),
    })),
  );
}
await seedCommercial(request, folder.id);
await seedPages(request);
await reservations(request, ensure);
await administration(request);
await seedRooms(request);
await seedAmenities(request);
await upgradeAmenities(request);
await boutique(request);
console.log("CMS configurado");
