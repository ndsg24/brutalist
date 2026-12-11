# Conce Outlet · Maximalista v1

Implementación de la [propuesta Maximalista en Figma](https://www.figma.com/design/eRl556KFSSDKrJhWt7Z3rq/?node-id=13-219) con Next.js App Router, React y TypeScript. La portada conserva las doce secciones del original y sus composiciones específicas para móvil y escritorio. Las fotos, los SVG y las fuentes se sirven localmente.

## Iniciar el proyecto

Se requiere Node 22.18 o superior y npm 10 o superior. Desde la raíz del monorepo ejecuta los siguientes comandos.

```bash
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para usar el mismo puerto de la revisión visual, ejecuta `npm run dev -w @conce/web -- --hostname 127.0.0.1 --port 3100`. Para producción local usa `npm run build` y luego `npm start`.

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

| Directorio                       | Responsabilidad                                                                                                                     |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `apps/web/app`                   | Rutas de Next, composición y estilos de aplicación.                                                                                 |
| `apps/web/src/views/shop`        | Vistas de catálogo y checkout. En FSD, esta carpeta representa la capa de páginas y evita una colisión con el Pages Router de Next. |
| `apps/web/src/widgets/editorial` | Portada, menú, secciones y composición del perchero. Los atributos `data-figma` permiten encontrar una capa en el archivo original. |
| `apps/web/src/features`          | Consultas, preferencias de apariencia, persistencia de la selección y método de entrega.                                            |
| `apps/web/src/entities/catalog`  | Adaptador de catálogo de muestra.                                                                                                   |
| `apps/web/src/shared/ui`         | Diálogo nativo, control de foco y cierre con Escape.                                                                                |
| `packages/commerce`              | Agregado inmutable `Cart`, productos y líneas por SKU/talla, cálculo de totales y puertos de almacenamiento y catálogo.             |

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
