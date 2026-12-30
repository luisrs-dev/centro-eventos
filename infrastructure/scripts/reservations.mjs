const field = (field, label, type = "string", extra = {}, schema = {}) => ({
  field,
  type,
  meta: {
    interface: "input",
    translations: [{ language: "es-ES", translation: label }],
    ...extra,
  },
  schema,
});
const required = (key, label, type = "string", extra = {}) =>
  field(key, label, type, { required: true, ...extra }, { is_nullable: false });
const toggle = (key, label, value = false) =>
  field(
    key,
    label,
    "boolean",
    { interface: "boolean", special: ["cast-boolean"] },
    { default_value: value, is_nullable: false },
  );
const choice = (key, label, choices, initial) =>
  field(
    key,
    label,
    "string",
    {
      interface: "select-dropdown",
      required: true,
      options: {
        choices: Object.entries(choices).map(([value, text]) => ({
          value,
          text,
        })),
      },
    },
    { is_nullable: false, default_value: initial },
  );
const ref = (key, label, target, mandatory = false) => ({
  ...field(
    key,
    label,
    "integer",
    {
      interface: "select-dropdown-m2o",
      special: ["m2o"],
      required: mandatory,
      options: {
        template: target === "bookings" ? "{{reference_code}}" : "{{name}}",
      },
    },
    { is_nullable: !mandatory },
  ),
  target,
});
const resource = () => ref("resource_id", "Espacio", "resources", true);
const mode = () => ref("rental_mode_id", "Modalidad", "rental_modes", true);
const service = () => ref("service_id", "Servicio", "services");
const notes = () =>
  field("internal_notes", "Notas internas", "text", {
    interface: "input-multiline",
  });
const active = () => toggle("active", "Habilitado");
const base = () => [
  required("name", "Nombre"),
  field(
    "slug",
    "Identificador web",
    "string",
    { required: true, validation: { slug: { _regex: "^[a-z0-9-]{1,100}$" } } },
    { is_unique: true, is_nullable: false },
  ),
  active(),
];
const datetime = (key, label, mandatory = true) =>
  field(
    key,
    label,
    "timestamp",
    { interface: "datetime", required: mandatory },
    { is_nullable: !mandatory },
  );
const day = (key, label) =>
  field(key, label, "date", { interface: "datetime" });
const time = (key, label) =>
  required(key, label, "time", { interface: "datetime" });
const collections = {
  resources: [
    "Espacios reservables",
    [
      ...base(),
      toggle("whole_site", "Incluye todo el complejo"),
      ref("facility_id", "Instalación asociada", "facilities"),
      field("capacity", "Aforo confirmado", "integer"),
      notes(),
    ],
  ],
  rental_modes: [
    "Modalidades de arriendo",
    [
      ...base(),
      toggle("exclusive", "Exclusividad total", true),
      toggle("requires_confirmation", "Requiere confirmación manual", true),
    ],
  ],
  resource_compatibility_rules: [
    "Compatibilidad entre espacios",
    [
      resource(),
      ref("related_resource_id", "Espacio compatible", "resources", true),
      mode(),
      active(),
      notes(),
    ],
  ],
  availability_rules: [
    "Horarios y fechas especiales",
    [
      resource(),
      mode(),
      service(),
      field("day_of_week", "Día de la semana", "integer", {
        interface: "select-dropdown",
        options: {
          choices: [
            "Lunes",
            "Martes",
            "Miércoles",
            "Jueves",
            "Viernes",
            "Sábado",
            "Domingo",
          ].map((text, i) => ({ text, value: i + 1 })),
        },
        note: "Vacío aplica todos los días. Un intervalo con la misma fecha reemplaza el horario habitual.",
      }),
      day("valid_from", "Desde"),
      day("valid_until", "Hasta"),
      toggle("all_day", "Día completo (ignora las horas)"),
      time("start_time", "Hora de inicio"),
      time("end_time", "Hora de término"),
      toggle("enabled", "Publicar jornada", false),
      notes(),
    ],
  ],
  bookings: [
    "Reservas y bloqueos",
    [
      field(
        "reference_code",
        "Referencia",
        "string",
        { required: true },
        { is_nullable: false, is_unique: true },
      ),
      choice(
        "status",
        "Estado",
        {
          draft: "Borrador",
          pending: "Pendiente",
          confirmed: "Confirmada",
          blocked: "Bloqueo o mantención",
          cancelled: "Cancelada",
          expired: "Expirada",
          completed: "Finalizada",
        },
        "draft",
      ),
      resource(),
      mode(),
      service(),
      datetime("start_at", "Inicio"),
      datetime("end_at", "Término"),
      datetime("hold_expires_at", "Seguimiento opcional", false),
      field("adult_count", "Adultos", "integer"),
      field("child_count", "Niños", "integer"),
      notes(),
    ],
  ],
  booking_resources: [
    "Espacios adicionales",
    [ref("booking_id", "Reserva", "bookings", true), resource()],
  ],
};
export async function reservations(request, ensure) {
  const existing = await request("/collections");
  const home = await request("/items/home_page");
  if (home.seed_version === "3") {
    await ensure(
      "items/site_pages",
      {
        page_key: "disponibilidad",
        title: "Disponibilidad",
        description:
          "Elige una fecha disponible para consultar por tu evento en Linares.",
        content:
          "La consulta por WhatsApp no reserva la fecha. El equipo del complejo confirma cada reserva personalmente.",
        visible: true,
        status: "published",
        sort: 9,
      },
      "page_key",
    );
    const [nav] = await request(
      "/items/navigation?filter[url][_eq]=" +
        encodeURIComponent("/#disponibilidad"),
    );
    if (nav)
      await request(
        "/items/navigation/" + nav.id,
        { url: "/disponibilidad" },
        "PATCH",
      );
    await request(
      "/items/home_page",
      {
        seed_version: "4",
        ...(home.hero_primary_cta_url === "whatsapp"
          ? { hero_primary_cta_url: "/disponibilidad" }
          : {}),
        ...(home.availability_cta_label === "Consultar por WhatsApp"
          ? { availability_cta_label: "Ver calendario" }
          : {}),
      },
      "PATCH",
    );
  }
  const relations = await request("/relations");
  for (const [collection, [translation, fields]] of Object.entries(
    collections,
  )) {
    const meta = {
      translations: [{ language: "es-ES", translation }],
      icon: collection === "bookings" ? "event" : "calendar_month",
      display_template:
        collection === "bookings"
          ? "{{reference_code}}"
          : fields.some((f) => f.field === "name")
            ? "{{name}}"
            : null,
    };
    if (!existing.some((c) => c.collection === collection))
      await request("/collections", {
        collection,
        meta,
        schema: {},
        fields: [
          field(
            "id",
            "ID",
            "integer",
            { hidden: true, readonly: true },
            { is_primary_key: true, has_auto_increment: true },
          ),
        ],
      });
    const current = await request("/fields/" + collection);
    for (const { target, ...spec } of fields) {
      const installed = current.find((f) => f.field === spec.field);
      if (!installed) await request("/fields/" + collection, spec);
      else if (
        collection === "availability_rules" &&
        spec.field === "enabled" &&
        installed.schema.default_value === true
      ) {
        await request(
          "/fields/availability_rules/enabled",
          {
            schema: { default_value: false },
            meta: { translations: spec.meta.translations },
          },
          "PATCH",
        );
      }
      if (
        target &&
        !relations.some(
          (r) => r.collection === collection && r.field === spec.field,
        )
      )
        await request("/relations", {
          collection,
          field: spec.field,
          related_collection: target,
          schema: { on_delete: "RESTRICT" },
          meta: {},
        });
    }
  }
  const name = "Gestor de eventos CDR";
  const role = await ensure("roles", { name, icon: "event" });
  const policy = await ensure("policies", {
    name,
    app_access: true,
    admin_access: false,
    roles: [{ role: role.id }],
  });
  const permissions = await request(
    "/permissions?limit=-1&filter[policy][_eq]=" + policy.id,
  );
  for (const collection of [
    ...Object.keys(collections),
    "services",
    "facilities",
  ]) {
    const grants = permissions.filter((p) => p.collection === collection);
    for (const grant of grants.filter((g) => g.action !== "read"))
      await request("/permissions/" + grant.id, undefined, "DELETE");
    if (!grants.some((p) => p.action === "read"))
      await request("/permissions", {
        collection,
        policy: policy.id,
        action: "read",
        fields: ["services", "facilities"].includes(collection)
          ? ["id", "name"]
          : ["*"],
        permissions: {},
      });
  }
  await ensure(
    "items/resources",
    {
      name: "Complejo completo",
      slug: "complejo-completo",
      whole_site: true,
      active: false,
    },
    "slug",
  );
  for (const [slug, name] of [
    ["exclusive", "Exclusivo"],
    ["shared", "Compartido"],
  ])
    await ensure(
      "items/rental_modes",
      {
        slug,
        name,
        exclusive: slug === "exclusive",
        active: false,
        requires_confirmation: true,
      },
      "slug",
    );
  const presets = await request(
    "/presets?filter[collection][_eq]=bookings&limit=-1",
  );
  for (const preset of presets.filter(
    (p) => !p.user && p.bookmark === "Pre-reservas por vencer",
  )) {
    preset.bookmark = "Pendientes";
    await request(
      "/presets/" + preset.id,
      { bookmark: preset.bookmark, filter: { status: { _eq: "pending" } } },
      "PATCH",
    );
  }
  for (const [bookmark, filter] of [
    ["Calendario de reservas", {}],
    [
      "Próximos eventos",
      { start_at: { _gte: "$NOW" }, status: { _eq: "confirmed" } },
    ],
    ["Reservas confirmadas", { status: { _eq: "confirmed" } }],
    ["Bloqueos y mantenciones", { status: { _eq: "blocked" } }],
    ["Pendientes", { status: { _eq: "pending" } }],
  ]) {
    if (!presets.some((p) => p.bookmark === bookmark && !p.role && !p.user))
      await request("/presets", {
        collection: "bookings",
        bookmark,
        filter,
        layout: bookmark.startsWith("Calendario") ? "calendar" : "tabular",
        layout_options: {
          calendar: {
            startDateField: "start_at",
            endDateField: "end_at",
            titleTemplate: "{{reference_code}} · {{status}}",
          },
        },
        layout_query: {
          tabular: {
            fields: [
              "reference_code",
              "status",
              "start_at",
              "end_at",
              "hold_expires_at",
            ],
            sort: ["start_at"],
          },
        },
      });
  }
}

const labels = (translation) => [{ language: "es-ES", translation }];
export async function administration(request) {
  if ((await request("/items/home_page")).seed_version !== "4") return;
  const patch = (path, data) => request(path, data, "PATCH");
  const groups = [
    [
      "cdr_events",
      "Gestión de eventos",
      "event",
      { bookings: "Reservas", booking_resources: "Espacios adicionales" },
    ],
    [
      "cdr_site",
      "Sitio web",
      "web",
      {
        home_page: "Página de inicio",
        site_pages: "Páginas interiores",
        services: "Servicios",
        facilities: "Instalaciones",
        gallery_items: "Galería",
        promotions: "Promociones",
        testimonials: "Testimonios",
        faqs: "Preguntas frecuentes",
        blog_posts: "Blog",
        highlights: "Destacados",
      },
    ],
    [
      "cdr_settings",
      "Configuración",
      "settings",
      {
        site_settings: "Información del complejo",
        navigation: "Navegación",
        resources: "Espacios reservables",
        rental_modes: "Modalidades de arriendo",
        availability_rules: "Horarios de funcionamiento",
        resource_compatibility_rules: "Reglas de compatibilidad",
        service_facilities: "Instalaciones por servicio",
      },
    ],
  ];
  const installed = await request("/collections");
  for (const [index, [group, title, icon, children]] of groups.entries()) {
    if (!installed.some((c) => c.collection === group))
      await request("/collections", {
        collection: group,
        schema: null,
        meta: {
          icon,
          translations: labels(title),
          sort: index + 1,
          collapse: index ? "closed" : "open",
        },
      });
    for (const [i, [name, label]] of Object.entries(children).entries()) {
      await patch("/collections/" + name, {
        meta: { group, sort: i + 1, translations: labels(label) },
      });
      const status = (await request("/fields/" + name)).find(
        (f) => f.field === "status",
      );
      if (status?.meta?.options?.choices) {
        const choices =
          name === "bookings"
            ? collections.bookings[1].find((f) => f.field === "status").meta
                .options.choices
            : status.meta.options.choices;
        await patch("/fields/" + name + "/status", {
          meta: {
            options: { choices },
            display: "labels",
            display_options: { choices },
          },
        });
      }
    }
  }
  await patch("/fields/bookings/hold_expires_at", {
    meta: {
      translations: labels("Seguimiento opcional"),
      note: "Las reservas pendientes no bloquean fechas.",
    },
  });
  const spaces = await request("/items/resources?limit=2");
  const modes = await request("/items/rental_modes?limit=3");
  const space = spaces[0],
    mode = modes.find((m) => m.slug === "exclusive");
  if (
    spaces.length === 1 &&
    space.slug === "complejo-completo" &&
    space.whole_site &&
    modes.length === 2 &&
    mode?.exclusive &&
    !modes.find((m) => m.slug === "shared")?.active &&
    !(await request("/items/availability_rules?limit=1")).length &&
    !(await request("/items/bookings?fields=id&limit=1")).length
  ) {
    await patch("/items/resources/" + space.id, { active: true });
    await patch("/items/rental_modes/" + mode.id, {
      active: true,
      requires_confirmation: false,
    });
    await request("/items/availability_rules", {
      resource_id: space.id,
      rental_mode_id: mode.id,
      all_day: true,
      start_time: "00:00:00",
      end_time: "23:59:59",
      enabled: true,
    });
  }
  await patch("/settings", { default_language: "es-ES" });
  await patch("/items/home_page", { seed_version: "4.1" });
}
