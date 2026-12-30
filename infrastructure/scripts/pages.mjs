const pages = [
  [
    "nosotros",
    "Nuestro complejo",
    "Un lugar para reunirnos en Linares, camino a Yerbas Buenas.",
    "Entre los árboles hay espacio para un partido de fútbol, una conversación larga después del almuerzo o un encuentro de todo el curso. El parque reúne más de tres hectáreas de áreas verdes, dos piscinas cercadas y juegos infantiles.\n\nLos salones Josefina y Vicente ofrecen alternativas para celebraciones familiares y encuentros de empresa. Cuéntanos cuántas personas vendrán para revisar qué espacios y modalidad de arriendo se ajustan a tu grupo.",
  ],
  [
    "galeria",
    "Galería",
    "Recorre los espacios y las distintas formas de celebrar en el complejo.",
    "Las imágenes identificadas como ilustraciones son referencias de ambientación.",
  ],
  [
    "contacto",
    "Contacto y ubicación",
    "Planifica tu visita a Complejo Don Roberto en Linares.",
    "Para consultar disponibilidad, incluye el tipo de celebración, una fecha tentativa y la cantidad aproximada de adultos y niños. Si aún no tienes fecha, indícanos el mes que prefieres.",
  ],
  [
    "preguntas-frecuentes",
    "Preguntas frecuentes",
    "Resuelve tus dudas sobre el arriendo, los espacios y las consultas de disponibilidad.",
  ],
  [
    "promociones",
    "Promociones",
    "Consulta las campañas vigentes y las condiciones de cada actividad.",
    "Por ahora no hay promociones publicadas. Puedes consultar directamente por tu evento.",
  ],
  [
    "blog",
    "Ideas para tu evento",
    "Guías para organizar celebraciones familiares, paseos y encuentros en el Maule.",
    "Estamos preparando las primeras guías para tu celebración.",
  ],
  [
    "politica-de-privacidad",
    "Política de privacidad",
    "Conoce cómo funcionan los canales de contacto del complejo.",
  ],
  [
    "servicios",
    "Servicios",
    "Desde un paseo de curso hasta un matrimonio, explora los tipos de encuentro que puedes organizar en Linares.",
  ],
  [
    "instalaciones",
    "Instalaciones",
    "Conoce los salones, piscinas y espacios al aire libre. Consulta qué recintos están incluidos en cada modalidad.",
  ],
];
const posts = [
  [
    "Cómo organizar un paseo de curso en Linares",
    "Antes de elegir una fecha, acuerden quién coordinará a las familias y cómo se trasladará el curso.",
    "Armen una lista con cantidades de estudiantes y acompañantes. Para pedir una cotización basta con indicar totales.\n\nComparen dos fechas con el calendario escolar. Pregunten por los sectores disponibles, las condiciones de piscina y un espacio para almorzar.\n\nCuando el recinto confirme la jornada, compartan un itinerario con hora de salida, punto de encuentro y regreso.",
  ],
  [
    "Qué considerar al elegir un centro de eventos",
    "Una visita con preguntas concretas ayuda a comparar recintos.",
    "Recorre el trayecto desde la entrada hasta el lugar de la celebración. Observa la distancia al estacionamiento y consulta por accesibilidad.\n\nPide una lista de espacios exclusivos y compartidos. Aclara qué incluye el montaje y cuánto tiempo hay para decorar y retirar materiales.",
  ],
  [
    "Ideas para cumpleaños infantiles al aire libre",
    "Combina juegos en grupo y momentos tranquilos para que cada invitado participe a su ritmo.",
    "Una búsqueda de colores entre los árboles puede abrir la celebración. Después, prepara una mesa de dibujo para quienes prefieran hacer una pausa.\n\nReserva un momento común para la torta. Antes de contratar inflables, revisa con el recinto el espacio y las condiciones de instalación.",
  ],
  [
    "Cómo organizar un matrimonio campestre en el Maule",
    "Imagina el recorrido de tus invitados desde la ceremonia hasta la fiesta.",
    "Visita el lugar a una hora similar a la de la ceremonia para observar la luz y la sombra. Define una alternativa bajo techo.\n\nCoordina con los proveedores el ingreso al recinto y confirma por escrito los tiempos de montaje, recepción y cierre.",
  ],
  [
    "Qué llevar a un paseo de curso con piscina",
    "Una lista corta ayuda a organizar bolsos y materiales compartidos.",
    "Cada familia puede preparar traje de baño, toalla, sandalias, muda seca y una bolsa para la ropa mojada.\n\nSeparen los elementos de uso común del equipaje individual. Consulten previamente las normas de acceso a las piscinas y compartan las indicaciones del recinto con las familias.",
  ],
  [
    "Cómo planificar una celebración familiar",
    "Empieza por identificar qué quieren compartir las distintas generaciones.",
    "Define si el centro de la reunión será un almuerzo, juegos en el parque o una celebración en salón. Calcula el número de mesas según los grupos familiares.\n\nReparte las tareas antes de salir de casa. Una persona puede coordinar las llegadas y otra confirmar los espacios disponibles para la comida.",
  ],
];
const details = {
  "paseos-de-curso": [
    "Organiza la jornada por estaciones de juego, descanso y almuerzo. Indica el curso y la cantidad de acompañantes para revisar alternativas de espacio y horario.",
    "piscinas",
    "cancha-de-futbol",
    "areas-verdes",
  ],
  matrimonios: [
    "Piensa en el recorrido entre la ceremonia, las fotografías y la recepción. Pregunta por la distribución de mesas y los tiempos de montaje antes de definir proveedores.",
    "salon-josefina",
    "salon-vicente",
    "areas-verdes",
  ],
  "cumpleanos-infantiles": [
    "Alterna un sector de juegos con un lugar para la torta y la bienvenida. Si quieres instalar un inflable, consulta primero por las condiciones del terreno.",
    "juegos-infantiles",
    "dinosaurio",
  ],
  "cumpleanos-de-adultos": [
    "Un almuerzo en el quincho y una celebración en salón requieren preparativos distintos. Cuéntanos qué formato prefieres y a qué hora esperas recibir a tus invitados.",
    "parrillas-y-quinchos",
    "salon-vicente",
  ],
  "eventos-empresariales": [
    "Combina una reunión de trabajo con una pausa en el parque. Comparte la agenda, el número de equipos y tus necesidades de montaje para revisar las opciones.",
    "salon-josefina",
    "salon-vicente",
    "areas-verdes",
  ],
  "reuniones-familiares": [
    "Si vienen distintas generaciones, considera un punto común para almorzar y actividades cerca de las mesas. Consulta por la ubicación de los quinchos y juegos.",
    "parrillas-y-quinchos",
    "juegos-infantiles",
  ],
  "baby-showers": [
    "Planifica la mesa de regalos, un rincón para las fotos y una zona para compartir la once. Pregunta por el tiempo disponible para decorar.",
    "salon-josefina",
  ],
  "revelaciones-de-genero": [
    "Elige un lugar para reunir al grupo y registrar el momento. Revisa con el complejo qué elementos de decoración están permitidos antes de comprarlos.",
    "areas-verdes",
  ],
  "celebraciones-especiales": [
    "Para aniversarios, despedidas y encuentros de amigos, indica si prefieres mesas para conversar o espacio libre para actividades.",
    "salon-vicente",
  ],
  "actividades-recreativas": [
    "Arma equipos y combina partidos cortos con pausas a la sombra. Cuéntanos qué materiales traerás y cuánto terreno necesitas.",
    "cancha-de-futbol",
    "areas-verdes",
  ],
  "cursos-de-natacion": [
    "Pregunta por los grupos, horarios y requisitos de la temporada antes de asistir. Las consultas se atienden directamente y no inscriben a participantes.",
    "piscinas",
  ],
  "eventos-de-temporada": [
    "Indica el mes y el tipo de actividad que te interesa. Consulta qué sectores se habilitarán para la jornada antes de organizar el traslado.",
    "areas-verdes",
    "piscinas",
  ],
};
const features = {
  piscinas:
    "Consulta por los horarios de acceso, normas de uso y condiciones de acompañamiento de menores para tu jornada.",
  "salon-josefina":
    "Si organizas una recepción, pregunta por el espacio para mesas, circulación y decoración. Confirma el aforo según el montaje.",
  "salon-vicente":
    "Para reuniones de trabajo o familiares, indica la disposición de mesas que necesitas y consulta por el acceso para proveedores.",
  "areas-verdes":
    "El parque permite planificar actividades por grupos. Pregunta qué sectores quedarán asignados a tu evento y cuáles podrían compartirse.",
  "parrillas-y-quinchos":
    "Antes de organizar el almuerzo, confirma qué equipamiento tendrás a disposición y qué utensilios debes llevar.",
  "cancha-de-futbol":
    "Coordina el horario del partido y pregunta por las condiciones de la cancha para el día de tu paseo.",
  "juegos-infantiles":
    "Si tu celebración incluye juegos externos, consulta por la zona de instalación antes de contratar al proveedor.",
  dinosaurio:
    "El dinosaurio es un punto de referencia del parque para encuentros familiares y fotos de grupo. Pregunta por el acceso desde tu sector.",
};
export async function seedPages(request) {
  const home = await request("/items/home_page");
  if (home.seed_version !== "2.1") return;
  for (const [
    sort,
    [page_key, title, description, content],
  ] of pages.entries()) {
    const path = "/items/site_pages";
    if (!(await request(path + "?filter[page_key][_eq]=" + page_key)).length)
      await request(path, {
        page_key,
        title,
        description,
        content,
        sort,
        status: "published",
        visible: true,
      });
  }
  const settings = await request("/items/site_settings");
  if (settings.privacy_policy == null)
    await request(
      "/items/site_settings",
      {
        privacy_policy:
          "En este sitio puedes consultar información sin crear una cuenta. Los botones de cotización y disponibilidad abren WhatsApp con un mensaje sugerido. Puedes editarlo o cerrar la aplicación antes de enviarlo.\n\nSi decides escribirnos, utilizaremos tu mensaje y datos de contacto para atender la consulta. No incluyas nombres ni otros datos personales de menores. Para solicitar información sobre tus datos, su corrección o eliminación, comunícate con el complejo por el canal indicado en Contacto.\n\nLos enlaces externos, como Instagram y WhatsApp, llevan a servicios con sus propias políticas de privacidad.",
      },
      "PATCH",
    );
  if (!(await request("/items/blog_posts?limit=1")).length)
    await request(
      "/items/blog_posts",
      posts.map(([title, excerpt, content], sort) => ({
        title,
        excerpt,
        content,
        sort,
        status: "draft",
        visible: true,
        slug: title
          .normalize("NFD")
          .replace(/\p{M}/gu, "")
          .toLowerCase()
          .replaceAll(" ", "-"),
      })),
    );
  const services = await request("/items/services");
  const facilities = await request("/items/facilities");
  const links = await request("/items/service_facilities?limit=-1");
  for (const f of facilities) {
    if (!f.features && features[f.slug])
      await request(
        "/items/facilities/" + f.id,
        { features: features[f.slug] },
        "PATCH",
      );
  }
  for (const service of services) {
    const entry = details[service.slug];
    if (!entry) continue;
    const [description, ...related] = entry;
    if (!service.description)
      await request("/items/services/" + service.id, { description }, "PATCH");
    if (links.some((l) => l.service_id === service.id)) continue;
    const rows = facilities
      .filter((f) => related.includes(f.slug))
      .map((f) => ({ facility_id: f.id, service_id: service.id }));
    if (rows.length) await request("/items/service_facilities", rows);
  }
  await request("/items/home_page", { seed_version: "3" }, "PATCH");
}
