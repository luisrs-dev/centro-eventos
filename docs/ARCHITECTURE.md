# Arquitectura

El navegador recibe HTML desde Astro SSR con adaptador Node. React está disponible sin hidratar las páginas comerciales. Tailwind se carga mediante Vite. La lógica de consulta vive en src/lib/directus.ts. El SDK solicita campos editoriales seleccionados con token de solo lectura, límite de cuatro segundos y validación Zod.

La caché por proceso agrupa lecturas simultáneas y vence a los 120 segundos. CACHE_SECONDS admite de 0 a 300. Reiniciar Astro invalida de inmediato. Tras expirar, un fallo entrega 503 para evitar volver a mostrar datos retirados. No se cachean errores. Disponibilidad y solicitudes tendrán endpoints independientes sin esta caché.

La ruta /logo.webp transforma exclusivamente el logo configurado y autorizado. No acepta identificadores arbitrarios. 

## Portada y catálogo

Site.astro genera la estructura, datos locales JSON-LD y metadatos. El servidor usa SITE_URL cuando está configurada y el origen de la petición en desarrollo. Las páginas leen una instantánea común en memoria de contenido público y relaciones. Los filtros de publicación del SDK se complementan con permisos del CMS y validación Zod. Una ruta desconocida responde 404 y un fallo de lectura responde 503.

Media.astro utiliza /media/[id] con anchos predefinidos, WebP, carga diferida fuera de portada y selección móvil. El endpoint valida el identificador contra el inventario autorizado y vuelve a consultar Directus con credenciales de lectura. La ruta /logo.webp se conserva por compatibilidad. Los videos usan controles nativos sin reproducción automática.

En etapas 4 y 5 sustituir los enlaces de consulta manual por las rutas de disponibilidad y cotización. Preservar el servicio o instalación de origen. No aplicar la caché editorial a datos de reservas.

## Páginas interiores

El catálogo conserva las rutas específicas de Astro y usa los registros relacionados para mostrar opciones que el cliente puede consultar. La ruta general [...path].astro solo resuelve páginas habilitadas y artículos o promociones vigentes. Las direcciones antiguas se resuelven contra las rutas publicadas en memoria, sin una consulta extra por visita. La función paths comparte con el pie de página el criterio de visibilidad de los índices editoriales.

El historial se actualiza dentro de la escritura de PostgreSQL, incluso cuando se edita directamente en Directus. La configuración de Compose aplica history.sql desde pnpm cms:setup. Los cambios de ruta previos a la instalación de este mecanismo no se reconstruyen.

## Disponibilidad

La página /disponibilidad prerenderiza el mes actual en el servidor e hidrata exclusivamente el calendario React. Los cambios de mes, servicio, espacio y modalidad usan GET /api/availability. La respuesta mensual contiene únicamente días disponibles y opciones de filtro. El servidor valida consulta y resultado con Zod. No se envían credenciales ni se hacen escrituras desde el sitio.

La extensión de Directus cdr-calendar acepta consultas de la cuenta de lectura de la web y llama a cdr_calendar de PostgreSQL con parámetros enlazados. La consulta usa una única instantánea de datos. La autoridad final es la escritura transaccional en PostgreSQL. La caché de contenido comercial no participa en los cálculos.

El calendario no se actualiza en tiempo real mientras la pestaña permanece abierta. Recargar o cambiar los filtros consulta de nuevo. La disponibilidad no constituye una reserva. Si falla la consulta de fechas, se ofrecen reintento y contacto por WhatsApp mientras haya contenido comercial disponible. Si falla por completo la carga de contenido, se responde 503.
