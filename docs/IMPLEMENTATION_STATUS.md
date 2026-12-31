# Registro de implementación

## 28 de diciembre de 2026

### Etapa 0 · Completada

Se revisaron el entorno de Apple Silicon, el repositorio y la referencia de Instagram. La especificación consolidada conserva el alcance comercial. AGENTS.md fija convenciones, [README](../README.md) reúne comandos y [ROADMAP](ROADMAP.md) remite a los criterios de avance. El [modelo](DATABASE.md), los [permisos](SECURITY.md) y las [reglas pendientes](BOOKING_RULES.md) separan contenido de reservas.

### Etapa 1 · Completada y verificada localmente

Node 24.19.0 y pnpm 10.28.1. Astro SSR con React disponible sin hidratación en la página técnica. Directus 11.17.4 y PostgreSQL 16.13 funcionan con Docker Compose. La web usa el puerto 4322 porque 4321 pertenece a otro proyecto. El CMS usa 8055. Consulta los comandos en [Directus](DIRECTUS_SETUP.md).

El instalador define diez colecciones comerciales y una relación auxiliar. Carga doce servicios y ocho instalaciones en un entorno nuevo. Los controles usan solo datos temporales, sin precios ni clientes. El editor puede publicar un cambio sin recompilar. La prueba de Chrome ejecuta el servidor compilado porque el modo de desarrollo de Astro puede pasar a segundo plano y salir del proceso que supervisa Playwright.

- Pasaron ESLint, Astro Check sin avisos, dos pruebas de caché con Vitest y la compilación SSR.
- Pasaron las verificaciones de acceso anónimo, borradores, visibilidad, escritura del lector y archivos privados.
- pnpm test:clean reconstruyó el CMS sobre PostgreSQL vacío en un proyecto Docker aislado. Pasaron las pruebas de permisos y publicación. El entorno temporal se retiró al terminar.
- Chrome sin JavaScript verificó que una edición se conserva al repetir la configuración y que ocultarla retira el contenido del HTML. El servidor de prueba usa caché cero. La web local usa 120 segundos.

### Etapa 2 · Primera entrega comercial local

El usuario seleccionó la propuesta familiar y luminosa. [Sistema de diseño y vistas previas](DESIGN_SYSTEM.md). Se sustituyó el diagnóstico por la portada SSR, con navegación, identidad provisional, destacados, servicios, instalaciones, consulta por WhatsApp, galería, preguntas y contacto. Presentación, testimonios y promociones se habilitan desde Directus. Las dos últimas se ocultan sin registros publicados.

Los índices y las páginas por slug consumen los doce servicios y ocho instalaciones iniciales. Admiten edición, relaciones, metadatos y consulta contextual. Se probaron las respuestas 404 de elementos inexistentes. El servidor de medios entrega imágenes transformadas desde Directus Files. El instalador aplica contenido versionado y conserva las ediciones posteriores. [Guía del editor](ADMIN_GUIDE.md).

Pasaron comprobación de tipos, ESLint, compilación, cuatro pruebas unitarias, integración de permisos y tres recorridos Playwright en Chrome sin JavaScript. Se verificó navegación móvil por teclado y publicación sin recompilar. Las pruebas temporales usan almacenamiento separado.

### Pendientes

- Sustituir los recursos de referencia y la marca provisional por originales autorizados. Revisar el material comercial antes de publicar.
- Confirmar dominio, configurar SITE_URL y revisar el texto de privacidad antes de producción.
- El contacto por WhatsApp no crea reservas. El cotizador corresponde a la etapa 5.
- No hubo despliegue. Siguen pendientes validar el perfil opcional de Astro en Docker, licenciamiento y preparación de producción.

### Actualización de portada

Se asignó la fotografía vertical de las dos piscinas a hero_image en Directus local. El título del archivo describe la foto para lectores de pantalla. Se ajustó el encuadre responsive y se actualizaron las capturas de escritorio y móvil. La foto permanece en Directus Files y debe migrarse con los datos y archivos del CMS. Las instalaciones desde cero mantienen la ilustración de ejemplo.

### Etapa 3 · Catálogo y SEO local

Se mantuvieron el diseño y la foto original de portada. La navegación secundaria incluye Nosotros, Galería, Contacto, Preguntas frecuentes y Privacidad. Los doce servicios y ocho instalaciones cuentan con contenido ampliado y enlaces relacionados. Las asociaciones sugeridas requieren revisión comercial antes de publicar. No indican qué recursos se pueden reservar.

Se añadieron nueve registros de configuración de páginas, seis artículos en borrador y vistas de promociones con vigencia. El sitemap y robots.txt se generan en SSR. PostgreSQL registra las direcciones anteriores y Astro devuelve redirecciones 301 a destinos visibles. Se comprobó el cambio sucesivo de ruta y la retirada de contenido. En la instalación limpia pasaron las seis pruebas de navegador, incluidas publicación, vigencia y exclusión de borradores. También pasaron permisos, compilación, tipos, lint y cinco pruebas unitarias.

Antes de habilitar fechas, validar recursos, incompatibilidades, duración de jornadas y pre-reservas con el administrador.

### Etapa 4 · Disponibilidad y reservas locales

Por decisión del usuario, solo el administrador confirma manualmente. El público ve únicamente fechas disponibles habilitadas y nunca conoce el motivo de los días sin publicar. Se instalaron seis colecciones privadas, vistas de gestión, una extensión de consulta en Directus y protección transaccional en PostgreSQL. El calendario conserva el servicio y prepara una consulta por WhatsApp con la fecha elegida. No hay confirmación automática.

Se revisó el calendario en escritorio y móvil. Pasaron ocho pruebas unitarias, lint, tipos, compilación y controles de acceso. En la instalación temporal pasaron los nueve recorridos, incluidos concurrencia, bloqueos, vencimientos, compatibilidad y reintentos. En la instalación principal pasaron siete, con las dos pruebas de escritura simulada reservadas para el entorno temporal. Se verificaron cero reservas en la base local y ninguna jornada pública de ejemplo.

### Etapa 4.1 · Gestión manual del calendario

La instalación local habilita los días futuros completos para consultar por el complejo completo en modalidad exclusiva. No establece horas comerciales. Solo las reservas confirmadas y los bloqueos retiran fechas. Las pendientes no afectan la disponibilidad. Directus agrupa la gestión de eventos, el sitio web y la configuración en español. La migración conserva las reglas existentes. Antes de publicar, validar el calendario real con el administrador. La etapa 5 corresponde a solicitudes de cotización.

Verificación local completada. Pasaron los controles del CMS y siete recorridos en el entorno existente. Los nueve pasaron en la instalación limpia, incluidos los cambios de estado y conflictos concurrentes.

### Etapa 4.2 · Salones

Josefina y Vicente se destacan en la portada y en /salones. Sus fichas conservan las relaciones de instalaciones, redirigen las rutas anteriores e incluyen comparación de datos publicados y galería individual. La preferencia de salón acompaña la consulta por WhatsApp y el calendario sigue siendo general. Las cotizaciones se gestionan por WhatsApp hasta la etapa 5. Faltan las fotos reales y datos técnicos confirmados de los salones.

Se revisaron los diseños a 390 y 1350 px. Pasaron lint, tipos, compilación, ocho pruebas unitarias, los controles del CMS y ocho recorridos en la instalación existente. Las pruebas que modifican fichas y reservas se ejecutan en una instalación aislada.
En el recorrido final desde cero pasaron las once pruebas, incluidas galería móvil, comparación, calendario y redirecciones.

### 29 de diciembre de 2026 · Portada 4.3

Comodidades se administra en Sitio web. La instalación muestra los cinco elementos respaldados por el catálogo y deja tres en borrador. Opiniones usa testimonios publicados y visibles con texto. El carrusel se oculta si no hay contenido. No se importaron nombres ni reseñas de las referencias. Se validaron los anchos de 390 y 1350 px, lint, tipos, compilación, ocho pruebas unitarias, permisos, ocho recorridos en el entorno existente y doce en el temporal.

### 29 de diciembre de 2026 · Portada 4.4

La portada reúne instalaciones y beneficios en doce elementos de Comodidades, con iconos Lucide y descripciones gestionadas en Directus. Sustituye la fila de fotos de instalaciones y conserva el catálogo, las fichas de salones y el calendario general. Se verificó el diseño a 390, 820 y 1350 px. Pasaron lint, tipos sin avisos, compilación, ocho pruebas unitarias, controles del CMS, ocho recorridos locales y doce en una instalación limpia, incluidos orden, visibilidad y desactivación del bloque.

### Portada con prioridad de video

Se validan el acceso de la web y el formato MP4 o WebM antes de seleccionar el video. La ruta de medios transmite rangos de bytes con el token exclusivamente en servidor. Se agregó reproducción silenciosa en bucle, pausa accesible, respeto del movimiento reducido y respaldo fotográfico. El archivo elegido se trasladó a Publicados CDR en Directus local sin ampliar permisos.

El video solicita reproducción automática nativa al cargar y sincroniza el botón con la reproducción real. Se verificaron inicio sin interacción, pausa y reanudación en Chrome a 390 y 1350 px.

### 30 de diciembre de 2026 · Preparación del VPS

Se incorporaron init:vps, deploy:vps y preview:vps para revisión privada por SSH con contenido base. El destino exclusivo es /home/repositories/centro-eventos. El ensayo local con Docker y volúmenes temporales comprobó la salud de los tres servicios y las rutas de inicio, salones y disponibilidad. Pasaron los controles del CMS y diez recorridos locales. La publicación pública y la migración de archivos quedan fuera de esta entrega.

### 31 de diciembre de 2026 · Publicación HTTPS

Se publicó https://complejodonroberto.cl con autorización expresa, previa copia de la base y los archivos. El DNS ya apuntaba al VPS. Se instalaron el sitio Nginx y el certificado de ambos nombres con renovación automática. Astro utiliza la URL pública y Directus conserva el acceso por SSH. Se comprobaron redirecciones 301, portada, video, salones, disponibilidad, canonical, robots y sitemap. Las rutas administrativas consultadas devolvieron 404. La etapa de cotizaciones y los datos pendientes de los salones siguen separados de esta publicación.

### 31 de diciembre de 2026 · Acceso a Directus por subdominio

Se respaldaron los datos y se habilitó admin.complejodonroberto.cl con certificado propio, redirección al formulario, límites de acceso y renovación por Certbot. Se comprobó el formulario móvil, el inicio y cierre de una sesión, el rechazo de consultas anónimas a portada y reservas, el video y el calendario público. Las cuentas mantienen sus credenciales y el segundo factor queda pendiente de enrolamiento individual.

### 31 de diciembre de 2026 · Mantención temporal

La raíz presenta un aviso sin menú, independiente del CMS. La revisión se hace desde /home. El logo y los enlaces internos de inicio siguen la modalidad configurada. Se conservaron el calendario, los salones y la administración. Se validaron vistas de escritorio y móvil, lint, tipos, compilación, pruebas unitarias y once recorridos locales de integración.

## Comparación de portadas

Se conserva la mantención en la raíz. La propuesta /home-2 tiene estilos independientes, video con pausa, cotización en tres pasos y envío voluntario a WhatsApp tras guardar. Queda fuera del sitemap y pide no indexación. Los eventos de conversión requieren analyticsConsent y gtag. Faltan fotos específicas de los salones y montajes de eventos.
