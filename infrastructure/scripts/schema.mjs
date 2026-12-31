export const definitions = {
  blog_posts:
    "title slug excerpt content cover_image author published_at seo_title seo_description og_image slug_history",
  site_pages:
    "page_key title description content seo_title seo_description og_image",
  site_settings:
    "business_name logo favicon description phone whatsapp email address city region country timezone google_maps_url instagram_url facebook_url default_seo_title default_seo_description default_og_image business_hours booking_notice privacy_policy alternate_logo footer_text quote_label",
  home_page:
    "boutique_title boutique_description boutique_intro boutique_cta boutique_secondary boutique_experiences boutique_rooms boutique_facilities boutique_question boutique_park_image boutique_pool_image boutique_event_image hero_enabled hero_eyebrow hero_title hero_description hero_image hero_mobile_image hero_video hero_video_poster hero_primary_cta_label hero_primary_cta_url hero_secondary_cta_label hero_secondary_cta_url introduction_enabled introduction_title introduction_description introduction_image services_enabled services_title services_description services_cta_label rooms_enabled rooms_title rooms_description facilities_enabled facilities_title facilities_description facilities_cta_label amenities_enabled amenities_title amenities_description highlights_enabled highlights_title availability_enabled availability_title availability_description availability_image availability_cta_label gallery_enabled gallery_title gallery_description gallery_cta_label promotions_enabled promotions_title promotions_description testimonials_enabled testimonials_title testimonials_description faqs_enabled faqs_title faqs_description contact_enabled contact_title contact_description contact_cta_label seo_title seo_description og_title og_description og_image seed_version",
  services:
    "name slug slug_history short_description description hero_image benefits featured seasonal seo_title seo_description og_image",
  facilities:
    "name slug slug_history short_description description hero_image features confirmed_capacity is_room length_m width_m height_m area_m2 banquet_capacity auditorium_capacity equipment climate accessibility featured seo_title seo_description",
  promotions:
    "title slug slug_history seo_title seo_description og_image description image start_date end_date related_service featured call_to_action",
  gallery_items:
    "title description media_type file thumbnail alt_text category service_id facility_id featured",
  testimonials:
    "author_name content rating source source_url event_type featured",
  faqs: "question answer service_id category",
  highlights: "title icon subtitle",
  amenities: "title icon description",
  navigation: "label url location",
  service_facilities: "service_id facility_id",
};
export const names = {
  site_pages: "Páginas interiores",
  blog_posts: "Artículos del blog",
  site_settings: "Configuración del sitio",
  home_page: "Página de inicio",
  services: "Servicios",
  facilities: "Instalaciones",
  promotions: "Promociones",
  gallery_items: "Galería",
  testimonials: "Testimonios",
  faqs: "Preguntas frecuentes",
  highlights: "Destacados",
  amenities: "Comodidades",
  navigation: "Navegación",
  service_facilities: "Instalaciones por servicio",
};
const groups = {
  boutique: "Portada alternativa · Home 2",
  hero: "Portada",
  rooms: "Salones",
  introduction: "Presentación",
  services: "Servicios",
  facilities: "Instalaciones",
  highlights: "Destacados",
  amenities: "Comodidades",
  availability: "Disponibilidad",
  gallery: "Galería",
  promotions: "Promociones",
  testimonials: "Testimonios",
  faqs: "Preguntas frecuentes",
  contact: "Contacto",
  seo: "SEO y redes",
};
const labels = {
  intro: "Presentación del complejo",
  cta: "Acción principal",
  secondary: "Acción secundaria",
  experiences: "Título de experiencias",
  rooms: "Título de salones",
  facilities: "Título de instalaciones",
  question: "Invitación a cotizar",
  park_image: "Vista del recinto",
  pool_image: "Foto de piscinas",
  event_image: "Foto de actividades",
  is_room: "Mostrar en Salones",
  length_m: "Largo (m)",
  width_m: "Ancho (m)",
  height_m: "Altura (m)",
  area_m2: "Superficie (m²)",
  banquet_capacity: "Capacidad con mesas",
  auditorium_capacity: "Capacidad tipo auditorio",
  equipment: "Equipamiento (uno por línea)",
  climate: "Climatización",
  accessibility: "Accesibilidad universal",
  page_key: "Identificador de página",
  published_at: "Fecha de publicación",
  author: "Autor",
  excerpt: "Bajada",
  cover_image: "Imagen de portada",
  quote_label: "Botón de cotización",
  subtitle: "Detalle",
  status: "Estado",
  visible: "Visible",
  sort: "Orden",
  name: "Nombre",
  slug: "Ruta",
  description: "Descripción",
  short_description: "Resumen",
  featured: "Destacado",
  seasonal: "De temporada",
  business_name: "Nombre comercial",
  address: "Dirección",
  city: "Ciudad",
  country: "País",
  phone: "Teléfono",
  business_hours: "Horarios",
  title: "Título",
  image: "Imagen",
  enabled: "Mostrar sección",
  mobile_image: "Imagen móvil",
  video_poster: "Portada del video",
  eyebrow: "Antetítulo",
  cta_label: "Texto del botón",
  primary_cta_label: "Botón principal",
  secondary_cta_label: "Botón secundario",
  primary_cta_url: "Enlace principal",
  secondary_cta_url: "Enlace secundario",
  question: "Pregunta",
  answer: "Respuesta",
  confirmed_capacity: "Aforo confirmado",
  alt_text: "Texto alternativo",
  file: "Archivo",
  label: "Etiqueta",
  location: "Ubicación",
  service_id: "Servicio",
  facility_id: "Instalación",
  benefits: "Beneficios",
  features: "Características",
  hero_image: "Imagen principal",
  content: "Contenido",
  author_name: "Autor",
  rating: "Puntuación",
  source: "Fuente",
  source_url: "Enlace de origen",
  event_type: "Tipo de evento",
  category: "Categoría",
  start_date: "Inicio",
  end_date: "Término",
  related_service: "Servicio relacionado",
  call_to_action: "Llamado a la acción",
  media_type: "Tipo de archivo",
  thumbnail: "Miniatura",
  timezone: "Zona horaria",
  booking_notice: "Aviso sobre reservas",
  privacy_policy: "Política de privacidad",
  alternate_logo: "Logo alternativo",
  footer_text: "Pie de página",
  icon: "Icono",
  created_at: "Creación",
  updated_at: "Actualización",
};
export const single = (c) => ["site_settings", "home_page"].includes(c);
export const editorial = (c) => !single(c) && c !== "service_facilities";
export const translations = (translation) => [
  { language: "es-ES", translation },
];
export function fields(collection) {
  const home = collection === "home_page";
  const list = definitions[collection].split(" ");
  if (editorial(collection)) list.unshift("status", "visible", "sort");
  const result = [
    {
      field: "id",
      type: "integer",
      schema: { is_primary_key: true, has_auto_increment: true },
      meta: { hidden: true, readonly: true },
    },
  ];
  if (home)
    for (const [key, title] of Object.entries(groups))
      result.push({
        field: "group_" + key,
        type: "alias",
        schema: null,
        meta: {
          interface: "group-detail",
          special: ["alias", "no-data", "group"],
          translations: translations(title),
        },
      });
  for (const field of list) {
    const prefix = field.split("_")[0];
    const key = home ? field.slice(prefix.length + 1) : field;
    const meta = {
      interface: "input",
      translations: translations(labels[key] || field.replaceAll("_", " ")),
    };
    if (home) meta.group = "group_" + (prefix === "og" ? "seo" : prefix);
    if (field === "seed_version") {
      meta.hidden = true;
      delete meta.group;
    }
    const schema = {};
    let type = "string";
    let target;
    if (
      /image$|logo$|^(favicon|file|thumbnail|hero_video|hero_video_poster)$/.test(
        field,
      )
    ) {
      type = "uuid";
      target = "directus_files";
      meta.special = ["file"];
      meta.interface = ["file", "hero_video"].includes(field)
        ? "file"
        : "file-image";
    } else if (
      ["service_id", "facility_id", "related_service"].includes(field)
    ) {
      type = "integer";
      target = field === "facility_id" ? "facilities" : "services";
      meta.interface = "select-dropdown-m2o";
      meta.special = ["m2o"];
      meta.options = { template: "{{name}}" };
    } else if (["sort", "rating", "confirmed_capacity"].includes(field))
      type = "integer";
    else if (field.endsWith("_date")) {
      type = "date";
      meta.interface = "datetime";
    } else if (["enabled", "visible", "featured", "seasonal"].includes(key)) {
      type = "boolean";
      schema.default_value = key === "visible";
      meta.interface = "boolean";
      meta.special = ["cast-boolean"];
    } else if (field === "status") {
      schema.default_value = "draft";
      meta.interface = "select-dropdown";
      meta.options = {
        choices: [
          { text: "Borrador", value: "draft" },
          { text: "Publicado", value: "published" },
        ],
      };
    } else if (
      /description|content|answer|policy|benefits|features/.test(field)
    ) {
      type = "text";
      meta.interface = "input-multiline";
    }
    if (collection === "amenities" && field === "visible")
      meta.translations = translations("Mostrar en portada");
    if (collection === "amenities" && field === "icon") {
      meta.interface = "select-dropdown";
      meta.options = {
        choices: Object.entries({
          trees: "Árboles",
          house: "Casa",
          building: "Edificio",
          castle: "Castillo",
          chair: "Sillón",
          party: "Celebración",
          lock: "Candado",
          clock: "Reloj",
          court: "Cancha",
          shelter: "Quincho",
          pool: "Piscina",
          locker: "Vestidores",
          jump: "Cama elástica",
          parking: "Estacionamiento",
          grill: "Fuego y parrilla",
          oven: "Horno a leña",
        }).map(([value, text]) => ({ value, text })),
      };
    }
    if (collection === "amenities" && field === "title") meta.required = true;
    if (field === "slug_history") {
      type = "text";
      meta.hidden = true;
      meta.readonly = true;
    }
    if (field === "page_key") {
      schema.is_unique = true;
      meta.readonly = true;
    }
    if (field === "published_at") {
      type = "timestamp";
      meta.interface = "datetime";
    }
    if (field === "excerpt") {
      type = "text";
      meta.interface = "input-multiline";
    }
    if (field === "equipment") {
      type = "text";
      meta.interface = "input-multiline";
    }
    if (field === "is_room") {
      type = "boolean";
      meta.interface = "boolean";
      meta.special = ["cast-boolean"];
      schema.default_value = false;
    }
    if (["climate", "accessibility"].includes(field)) {
      meta.interface = "select-dropdown";
      meta.options = {
        choices: [
          { text: "Sí", value: "yes" },
          { text: "No", value: "no" },
        ],
      };
    }
    if (
      [
        "length_m",
        "width_m",
        "height_m",
        "area_m2",
        "banquet_capacity",
        "auditorium_capacity",
      ].includes(field)
    ) {
      type = field.endsWith("capacity") ? "integer" : "float";
      meta.validation = { [field]: { _gt: 0 } };
    }
    if (field === "slug") {
      schema.is_unique = true;
      meta.note = "Usa minúsculas, números y guiones.";
      meta.validation = { slug: { _regex: "^[a-z0-9-]+$" } };
    }
    if (["name", "slug", "status", "business_name"].includes(field)) {
      meta.required = true;
      schema.is_nullable = false;
    }
    result.push({ field, type, schema, meta, target });
  }
  for (const special of ["date-created", "date-updated"])
    result.push({
      field: special === "date-created" ? "created_at" : "updated_at",
      type: "timestamp",
      meta: { hidden: true, readonly: true, special: [special] },
    });
  return result;
}
