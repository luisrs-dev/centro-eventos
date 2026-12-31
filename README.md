# Complejo Don Roberto

[Especificación y etapas](docs/PROJECT_SPECIFICATION.md) · [Estado](docs/IMPLEMENTATION_STATUS.md) · [CMS](docs/DIRECTUS_SETUP.md)

## Inicio local

Usa Node 24.19.0, pnpm 10.28.1 y Docker Desktop iniciado con Compose v2 o superior. En macOS el proyecto también detecta Docker Desktop instalado en ~/Applications. Si usas nvm, ejecuta `nvm use` al abrir una terminal.

```sh
pnpm install --frozen-lockfile
pnpm local:init
pnpm dev
```

Abre http://localhost:4322 para la portada y http://localhost:8055/admin para Directus. Las cuentas locales están en .env, generado con secretos aleatorios al ejecutar local:init por primera vez. No compartas este archivo. Consulta la [guía de edición](docs/ADMIN_GUIDE.md) para reemplazar las ilustraciones de referencia y la marca provisional.

Si hay conflictos, ejecuta `pnpm env:init` antes de setup y ajusta CMS_PORT en .env. WEB_PORT controla el puerto local de la web. Para desarrollo local puedes usar `pnpm dev --port 4323`.

## Validación

```sh
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm cms:test
pnpm e2e
```

Las últimas dos pruebas requieren el CMS local configurado. La prueba de navegador usa Google Chrome instalado y abre un servidor temporal en 4382 con la compilación SSR y la caché desactivada. Para verificar la compilación local usa `pnpm start` sin otro servidor en 4322. Para ejecutar también la web en Docker tras local:init usa `pnpm compose --profile web up -d --build --wait` en lugar de pnpm dev.

Detén Astro con Ctrl+C y los servicios con `pnpm compose --profile web stop`. Para reanudar ejecuta `pnpm local:init` y `pnpm dev`. Los datos sobreviven en volúmenes. No borres .env con los volúmenes existentes.

Para reproducir todo el flujo sobre PostgreSQL vacío, usa `pnpm test:clean` con Docker Compose 2.24.4 o superior. La prueba crea un servicio transitorio, verifica que una edición sobreviva a una segunda ejecución del instalador y lo retira. No ejecutes las pruebas en paralelo. Si Astro se inició en segundo plano, usa `pnpm dev status` y `pnpm dev stop`.

## Páginas y SEO

La navegación secundaria está en el pie de página. Revisa [Nuestro complejo](http://127.0.0.1:4322/nosotros), [Galería](http://127.0.0.1:4322/galeria), [Preguntas frecuentes](http://127.0.0.1:4322/preguntas-frecuentes), [Contacto](http://127.0.0.1:4322/contacto) y [Privacidad](http://127.0.0.1:4322/politica-de-privacidad). Las rutas /blog y /promociones esperan contenido vigente. Consulta la [estrategia SEO](docs/SEO_STRATEGY.md) y el [sitemap](http://127.0.0.1:4322/sitemap.xml).

## Disponibilidad

[Ver el calendario local](http://127.0.0.1:4322/disponibilidad) · [Guía de publicación manual](docs/ADMIN_GUIDE.md#calendario-y-reservas-manuales) · [Reglas de reservas](docs/BOOKING_RULES.md)

La instalación local habilita los días futuros completos para consultar por el complejo completo en modalidad exclusiva. No establece horas comerciales. Solo las reservas confirmadas y los bloqueos retiran fechas. Las pendientes no afectan la disponibilidad. Los ejemplos de prueba se ejecutan en una instancia temporal.

## Salones

Tras ejecutar `pnpm local:init` y `pnpm dev`, revisa [Salones](http://127.0.0.1:4322/salones) y la [guía de edición](docs/ADMIN_GUIDE.md#salones). Las rutas anteriores de cada salón redirigen a su ficha actual.

Consulta la [guía de comodidades y opiniones](docs/ADMIN_GUIDE.md#comodidades-y-opiniones-de-portada) para editar los bloques de la portada tras ejecutar `pnpm local:init`.

La versión 4.4 actualiza la [cuadrícula de instalaciones y beneficios](http://127.0.0.1:4322/#instalaciones) al ejecutar `pnpm local:init`. El catálogo de fichas sigue disponible en `/instalaciones`.

## VPS

La [web pública](https://complejodonroberto.cl/) se actualiza con deploy:vps. Abre [Directus](https://admin.complejodonroberto.cl/admin/login) con tu cuenta. El túnel SSH es opcional. Consulta la [guía de acceso, despliegue y respaldos](docs/DEPLOYMENT.md). Desde main y con el árbol limpio, usa `pnpm deploy:vps --dry-run`, `git push origin main`, `pnpm deploy:vps` y `pnpm preview:vps`.

Durante la mantención, revisa la [web completa](https://complejodonroberto.cl/home). El [procedimiento para restaurar el inicio](docs/DEPLOYMENT.md#mantención-temporal) solo requiere actualizar Astro.

### Comparar portadas

Ejecuta `pnpm local:init` y `pnpm dev`. Abre `/home` y `/home-2` en el servidor local. Si Directus estaba abierto al incorporar la extensión, ejecuta `pnpm compose restart cms` antes de inicializar. Usa `pnpm test:clean` para probar envíos con datos sintéticos en el entorno aislado.
