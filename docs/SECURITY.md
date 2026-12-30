# Límites de acceso local

PostgreSQL solo está en la red Docker. Directus escucha en el puerto de loopback configurado. La cuenta administradora se usa para instalación y pruebas. El editor gestiona contenido y biblioteca multimedia, sin administración de políticas ni esquema. El lector web no tiene acceso al panel y solo lee registros editoriales visibles publicados, configuraciones, relaciones y archivos de Publicados CDR. El rol anónimo permanece sin acceso al catálogo.

Reservar esta biblioteca para material comercial. El editor puede ver los archivos de la biblioteca. Antes de incorporar contratos u otros archivos de clientes habrá que aislarlos y restringir también el acceso editorial. Una retirada de contenido puede tardar hasta el vencimiento de la caché. Reiniciar Astro si se necesita invalidación inmediata.

.env queda fuera de Git y del contexto Docker. No copiarlo en incidencias ni imprimir la configuración expandida de Compose. El servidor usa un token de lectura y selecciona campos concretos. No publicar este entorno de desarrollo. Antes de producción revisar credenciales, TLS, CSP, CORS, límites de peticiones y respaldos. Antes de recopilar datos personales definir retención y eliminación.

Solo el administrador puede registrar reservas y configurar jornadas. Gestor de eventos CDR tiene permisos de lectura. Los editores y el lector web no acceden a registros privados. La extensión interna verifica la cuenta de Directus y solo devuelve proyecciones mensuales. El endpoint público usa no-store, filtros permitidos y un máximo de 90 solicitudes por dirección y minuto por proceso. Antes de desplegar comprobar la IP efectiva detrás de Nginx y aplicar límites también al tráfico SSR.
