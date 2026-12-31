# Sitio web y administración del VPS

El repositorio es [centro-eventos](https://github.com/luisrs-dev/centro-eventos). La rama de entrega es main. El Mac envía un archivo de Git por SSH a /home/repositories/centro-eventos. El servidor no necesita acceso a GitHub. Docker Compose usa el proyecto cdr-centro-eventos con volúmenes persistentes para PostgreSQL y archivos de Directus. Solo Astro y Directus escuchan en la interfaz local del VPS. Nginx publica Astro en [complejodonroberto.cl](https://complejodonroberto.cl/) y el panel de [Directus](https://admin.complejodonroberto.cl/admin/login) en un subdominio independiente con HTTPS. Los siguientes despliegues actualizan la web pública.

## Preparación inicial

En el Mac usa Node según .nvmrc, pnpm y la misma llave SSH que utilizas en el VPS. Instala las dependencias con `pnpm install --frozen-lockfile`. Si no existe .env.vps, copia .env.vps.example ahí y ajusta VPS_HOST al alias de SSH. Mantén VPS_DIR en la subcarpeta exclusiva. Nunca subas llaves, respaldos, .env ni .env.vps.

El servidor requiere Docker Compose, Bash, OpenSSL, tar, ss y flock. Revisa los recursos disponibles y la escritura en /home/repositories. Ejecuta `pnpm init:vps` una sola vez. Crea un .env exclusivo con acceso restringido y credenciales aleatorias. Las direcciones @example.com son identificadores para la prueba. Antes del primer despliegue se pueden cambiar en el servidor. Después administra las cuentas en Directus y sincroniza las credenciales de configuración del servidor. El archivo .env no se reemplaza al desplegar.

## Flujo habitual

Desde la raíz del proyecto, después de revisar y registrar los cambios en main, ejecuta

```sh
nvm use
pnpm deploy:vps --dry-run
git push origin main
pnpm deploy:vps
pnpm preview:vps
```

La simulación valida código, tipos, pruebas, compilación y archivo del commit sin conectarse al VPS. El despliegue toma HEAD con árbol limpio. El push y el despliegue son independientes. La primera carga instala el contenido base. No migra la base local, fotos ni video. Las siguientes conservan los volúmenes y aplican la configuración versionada. Evita editar Directus mientras se respalda y actualiza. El servicio puede interrumpirse unos minutos.

El túnel se mantiene abierto hasta Ctrl+C. Abre la [web por túnel](http://127.0.0.1:19434/) y [Directus](http://127.0.0.1:19435/admin). Para consultar las credenciales solo en tu terminal privada, desde el Mac y sin compartir el resultado, ejecuta

```sh
. ./.env.vps
ssh "$VPS_HOST" 'grep -E "^ADMIN_(EMAIL|PASSWORD)=" /home/repositories/centro-eventos/.env'
```

Los puertos del túnel deben coincidir con los de init.sh. Si un puerto está ocupado, revisa el proceso antes de continuar. No cierres otros proyectos. Puedes ensayar la pila en memoria con `sh tests/vps.sh` en el Mac con Docker iniciado y el .env local.

## Operación y recuperación

Cada versión queda en releases. El enlace current identifica la última que pasó las comprobaciones HTTP. Compose actualiza los servicios antes de mover el enlace. Un fallo puede dejar una actualización parcial. No hay reversión automática.

Antes de una actualización se guardan database.dump y uploads.tar.gz en backups. Para una copia manual en el VPS, ejecuta `cd -P /home/repositories/centro-eventos/current` y ejecuta `bash infrastructure/vps/backup.sh`. Programa respaldos externos cifrados y guarda aparte las credenciales del servidor. Vigila el espacio de disco, las imágenes y las versiones acumuladas. La revisión de los archivos del respaldo no sustituye una prueba de restauración.

Para revertir código compatible selecciona la versión previa y ejecuta desde ella `bash infrastructure/vps/release.sh` sin despliegues concurrentes. Para recuperar datos utiliza una instancia aislada con nombre Compose, puertos y volúmenes nuevos. Arranca solo db con una base vacía, importa database.dump con pg_restore -U directus -d directus --exit-on-error --no-owner, restaura uploads.tar.gz en el volumen de archivos con el usuario del CMS y usa los secretos correspondientes. Comprueba acceso, archivos y reservas antes de plantear un cambio de instancia. No borres volúmenes ni restaures sobre la base activa.

## Dominio público

SITE_URL=https://complejodonroberto.cl en el .env del VPS. Mantener CMS_PUBLIC_URL=https://admin.complejodonroberto.cl y los puertos de Compose en loopback. El túnel de revisión sigue disponible como alternativa. No vuelvas a ejecutar init:vps en el servidor configurado.

El archivo infrastructure/vps/nginx.conf.example reproduce el sitio activo en /etc/nginx/sites-available/complejodonroberto.cl. Nginx redirige HTTP y www a la URL principal y conserva la ruta de validación de Certbot en /var/www/cdr-acme. El temporizador certbot.timer renueva el certificado de ambos nombres. El hook cdr-reload-nginx verifica la configuración y recarga Nginx tras renovar este certificado. La configuración del proxy y los certificados se administran fuera del despliegue de la aplicación.

Compose monta el secreto db_access a partir de DB_PASSWORD. PostgreSQL y Directus lo leen desde /run/secrets/db_access. Usa Docker Compose con soporte para secretos procedentes de variables de entorno.

## Panel administrativo

El archivo infrastructure/vps/nginx-admin.conf.example refleja el sitio de Nginx habilitado para admin.complejodonroberto.cl. El origen redirige a /admin/login. Solo se expone mediante HTTPS con certificado independiente, renovación por webroot y hook cdr-admin-reload. El proxy admite cuerpos de hasta 100 MB, marca las cookies como Secure y limita el acceso a rutas de autenticación a diez solicitudes por minuto por IP con una ráfaga de cinco. El límite efectivo de archivos depende también del CMS.

Activar el segundo factor individualmente desde cada cuenta y guardar los códigos de recuperación fuera del repositorio. No compartir la cuenta administrativa. Para volver al acceso exclusivo por SSH, deshabilitar solamente el sitio administrativo en Nginx, validar y recargar Nginx, restaurar CMS_PUBLIC_URL en el .env del servidor y recrear solo cms con la configuración Compose del proyecto.

## Mantención temporal

Con MAINTENANCE=true (valor predeterminado), la raíz muestra un aviso sin navegación y /home ofrece la portada completa. Esta ruta se omite en sitemap.xml y solicita no indexación. Es un enlace compartible sin contraseña. Las secciones interiores siguen accesibles por sus URL y el subdominio administrativo funciona como siempre.

Para finalizar la mantención, establece MAINTENANCE=false en /home/repositories/centro-eventos/.env. Desde el VPS ejecuta lo siguiente para actualizar únicamente Astro.

```sh
cd -P /home/repositories/centro-eventos/current
docker compose -p cdr-centro-eventos --env-file /home/repositories/centro-eventos/.env -f docker-compose.yml -f compose.vps.yml --profile web up -d --no-deps --wait web
```

Verifica la portada en / y la redirección temporal de /home hacia /. El mismo procedimiento con true vuelve a activar el aviso.
