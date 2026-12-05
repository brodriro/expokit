# ExpoKit

Plantillas de exposición para estudiantes de secundaria. Incluye:

- **10 temas:** Historia, Economía, Biología, Ciencias Sociales, Literatura, Religión, Negocios, Matemáticas, Física y Química, y Tecnología.
- **3 estilos por tema:** divertido, colorido y profesional.
- **Biblioteca de stickers:** 211 stickers SVG originales.

La web permite elegir un tema y un estilo, ver la vista previa, personalizar los textos y descargar la plantilla en `.pptx`. Esa plantilla se abre en PowerPoint, Google Slides o Canva.

## Estructura

- `web/`: la web.
  - `index.html` es la página.
  - `kit.js` contiene los stickers, los temas, los fondos y el modelo de cada diapositiva.
  - `app.js` contiene la interfaz y la exportación con PptxGenJS.
- `tools/build-deck.cjs`: genera `deck/project/`, el deck de vista previa, a partir de `web/kit.js`.

## Uso local

```bash
python -m http.server 5178 --directory web
node tools/build-deck.cjs <URL de la web>
```

Para revisar las diapositivas de un tema, abre `http://localhost:5178/_test.html?t=<tema>&s=<estilo>`.
