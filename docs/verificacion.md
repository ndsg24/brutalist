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

La matriz responsive recorre 25 resoluciones entre 320 × 568 y 5120 × 1440. Incluye navegación por teclado, tema, categorías, consultas, carrito y pago de demostración. En ultrawide se comprueba que las tres tarjetas abren la selección de tallas. En móvil y en escritorio 16:9 se conserva la portada clásica. En el móvil horizontal de 568 × 320, la portada mantiene su encuadre y permite deslizar para llegar a la consulta.

## Resoluciones y controles de Git

| Dispositivo | Captura del primer pantallazo                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------- |
| Móvil       | [375 × 667](responsive/portada-375x667.jpg)                                                       |
| Tableta     | [768 × 1024](responsive/portada-768x1024.jpg)                                                     |
| Escritorio  | [1366 × 768](responsive/portada-1366x768.jpg) · [1440 × 900](responsive/portada-1440x900.jpg)     |
| Ultrawide   | [2560 × 1080](responsive/portada-2560x1080.jpg) · [3440 × 1440](responsive/portada-3440x1440.jpg) |

La regresión cubre el encuadre de la primera campaña, la legibilidad y el tamaño de su acción, la apertura del menú, las tarjetas del catálogo y el desplazamiento horizontal. Se recorren también carrito, entrega y pago en cuatro tamaños. La revisión de la portada del 11 de diciembre de 2026 se hizo con la web local en Chromium.

Para regenerar las capturas de resolución con el sitio en ejecución, usa `node scripts/capture-responsive.mjs`. La comprobación de Husky se hizo en un repositorio temporal. Un commit de prueba guardó un archivo ya formateado y otro se rechazó al introducir una sentencia `debugger`.

## Tipografía en escritorio y ultrawide

El tamaño de referencia es el escritorio de 1440 × 900. En ventanas más anchas, las medidas de las fotografías, el mapa y las columnas son independientes del tamaño del texto. La portada puede reducir el título si hay poca altura. El zoom del navegador permanece disponible.

| Texto                  | Anterior en 2560 × 1440 | Actual en 2560 × 1440 | Actual en 4096 × 1152 |
| ---------------------- | ----------------------: | --------------------: | --------------------: |
| «TIENDA.»              |                  325 px |                208 px |                208 px |
| Descripción de portada |                   27 px |                 18 px |                 21 px |
| Párrafos de historia   |                   25 px |                 18 px |                 18 px |
| Horario del local      |                   33 px |                 21 px |                 21 px |

[Comparar la portada antes y después a 3440 × 1440](responsive/antes-y-despues-3440.jpg).

## Composición panorámica

A 3440 y 5120 px de ancho, la franja del catálogo recupera los 134,4 px de altura del diseño ultrawide anterior. El rojo del bloque «Ver catálogo» llega al borde izquierdo y el negro de las categorías al derecho. El perchero mide 734 px. Las cuatro etiquetas de cada grupo conservan las dimensiones de Figma. La comparación muestra las dos secciones juntas, en el mismo punto de desplazamiento. [Figma y Next.js a 3440 px](responsive/perchero-figma-next-3440.jpg) · [Figma y Next.js a 5120 px](responsive/perchero-figma-next-5120.jpg).

[Comparación de Figma y Next.js con el collage Maximalista a 3440 × 1440](responsive/figma-y-next-3440.jpg).

En escritorio, cada sección conserva el orden vertical de Figma. La cabecera y la portada juntas cubren la altura visible. En ventanas de al menos 1600 px y proporción mínima de 21:9, el collage de la campaña ocupa hasta 3440 px sobre una fotografía que cubre la ventana. El resto de las composiciones conserva su ancho de lectura. La historia se lee en una columna de hasta 54 caracteres aproximados por línea. La guía de compra tiene el título y las acciones encima de los tres pasos. La tienda y las preguntas frecuentes tienen filas propias.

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

Dos pliegos de papel se separan por un borde rasgado y descubren la fotografía. El titular entra en dos golpes y el sello «Por mayor» cae sobre la imagen. La franja dibuja una línea de perforaciones al entrar en pantalla. La secuencia vuelve al regresar desde otra sección. En pantallas con puntero fino, la foto sigue suavemente el cursor. En ultrawide tiene un desplazamiento de hasta 8 px en horizontal y 5 px en vertical al mover el puntero. Los enlaces internos usan el desplazamiento nativo y cada pieza interior activa su entrada al llegar a la vista y la repite al volver. Con movimiento reducido se mantienen el color, el subrayado y el foco de los controles. [Ver en móvil](responsive/movimiento-maximalista-movil.mp4) · [Ver en ultrawide](responsive/movimiento-maximalista-ultrawide.mp4)

En la selección editorial, la tinta se retira de cada fotografía. En «Del local a tu negocio», cada paso imprime su número y despliega la instrucción. La comunidad revela los reels, la historia descubre el retrato y el mapa dibuja Lincoyán. En la web estas entradas siguen el desplazamiento del visitante. En Figma, la sección «Recorridos interiores» permite reproducir la secuencia de cada propuesta. [Ver el desplazamiento en la web](responsive/recorrido-interior-maximalista.mp4) · [Abrir los recorridos de Figma](https://www.figma.com/design/eRl556KFSSDKrJhWt7Z3rq/Conce-Outlet?node-id=2241-136683)

[Comparar las ocho portadas animadas de Figma](responsive/movimiento-ocho-propuestas.mp4) · [Abrir el selector de propuestas y pantallas](https://www.figma.com/design/eRl556KFSSDKrJhWt7Z3rq/Conce-Outlet?node-id=62-11896)

El selector usa los vectores originales de la luna y el sol. En la cabecera de escritorio, el icono se centra en una superficie gris de 48 × 45 px dentro de un botón de 52 px de alto. En el escritorio clásico, las fotografías de colección van de 1200 × 1680 a 1200 × 1800 px. El retrato original mide 1254 × 1254 px. Para ultrawide, las variantes WebP de la zapatilla usan el mismo encuadre y llegan a 3840 px de ancho. La foto original de Ryan Waring mide 5472 × 3648 px. [Ver fotografía en Unsplash](https://unsplash.com/photos/unpaired-red-nike-sneaker-164_6wVEHfI). A 3440 × 1440 y 1×, el fondo panorámico, la zapatilla y las tres fichas suman 298 kB de WebP. A 2×, la zapatilla utiliza la variante de 3200 px.

En todas las resoluciones, el perchero permite recorrer 16 marcas en cuatro series. En móvil cada serie cuelga en dos filas y en escritorio ocupa una fila. Admite arrastre con el mouse, gesto horizontal de trackpad, deslizamiento táctil, flechas de teclado e Inicio/Fin. Los cuatro rangos permiten saltar directamente a una serie. El balanceo nace en el ojal. Al pasar el puntero, enfocar con el teclado o soltar el dedo sobre una etiqueta, una línea roja recorre su código de barras. Con movimiento reducido puedes recorrer las series y abrir las consultas de inmediato. [Probar el prototipo](https://www.figma.com/proto/eRl556KFSSDKrJhWt7Z3rq/Conce-Outlet?node-id=2208-117932&page-id=9%3A67) · [Ver la grabación](responsive/movimiento-maximalista-ultrawide.mp4)

El fondo del perchero combina la foto original de 4080 × 2720 px con detalle de algodón en los laterales. Los fondos llegan a 10.240 px para una pantalla de 5120 px a 2×. El retrato de 1254 × 1254 y el fotograma del local de 1200 × 630 tienen encuadres específicos para esa densidad. La prueba de resolución compara los píxeles decodificados de cada foto visible con su tamaño de presentación. [Foto original del perchero](https://images.unsplash.com/photo-1489987707025-afc232f7ea0f) · [Detalle de algodón](https://images.unsplash.com/photo-1523381210434-271e8be1f52b) · [Calzado de Andres Jasso](https://unsplash.com/photos/PqbL_mxmaUE)

Con el sitio en ejecución, `node scripts/check-editorial.mjs` genera las capturas. Para repetir las comprobaciones con el motor de Safari, instala WebKit para la versión de Playwright del proyecto y usa `PREVIEW_ENGINE=webkit node scripts/check-editorial.mjs`.

## Controles y material fotográfico

La cabecera y la campaña tienen una sola estructura HTML para todos los tamaños. El botón de apariencia dibuja su superficie con CSS y el icono con SVG. Los formularios usan etiquetas y campos editables, además de un panel inferior en móvil. Los filtros de marca y talla ofrecen opciones con foco, selección y cancelación por teclado. Las opciones de entrega y pago conservan su comportamiento de radio.

Las imágenes rasterizadas que carga el sitio son fotografías de campaña, prendas, productos, comunidad y retrato. Los SVG conservan logotipos, iconos y detalles gráficos. Las comparaciones y capturas del navegador permanecen en `docs` y no se importan desde la aplicación. Una prueba bloquea la descarga de fotografías y sigue abriendo el menú y escribiendo en el formulario. El envío de consultas y el pago continúan en modo de demostración.

[Consulta en escritorio](controles/consulta-desktop-light.png) · [Consulta en móvil](controles/consulta-mobile-light.png) · [Filtro de marca abierto](controles/marcas-desktop-light.jpg) · [Controles en ambos temas](controles)

Para reproducir las vistas de controles con el sitio en ejecución, usa `node scripts/capture-controls.mjs`.
