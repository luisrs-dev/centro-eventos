# SEO local

Astro genera HTML semántico con H1 único, canonical, título, descripción y Open Graph. Site.astro añade LocalBusiness y rutas de navegación JSON-LD. Servicios y artículos tienen marcado específico. No se incluyen precios, puntuaciones ni coordenadas deducidas.

En desarrollo se usa el origen local. Antes de indexar, confirmar dominio y configurar SITE_URL con el origen HTTPS del sitio, sin ruta. Comprobar /robots.txt y /sitemap.xml detrás del proxy y revisar la privacidad y los textos con el responsable del complejo. La publicación e indexación externas no forman parte de esta etapa.

El sitemap usa la misma lectura SSR que las páginas. Excluye borradores, registros ocultos, artículos futuros y promociones fuera de vigencia. Si no hay publicaciones, /blog y /promociones se pueden revisar por URL, con noindex y fuera del menú y del sitemap. Las páginas que son destino de una redirección se incluyen solo bajo la ruta actual. Los cambios editoriales respetan el TTL de la caché.

Validar con datos de búsquedas locales las hipótesis sobre paseos de curso, matrimonios, piscinas y encuentros empresariales en Linares y el Maule. No publicar artículos sin revisión.
