# Datos de la etapa 1

PostgreSQL almacena el esquema de Directus. La definición ejecutable está en infrastructure/scripts/schema.mjs. site_settings guarda identidad y contacto. home_page agrupa textos y visibilidad de las secciones. Ambos son registros únicos.

services y facilities se vinculan mediante service_facilities. gallery_items referencia archivos, servicios e instalaciones. faqs y promotions pueden vincularse a un servicio. navigation, highlights y testimonials completan las listas. Los registros editoriales admiten orden, visibilidad y estado. Los archivos apuntan a directus_files.

Cada lista inicial vacía de servicios o instalaciones se carga en lote con los datos conocidos. Si tiene registros se respeta completa, incluso si cambió un slug. Los campos existentes no se modifican automáticamente. Versionar migraciones específicas para renombrados y cambios de tipo.

## Cambios de la etapa 2

Se añadieron quote_label en site_settings, subtitle en highlights, hero_image en facilities y seed_version como control de inicialización en home_page. El módulo content.mjs completa datos iniciales y carga los archivos desde infrastructure/fixtures a Directus Files. El marcador 2.1 evita restaurar ediciones o ilustraciones en instalaciones ya inicializadas. No promocionar los archivos de referencia a producción.

## Etapa 3

site_pages contiene las páginas de estructura fija. blog_posts administra artículos con fecha y estado. La versión 3 de los datos iniciales añade seis borradores y completa los textos del catálogo y asociaciones sugeridas cuando faltan. El instalador conserva la foto de portada.

El campo oculto slug_history de servicios, instalaciones, promociones y artículos se mantiene en PostgreSQL con el disparador de infrastructure/scripts/history.sql. El instalador usa psql dentro del servicio db. Volver a ejecutar pnpm cms:setup después de restaurar un esquema en Compose. La aplicación solo resuelve alias contra registros actualmente publicados y visibles. Si hay una coincidencia con una ruta actual, tiene prioridad la ruta actual.

## Etapa 4

Directus administra resources, rental_modes, resource_compatibility_rules, availability_rules, bookings y booking_resources. bookings.resource_id es el espacio principal. Los demás se asocian en booking_resources. El modo determina exclusividad y evita duplicar ese indicador en cada registro. La referencia de reserva es única y los instantes usan timestamp con zona horaria.

El archivo infrastructure/scripts/availability.sql instala funciones, controles de integridad y el esquema interno cdr. Una actualización de cdr.write_guard serializa las escrituras que afectan ocupación. La vista cdr.occupied incluye únicamente confirmaciones y bloqueos. Las jornadas con all_day abarcan desde medianoche hasta la siguiente medianoche en America/Santiago. El cálculo y el disparador comparten la función de compatibilidad. La estrategia prioriza integridad con poco volumen de escrituras.

## Salones

La versión 4.2 distingue salones mediante facilities.is_room y conserva los identificadores, los vínculos de servicio y gallery_items.facility_id. Las medidas y capacidades son opcionales. Los campos climate y accessibility admiten yes, no o ausencia de información. La clasificación editorial es independiente de los recursos de reserva. home_page controla la sección de portada y su versión evita repetir la migración.

La versión 4.3 incorpora amenities para ordenar y publicar comodidades con un título y un icono de una lista cerrada. Los campos amenities_enabled, amenities_title y amenities_description en home_page controlan el bloque. Las opiniones usan la colección testimonials existente y no se importan de capturas de referencia.

La versión 4.4 añade description a amenities y amplía el selector de iconos. El campo visible equivale a mostrar en portada y se combina con status y sort. La migración reúne quinchos y parrillas y conserva el registro independiente de quinchos como borrador. El registro de versión de home_page evita repetir la carga tras las ediciones administrativas. Las fichas de facilities y el calendario mantienen sus datos.

### Versión 4.5

Los campos boutique_* de home_page alimentan /home-2. La colección privada inquiries guarda contacto, consentimiento y preferencias. La extensión cdr-inquiries permite al servidor web registrar una consulta con referencia única. Los reintentos con la misma referencia conservan la primera solicitud. La administración revisa el estado en Directus. No se escriben reservas.
