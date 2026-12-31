const labels = (translation) => [{ language: "es-ES", translation }];
const base = {
  boutique_title: "Momentos que se convierten en recuerdos",
  boutique_description:
    "Entre árboles, piscinas y salones, un lugar en Linares para celebrar con quienes más quieres.",
  boutique_intro:
    "A pocos minutos de Linares, más de tres hectáreas de áreas verdes reúnen dos salones, piscinas y quinchos para celebrar a tu ritmo.",
  boutique_cta: "Encuentra tu fecha",
  boutique_secondary: "Descubre el complejo",
  boutique_experiences: "Elige cómo celebrar",
  boutique_rooms: "Dos salones, dos ambientes",
  boutique_facilities: "Un día en el complejo",
  boutique_question: "¿Cuándo celebramos?",
};
export async function boutique(request) {
  const home = await request("/items/home_page");
  if (home.seed_version === "4.4")
    await request(
      "/items/home_page",
      {
        ...Object.fromEntries(
          Object.entries(base).filter(([k]) => home[k] == null),
        ),
        seed_version: "4.5",
      },
      "PATCH",
    );
  const collection = "inquiries";
  if ((await request("/collections")).some((c) => c.collection === collection))
    return;
  const choices = Object.entries({
    new: "Pendiente",
    contacted: "Contactada",
    in_review: "En revisión",
    quoted: "Cotizada",
    accepted: "Aceptada",
    rejected: "Rechazada",
    archived: "Archivada",
  }).map(([value, text]) => ({ value, text }));
  const field = (field, title, type = "string", meta = {}, schema = {}) => ({
    field,
    type,
    meta: { translations: labels(title), interface: "input", ...meta },
    schema,
  });
  await request("/collections", {
    collection,
    schema: {},
    meta: {
      translations: labels("Solicitudes de cotización"),
      group: "cdr_events",
      sort: 3,
      icon: "request_quote",
      display_template: "{{reference_code}} · {{event_name}}",
    },
    fields: [
      field(
        "id",
        "ID",
        "integer",
        { hidden: true },
        { is_primary_key: true, has_auto_increment: true },
      ),
      field(
        "reference_code",
        "Referencia",
        "string",
        { readonly: true },
        { is_unique: true, is_nullable: false },
      ),
      field(
        "status",
        "Estado",
        "string",
        {
          interface: "select-dropdown",
          options: { choices },
          display: "labels",
          display_options: { choices },
        },
        { default_value: "new", is_nullable: false },
      ),
      field("created_at", "Recibida", "timestamp", {
        interface: "datetime",
        readonly: true,
      }),
      field("event_name", "Tipo de evento"),
      field("preferred_date", "Fecha de interés", "date", {
        interface: "datetime",
      }),
      field("guests", "Invitados", "integer"),
      field("space", "Espacio de interés"),
      field("full_name", "Nombre"),
      field("phone", "Teléfono"),
      field("email", "Correo electrónico"),
      field("comments", "Comentarios", "text", {
        interface: "input-multiline",
      }),
      field("privacy_consent_at", "Consentimiento", "timestamp", {
        interface: "datetime",
        readonly: true,
      }),
      field("source", "Origen", "string", { readonly: true }),
      field("internal_notes", "Notas internas", "text", {
        interface: "input-multiline",
      }),
    ],
  });
}
