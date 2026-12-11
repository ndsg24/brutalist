# Revisión visual · Maximalista v1

Revisión local del 10 de diciembre de 2026 con Chromium, escala de imagen 1×. Las comparaciones muestran la exportación de Figma a la izquierda y la aplicación a la derecha. La portada se compone de elementos HTML, texto y fotografías por separado. Las comparaciones se guardan como documentación y no participan en el render de la web.

| Vista                  | Tamaño del frame | Claro                                               | Oscuro                                             |
| ---------------------- | ---------------- | --------------------------------------------------- | -------------------------------------------------- |
| Portada de escritorio  | 1440 × 5492      | [Comparar](comparaciones/home-desktop-light.jpg)    | [Comparar](comparaciones/home-desktop-dark.jpg)    |
| Portada móvil          | 390 × 6314       | [Comparar](comparaciones/home-mobile-light.jpg)     | [Comparar](comparaciones/home-mobile-dark.jpg)     |
| Catálogo de escritorio | 1440 × 1048      | [Comparar](comparaciones/catalog-desktop-light.jpg) | [Comparar](comparaciones/catalog-desktop-dark.jpg) |
| Catálogo móvil         | 390 × 1214       | [Comparar](comparaciones/catalog-mobile-light.jpg)  | [Comparar](comparaciones/catalog-mobile-dark.jpg)  |

Las ocho capturas de portada y catálogo coinciden en dimensiones con sus frames. En la portada también coinciden los límites verticales de las doce secciones. Para las capturas de referencia se respetó el texto de cada frame. El escritorio oscuro de Figma usa inglés y el móvil oscuro usa portugués. La aplicación abre en español y mantiene el español al alternar el tema por primera vez.

En el [directorio de capturas](previews) hay 20 vistas del navegador. Incluye el carrito, la entrega y el pago en ambos tamaños y temas, con una zapatilla talla 39 y dos poleras talla M. Las últimas tres pantallas presentan datos y controles funcionales. Los formularios permiten escribir, validar y corregir datos.

## Diferencias y alcance

Las coincidencias de tamaño no garantizan igualdad de píxeles. Los glifos diagonales, el suavizado tipográfico y algunos controles nativos presentan diferencias. En los formularios y el checkout se adaptaron controles y textos para permitir el uso con teclado y dejar explícito que se trata de una simulación. La comparación visual directa cubre portada y catálogo. Los estados secundarios del prototipo se comprobaron por flujo y no tienen una certificación visual individual.

## Reproducir la revisión

1. Abre la aplicación en el puerto 3100 y ejecuta `npm run capture`. Las capturas de checkout solo precargan productos de muestra en un perfil temporal de Chromium.
2. Para regenerar los pares de imágenes, prepara las exportaciones de referencia de esta propuesta. Usa `web0.png` y `web1.png` para portada clara, `night0.png` y `night1.png` para portada oscura, `cat0.png` y `cat1.png` para catálogo claro y `darkcat0.png` y `darkcat1.png` para catálogo oscuro. El sufijo 0 corresponde a escritorio.
3. Con Python 3 y Pillow instalados, ejecuta `python3 scripts/compare-figma.py /ruta/a/las/referencias`. El script comprueba el tamaño real antes de generar las vistas reducidas. Una referencia exportada a otra escala se normaliza a las dimensiones del frame.

## Pruebas funcionales

Se comprobaron la compilación de producción, TypeScript, ESLint, las reglas de dependencia del monorepo, cinco pruebas del dominio y 51 pruebas de navegador. La matriz responsive incluye 21 resoluciones. Las pruebas también cubren navegación y foco, cambio de apariencia, selección de marcas, consultas mayoristas y de proveedores, filtrado, persistencia del carrito y cierre de una compra de demostración.

## Resoluciones y controles de Git

| Dispositivo | Captura del primer pantallazo                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------- |
| Móvil       | [375 × 667](responsive/portada-375x667.jpg)                                                       |
| Tableta     | [768 × 1024](responsive/portada-768x1024.jpg)                                                     |
| Escritorio  | [1366 × 768](responsive/portada-1366x768.jpg) · [1440 × 900](responsive/portada-1440x900.jpg)     |
| Ultrawide   | [2560 × 1080](responsive/portada-2560x1080.jpg) · [3440 × 1440](responsive/portada-3440x1440.jpg) |

La regresión cubre el encuadre de la primera campaña, la legibilidad y el tamaño de su acción, la apertura del menú, las tarjetas del catálogo y el desplazamiento horizontal. Se recorren también carrito, entrega y pago en cuatro tamaños. Las 51 pruebas se ejecutaron contra la compilación local de producción. También se repitieron las tres pruebas de tipografía contra el servidor de desarrollo.

Para regenerar las capturas de resolución con el sitio en ejecución, usa `node scripts/capture-responsive.mjs`. La comprobación de Husky se hizo en un repositorio temporal. Un commit de prueba guardó un archivo ya formateado y otro se rechazó al introducir una sentencia `debugger`.

## Tipografía en escritorio y ultrawide

El tamaño de referencia es el escritorio de 1440 × 900. En ventanas más anchas, las medidas de las fotografías, el mapa y las columnas son independientes del tamaño del texto. La portada puede reducir el título si hay poca altura. El zoom del navegador permanece disponible.

| Texto                  | Anterior en 2560 × 1440 | Actual en 2560 × 1440 | Actual en 4096 × 1152 |
| ---------------------- | ----------------------: | --------------------: | --------------------: |
| «TIENDA.»              |                  325 px |                208 px |                208 px |
| Descripción de portada |                   27 px |                 18 px |                 18 px |
| Párrafos de historia   |                   25 px |                 18 px |                 18 px |
| Horario del local      |                   33 px |                 21 px |                 21 px |

[Comparar la portada antes y después a 3440 × 1440](responsive/antes-y-despues-3440.jpg).

## Composición panorámica

En escritorio, cada sección conserva el orden vertical de Figma. La cabecera y la portada juntas cubren la altura visible. El contenido de campaña y las composiciones fotográficas ocupan hasta 3264 px. La historia se lee en una columna de hasta 54 caracteres aproximados por línea. La guía de compra tiene el título y las acciones encima de los tres pasos. La tienda y las preguntas frecuentes tienen filas propias.

La revisión tomó como referencia dos grabaciones de 2672 × 1522 y 4096 × 1152 píxeles. Esos son los tamaños de los archivos, que también incluyen el navegador. Ambas proporciones se incluyeron en las pruebas de Chromium y en una comprobación de seis tamaños con WebKit. Se usaron ventanas de navegador controladas. No se probaron los monitores físicos.

| Vista        | Escritorio 2560 × 1440                           | Ultrawide 4096 × 1152                            |
| ------------ | ------------------------------------------------ | ------------------------------------------------ |
| Portada      | [Ver](revision-escritorio/campana-2560.jpg)      | [Ver](revision-escritorio/campana-4096.jpg)      |
| Colecciones  | [Ver](revision-escritorio/lineas-2560.jpg)       | [Ver](revision-escritorio/lineas-4096.jpg)       |
| Cómo comprar | [Ver](revision-escritorio/como-comprar-2560.jpg) | [Ver](revision-escritorio/como-comprar-4096.jpg) |
| Comunidad    | [Ver](revision-escritorio/comunidad-2560.jpg)    | [Ver](revision-escritorio/comunidad-4096.jpg)    |
| Historia     | [Ver](revision-escritorio/historia-2560.jpg)     | [Ver](revision-escritorio/historia-4096.jpg)     |
| Tienda       | [Ver](revision-escritorio/tienda-2560.jpg)       | [Ver](revision-escritorio/tienda-4096.jpg)       |
| Preguntas    | [Ver](revision-escritorio/preguntas-2560.jpg)    | [Ver](revision-escritorio/preguntas-4096.jpg)    |

[Comunidad e historia en dos filas](revision-escritorio/comunidad-e-historia-4096.jpg) · [Selector claro](revision-escritorio/selector-claro.png) · [Selector oscuro](revision-escritorio/selector-oscuro.png) · [Antes y después en 3440 × 1440](responsive/antes-y-despues-3440.jpg)

El selector usa los vectores originales de la luna y el sol. En la cabecera de escritorio el disco mide 50 px dentro de un botón de 52 px de alto. Las fotografías de colección para escritorio van de 1200 × 1680 a 1200 × 1800 px y el retrato original mide 1254 × 1254 px. La foto de campaña de Figma tiene un límite de 1200 × 800 px.

Con el sitio en ejecución, `node scripts/check-editorial.mjs` genera las capturas. Para repetir las comprobaciones con el motor de Safari, instala WebKit para la versión de Playwright del proyecto y usa `PREVIEW_ENGINE=webkit node scripts/check-editorial.mjs`.

## Controles y material fotográfico

La cabecera y la campaña tienen una sola estructura HTML para todos los tamaños. El botón de apariencia dibuja su superficie con CSS y el icono con SVG. Los formularios usan etiquetas y campos editables, además de un panel inferior en móvil. Los filtros de marca y talla ofrecen opciones con foco, selección y cancelación por teclado. Las opciones de entrega y pago conservan su comportamiento de radio.

Las imágenes rasterizadas que carga el sitio son fotografías de campaña, prendas, productos, comunidad y retrato. Los SVG conservan logotipos, iconos y detalles gráficos. Las comparaciones y capturas del navegador permanecen en `docs` y no se importan desde la aplicación. Una prueba bloquea la descarga de fotografías y sigue abriendo el menú y escribiendo en el formulario. El envío de consultas y el pago continúan en modo de demostración.

[Consulta en escritorio](controles/consulta-desktop-light.png) · [Consulta en móvil](controles/consulta-mobile-light.png) · [Filtro de marca abierto](controles/marcas-desktop-light.jpg) · [Controles en ambos temas](controles)

Para reproducir las vistas de controles con el sitio en ejecución, usa `node scripts/capture-controls.mjs`.
