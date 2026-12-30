# Directus local

Con Node de .nvmrc y Docker activo, instalar con `pnpm install --frozen-lockfile` y ejecutar `pnpm local:init`. Este comando genera .env si falta, arranca db y cms, espera sus comprobaciones de salud y ejecuta `pnpm cms:setup`. El script usa la API local de administración. No requiere configurar colecciones desde la interfaz.

El esquema versionado en infrastructure/scripts/schema.mjs y el instalador setup.mjs crean campos, grupos, relaciones, políticas, usuarios, carpeta de publicación y datos iniciales. Si la creación falla a mitad de camino, corregir el problema y repetir. El instalador añade elementos faltantes y compara filtros de las políticas administradas. No rota contraseñas, reemplaza registros existentes ni cambia tipos de campos. No reutilizar secretos entre entornos.

Para verificar la instalación desde cero, ejecutar `pnpm test:clean` después de local:init. Requiere Compose 2.24.4 o superior, Chrome y puertos 18055 y 4382 libres. Usa un proyecto Compose temporal con almacenamiento en memoria y lo detiene al salir. El entorno principal queda separado. Ejecutar en serie con las otras pruebas.

La configuración declarativa es la referencia para reconstruir el CMS de desarrollo. Un snapshot del esquema por sí solo no restablece las políticas, los usuarios, los archivos o el contenido. Antes de migrar datos reales, preparar copias y revisar las diferencias de esquema.

Desde la etapa 3 se requiere PostgreSQL también para el historial de rutas. Ejecuta el comando completo pnpm local:init o pnpm cms:setup. Llamar directamente al archivo setup.mjs solo aplica la parte correspondiente a la API. La instalación local carga la nueva versión de contenido una sola vez y no reemplaza la foto real del entorno existente.

La etapa 4 monta infrastructure/directus/extensions en el servicio cms en modo de solo lectura. Usa pnpm local:init para instalar las colecciones privadas y los controles SQL. Si cambia el código de la extensión, reinicia el servicio cms. Los nombres de rol y el identificador de la extensión forman parte de la configuración. No concedas a Lectura web CDR permisos sobre las colecciones de reservas.

Las pruebas de concurrencia de pnpm test:clean solo crean reservas en la base efímera del proyecto de comprobación. Se eliminan junto con esa instancia y no afectan los volúmenes locales.
