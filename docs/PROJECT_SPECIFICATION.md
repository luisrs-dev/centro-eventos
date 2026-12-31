# Complejo Don Roberto · Prompt maestro de desarrollo

Usa este documento como especificación única. Trabaja en la etapa solicitada y conserva las restricciones transversales. Consulta el plan antes de implementar. El detalle funcional de las secciones siguientes describe el producto completo.

## Plan de trabajo y criterios de avance

**Estado** · Etapas 0 a 4.2 verificadas localmente. Consultar [registro de implementación](IMPLEMENTATION_STATUS.md). La primera entrega funcional abarca las etapas 0 a 2. El MVP abarca las etapas 0 a 6.

| Etapa | Trabajo | Cómo comprobar el cierre |
|---|---|---|
| 0 · Preparación | Inspeccionar el repositorio, entorno, versiones y referencias. Crear AGENTS.md, documentación inicial y registro de decisiones. Definir relaciones, permisos y datos pendientes. | Quedan documentados el modelo inicial, los comandos previstos, los riesgos y las reglas pendientes sin inventar datos. |
| 1 · Infraestructura y contenido | Configurar Astro, Node, React, Tailwind, TypeScript, lint, formato, Vitest y Playwright. Levantar Directus y PostgreSQL con Compose. Integrar SDK, validaciones, archivos y caché. | Desde un entorno limpio se reconstruye el CMS. Repetir la configuración conserva las ediciones. Un editor publica un cambio y Astro lo lee por servidor. Los borradores y archivos privados quedan protegidos. |
| 2 · Diseño y primera entrega comercial | Afinar primero la dirección visual con el usuario. Crear el sistema de diseño, portada completa, navegación y primeras páginas dinámicas de servicios e instalaciones. Incluir SEO base y puntos de integración futuros. | Cumplir la sección 28. Probar en móvil y escritorio, con teclado y sin JavaScript para el contenido principal. Verificar cambios desde Directus sin recompilar. |
| 3 · Catálogo y SEO local | Completar páginas interiores, catálogo de 12 servicios, instalaciones, galería, promociones, contacto, privacidad, preguntas frecuentes y blog con borradores. | Cada página publicada tiene contenido propio, enlaces válidos y metadatos. Verificar sitemap dinámico, exclusión de borradores y redirecciones al cambiar slugs. |
| 4 · Disponibilidad y reservas | Confirmar reglas operativas, configurar recursos, reservas y bloqueos en Directus. Implementar motor central, API y calendario accesible. | Probar solapamientos, concurrencia desde administración y servidor, expiraciones, cambios horarios y fallos del CMS. Ningún caso ambiguo aparece como disponible. |
| 4.1 · Gestión manual | Publicar jornadas completas configurables. | Solo las confirmaciones y bloqueos retiran disponibilidad. |
| 4.2 · Salones | Destacar Josefina y Vicente en portada, catálogo y fichas con medidas, capacidades, características, galería y comparación. | Conservar enlaces, omitir datos desconocidos, comprobar galería móvil y llevar la preferencia a la consulta sin modificar la ocupación. |
| 5 · Solicitudes de cotización | Implementar los cinco pasos, registro, consentimiento, referencia, prevención de duplicados, notificación y enlace de WhatsApp. | Probar el recorrido desde servicio y calendario. Un reintento no duplica la solicitud, un fallo de correo no la pierde y ninguna solicitud bloquea fechas. |
| 6 · Validación del MVP | Revisar contenido, privacidad, analítica, accesibilidad, rendimiento y seguridad. Preparar infraestructura, guía administrativa y restauración. | Cumplir la sección 29, ensayar restauración en un entorno aislado y documentar la puesta en producción. Desplegar solo con autorización explícita. |
| 7 · Evolución posterior | Priorizar por separado las funciones de la sección 25 según necesidades reales. | Cada ampliación tendrá alcance, dependencias y pruebas propios antes de desarrollarse. |

Mientras el calendario y el formulario estén pendientes, dirigir las consultas al WhatsApp comercial con textos que indiquen contacto manual. Ocultar accesos sin destino válido. Nunca simular disponibilidad, registro de solicitudes ni confirmaciones.

## 1. Rol y objetivo

Actúa como un arquitecto de software senior, desarrollador full stack experto en Astro, TypeScript, Directus, PostgreSQL, Tailwind CSS, UX/UI, SEO técnico y seguridad web.

Necesito diseñar e implementar una plataforma web profesional para Complejo Don Roberto, un centro de eventos ubicado en Linares, Región del Maule, Chile.

El proyecto debe tener dos objetivos principales:

- Construir una web comercial moderna, atractiva, rápida y optimizada para posicionamiento orgánico en Google.
- Implementar un sistema administrativo para gestionar contenido, disponibilidad, reservas y solicitudes de cotización.

No quiero una landing page genérica. Quiero una plataforma profesional, escalable, mantenible y preparada para incorporar nuevas funcionalidades en el futuro.

El sistema debe poder reutilizarse posteriormente para otros centros de eventos, pero inicialmente será exclusivo para Complejo Don Roberto. No implementar arquitectura multiempresa ni microservicios en esta etapa.

## 2. Contexto del negocio

Complejo Don Roberto es un centro de eventos familiar y corporativo ubicado en el kilómetro 7, camino a Yerbas Buenas, Linares, Región del Maule, Chile.

Información comercial:

- Nombre: Complejo Don Roberto.
- Instagram: https://www.instagram.com/complejodonroberto/
- WhatsApp comercial: +56 9 6589 5557.
- Dominio propuesto: complejodonroberto.cl.
- Idioma principal: español de Chile.
- Zona horaria: America/Santiago.
- Moneda administrativa: CLP.

El complejo cuenta con las siguientes instalaciones y características, según sus publicaciones comerciales:

- Más de tres hectáreas de áreas verdes.
- Dos piscinas cercadas para adultos y niños.
- Salón Josefina.
- Salón Vicente.
- Parrillas y quinchos.
- Cancha de fútbol.
- Juegos infantiles.
- Espacios para instalar juegos inflables.
- Mesas, sillas y banquetas.
- Amplios estacionamientos, aproximadamente 150.
- Espacios para actividades al aire libre.
- Un dinosaurio de gran tamaño que forma parte de la identidad del complejo.
- Modalidad de arriendo exclusivo.
- Modalidad de arriendo compartido.
- Jornadas completas, habitualmente de 09:00 a 21:00.
- Cobro por jornada en lugar de cobro individual, según modalidad.

Todos estos datos deben poder administrarse y modificarse. No asumir que todos los servicios incluyen las mismas instalaciones, horarios o condiciones.

Los aforos, reglas de uso compartido, horarios definitivos y condiciones comerciales deben quedar pendientes de confirmación por parte del administrador.

## 3. Servicios principales

La plataforma debe permitir presentar individualmente los siguientes servicios:

1. Paseos de curso.
2. Matrimonios.
3. Cumpleaños infantiles.
4. Cumpleaños de adultos.
5. Eventos empresariales.
6. Reuniones familiares.
7. Baby showers.
8. Revelaciones de género.
9. Celebraciones especiales.
10. Actividades recreativas.
11. Cursos de natación.
12. Eventos de temporada.

Cada servicio debe tener su propia página optimizada para SEO.

Los servicios deben administrarse desde Directus, permitiendo agregar nuevos servicios sin modificar componentes ni duplicar código.

Los cursos de natación deben tratarse como actividades de temporada. No implementar inicialmente un sistema de inscripción a clases.

## 4. Stack tecnológico obligatorio

Utilizar:

- Astro como framework principal.
- TypeScript en modo estricto.
- Tailwind CSS.
- Directus como headless CMS y panel administrativo.
- PostgreSQL como base de datos.
- SDK oficial de Directus.
- Adaptador oficial de Node.js para Astro.
- pnpm como gestor de paquetes.
- Docker y Docker Compose.
- Nginx como proxy inverso en producción.
- Certbot para certificados SSL.
- GitHub para control de versiones.
- Zod para validación de datos.
- Vitest para pruebas unitarias.
- Playwright para pruebas end-to-end.

Configurar la integración oficial `@astrojs/react` desde el inicio. Mantener Astro como opción predeterminada para la web comercial. Usar islas React para el calendario, el cotizador, filtros o formularios cuando requieran estado complejo. Elegir la hidratación según la interacción y diferir la carga cuando corresponda. Evitar dependencias pesadas y la hidratación de secciones informativas.

No incorporar Angular, NestJS ni Next.js.

Utilizar versiones estables y compatibles. Consultar la documentación oficial antes de implementar configuraciones que dependan de versiones específicas.

Fijar versiones de dependencias y de imágenes Docker. No utilizar tags latest en producción.

## 5. Principios de arquitectura

Separar claramente:

- Presentación.
- Componentes reutilizables.
- Lógica de negocio.
- Acceso a Directus.
- Validaciones.
- Gestión de disponibilidad.
- Configuración.
- Tipos de dominio.
- Infraestructura.

Aplicar principios SOLID, DRY, KISS y separación de responsabilidades, evitando sobreingeniería.

Renderizar el contenido administrable mediante Astro SSR con caché configurable desde la primera entrega. Reservar la generación estática para recursos o páginas que no dependan de cambios editoriales.

Las páginas comerciales deben entregar HTML indexable y no depender de JavaScript para mostrar su contenido principal.

El calendario y las solicitudes de cotización deben consumir endpoints dinámicos de Astro.

Los tokens privados de Directus deben utilizarse exclusivamente desde el servidor.

No exponer directamente al navegador colecciones administrativas que contengan información privada.

Directus debe ser la fuente principal de verdad para contenido, reservas y disponibilidad.

No duplicar información entre sistemas sin una justificación técnica.

## 6. Estructura del repositorio

```text
src/
├── components/
│   ├── astro/
│   ├── react/
│   ├── layout/
│   ├── sections/
│   └── ui/
├── features/
│   ├── content/
│   ├── services/
│   ├── facilities/
│   ├── availability/
│   ├── bookings/
│   └── quotations/
├── layouts/
├── lib/
│   ├── directus/
│   ├── cache/
│   ├── seo/
│   └── validation/
├── pages/
│   └── api/
├── styles/
├── types/
└── utils/
```

Adaptar esta estructura según las convenciones de Astro y las necesidades reales del proyecto.

No crear archivos vacíos ni abstracciones innecesarias únicamente para cumplir con la estructura.

Separar claramente:

- Presentación.
- Acceso a datos.
- Validaciones.
- Lógica de negocio.
- Integraciones externas.
- Componentes interactivos.

La lógica de negocio no debe depender directamente de componentes Astro o React.

En la raíz incluir también public/, infrastructure/ con directus/{extensions,snapshots,migrations}, nginx/ y scripts/, tests/ con unit/, integration/ y e2e/, docs/, docker-compose.yml, Dockerfile, .env.example, .gitignore y astro.config.mjs. Mantener repositorios y servicios junto a su funcionalidad y compartir únicamente las utilidades comunes.

## 7. Identidad visual y diseño UX/UI

Crear una identidad visual moderna, campestre, elegante y familiar.

Evitar que la web parezca una plantilla genérica de WordPress o una interfaz administrativa.

La web debe transmitir:

- Naturaleza.
- Exclusividad.
- Tranquilidad.
- Diversión.
- Confianza.
- Cercanía.
- Profesionalismo.

### Dirección visual pendiente de definición

Buscar una imagen entretenida y a la vez formal. La captura de Instagram aportada combina áreas verdes, agua azul, reuniones familiares, celebraciones y actividades al aire libre. Usarla como referencia del ambiente del lugar. Reservar las fotografías originales para la web y evitar trasladar los afiches promocionales o sus precios al sitio.

En la etapa de diseño comparar dos propuestas sobre una misma portada móvil y una tarjeta de servicio. Probar cómo se percibe cada una en un paseo de curso y en un evento empresarial. Evaluar legibilidad, contraste, personalidad y convivencia con el logo. Documentar la elección antes de fijar los colores y las fuentes.

Paleta original de referencia, abierta a cambios:

- Verde bosque: #233D25.
- Verde oliva: #82934A.
- Crema: #F6F2E7.
- Dorado: #C4A36B.
- Blanco: #FFFFFF.
- Texto principal: #1F2937.

Definir design tokens para colores, tipografías, espacios, sombras, bordes y estados interactivos.

Evaluar Playfair Display o Cormorant Garamond para títulos, e Inter o Manrope para textos.

Preferir fuentes alojadas localmente, optimizadas y con licencias adecuadas.

El diseño debe incluir:

- Fotografías grandes y protagonistas.
- Espacios en blanco.
- Tipografía elegante y legible.
- Botones claros.
- Animaciones suaves y discretas.
- Transiciones modernas.
- Tarjetas de servicios con fotografías.
- Iconografía consistente.
- Navegación intuitiva.
- Diseño mobile-first.
- Excelente experiencia en teléfonos móviles.

Evitar exceso de degradados, sombras, animaciones, efectos glassmorphism y componentes visuales innecesarios.

Utilizar fotografías reales del complejo cuando estén disponibles.

Si todavía no existen fotografías originales en el repositorio, crear placeholders claramente identificados y documentar qué imágenes deben reemplazarse.

No utilizar fotografías de otros centros de eventos como si pertenecieran a Complejo Don Roberto.

No utilizar capturas completas de Instagram como imágenes principales de la web.

## 8. Página de inicio

Diseñar una página de inicio de alto impacto comercial.

### Header

Incluir:

- Logo.
- Inicio.
- Servicios.
- Instalaciones.
- Galería.
- Disponibilidad.
- Contacto.
- Botón destacado: Cotiza tu evento.

Implementar menú responsive y navegación accesible.

### Hero principal

Utilizar una fotografía panorámica o video con tomas reales del complejo.

Texto referencial:

Grandes momentos merecen un gran lugar.

Celebra, comparte y disfruta en un entorno natural único en Linares, con piscinas, amplias áreas verdes y espacios para todo tipo de eventos.

Botones:

- Ver disponibilidad.
- Conoce nuestras instalaciones.

Incorporar un video optimizado cuando exista material real. Utilizar una imagen poster y respetar las preferencias de movimiento reducido.

### Indicadores destacados

Mostrar características configurables:

- Más de 3 hectáreas de áreas verdes.
- 2 piscinas.
- Amplios estacionamientos.
- Jornadas completas.
- Espacios exclusivos.

### Servicios

Mostrar tarjetas visuales para los principales tipos de eventos.

Cada tarjeta debe incluir:

- Fotografía.
- Nombre.
- Descripción breve.
- Enlace a página individual.
- Llamado a cotizar.

### Instalaciones

Mostrar:

- Piscinas.
- Salón Josefina.
- Salón Vicente.
- Áreas verdes.
- Parrillas y quinchos.
- Cancha de fútbol.
- Juegos infantiles.
- Dinosaurio.

### Sección de disponibilidad

Incorporar un acceso destacado al calendario.

Texto sugerido:

¿Ya tienes una fecha en mente?

Consulta nuestra disponibilidad y comienza a planificar tu próxima celebración.

### Galería

Incluir fotografías y videos de instalaciones y eventos reales.

### Comodidades de portada

Presentar los doce beneficios iniciales de amenities con título, descripción e icono Lucide en una cuadrícula de dos, tres o cuatro columnas, según el ancho. La sección reemplaza las tarjetas de instalaciones de la portada y enlaza al catálogo. Mantener separados los tipos de evento, las fichas de instalaciones y las comodidades. Omitir los bloques sin contenido publicado.

### Testimonios

Mostrar opiniones reales, administrables desde Directus.

No inventar testimonios, puntuaciones ni reseñas.

### Preguntas frecuentes

Mostrar las principales preguntas comerciales.

### Ubicación y contacto

Incluir dirección, teléfono, WhatsApp, redes sociales y enlace a Google Maps.

No inventar coordenadas ni ubicación exacta.

### Footer

Incluir información comercial, navegación, contacto, redes sociales, política de privacidad y derechos reservados.

## 9. Páginas individuales de servicios

Implementar rutas dinámicas utilizando el slug administrado desde Directus.

Ejemplos:

```text
/servicios/paseos-de-curso
/servicios/matrimonios
/servicios/cumpleanos-infantiles
/servicios/cumpleanos-adultos
/servicios/eventos-empresariales
/servicios/eventos-familiares
/servicios/baby-shower
/servicios/revelacion-de-genero
/servicios/cursos-de-natacion
```

Cada página debe incluir:

- Hero personalizado.
- Título H1 único.
- Descripción comercial.
- Beneficios.
- Instalaciones disponibles.
- Características del servicio.
- Galería.
- Preguntas frecuentes relacionadas.
- Servicios relacionados.
- Botón para consultar disponibilidad.
- Botón para cotizar el evento.
- Metadatos SEO independientes.
- Breadcrumbs.

Al iniciar una cotización desde una página de servicio, el formulario debe reconocer automáticamente el servicio seleccionado.

No mostrar precios.

No utilizar textos genéricos repetidos entre todas las páginas. Crear contenido específico y útil para cada tipo de evento.

## 10. Páginas de instalaciones

Implementar páginas individuales para las instalaciones principales.

Ejemplos:

```text
/instalaciones
/instalaciones/piscinas
/instalaciones/salon-josefina
/instalaciones/salon-vicente
/instalaciones/areas-verdes
/instalaciones/quinchos-y-parrillas
```

Cada instalación debe poder incluir:

- Nombre.
- Descripción.
- Fotografías.
- Videos.
- Características.
- Servicios relacionados.
- Condiciones de uso.
- Capacidad, únicamente cuando esté confirmada.
- Disponibilidad, cuando corresponda.
- CTA de cotización.

Diferenciar las instalaciones comerciales de los recursos reservables. No todas las instalaciones necesariamente se reservan de manera independiente.

## 11. Calendario público de disponibilidad

Esta es una funcionalidad prioritaria.

Implementar una página:

```text
/disponibilidad
```

El calendario debe permitir:

- Navegar entre meses.
- Consultar fechas futuras.
- Seleccionar una fecha.
- Consultar por tipo de evento.
- Filtrar por modalidad de arriendo cuando esté habilitada.
- Filtrar por espacio reservable.
- Mostrar y permitir seleccionar únicamente fechas disponibles que el administrador haya habilitado.
- Iniciar una consulta manual desde una fecha seleccionada.

El administrador registra y confirma las reservas manualmente en Directus. Una consulta no compromete recursos. La instalación local habilita los días futuros completos para consultar por el complejo completo en modalidad exclusiva. No establece horas comerciales. Solo las reservas confirmadas y los bloqueos retiran fechas. Las pendientes no afectan la disponibilidad. La API pública omite datos de reservas y motivos. Los días sin disponibilidad publicada quedan neutros, sin etiquetas de estado ni motivo. Indicar las opciones disponibles con verde, subrayado y nombre accesible.

El calendario debe ser cómodo de utilizar desde dispositivos móviles.

Mostrar estados de carga, errores, ausencia de información y reintentos.

Si Directus no está disponible, no mostrar todas las fechas como disponibles. Mostrar un mensaje indicando que no se pudo consultar la disponibilidad e invitar a contactar por WhatsApp.

Las fechas disponibles deben obtenerse dinámicamente desde la API.

No almacenar fechas ocupadas directamente en el código del frontend.

No utilizar un calendario ficticio en producción.

No exponer nombres de clientes, información de reservas, montos, teléfonos ni notas administrativas.

Una fecha disponible no representa una reserva confirmada.

Mostrar un aviso indicando que la disponibilidad está sujeta a confirmación por parte del complejo.

## 12. Reglas de disponibilidad y reservas

El sistema debe soportar:

- Reservas del complejo completo.
- Reservas de espacios individuales.
- Modalidades exclusivas.
- Modalidades compartidas.
- Bloqueos administrativos.
- Pre-reservas temporales.
- Reservas confirmadas.
- Cancelaciones.
- Horarios especiales.
- Fechas deshabilitadas.
- Mantenciones.

Una reserva exclusiva debe bloquear todos los recursos incompatibles.

Una reserva de un espacio individual debe bloquear ese recurso y aquellos que resulten incompatibles según las reglas configuradas.

Dos eventos compartidos solo podrán coexistir cuando exista una regla explícita que lo permita.

No asumir que los salones pueden arrendarse simultáneamente.

No asumir capacidades ni compatibilidades que no estén confirmadas por el negocio.

Mientras las reglas comerciales no estén definidas, utilizar un comportamiento conservador y omitir los casos ambiguos en el calendario público.

Implementar una función centralizada para determinar disponibilidad, reutilizable por todos los canales.

Considerar:

- Fecha de inicio y término.
- Solapamiento de intervalos.
- Zona horaria America/Santiago.
- Reservas activas.
- Pendientes sin efecto en la disponibilidad, incluso con seguimiento vigente.
- Bloqueos administrativos.
- Recursos involucrados.
- Compatibilidad entre modalidades.

Utilizar intervalos de tiempo consistentes, preferentemente semiabiertos, para evitar falsos conflictos en horarios consecutivos.

La validación definitiva de reservas debe ejecutarse del lado del servidor.

Garantizar integridad ante solicitudes concurrentes utilizando mecanismos transaccionales y restricciones apropiadas en PostgreSQL.

Evaluar restricciones de exclusión para recursos exclusivos y mecanismos de bloqueo transaccional para reglas más complejas.

Asegurar que las operaciones realizadas desde Directus también respeten estas restricciones.

No depender únicamente de validaciones visuales, consultas previas o Directus Flows para prevenir reservas duplicadas.

Documentar las reglas de negocio y agregar pruebas automatizadas.

## 13. Cotizador de eventos sin precios públicos

Implementar una página:

```text
/cotizar
```

Crear un formulario moderno, intuitivo y dividido en pasos.

El objetivo es recopilar información comercial suficiente para que el administrador pueda preparar una cotización personalizada.

IMPORTANTE:

- No mostrar precios.
- No mostrar valores estimados.
- No calcular costos públicamente.
- No solicitar pagos.
- No confirmar reservas automáticamente.
- No exponer tarifas internas mediante APIs públicas, HTML, JavaScript ni metadatos.
- No utilizar precios históricos de publicaciones como tarifas vigentes.

### Paso 1: Tipo de evento

Permitir seleccionar:

- Paseo de curso.
- Matrimonio.
- Cumpleaños.
- Evento empresarial.
- Reunión familiar.
- Baby shower.
- Otro evento.

Obtener las opciones desde Directus.

### Paso 2: Fecha y disponibilidad

Permitir:

- Seleccionar una fecha.
- Consultar disponibilidad.
- Indicar una fecha alternativa opcional.
- Indicar que todavía no tiene una fecha definida.

Si el cliente llega desde el calendario, precargar la fecha.

Si una fecha dejó de estar disponible, informar al usuario y permitir seleccionar otra fecha o solicitar alternativas.

### Paso 3: Características del evento

Solicitar:

- Cantidad estimada de adultos.
- Cantidad estimada de niños.
- Modalidad preferida: exclusivo, compartido o por definir.
- Horario aproximado.
- Espacio de interés, si corresponde.
- Servicios o instalaciones de interés.
- Observaciones adicionales.

Para paseos de curso, permitir indicar opcionalmente:

- Nombre del establecimiento.
- Curso.

No recopilar nombres ni información personal de menores.

### Paso 4: Datos de contacto

Solicitar:

- Nombre.
- Teléfono.
- Correo electrónico opcional.
- Medio de contacto preferido.
- Consentimiento informado para tratar los datos y responder la solicitud.

No solicitar información innecesaria.

### Paso 5: Resumen

Mostrar:

- Tipo de evento.
- Fecha.
- Cantidad de invitados.
- Modalidad.
- Instalaciones de interés.
- Datos de contacto.
- Observaciones.

No mostrar ningún valor monetario.

Botón principal:

Solicitar cotización.

### Confirmación

Registrar la solicitud en Directus.

Generar un identificador de seguimiento no predecible.

Mostrar un mensaje similar a:

¡Gracias por tu interés en Complejo Don Roberto!

Hemos recibido tu solicitud. Nuestro equipo se pondrá en contacto contigo para entregarte una cotización personalizada y ayudarte a organizar tu evento.

Mostrar una opción adicional para continuar la conversación por WhatsApp.

El enlace de WhatsApp debe incluir un mensaje preformateado con el identificador de solicitud, tipo de evento y fecha.

No incluir información sensible ni datos innecesarios en parámetros de URL.

No crear automáticamente una reserva ni bloquear fechas cuando se envíe una solicitud de cotización.

Implementar validaciones tanto en frontend como en backend.

Prevenir envíos duplicados.

Implementar mecanismos antispam, rate limiting y honeypot. Evaluar CAPTCHA únicamente si es necesario.

## 14. Directus como panel administrativo

Directus debe permitir que el administrador gestione el negocio sin modificar código.

Configurar una experiencia administrativa en español, con nombres de colecciones y campos comprensibles.

Organizar las colecciones por módulos:

### Gestión comercial

- Solicitudes de cotización.
- Clientes.
- Reservas.
- Bloqueos.
- Espacios reservables.
- Modalidades de arriendo.

### Gestión de contenido

- Servicios.
- Instalaciones.
- Galería.
- Promociones.
- Testimonios.
- Preguntas frecuentes.
- Blog.

### Configuración

- Información del complejo.
- Redes sociales.
- Horarios.
- SEO.
- Reglas de disponibilidad.

Configurar vistas de calendario para reservas cuando la versión de Directus lo permita.

Configurar vistas de tabla, filtros y estados visuales.

Crear vistas guardadas para:

- Reservas del mes.
- Próximos eventos.
- Solicitudes pendientes.
- Cotizaciones enviadas.
- Reservas confirmadas.
- Reservas pendientes de confirmación.

El administrador debe poder gestionar el sistema desde un computador y, dentro de las capacidades de Directus, desde un dispositivo móvil.

No desarrollar un panel administrativo personalizado en la primera etapa.

Si Directus resulta insuficiente para alguna operación crítica, documentar la limitación y evaluar una extensión específica antes de incorporar otro framework.

### Configuración administrativa

Configurar Directus para que sea fácil de utilizar por personas sin conocimientos técnicos.

Implementar:

- Etiquetas de campos en español.
- Descripciones de campos.
- Agrupación por secciones.
- Interfaces apropiadas para imágenes y videos.
- Campos enriquecidos para descripciones.
- Interruptores de visibilidad.
- Ordenamiento de registros.
- Validaciones.
- Permisos.
- Estados de publicación.
- Vistas administrativas organizadas.

Crear un rol de editor de contenido que no pueda modificar el esquema, usuarios, permisos ni configuración técnica del sistema.

## 15. Modelo de datos

Diseñar un modelo relacional normalizado en PostgreSQL y Directus.

En la primera entrega crear site_settings, home_page, navigation, services, facilities, highlights, gallery_items, testimonials, faqs y promotions. Aplicar estado editorial, orden, visibilidad, relaciones y fechas de auditoría cuando corresponda. Guardar en home_page los encabezados y controles de sección. Obtener las tarjetas y listas desde sus colecciones, sin copiar registros. Astro controla la composición visual. Evitar un constructor genérico o la edición arbitraria de HTML y CSS.

### navigation y highlights

Para navegación definir etiqueta, destino, ubicación, orden y visibilidad. Para destacados definir texto, icono opcional de catálogo, orden y visibilidad. Validar destinos y ocultar contenido sin publicar.

### home_page — Singleton

Organizar los campos mediante grupos dentro de Directus.

Grupo Hero:

- hero_enabled
- hero_eyebrow
- hero_title
- hero_description
- hero_image
- hero_mobile_image
- hero_video
- hero_video_poster
- hero_primary_cta_label
- hero_primary_cta_url
- hero_secondary_cta_label
- hero_secondary_cta_url

Grupo presentación:

- introduction_enabled
- introduction_title
- introduction_description
- introduction_image

Grupo servicios:

- services_enabled
- services_title
- services_description
- services_cta_label

Grupo instalaciones:

- facilities_enabled
- facilities_title
- facilities_description
- facilities_cta_label

Grupo características destacadas:

- highlights_enabled
- highlights_title

Grupo disponibilidad:

- availability_enabled
- availability_title
- availability_description
- availability_image
- availability_cta_label

Grupo galería:

- gallery_enabled
- gallery_title
- gallery_description
- gallery_cta_label

Grupo promociones:

- promotions_enabled
- promotions_title
- promotions_description

Grupo testimonios:

- testimonials_enabled
- testimonials_title
- testimonials_description

Grupo preguntas frecuentes:

- faqs_enabled
- faqs_title
- faqs_description

Grupo contacto:

- contact_enabled
- contact_title
- contact_description
- contact_cta_label

Grupo SEO:

- seo_title
- seo_description
- og_title
- og_description
- og_image

Evaluar la agrupación de campos y relaciones para mantener una experiencia administrativa sencilla.

### site_settings

Colección singleton:

- business_name
- logo
- favicon
- description
- phone
- whatsapp
- email
- address
- city
- region
- country
- timezone
- google_maps_url
- instagram_url
- facebook_url
- default_seo_title
- default_seo_description
- default_og_image
- business_hours
- booking_notice
- privacy_policy
- alternate_logo
- footer_text

### services

- id
- status
- sort
- name
- slug
- short_description
- description
- hero_image
- gallery
- benefits
- facilities
- FAQs
- featured
- seasonal
- seo_title
- seo_description
- og_image

### facilities

- id
- status
- name
- slug
- short_description
- description
- images
- features
- confirmed_capacity
- related_services
- featured
- seo_title
- seo_description

### resources

Representa recursos realmente reservables.

- id
- name
- slug
- description
- facility_id
- active
- capacity
- sort

### rental_modes

- id
- name
- slug
- description
- active
- requires_confirmation

### resource_compatibility_rules

- id
- resource_id
- related_resource_id
- rental_mode_id
- compatibility_type
- active
- notes

Evaluar el modelo definitivo de compatibilidad según las reglas comerciales confirmadas.

### customers

- id
- full_name
- phone
- email
- preferred_contact_method
- internal_notes
- created_at
- updated_at

### inquiries

- id
- reference_code
- status
- customer_id
- service_id
- preferred_date
- alternative_date
- flexible_date
- adult_count
- child_count
- rental_mode_id
- preferred_resource_id
- preferred_schedule
- requested_facilities
- school_name
- school_grade
- comments
- privacy_consent
- privacy_consent_at
- privacy_policy_version
- source
- utm_source
- utm_medium
- utm_campaign
- assigned_to
- internal_notes
- created_at
- updated_at

Estados de solicitudes:

- new
- contacted
- in_review
- quoted
- accepted
- rejected
- converted
- archived

Mostrar etiquetas en español en Directus.

### bookings

- id
- reference_code
- customer_id
- inquiry_id
- service_id
- rental_mode_id
- start_at
- end_at
- status
- exclusive
- adult_count
- child_count
- hold_expires_at
- internal_notes
- created_at
- updated_at

Estados:

- draft
- pending
- confirmed
- completed
- cancelled
- expired
- blocked

Definir explícitamente cuáles estados bloquean disponibilidad.

### booking_resources

- id
- booking_id
- resource_id

Utilizar esta relación para determinar los recursos comprometidos por cada reserva.

### availability_rules

- id
- resource_id
- day_of_week
- start_time
- end_time
- valid_from
- valid_until
- enabled
- notes

### promotions

- id
- status
- title
- slug
- description
- image
- start_date
- end_date
- related_service
- featured
- call_to_action

Las promociones públicas no deben mostrar precios ni valores monetarios inicialmente.

### gallery_items

- id
- status
- title
- description
- media_type
- file
- thumbnail
- alt_text
- category
- service_id
- facility_id
- featured
- sort

### testimonials

- id
- status
- author_name
- content
- rating
- source
- source_url
- event_type
- featured

Publicar únicamente testimonios reales y autorizados.

### faqs

- id
- status
- question
- answer
- service_id
- category
- sort

### blog_posts

- id
- status
- title
- slug
- excerpt
- content
- cover_image
- author
- published_at
- updated_at
- seo_title
- seo_description
- og_image

Adaptar el modelo cuando sea necesario para garantizar integridad, evitar redundancia y aprovechar las relaciones de Directus.

No crear todavía módulos de pagos, facturación ni tarifas complejas.

Preparar el dominio para incorporar posteriormente precios internos, abonos y garantías, sin implementar funcionalidades que no forman parte del MVP.

## 16. Integración Astro y Directus

Crear una capa centralizada de acceso a Directus.

Separar:

- Cliente SDK.
- Tipos de datos.
- Repositorios.
- Transformación de respuestas.
- Servicios de dominio.
- Manejo de errores.

Utilizar consultas eficientes solicitando únicamente los campos necesarios.

No realizar consultas innecesarias ni exponer registros completos.

Implementar manejo de:

- Timeouts.
- Errores de conexión.
- Respuestas inválidas.
- Colecciones vacías.
- Contenido no publicado.
- Imágenes faltantes.

### Estrategia de renderizado

Priorizar SSR para las páginas administradas desde Directus, entregando HTML completo e indexable.

Implementar una estrategia de caché configurable para contenido comercial.

Objetivos:

- No requerir un nuevo despliegue para modificar textos o fotografías.
- No requerir recompilar Astro para publicar contenido.
- Evitar consultas excesivas a Directus.
- Mantener excelente rendimiento.
- Reflejar cambios de contenido en un plazo breve.

Evaluar inicialmente una duración de caché entre 60 y 300 segundos.

Documentar el mecanismo de invalidación de caché.

La disponibilidad y las cotizaciones deben utilizar una estrategia independiente.

Si Directus falla temporalmente, gestionar el error de manera controlada y utilizar contenido previamente cacheado cuando sea seguro y esté disponible.

No inventar disponibilidad ni contenido comercial ante errores.

### Gestión de imágenes y videos

Utilizar Directus Files como gestor centralizado de archivos multimedia.

Implementar un componente reutilizable para consumir imágenes de Directus.

Considerar:

- Transformaciones de imágenes.
- Diferentes resoluciones.
- WebP o AVIF cuando sean compatibles.
- srcset.
- sizes.
- Lazy loading.
- Dimensiones explícitas.
- Textos alternativos.
- Imagen de respaldo.
- Fotografías específicas para mobile.
- Optimización de imágenes de portada.

Definir presets de transformación para:

- Hero desktop.
- Hero mobile.
- Tarjetas de servicios.
- Tarjetas de instalaciones.
- Galería.
- Miniaturas.
- Open Graph.

No permitir acceso público a archivos privados.

Los archivos publicados deben poder cargarse mediante URLs autorizadas sin exponer tokens administrativos.

Para videos, utilizar formatos optimizados, imagen poster y evitar cargas innecesarias.

Si todavía no existen fotografías reales, utilizar placeholders claramente identificados en desarrollo.

No publicar imágenes ficticias como fotografías reales del complejo.

## 17. Endpoints públicos

Implementar endpoints equivalentes a:

```http
GET /api/availability?month=2027-01
GET /api/availability?month=2027-01&resource=salon-josefina
GET /api/availability?month=2027-01&mode=exclusive
POST /api/inquiries
```

Ejemplo de respuesta de disponibilidad:

```json
{
  "month": "2027-01",
  "timezone": "America/Santiago",
  "days": ["2027-01-15"],
  "resources": [],
  "modes": []
}
```

La lista days solo contiene fechas habilitadas en formato YYYY-MM-DD. Las opciones de filtro solo proporcionan nombre e identificador de ruta. POST /api/inquiries se implementa en la etapa 5.

La API de cotizaciones debe validar la solicitud, registrar los datos y devolver únicamente información pública necesaria.

Ejemplo:

```json
{
  "success": true,
  "reference": "CDR-X8F2K7M9",
  "message": "Solicitud recibida correctamente"
}
```

No devolver el objeto completo almacenado en Directus.

Implementar códigos HTTP adecuados y un formato consistente de errores.

Validar parámetros, limitar rangos de consulta y prevenir abuso de los endpoints.

No incluir endpoints de administración públicos.

## 18. Seguridad

Implementar seguridad desde el inicio.

Requisitos:

- Variables de entorno.
- Tokens privados exclusivos del servidor.
- Permisos mínimos necesarios en Directus.
- Rol administrador.
- Rol gestor de eventos.
- Rol editor de contenido.
- Cuentas de servicio independientes cuando corresponda.
- Validación de datos con Zod.
- Sanitización de contenido enriquecido.
- Protección contra XSS.
- Protección contra inyecciones.
- Rate limiting.
- Prevención de spam.
- CORS restringido.
- Headers de seguridad.
- Content Security Policy.
- HTTPS en producción.
- Logs sin datos personales innecesarios.
- Backups de PostgreSQL.
- Backups de archivos de Directus.
- Gestión segura de credenciales.

No habilitar acceso público general a las colecciones de Directus.

Permitir únicamente el acceso necesario a contenido y archivos expresamente publicados.

Los archivos privados deben permanecer protegidos.

No almacenar secretos en GitHub.

No incluir credenciales reales en archivos de ejemplo.

Definir políticas de retención y eliminación de datos personales.

Incluir una política de privacidad revisable por el responsable del negocio.

## 19. SEO técnico y posicionamiento local

### SEO administrable

Permitir modificar desde Directus:

- Meta title.
- Meta description.
- Slug de páginas.
- Imagen Open Graph.
- Títulos comerciales.
- Descripciones.
- Textos alternativos de imágenes.

Astro debe encargarse automáticamente de:

- Canonical URLs.
- Sitemap.
- Robots.txt.
- Datos estructurados.
- Breadcrumbs.
- Renderizado semántico.
- Metadatos de respaldo.
- Exclusión de contenido no publicado.

Si se modifica el slug de una página publicada, implementar o documentar un mecanismo de redirecciones 301 para evitar perder posicionamiento.

El SEO es una prioridad del proyecto, no una tarea posterior.

Posicionar el negocio para búsquedas relacionadas con:

- Centro de eventos en Linares.
- Centros de eventos en la Región del Maule.
- Paseos de curso en Linares.
- Paseos de curso con piscina.
- Arriendo de centro de eventos.
- Matrimonios en Linares.
- Cumpleaños infantiles en Linares.
- Eventos empresariales en Linares.
- Arriendo de parcela para eventos.
- Centro de eventos con piscina.
- Salones para eventos en Linares.

Estas palabras clave son hipótesis iniciales y deberán validarse posteriormente.

Implementar:

- HTML semántico.
- H1 único por página.
- Jerarquía correcta de encabezados.
- Title y meta description únicos.
- Canonical URLs.
- Sitemap XML.
- Robots.txt.
- Open Graph.
- Twitter Cards.
- Breadcrumbs.
- Enlaces internos.
- URLs amigables.
- Páginas 404 personalizadas.
- Redirecciones permanentes cuando corresponda.
- Optimización de imágenes.
- Atributos alt descriptivos.
- Lazy loading para contenido no prioritario.
- Optimización de fuentes.
- Core Web Vitals.
- SEO local.
- Datos estructurados JSON-LD.

Evaluar los tipos de Schema.org:

- LocalBusiness.
- Organization.
- Place.
- Service.
- BreadcrumbList.
- WebSite.
- ImageObject.
- Article.

Utilizar Event únicamente para eventos reales y publicados que correspondan a ese tipo de datos estructurados.

No utilizar Offer con precios inventados.

No agregar AggregateRating ni reseñas estructuradas de manera incompatible con las políticas de Google.

No inventar información comercial, coordenadas, horarios ni puntuaciones.

Preparar integración con:

- Google Search Console.
- Google Analytics 4.
- Google Business Profile.

Configurar analítica respetando las preferencias de privacidad y consentimiento cuando corresponda.

Medir eventos como:

- view_service
- view_facility
- view_availability
- select_event_date
- start_quotation
- submit_quotation
- click_whatsapp
- click_phone
- click_directions

No enviar nombres, correos ni teléfonos a herramientas de analítica.

Crear un componente SEO reutilizable y evitar duplicación de lógica.

## 20. Estrategia de contenido

Preparar contenido inicial profesional, cercano y orientado a clientes chilenos.

Evitar textos exagerados, repetitivos o que parezcan generados automáticamente.

No utilizar keyword stuffing.

Priorizar contenido que responda preguntas reales de los clientes.

Preparar artículos iniciales en estado borrador:

- Cómo organizar un paseo de curso en Linares.
- Qué considerar al elegir un centro de eventos.
- Ideas para cumpleaños infantiles al aire libre.
- Cómo organizar un matrimonio campestre en el Maule.
- Qué llevar a un paseo de curso con piscina.
- Cómo planificar una celebración familiar.

No publicar automáticamente contenido que requiera revisión comercial.

## 21. Rendimiento y accesibilidad

Priorizar una experiencia rápida en dispositivos móviles.

Objetivos orientativos de Lighthouse en producción:

- Performance: 90 o superior.
- SEO: 95 o superior.
- Accessibility: 95 o superior.
- Best Practices: 95 o superior.

Estos valores son objetivos, no garantías.

Optimizar:

- LCP.
- CLS.
- INP.
- Peso de imágenes.
- Tamaño de JavaScript.
- Carga de fuentes.
- Videos.
- Solicitudes HTTP.

Aplicar buenas prácticas WCAG 2.2 AA.

Asegurar:

- Navegación por teclado.
- Focus visible.
- Contraste adecuado.
- Formularios accesibles.
- Mensajes de error comprensibles.
- Etiquetas asociadas a inputs.
- Calendario accesible.
- Compatibilidad con lectores de pantalla.
- Respeto a prefers-reduced-motion.

No cargar librerías completas para funcionalidades pequeñas.

## 22. Infraestructura y despliegue

El proyecto se desplegará en un VPS de Hostinger con Ubuntu, Nginx y certificados SSL.

Ruta habitual:

```text
/home/repositories/centro-eventos
```

Dominio principal y alias con redirección:

```text
complejodonroberto.cl
www.complejodonroberto.cl
```

Ambos nombres están activos con HTTPS. Directus dispone del subdominio HTTPS admin.complejodonroberto.cl.

Utilizar Docker Compose para gestionar:

- Astro.
- Directus.
- PostgreSQL.

Configurar:

- Redes privadas.
- Volúmenes persistentes.
- Health checks.
- Restart policies.
- Variables de entorno.
- Imágenes con versiones fijadas.
- Dockerfile multi-stage para Astro.
- Usuario no privilegiado cuando corresponda.
- Backups.
- Procedimiento de restauración.

PostgreSQL no debe exponerse públicamente.

Nginx publica Astro. El puerto de Directus permanece en loopback y Nginx publica el panel administrativo por HTTPS.

Los puertos internos deben ser configurables para evitar conflictos con otros proyectos del VPS.

No modificar configuraciones existentes del servidor ni eliminar contenedores, volúmenes o bases de datos de otros proyectos.

No ejecutar acciones sobre producción sin autorización explícita.

Crear ejemplos de configuración Nginx y documentación de despliegue.

Evaluar el consumo de recursos antes de desplegar.

Revisar las condiciones de licencia vigentes de Directus antes de utilizarlo comercialmente.

## 23. Configuración reproducible de Directus

No quiero depender de configurar manualmente todas las colecciones en producción.

Implementar un mecanismo reproducible para:

- Crear el esquema.
- Configurar relaciones.
- Aplicar migraciones.
- Crear datos iniciales.
- Configurar permisos.
- Configurar vistas administrativas.
- Crear Flows cuando corresponda.

Utilizar snapshots oficiales de Directus cuando sean compatibles con la versión instalada.

Considerar que los snapshots de esquema no necesariamente incluyen usuarios, permisos, Flows, datos iniciales ni restricciones personalizadas de PostgreSQL.

Implementar scripts o migraciones complementarias para esos elementos.

Versionar el esquema y las migraciones en Git.

Los scripts deben ser idempotentes cuando sea posible.

No almacenar contraseñas ni tokens reales en snapshots o datos iniciales.

Separar datos de desarrollo de datos reales de producción.

## 24. Notificaciones

En el MVP, implementar un mecanismo sencillo y configurable para notificar al administrador cuando se reciba una solicitud de cotización.

Evaluar Directus Flows y correo SMTP.

Si no existe una configuración de correo válida, mantener la solicitud registrada y documentar que las notificaciones están pendientes de configurar.

El envío de notificaciones no debe provocar la pérdida de una solicitud si falla.

No implementar inicialmente:

- n8n.
- Agentes de IA.
- Envío automatizado de WhatsApp.
- Integraciones de pago.
- CRM externo.

Preparar puntos de integración para incorporar estas funcionalidades posteriormente.

## 25. Funcionalidades futuras

Documentar un roadmap para incorporar:

- Cotizaciones administrativas con precios.
- Generación de cotizaciones en PDF.
- Gestión de abonos.
- Garantías reembolsables.
- Pagos online con Mercado Pago.
- Confirmación automática de pagos.
- Recordatorios de eventos.
- Seguimiento comercial.
- Automatizaciones mediante n8n.
- WhatsApp Business Platform.
- Asistente de IA conectado a disponibilidad real.
- Portal privado de clientes.
- Dashboard comercial.
- Reportes de ocupación.
- Reportes de conversión.
- Gestión de contratos.
- Generación automática de imágenes de disponibilidad para Instagram.
- Exportación de calendario.
- Integración con Google Calendar.

El generador futuro de imágenes para redes sociales deberá utilizar la disponibilidad real de Directus y generar formatos de 1080 × 1350 y 1080 × 1920 mediante HTML, CSS y herramientas como Puppeteer.

No implementar estas funcionalidades durante el MVP.

## 26. Pruebas automatizadas

Crear pruebas unitarias para:

- Validaciones del formulario.
- Normalización de teléfonos.
- Manejo de fechas.
- Zona horaria.
- Solapamiento de reservas.
- Pre-reservas expiradas.
- Reglas de exclusividad.
- Exclusión pública de fechas no confirmadas y filtrado de disponibilidad por recurso.
- Bloqueos administrativos.

Crear pruebas de integración para:

- Consulta de disponibilidad.
- Registro de solicitudes.
- Permisos de Directus.
- Manejo de errores.
- Prevención de duplicados.
- Restricciones de reservas concurrentes.

Crear pruebas end-to-end para:

- Navegación principal.
- Consulta de servicios.
- Selección de fecha.
- Cotización completa.
- Confirmación de solicitud.
- Navegación mobile.
- Errores de disponibilidad.
- Accesibilidad básica.

Verificar explícitamente que ninguna página pública ni endpoint público exponga precios, datos de clientes o información administrativa.

## 27. Documentación obligatoria

Crear los siguientes archivos:

```text
AGENTS.md
README.md
docs/PROJECT_SPECIFICATION.md
docs/DESIGN_SYSTEM.md
docs/ARCHITECTURE.md
docs/DATABASE.md
docs/BOOKING_RULES.md
docs/DIRECTUS_SETUP.md
docs/DEPLOYMENT.md
docs/SEO_STRATEGY.md
docs/SECURITY.md
docs/ROADMAP.md
docs/IMPLEMENTATION_STATUS.md
docs/ADMIN_GUIDE.md
```

AGENTS.md debe contener instrucciones permanentes para agentes de desarrollo:

- Arquitectura.
- Convenciones.
- Stack.
- Restricciones.
- Estándares de código.
- Estrategia de pruebas.
- Reglas comerciales.
- Manejo de secretos.
- Restricción de precios públicos.
- Comandos de desarrollo.
- Criterios de aceptación.
- Procedimiento para actualizar documentación.

IMPLEMENTATION_STATUS.md debe registrar:

- Fases completadas.
- Tareas pendientes.
- Decisiones técnicas.
- Problemas conocidos.
- Dependencias externas.
- Próximos pasos.

Mantener estos documentos actualizados durante el desarrollo.

## 28. Criterios de aceptación de la primera entrega

La primera entrega estará terminada cuando:

- Astro, Directus y PostgreSQL funcionen localmente.
- La página de inicio tenga un diseño profesional y responsive.
- Los textos comerciales provengan de Directus.
- Las fotografías provengan de Directus.
- El logo sea administrable.
- Los servicios e instalaciones sean administrables.
- Las secciones puedan activarse o desactivarse.
- Los elementos puedan ordenarse.
- Los metadatos SEO sean administrables.
- Los cambios de contenido se reflejen sin modificar código.
- No existan tokens privados expuestos al navegador.
- No existan precios públicos.
- El HTML sea indexable por Google.
- Exista documentación para iniciar el proyecto desde cero.
- El esquema de Directus esté versionado.

Durante las etapas 0 a 2 quedan fuera el calendario real, las reservas y el cotizador completo.

Preparar sus puntos de integración y documentarlos para las siguientes fases.

## 29. Criterios de aceptación del MVP

El MVP estará terminado cuando:

- La web funcione correctamente en desktop y mobile.
- Las páginas comerciales sean indexables.
- Los servicios tengan URLs independientes.
- Directus permita gestionar el contenido.
- Directus permita gestionar reservas y bloqueos.
- El calendario refleje la disponibilidad real.
- Las reglas de exclusividad eviten reservas incompatibles.
- El cliente pueda solicitar una cotización completa.
- Las solicitudes queden registradas correctamente.
- El administrador pueda revisar y gestionar solicitudes.
- No existan precios públicos.
- No existan pagos online.
- No se confirmen reservas automáticamente.
- No se expongan datos personales.
- Los errores se gestionen adecuadamente.
- Existan pruebas automatizadas para los flujos críticos.
- El proyecto pueda desplegarse de manera reproducible.
- Exista documentación suficiente para mantenerlo.

## 30. Protocolo de trabajo

Al comenzar una etapa, leer esta especificación y consultar AGENTS.md y docs/IMPLEMENTATION_STATUS.md si existen. Revisar cambios previos, identificar dependencias y resumir el objetivo verificable. Implementar de forma incremental. Mantener este documento como referencia de alcance y registrar el progreso por separado.

Puedes tomar decisiones técnicas razonables sin solicitar autorización para cada archivo, siempre que respetes las restricciones del proyecto.

Si existe una decisión comercial no confirmada, conviértela en configuración, documenta el supuesto y utiliza un comportamiento conservador.

No inventes información del negocio.

No elimines código existente sin analizarlo previamente.

No realices acciones destructivas.

No despliegues a producción sin autorización.

Después de cada fase:

- Ejecuta las validaciones correspondientes.
- Ejecuta las pruebas disponibles.
- Corrige los errores encontrados.
- Revisa el código generado.
- Actualiza IMPLEMENTATION_STATUS.md.
- Resume los archivos modificados.
- Explica las decisiones técnicas relevantes.
- Indica cómo ejecutar y verificar localmente.
- Identifica problemas pendientes.

### Variante de evaluación

La ruta /home-2 permite comparar el diseño editorial con /home durante la mantención. Su asistente de tres pasos recibe solicitudes pendientes sin precios ni bloqueos. La selección de la portada definitiva queda para revisión con el cliente.
