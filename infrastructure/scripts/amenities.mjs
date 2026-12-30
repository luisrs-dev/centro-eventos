export async function seedAmenities(request) {
  const home = await request("/items/home_page");
  if (home.seed_version !== "4.2") return;
  await request(
    "/collections/amenities",
    { meta: { group: "cdr_site", icon: "outdoor_grill", sort: 11 } },
    "PATCH",
  );
  const entries = [
    ["court", "Cancha de fútbol", true],
    ["shelter", "Quinchos", true],
    ["pool", "Piscinas", true],
    ["locker", "Vestidores y baños", false],
    ["jump", "Cama elástica", false],
    ["parking", "Estacionamiento", true],
    ["grill", "Parrillas", true],
    ["oven", "Horno a leña", false],
  ];
  const existing = await request("/items/amenities?fields=icon&limit=-1");
  for (const [sort, [icon, title, publish]] of entries.entries()) {
    if (!existing.some((row) => row.icon === icon))
      await request("/items/amenities", {
        icon,
        title,
        sort,
        visible: true,
        status: publish ? "published" : "draft",
      });
  }
  const quotes = await request("/items/testimonials?fields=id&limit=1");
  await request(
    "/items/home_page",
    {
      amenities_title: "Comodidades del complejo",
      amenities_enabled: true,
      ...(!quotes.length && home.testimonials_title === "Experiencias"
        ? {
            testimonials_enabled: true,
            testimonials_title: "Opiniones de nuestros visitantes",
          }
        : {}),
      seed_version: "4.3",
    },
    "PATCH",
  );
}

import { fields } from "./schema.mjs";

const benefits = [
  [
    "pool",
    "2 piscinas cercadas",
    "Piscinas para adultos y niños.",
    "Piscinas",
    2,
  ],
  ["trees", "Amplias áreas verdes", "Más de 3 hectáreas de naturaleza."],
  [
    "house",
    "Salón Josefina",
    "Amplio, cómodo y equipado para tus celebraciones.",
  ],
  ["building", "Salón Vicente", "Espacio para eventos y celebraciones."],
  [
    "grill",
    "Quinchos y parrillas",
    "Espacios para disfrutar de un buen asado.",
    "Parrillas",
    6,
  ],
  [
    "court",
    "Cancha de fútbol",
    "Espacio para actividades deportivas y recreativas.",
    "Cancha de fútbol",
    0,
  ],
  ["castle", "Juegos infantiles", "Diversión para los más pequeños."],
  [
    "parking",
    "Estacionamiento gratuito",
    "Espacio para 150 vehículos.",
    "Estacionamiento",
    5,
  ],
  ["chair", "Mobiliario disponible", "Mesas, sillas y banquetas."],
  [
    "party",
    "Juegos inflables permitidos",
    "Posibilidad de instalar juegos inflables incluso dentro del salón.",
  ],
  [
    "lock",
    "Complejo exclusivo",
    "Privacidad para tu grupo según la modalidad de reserva.",
  ],
  [
    "clock",
    "Jornada completa",
    "Hasta 12 horas de diversión en paseos de curso, de 09:00 a 21:00 horas.",
  ],
];
export async function upgradeAmenities(request) {
  const home = await request("/items/home_page");
  if (home.seed_version !== "4.3") return;
  for (const { field, meta } of fields("amenities").filter((f) =>
    ["icon", "visible"].includes(f.field),
  )) {
    await request("/fields/amenities/" + field, { meta }, "PATCH");
  }
  const rows = await request("/items/amenities?limit=-1");
  for (const [
    sort,
    [icon, title, description, oldTitle, oldSort],
  ] of benefits.entries()) {
    const current = rows.find((r) => r.icon === icon);
    if (!current)
      await request("/items/amenities", {
        icon,
        title,
        description,
        sort,
        status: "published",
        visible: true,
      });
    else if (oldTitle && current.title === oldTitle && !current.description) {
      await request(
        "/items/amenities/" + current.id,
        { title, description, ...(current.sort === oldSort ? { sort } : {}) },
        "PATCH",
      );
    }
  }
  // El quincho y las parrillas se presentan juntos. Conservar la ficha anterior.
  const shelter = rows.find(
    (r) =>
      r.icon === "shelter" &&
      r.title === "Quinchos" &&
      !r.description &&
      r.sort === 1,
  );
  if (shelter)
    await request(
      "/items/amenities/" + shelter.id,
      { status: "draft" },
      "PATCH",
    );
  await request(
    "/items/home_page",
    {
      ...(home.amenities_title === "Comodidades del complejo"
        ? { amenities_title: "Todo lo que necesitas en un solo lugar" }
        : {}),
      ...(!home.amenities_description
        ? {
            amenities_description:
              "Disfruta de amplias instalaciones, naturaleza y espacios especialmente preparados para celebrar y compartir momentos inolvidables en Linares.",
          }
        : {}),
      seed_version: "4.4",
    },
    "PATCH",
  );
}
