# Conce Outlet · v1

Cada propuesta de Conce Outlet tiene su propia aplicación Next.js en este monorepo. La [galería de propuestas](https://ndsg24.github.io/conceoutlet/designs/) enlaza las ocho experiencias. Maximalista conserva la [portada original](https://ndsg24.github.io/conceoutlet/). Las otras siete viven bajo `/designs/{design}/`, con su catálogo, carrito, entrega y pago. Las rutas de inglés y portugués llevan `/en` y `/pt` antes de `/designs`.

| Propuesta   | Workspace         | Ruta de la demo                    |
| ----------- | ----------------- | ---------------------------------- |
| Maximalista | `apps/maximalist` | `/conceoutlet/`                    |
| Brutalista  | `apps/brutalist`  | `/conceoutlet/designs/brutalist/`  |
| Ecommerce   | `apps/ecommerce`  | `/conceoutlet/designs/ecommerce/`  |
| Minimalista | `apps/minimalist` | `/conceoutlet/designs/minimalist/` |
| Moderna     | `apps/modern`     | `/conceoutlet/designs/modern/`     |
| Lookbook    | `apps/lookbook`   | `/conceoutlet/designs/lookbook/`   |
| Mayorista   | `apps/wholesale`  | `/conceoutlet/designs/wholesale/`  |
| En tienda   | `apps/in-store`   | `/conceoutlet/designs/in-store/`   |

Consulta el [historial de cambios](CHANGELOG.md) para ver qué incluye la demo.

## Iniciar el proyecto

Se requiere Node 22.18 o superior y npm 10 o superior. Desde la raíz del monorepo ejecuta los siguientes comandos.

```bash
npm ci
npm run dev
```

Con `npm run dev`, abre la [galería local](http://localhost:3000/designs/). El comando inicia ocho servidores en puertos consecutivos y la Maximalista dirige cada enlace al servidor de su propuesta. Para usar el puerto 3100 como entrada, ejecuta `npm run dev -- --port 3100`.

También puedes trabajar con una sola aplicación. Por ejemplo, `npm run dev -w @conce/brutalist -- --port 3200` abre la Brutalista desde la raíz de [localhost:3200](http://localhost:3200). Para compilarla y servirla por separado, usa `npm run build -w @conce/brutalist` y `npm run start -w @conce/brutalist -- --port 3200`. Los demás nombres de workspace siguen el nombre de su carpeta bajo `apps/`.

## Qué se puede probar

| Ruta        | Función                                                                                                                                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`         | Campaña, cintillo de catálogo, perchero de 16 marcas, líneas de producto, guía de compra, comunidad y reels, historia, ubicación, preguntas, proveedores y pie de página. El menú móvil incluye los controles de apariencia. |
| `/catalogo` | Cuatro productos de muestra con los precios, colores, tallas y fotos de Figma. Filtra por categoría, marca o talla y agrega unidades.                                                                                        |
| `/carrito`  | Revisa las líneas por SKU y talla, cambia cantidades o elimina artículos. La selección persiste al recargar.                                                                                                                 |
| `/entrega`  | Prueba retiro en tienda o despacho en Concepción. Cambia entre dos contactos ficticios y revisa el total en CLP.                                                                                                             |
| `/pago`     | Revisa el pedido y completa una simulación. No se solicitan datos de tarjeta ni se genera un cobro.                                                                                                                          |

Las fichas de consulta rápida, pedido mayorista y proveedores admiten datos de prueba, validación y revisión. El enlace a WhatsApp abre un borrador que la persona decide si envía. El mínimo mayorista de seis unidades por modelo pertenece al flujo de consulta por volumen. El carrito del catálogo sigue el ejemplo minorista de Figma.

## Estructura

| Directorio                                 | Responsabilidad                                                                                                                     |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `apps/maximalist/app`                      | Rutas de Next, composición y estilos de aplicación.                                                                                 |
| `packages/storefront/src/views/shop`       | Vistas de catálogo y checkout. En FSD, esta carpeta representa la capa de páginas y evita una colisión con el Pages Router de Next. |
| `apps/maximalist/src/widgets/editorial`    | Portada, menú, secciones y composición del perchero. Los atributos `data-figma` permiten encontrar una capa en el archivo original. |
| `packages/storefront/src/features`         | Consultas, preferencias de apariencia, persistencia de la selección y método de entrega.                                            |
| `packages/storefront/src/entities/catalog` | Adaptador de catálogo de muestra.                                                                                                   |
| `packages/storefront/src/shared/ui`        | Diálogo nativo, control de foco y cierre con Escape.                                                                                |
| `packages/commerce`                        | Agregado inmutable `Cart`, productos y líneas por SKU/talla, cálculo de totales y puertos de almacenamiento y catálogo.             |

El núcleo de comercio desconoce React, Next, HTTP y el navegador. El caso de uso de búsqueda recibe el puerto `CatalogRepository`. La web lo compone con `sampleCatalog`. La selección usa el puerto `SelectionStorage` y un adaptador de almacenamiento local. El dominio comprueba que el stock de un SKU no se supere al repartir unidades entre distintas tallas.

## Comprobaciones

```bash
npm run arch
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright inicia el servidor de pruebas si hace falta. Para usar un Chromium ya instalado, define `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. Con la aplicación en ejecución en el puerto 3100, `npm run capture` genera las capturas. También admite `PREVIEW_URL` y `PREVIEW_DIR`.

La [revisión visual](docs/verificacion.md) incluye capturas de la aplicación y comparaciones directas con las referencias.

## Alcance de esta versión

Es una implementación del frontend para evaluación local. El catálogo y las tarifas de despacho son ejemplos del diseño. Para producción, el catálogo, la publicación y el stock deben provenir del backend NestJS y su panel React. Strapi queda reservado para el contenido editorial de la landing. Esta versión no crea esos servicios, no envía solicitudes a un servidor y no procesa pagos. Las fotos y logotipos proceden del archivo del proyecto. Confirma sus permisos de publicación antes de un lanzamiento público.

## Formato y controles de Git

`npm ci` instala las dependencias y activa Husky en este repositorio. Usa Node 22.18 o superior. En clientes Git de macOS, el hook también reconoce Node 22 instalado con Homebrew.

| Comando                                    | Qué hace                                                                                                         |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `npm run format`                           | Aplica Prettier al código y a la documentación compatible.                                                       |
| `npm run format:check`                     | Informa qué archivos requieren formato sin escribir cambios.                                                     |
| `npm run lint:fix`                         | Corrige los problemas que ESLint puede resolver automáticamente.                                                 |
| `npm run check`                            | Verifica formato, ESLint, tipos de la web, herramientas, pruebas, límites de arquitectura y pruebas del dominio. |
| `npm run test:e2e -- --project=responsive` | Prueba tamaños desde 320 × 568 hasta 5120 × 1440 en Chromium.                                                    |

Escribe el asunto y el cuerpo de cada commit en inglés. Usa el formato `tipo(ámbito): descripción`, con ámbito opcional y el verbo en imperativo. Por ejemplo, `fix(catalog): preserve the selected size on reload`. Husky valida el formato al crear el commit y GitHub Actions comprueba el historial con `npm run lint:commits`. Revisa el idioma al redactar el mensaje.

Antes de un commit, lint-staged aplica ESLint y Prettier a los archivos preparados para Git. Si queda un error, se detiene el commit y se conserva el trabajo. Antes de un push se ejecuta `npm run check`. La compilación y las pruebas de navegador siguen disponibles por separado.

La cabecera y la campaña ocupan juntas la primera pantalla. En ultrawide, la fotografía de fondo cubre la ventana y el collage se centra en un ancho máximo de 3440 px. El afiche y las acciones conservan su escala tipográfica de escritorio. El collage se activa a partir de 1600 px de ancho y una proporción de ventana de 21:9. Escritorio 16:9, tablet y móvil conservan la portada roja anterior.

La [revisión visual](docs/verificacion.md) incluye las comparaciones con Figma, las [capturas de los controles](docs/controles) y el [antes y después en ultrawide](docs/responsive/antes-y-despues-3440.jpg).

## Dominio e indexación

Configura `SITE_URL` en el entorno del servidor de Next con el origen público definitivo de Conce Outlet (protocolo y dominio). La portada y el catálogo generan sus URL canónicas, enlaces entre idiomas, imágenes para compartir y sitemap a partir de ese valor. Mientras el dominio esté pendiente, las páginas llevan `noindex` y el sitemap no anuncia URLs. Para comprobar la configuración en local puedes iniciar el servidor con `SITE_URL=http://127.0.0.1:3100`. En producción, usa el dominio público con HTTPS.

## Demo en GitHub Pages

La demo publica el español en `/conceoutlet/`, el inglés en `/conceoutlet/en/` y el portugués en `/conceoutlet/pt/`. Cada idioma tiene enlaces directos al catálogo, sus categorías y el carrito. La portada, las fichas del catálogo, la navegación por categoría y los enlaces de idioma se pueden usar sin JavaScript. Los formularios, el carrito y la simulación de compra requieren JavaScript. El catálogo utiliza datos de muestra y la demo incluye la directiva `noindex`.

Con Node 22.18 o posterior y las dependencias instaladas con `npm ci`, genera la misma carpeta que recibe Pages y pruébala en Chromium.

```bash
npm run build:pages
npx playwright install chromium --only-shell
npm run test:pages
npm run preview:pages
```

Abre la [demo local](http://127.0.0.1:4173/conceoutlet/). El servidor sirve archivos estáticos y devuelve 404 para rutas inexistentes. El artefacto queda en `.pages-build/host/conceoutlet/` y se genera a partir de los componentes, las traducciones y las imágenes de la landing.

Para publicarla con esa ruta, usa un repositorio de proyecto llamado `conceoutlet` y selecciona **Settings → Pages → Build and deployment → Source → GitHub Actions**. Vincula el remoto de tu cuenta y sube `main`. El workflow compila cada aplicación en un job independiente, exporta sus tres idiomas y prueba la combinación de los ocho artefactos antes de publicarla. Los pull requests hacia `main` ejecutan las verificaciones. También se puede volver a desplegar desde **Actions → Storefront demo → Run workflow**, seleccionando `main`. La URL pública tendrá la forma `https://<cuenta>.github.io/conceoutlet/`.
