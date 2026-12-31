# Publicar desde Directus

Entra en http://localhost:8055/admin con EDITOR_EMAIL y EDITOR_PASSWORD del .env local. La portada está en http://127.0.0.1:4322. El idioma del perfil es español.

## Portada

En Configuración del sitio edita nombre, contacto, logo, favicon, pie de página, botón de cotización y SEO general. Página de inicio agrupa los encabezados y controles de visibilidad. Los dos registros únicos se editan directamente. En la portada, el destino especial `whatsapp` consulta disponibilidad mediante el teléfono comercial. Usa enlaces HTTPS o rutas internas. Puedes cambiar los nombres y el orden del menú en Navegación.

En Servicios e Instalaciones edita el nombre, ruta, resumen, descripción, portada y SEO. La ruta admite minúsculas, números y guiones. Revisa que no se repita. Primero guarda como borrador, luego selecciona Publicado y activa Visible. Las cuatro primeras tarjetas de cada lista aparecen en la portada, con prioridad para registros destacados y orden numérico ascendente. Los índices completos están en /servicios e /instalaciones. Conecta ambas listas en Instalaciones por servicio.

En Destacados usa trees, waves, house o car para los iconos. Preguntas frecuentes, Galería, Testimonios y Promociones necesitan registros visibles, publicados y su sección activa. Confirma permisos de uso y fechas comerciales. Las promociones respetan el calendario de Santiago. No publiques importes, reseñas ficticias ni datos privados.

## Reemplazar las ilustraciones

1. Sube cada original autorizado a Publicados CDR. No uses esa carpeta para material privado. El sitio consulta exclusivamente archivos habilitados para lectura web.
2. Sustituye el logo provisional en Configuración del sitio. En Página de inicio cambia la imagen principal y, opcionalmente, su variante móvil. Para video utiliza MP4 o WebM optimizado con portada.
3. Cambia la imagen de cada servicio e instalación. Cambia o desactiva también las cuatro entradas de galería de ejemplo. Añade textos alternativos descriptivos. Las ilustraciones proceden de tres archivos de desarrollo cuyo título empieza por «Ilustración referencial CDR». No renombres estos archivos, ya que su título identifica el formato de las láminas.
4. Comprueba los cambios en escritorio y móvil. El contenido se renueva en hasta 120 segundos por defecto. Una imagen nueva recibe otra URL. Para retirar una imagen sensible hay que retirarla de la carpeta de publicación y revisar las cachés.

No cambies rutas ya indexadas sin planificar sus redirecciones. El contacto actual es manual por WhatsApp. Ningún enlace reserva una fecha.

## Páginas interiores y artículos

En Páginas interiores edita títulos, bajadas, texto y metadatos. Los identificadores son fijos. Los índices de servicios e instalaciones usan el título de la sección en Página de inicio y la bajada de Páginas interiores. El texto de privacidad se edita en Configuración del sitio. Revísalo antes de publicar el sitio.

En Artículos del blog hay seis borradores para revisar. Añade una imagen autorizada y un autor si corresponde. Para publicar, completa título, bajada, contenido y ruta, activa Visible y cambia el estado a Publicado. Una fecha futura difiere su aparición. Usa líneas en blanco para separar párrafos. Las entradas del blog y las promociones se enlazan desde el pie cuando hay contenido disponible.

En Promociones, completa el título, ruta y descripción sin montos. Las fechas inicial y final son inclusivas en Santiago. Revisa el servicio asociado y el texto del botón. El interruptor de Página de inicio solo controla la sección de portada.

Al cambiar una ruta publicada, el enlace anterior redirige a la nueva dirección tras renovarse la caché. Las rutas de registros ocultos o borradores no redirigen. Evita reutilizar rutas antiguas de otros registros. Al eliminar un registro se pierde su historial.

En Instalaciones por servicio, revisa las asociaciones sugeridas para cada evento. Son alternativas para consultar, sin promesa de inclusión en el arriendo. En Galería, asocia archivos a una instalación o servicio para mostrarlos en su ficha. En Preguntas frecuentes elige servicio solo si la respuesta es específica.

## Calendario y reservas manuales

La instalación local habilita los días futuros completos para consultar por el complejo completo en modalidad exclusiva. No establece horas comerciales. Solo las reservas confirmadas y los bloqueos retiran fechas. Las pendientes no afectan la disponibilidad.

1. En Directus abre **Gestión de eventos → Reservas**. Usa **Calendario de reservas** para revisar la agenda interna, que puede estar vacía mientras la web muestra fechas disponibles.
2. Crea una reserva con una referencia única sin datos personales. Selecciona **Complejo completo**, **Exclusivo** e indica inicio y término en hora de Santiago.
3. Guarda como **Pendiente** si todavía estás conversando con el cliente. El seguimiento es opcional. Al cerrar el acuerdo, edita ese registro y selecciona **Confirmada**. Si otro evento se superpone, revisa la agenda antes de volver a guardar.
4. Para una mantención selecciona **Bloqueo o mantención**. Cualquier cruce con una jornada completa retira ese día. Un término exactamente a medianoche deja libre el día siguiente.
5. Para liberar una fecha cambia el estado a **Cancelada**. Recarga la página pública de disponibilidad para comprobar el cambio.

En **Configuración → Horarios de funcionamiento** puedes desactivar la publicación de la jornada general. Para limitarla a un horario, desmarca **Día completo** y ajusta ambas horas. Para cerrar solo una fecha crea una regla para el mismo espacio y modalidad con Desde y Hasta iguales, horas válidas y Publicar jornada desactivado. Revisa la configuración comercial antes de publicar el sitio.

## Salones

1. Abre **Sitio web → Instalaciones → Salones**. El marcador filtra las instalaciones con **Mostrar en Salones** activo. Edita Josefina o Vicente en su ficha original. Desmarcar la opción devuelve la ficha al catálogo de instalaciones.
2. Completa largo, ancho y altura en metros y superficie en m². Indica el aforo confirmado y las capacidades según montaje. Deja vacíos los datos sin verificar. Elige Sí o No solo si conoces la respuesta. Separa los elementos del equipamiento por saltos de línea.
3. Sube la fotografía principal autorizada a la carpeta Publicados CDR y selecciónala en la ficha. En **Sitio web → Galería**, crea un registro por foto con archivo, instalación, texto alternativo, orden, estado publicado y visibilidad activada. La primera foto vinculada sustituye la ilustración si aún no hay una portada real. Las imágenes publicadas también forman parte de la galería general.
4. En **Página de inicio → Salones** ajusta el título, la descripción y la visibilidad de la sección de portada. Revisa /salones. El comparador omite filas sin datos y usa un guion para los valores faltantes. La cotización se consulta por WhatsApp. La fecha corresponde al complejo y el salón es una preferencia.

## Comodidades y opiniones de portada

En **Sitio web → Comodidades** puedes crear o editar los elementos de la cuadrícula de instalaciones y beneficios. Completa el título, la descripción breve y el icono del selector. Ajusta el orden de la lista. Solo aparecen los registros publicados con **Mostrar en portada** activo. Para retirar uno, desmarca esa opción o guárdalo como borrador.

En **Página de inicio → Comodidades** ajusta el título, subtítulo y visibilidad del bloque completo. La portada omite la sección si no hay registros visibles. El enlace al catálogo usa el texto de acción de Instalaciones. Las fichas con fotos siguen en **Sitio web → Instalaciones**. El horario de los paseos de curso es informativo y se edita por separado de las reglas del calendario.

En **Sitio web → Testimonios** registra opiniones reales y autorizadas. El texto es necesario para que la tarjeta aparezca. Deja el autor vacío si la publicación será anónima. Define el orden, publica y activa Visible. Revisa también el interruptor de **Página de inicio → Testimonios**. La portada oculta los bloques vacíos. Las opiniones se pueden recorrer con gestos, botones o teclado.

## Video de portada

En **Página de inicio → Hero**, elige un MP4 o WebM de la carpeta **Publicados CDR**. Conserva la imagen principal y, si tienes una versión para celulares, la imagen móvil. El póster es opcional. Si queda vacío, se usa la fotografía principal mientras carga el video.

El video tiene prioridad si la web puede leerlo. Se reproduce en silencio y en bucle con un botón para pausar o continuar. El video intenta comenzar automáticamente al abrir la portada. Si el navegador bloquea el inicio, el botón permite reproducirlo manualmente. Activar movimiento reducido durante la reproducción lo pausa. Si falla la reproducción por un archivo inaccesible o incompatible, se recupera la foto disponible. Para volver a la fotografía quita solo la selección del video y guarda. Los cambios pueden tardar hasta 120 segundos con la caché local.

## Portada alternativa

En Sitio web → Página de inicio → Portada alternativa · Home 2 puedes editar textos y seleccionar tres fotos de Publicados CDR. La versión comparte el video, servicios y salones con la portada anterior. Para revisar abre /home-2. Cualquier persona con el enlace puede verla.

En Gestión de eventos → Solicitudes de cotización revisa las pendientes y actualiza su estado al contactar al cliente. Si falta la fecha, acuerda opciones. Para cerrar un arriendo, vuelve a comprobar la disponibilidad y registra la reserva confirmada en Reservas. Cambiar el estado de la solicitud por sí solo deja la fecha libre.
