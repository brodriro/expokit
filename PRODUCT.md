# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Una estudiante de secundaria que prepara sola una exposición para el colegio. La arma en casa desde una computadora (laptop o PC), muchas veces con poco tiempo. El celular sirve, como mucho, para mirar. Necesita salir con un archivo de diapositivas que se vea bien y que pueda terminar ella misma.

## Product Purpose

ExpoKit convierte un tema escolar en una presentación lista para editar. La estudiante elige un tema, un estilo y un diseño, escribe sus datos y las partes de su exposición, y descarga un `.pptx` de 9 diapositivas. Lo termina en PowerPoint, Google Slides o Canva. Hay éxito cuando la descarga ocurre en pocos minutos, sin dudas sobre qué hacer después.

## Positioning

Cada plantilla está pensada para una exposición escolar concreta, no para presentaciones en general:

- Tiene la estructura que pide el colegio: índice, idea principal, línea de tiempo, comparación, cita, conclusiones y fuentes en APA.
- Trae textos guía que dicen qué escribir en cada parte.
- Incluye stickers originales del tema, que se pueden mover y editar.
- Ya sale personalizada con el nombre, el curso y el colegio antes de descargarla.

## Operating Context

- **Archivo de salida:** el `.pptx` se abre en PowerPoint, Google Slides o Canva.
- **Dónde se ve:** la exposición se proyecta en el aula.
- **Cómo se publica:** la web funciona como un Claude Artifact.
  - Los scripts solo pueden venir de CDNs permitidos.
  - La descarga pasa por `claude.use('downloads')`.

## Capabilities and Constraints

- **Contenido:**
  - 12 temas de asignatura más la «Biblioteca de stickers».
  - 3 estilos: divertido, colorido y profesional.
  - 3 diseños: Clásico, Banda lateral y Tarjeta.
  - 9 diapositivas por plantilla.
  - 253 stickers SVG.
- **Personalización:** título, subtítulo, nombre, curso, colegio y fecha, las 4 partes del índice y los 2 elementos de la comparación. Los datos se guardan en `localStorage`.
- **Técnica:**
  - Es una web estática, sin compilación.
  - `web/kit.js` es la fuente del diseño de las diapositivas.
  - `web/app.js` contiene la interfaz y la exportación con PptxGenJS 3.12.0, que se carga desde jsDelivr o unpkg.
- **Diapositivas:**
  - Fuentes: solo Georgia, Trebuchet MS, Verdana, Arial y Courier New.
  - Texto mínimo de 18 pt.

## Brand Commitments

- El nombre **ExpoKit** se mantiene.
- Los **stickers** (SVG originales con borde blanco troquelado) son el sello visual. Deben protagonizar la web.
- Todo el texto visible está en español, con trato de «tú».

## Evidence on Hand

- Capturas reales en `docs/img/`: `web.png`, `temas.png`, `variantes.png` y `plantilla.png`.
- No hay testimonios, cifras de uso, colegios clientes ni premios. No se deben inventar.

## Product Principles

1. **Del tema al archivo en minutos.** Cada pantalla acerca a la descarga; nada distrae de ella.
2. **Que se entienda sin instrucciones.** Una estudiante debe saber qué elegir, qué escribir y qué pasa después, sin leer un manual.
3. **Lo que ves es lo que descargas.** La vista previa es la diapositiva real, con los datos de la estudiante.
4. **Ella termina el trabajo.** La plantilla guía, pero todo queda editable.

## Accessibility & Inclusion

- Navegable con teclado y foco visible.
- Contraste AA en la interfaz.
- Respeta `prefers-reduced-motion`.
- Funciona en pantallas de laptop de 1280 px o más. En el celular se puede usar aunque no sea lo principal.
