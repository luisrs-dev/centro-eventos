import { readFile } from "node:fs/promises";
import { base, api } from "./api.mjs";

const services = {
  "paseos-de-curso":
    "Un día de juegos, piscina y convivencia al aire libre para compartir con todo el curso.",
  matrimonios:
    "Celebra tu matrimonio entre árboles y jardines. Conversemos sobre la ceremonia y el salón para tu fiesta.",
  "cumpleanos-infantiles":
    "Juegos infantiles y espacio para inflables para celebrar en familia.",
  "cumpleanos-de-adultos":
    "Reúne a tus amigos en el quincho o consulta por un salón para tu fiesta.",
  "eventos-empresariales":
    "Combina una jornada de trabajo en salón con actividades de equipo al aire libre.",
  "reuniones-familiares":
    "Tiempo para conversar, compartir un asado y disfrutar del parque en familia.",
  "baby-showers":
    "Organiza una tarde de juegos y regalos para recibir a un nuevo integrante de la familia.",
  "revelaciones-de-genero":
    "Comparte la sorpresa con tus cercanos y consulta por los espacios para decorar.",
  "celebraciones-especiales":
    "Cuéntanos qué aniversario o encuentro tienes en mente y cuántas personas asistirán.",
  "actividades-recreativas":
    "Planifica una jornada de deportes y juegos para tu grupo.",
  "cursos-de-natacion":
    "Actividad de temporada. Consulta directamente por las próximas fechas y horarios.",
  "eventos-de-temporada":
    "Pregunta por las actividades del complejo para la temporada que te interesa.",
};
const facilities = [
  "Dos piscinas cercadas para grandes y chicos. Consulta las condiciones de uso para tu grupo.",
  "Conoce las alternativas de montaje del Salón Josefina para tu celebración.",
  "Consulta por el Salón Vicente para reunir a tu familia o equipo de trabajo.",
  "Más de tres hectáreas de áreas verdes para compartir al aire libre.",
  "Organiza un asado y pregunta por los quinchos disponibles para tu jornada.",
  "Un espacio para armar equipos y compartir un partido durante el paseo.",
  "Un rincón para que niñas y niños disfruten del parque.",
  "Un dinosaurio de gran tamaño que forma parte de la identidad del complejo.",
];
export async function seedCommercial(request, folder) {
  const home = await request("/items/home_page");
  if (home.seed_version && home.seed_version !== "2") return;
  const settings = await request("/items/site_settings");
  async function fill(path, row, data) {
    const patch = Object.fromEntries(
      Object.entries(data).filter(([key]) => row[key] == null),
    );
    if (Object.keys(patch).length)
      await request("/items/" + path, patch, "PATCH");
  }
  async function seed(collection, rows) {
    const path = "/items/" + collection;
    if (!(await request(path + "?limit=1")).length)
      await request(
        path,
        rows.map((row, sort) => ({
          ...row,
          status: "published",
          visible: true,
          sort,
        })),
      );
  }
  const { access_token } = await api()("/auth/login", {
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
  });
  async function art(name) {
    const filename = name + ".png";
    const title = "Ilustración referencial CDR " + name;
    const existing = await request(
      "/files?filter[folder][_eq]=" +
        folder +
        "&filter[title][_eq]=" +
        encodeURIComponent(title),
    );
    if (existing.length) return existing[0].id;
    const body = new FormData();
    body.append("folder", folder);
    body.append("title", title);
    body.append(
      "file",
      new Blob(
        [await readFile(new URL("../fixtures/" + filename, import.meta.url))],
        { type: "image/png" },
      ),
      filename,
    );
    const res = await fetch(base + "/files", {
      method: "POST",
      headers: { Authorization: "Bearer " + access_token },
      body,
    });
    if (!res.ok) throw Error("No se pudo cargar " + filename);
    return (await res.json()).data.id;
  }
  const hero = await art("portada"),
    sheet = await art("eventos"),
    venues = await art("instalaciones");
  if (home.seed_version === "2") {
    const original = await request(
      "/items/facilities?filter[hero_image][_eq]=" + hero,
    );
    for (const item of original)
      await request(
        "/items/facilities/" + item.id,
        { hero_image: venues },
        "PATCH",
      );
    await request("/items/home_page", { seed_version: "2.1" }, "PATCH");
    return;
  }
  await seed(
    "gallery_items",
    [
      "Juegos junto a la piscina",
      "Ceremonia al aire libre",
      "Cumpleaños en el jardín",
      "Encuentro empresarial",
    ].map((title, index) => ({
      title,
      file: sheet,
      media_type: "image",
      alt_text: "Ilustración de referencia. " + title,
      category: "referencia-" + index,
    })),
  );
  await fill("site_settings", settings, {
    quote_label: "Cotiza tu evento",
    description:
      "Centro de eventos en Linares con piscinas, salones y áreas verdes para encuentros familiares, escolares y de empresa.",
    default_seo_title: "Complejo Don Roberto | Centro de eventos en Linares",
    footer_text: "Todos los derechos reservados.",
  });
  await seed(
    "navigation",
    [
      ["Inicio", "/"],
      ["Servicios", "/#servicios"],
      ["Instalaciones", "/#instalaciones"],
      ["Galería", "/#galeria"],
      ["Disponibilidad", "/#disponibilidad"],
      ["Contacto", "/#contacto"],
    ].map(([label, url]) => ({ label, url, location: "header" })),
  );
  await seed(
    "highlights",
    [
      ["Más de 3 hectáreas", "de áreas verdes", "trees"],
      ["2 piscinas", "para adultos y niños", "waves"],
      ["2 salones", "Josefina y Vicente", "house"],
      ["Amplio estacionamiento", "para tus invitados", "car"],
    ].map(([title, subtitle, icon]) => ({ title, subtitle, icon })),
  );
  await seed(
    "faqs",
    [
      [
        "¿Puedo arrendar el complejo completo?",
        "Hay modalidades de arriendo exclusivo y compartido. Consulta qué espacios están incluidos para tu fecha.",
      ],
      [
        "¿Cómo consulto por una fecha?",
        "Escríbenos por WhatsApp con la fecha, el tipo de evento y la cantidad estimada de invitados. La consulta no reserva la fecha.",
      ],
      [
        "¿Dónde queda el complejo?",
        "Estamos en el kilómetro 7 del camino a Yerbas Buenas, en Linares.",
      ],
    ].map(([question, answer]) => ({ question, answer })),
  );
  for (const collection of ["services", "facilities"]) {
    const rows = await request("/items/" + collection + "?sort=sort");
    const slugs = [
      "piscinas",
      "salon-josefina",
      "salon-vicente",
      "areas-verdes",
      "parrillas-y-quinchos",
      "cancha-de-futbol",
      "juegos-infantiles",
      "dinosaurio",
    ];
    for (const row of rows) {
      const isService = collection === "services";
      const short_description = isService
        ? services[row.slug]
        : facilities[slugs.indexOf(row.slug)];
      if (!short_description) continue;
      const hero_image = isService ? sheet : venues;
      await fill(collection + "/" + row.id, row, {
        short_description,
        hero_image,
      });
    }
  }
  await fill("home_page", home, {
    hero_eyebrow: "Centro de eventos en Linares",
    hero_description:
      "Piscinas, salones y más de tres hectáreas de áreas verdes para celebrar en familia, con tu curso o con tu equipo.",
    hero_image: hero,
    hero_primary_cta_label: "Consultar disponibilidad",
    hero_primary_cta_url: "whatsapp",
    hero_secondary_cta_label: "Ver instalaciones",
    hero_secondary_cta_url: "/#instalaciones",
    services_cta_label: "Ver todos los servicios",
    facilities_cta_label: "Ver todas las instalaciones",
    highlights_title: "El complejo en cifras",
    availability_title: "¿Ya tienes una fecha en mente?",
    availability_description:
      "Cuéntanos qué quieres celebrar y te confirmaremos las opciones por WhatsApp.",
    availability_cta_label: "Consultar por WhatsApp",
    faqs_title: "Preguntas frecuentes",
    gallery_title: "Galería",
    contact_title: "Visítanos en Linares",
    contact_cta_label: "Escríbenos",
    testimonials_title: "Experiencias",
    promotions_title: "Promociones",
    introduction_title: "Encuentros al aire libre",
  });
  // Solo habilitar secciones nuevas en la instalación base sin personalización.
  const defaults =
    home.hero_title === "Grandes momentos merecen un gran lugar." &&
    !home.updated_at;
  await request(
    "/items/home_page",
    {
      seed_version: "2.1",
      ...(defaults
        ? {
            contact_enabled: true,
            availability_enabled: true,
            highlights_enabled: true,
            faqs_enabled: true,
            gallery_enabled: true,
          }
        : {}),
    },
    "PATCH",
  );
}
