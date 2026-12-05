---
name: ExpoKit
description: Plantillas de exposición escolar elegidas como en el horario de clases
colors:
  papel: "#F6F8FC"
  linea-cuadricula: "#DFE7F4"
  hoja: "#FFFFFF"
  borde: "#D5DDEB"
  tinta: "#1B2340"
  tinta-suave: "#4A5578"
  materia-historia: "#A1452A"
  materia-economia: "#1E4E8C"
  materia-biologia: "#2F7A4A"
  materia-sociales: "#0E7C86"
  materia-literatura: "#8E2A5A"
  materia-religion: "#7A5A12"
  materia-negocios: "#B4461A"
  materia-matematicas: "#2F55D4"
  materia-ciencias: "#5B3FC4"
  materia-tecnologia: "#3A4A63"
  materia-politica: "#9B1C31"
  materia-ingles: "#BE185D"
  materia-taller: "#F2B705"
  acento-biblioteca: "#6B46C1"
typography:
  display:
    fontFamily: "Fredoka, Nunito Sans, sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 600
    lineHeight: 1.1
  headline:
    fontFamily: "Fredoka, Nunito Sans, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.1
  block-label:
    fontFamily: "Fredoka, Nunito Sans, sans-serif"
    fontSize: "clamp(17px, 1.45vw, 21px)"
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: "Nunito Sans, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Nunito Sans, Arial, sans-serif"
    fontSize: "14.5px"
    fontWeight: 700
    lineHeight: 1.3
rounded:
  bloque: "10px"
  campo: "10px"
  hoja: "14px"
  capsula: "999px"
spacing:
  xs: "8px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.materia-historia}"
    textColor: "{colors.hoja}"
    rounded: "{rounded.capsula}"
    padding: "0 22px"
    height: "46px"
  button-primary-xl:
    backgroundColor: "{colors.materia-historia}"
    textColor: "{colors.hoja}"
    rounded: "{rounded.capsula}"
    height: "58px"
    width: "100%"
  input:
    backgroundColor: "#FBFCFE"
    textColor: "{colors.tinta}"
    rounded: "{rounded.campo}"
    padding: "10px 12px"
    height: "46px"
  subject-block:
    backgroundColor: "{colors.materia-biologia}"
    textColor: "{colors.hoja}"
    rounded: "{rounded.bloque}"
    padding: "12px 14px"
    height: "96px"
  sheet:
    backgroundColor: "{colors.hoja}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.hoja}"
    padding: "28px"
---

# Design System: ExpoKit

## Overview

**Creative North Star: "El horario pegado en la tapa del cuaderno"**

La web de ExpoKit es una hoja de papel cuadriculado con el horario de clases encima. Cada materia es un bloque de color plano con su sticker, ordenado por días (Lun–Sáb) y horas (1.ª y 2.ª hora, Taller). Elegir una exposición es señalar la materia en el horario. Lo elegido queda levantado y sujeto con un trozo de cinta adhesiva, y cada paso que completas se sella.

Es una herramienta, no una galería. El recorrido es lineal y visible siempre en la cabecera: 1 Materia, 2 Cómo se ve, 3 Tus datos y Descargar. La vista previa es la diapositiva real con los datos de la estudiante y se queda fija mientras escribe. El estilo y el diseño se comparan en una matriz de 3×3 portadas a la misma escala. Se rechaza la galería blanca de miniaturas con filtros y botón morado y también la interfaz oscura «de herramienta».

**Key Characteristics:**
- Papel cuadriculado claro, tinta azul marino y bloques de color plano por materia.
- Los stickers con borde troquelado son el sello de la marca: aparecen en cada bloque, en la marca y en la tira de stickers del tema.
- El acento de toda la interfaz cambia con la materia elegida.
- Pasos sellados: un círculo punteado con el número se vuelve un sello de color con check.

## Colors

Una base neutra de cuaderno y trece colores de materia (doce asignaturas y el Taller), todos con contraste AA con texto blanco, salvo el amarillo del Taller, que lleva tinta.

### Primary
- **Color de la materia** (`--acc`, uno de `materia-*`): es el acento vivo. Lo usan el botón de descarga, los sellos completados, el anillo de la variante elegida, el foco de los campos, la miniatura actual y la selección de texto. Cambia al elegir otra materia.

### Neutral
- **Papel** (#F6F8FC) con **Línea de cuadrícula** (#DFE7F4) cada 24 px: el fondo de la página.
- **Hoja** (#FFFFFF): el horario y el panel son hojas pegadas sobre el papel.
- **Borde** (#D5DDEB): bordes de las hojas, divisores punteados entre pasos y la cabecera.
- **Tinta** (#1B2340): texto, anillo de la materia elegida y foco general.
- **Tinta suave** (#4A5578): ayudas, días, horas y rótulos secundarios.

### Named Rules
**La regla de un color por materia.** Cada materia tiene un solo color, el mismo en su bloque y en el acento de toda la interfaz. No hay degradados ni mezclas.
**La regla del Taller amarillo.** La Biblioteca de stickers es la única materia con fondo claro y texto en tinta. Su acento de interfaz es #6B46C1, porque el amarillo no da contraste con texto blanco.

## Typography

**Display Font:** Fredoka (con Nunito Sans)
**Body Font:** Nunito Sans (con Arial)

**Character:** Fredoka tiene el aire de rótulo escolar a plumón; Nunito Sans es clara y amable para formularios. Las diapositivas usan otras fuentes (Georgia, Trebuchet MS, Verdana, Arial y Courier New), que pertenecen a `kit.js` y no a la interfaz.

### Hierarchy
- **Display** (600, clamp(28px, 3vw, 40px), 1.1): la pregunta principal, «¿De qué materia es tu exposición?».
- **Headline** (600, 24px, 1.1): títulos de paso en el panel y el título de la vista previa (hasta 28px).
- **Block label** (600, clamp(17px, 1.45vw, 21px), 1.1): nombre de la materia en su bloque.
- **Body** (400, 16px, 1.55): ayudas y textos; ancho máximo de 62ch.
- **Label** (700, 14.5px): etiquetas de campos y leyendas.

## Layout

Contenedor máximo de 1400 px con márgenes de max(3vw, 16px). Arriba, una cabecera fija con la marca, los pasos y la descarga. Debajo, la hoja del horario: una columna de 76 px para las horas y 6 columnas iguales para los días, con 10 px de separación; el Taller ocupa toda la fila. Debajo, la mesa: la vista previa a la izquierda (fluida y fija al desplazarse) y el panel de 430 px a la derecha (380 px por debajo de 1180 px). Por debajo de 980 px todo va en una columna y los pasos muestran solo su sello. Por debajo de 700 px el horario pasa a 2 columnas sin días ni horas, y el Taller ocupa el ancho completo sin su fila de stickers.

## Elevation & Depth

La profundidad es la de papel pegado: hojas con una sombra suave y desplazada hacia abajo, y la materia elegida levantada 4 px y girada −1,2°, con un anillo doble (hoja y tinta) y una cinta adhesiva encima. No hay sombras duras sin desenfoque.

### Shadow Vocabulary
- **Hoja** (`0 1px 2px rgba(27,35,64,.08), 0 6px 18px rgba(27,35,64,.09)`): el horario y el panel.
- **Diapositiva** (`0 0 0 1px rgba(27,35,64,.1), 0 18px 40px rgba(27,35,64,.18)`): la vista previa grande.
- **Bloque levantado** (`0 0 0 3px #fff, 0 0 0 6px #1B2340, 0 12px 24px rgba(27,35,64,.2)`): la materia elegida.

## Components

- **Bloque de materia:** un botón con `aria-pressed`, color plano, nombre, nombre de la paleta y sticker de 66 px girado −8°. Al pasar el ratón sube 2 px y el sticker se endereza. Al elegirlo aparece la cinta con un ease-out (cubic-bezier(.16,1,.3,1)).
- **Sello de paso:** un círculo de 30 px con borde punteado y número. Completado, se rellena del acento, gira −8° y muestra un check SVG.
- **Matriz de estilo y diseño:** 3 columnas de estilo por 3 filas de diseño, cada celda es la portada real a la misma escala. La elegida lleva un anillo de 3 px del acento.
- **Botón de descarga:** una cápsula del color del acento con un icono SVG de descarga. Está en la cabecera (compacto) y al pie del panel (58 px de alto).
- **Campos:** 46 px de alto, borde de 1,5 px, foco con un contorno de 3 px del acento. El índice lleva los números 1–4 a la izquierda; la comparación, «vs.» en medio.

## Do's and Don'ts

- **Do:** mostrar siempre la diapositiva real; nunca una ilustración de cómo quedará.
- **Do:** usar stickers del kit como imágenes de la interfaz; nunca emoji ni glifos.
- **Do:** respetar `prefers-reduced-motion`, que apaga transiciones y el giro del bloque elegido.
- **Don't:** poner rótulos o kickers encima de los títulos.
- **Don't:** usar degradados de color, cristal decorativo o sombras duras sin desenfoque.
- **Don't:** introducir un modo oscuro: el mundo es papel claro.
