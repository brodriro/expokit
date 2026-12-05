# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es

**ExpoKit** es un kit de plantillas de exposición para estudiantes de secundaria. Todo el texto visible está en español. Tiene 12 temas (asignaturas): historia, economia, biologia, sociales, literatura, religion, negocios, matematicas, ciencias, tecnologia, politica e ingles. Cada uno se puede usar en 3 estilos (`divertido`, `colorido`, `profesional`: decoración, color y cantidad de stickers) combinados con 3 diseños (`a` Clásico, `b` Banda lateral, `c` Tarjeta: la distribución de cada diapositiva), es decir 9 variantes por tema. Además existe el tema `stickers`, la «Biblioteca de stickers».

El proyecto tiene dos entregables, y los dos se publican como Claude Artifacts:

- **Web** (`web/`): artifact `349e207f-3672-4700-a2ae-fb18da5b9ebb`, URL https://claude.ai/artifact/7VrScHStQJhf3Kpt2Tai6n.
  - Permite elegir tema, estilo y diseño, ver la vista previa, personalizar los textos y descargar un `.pptx`.
  - Se publican solo `index.html`, `kit.js` y `app.js`, y el artifact declara la capacidad `downloads`.
- **Deck de vista previa** (`deck/project/`): artifact tipo Slides `cdde255f-2909-47cc-82ba-556999b291c5`.
  - Lo genera el script, nunca se edita a mano.
  - Se publica con `publish_files` en modo patch: `deck.json`, `deck.css` y `slides/*.html`.

Repositorio: `git@github.com:brodriro/expokit.git` (https://github.com/brodriro/expokit). No hay `package.json`, linter ni tests automáticos.

**Commits:** los mensajes no llevan el id ni el enlace de la sesión de Claude.

## Comandos

```powershell
python -m http.server 5178 --directory web    # web local (config "kit-web" en .claude/launch.json)
node tools/build-deck.cjs https://claude.ai/artifact/7VrScHStQJhf3Kpt2Tai6n   # regenera deck/project/
```

Para comprobar el trabajo con el servidor local en marcha:

- `http://localhost:5178/_test.html?t=<id-tema>&s=<estilo>&d=<a|b|c>` muestra en una cuadrícula todas las diapositivas de un tema.
- `t=covers` muestra las portadas de todos los temas.
- `index.html#<tema>-<estilo>-<diseño>` abre la web con esa combinación ya elegida.

## Arquitectura

**`web/kit.js` es la única fuente de verdad del diseño.**

- Usa UMD: en el navegador queda como `window.KIT` y en Node se carga con `require`. Así lo usan a la vez la web y `tools/build-deck.cjs`.
- **Stickers:**
  - El objeto `S` tiene un SVG por sticker en un viewBox de 200×200. `LABEL` guarda sus nombres en español.
  - `sticker(name, id, size)` les añade el borde troquelado blanco con un filtro SVG. Ese `id` tiene que ser único en cada página.
- **Temas:**
  - Cada entrada de `THEMES` tiene colores (`c`), una paleta de 4 colores (`pal`), fuentes, layout, stickers (`st`) y textos de ejemplo (`sample`).
  - Los stickers de cada tema se completan con las listas `EXTRA` y `EXTRA2`.
  - `SUBJECTS` son los 12 temas de asignatura. El tema `stickers` tiene `kind: 'pack'` y arma sus hojas a partir de los `st` de `SUBJECTS`.
- **Fondos:** `bgSVG(th, variante, uid, estilo, diseño)` crea el fondo de cada diapositiva a partir de `MOTIF` (uno por tema). `overlay()` añade el confeti y las franjas según el estilo. El diseño `b` pinta la franja con `pal[0]` (contenido de x=600 a 1820); el `c` usa el fondo de portada del tema con un panel claro encima (contenido de x=160 a 1760, y=80 a 1000).
- **`build(th, info, style, design)`** devuelve una lista de diapositivas. Cada una tiene un `bg` y una lista de elementos con coordenadas en px de un lienzo de 1920×1080. Los tipos de elemento son:
  - `text`: lleva `face`, `size`, `bold`, `align` y, opcionalmente, `bullets`.
  - `rect` y `ellipse`.
  - `sticker`: lleva `name`, `s` y `rot`.
  - Los temas normales dan 9 diapositivas (`SLIDE_NAMES`); la última es la hoja con todos los stickers del tema más `chispa`. El pack da 13: una portada y una hoja por asignatura. Su portada coloca el primer sticker de cada asignatura en listas fijas de posiciones (una por diseño): si se añade una asignatura, hay que añadir un hueco en cada lista.
- **Vista previa HTML:** `slideInner()` y `elHTML()` convierten ese modelo en HTML. Lo usan la web, `_test.html` y el deck.

**`web/app.js`** contiene la interfaz y la exportación:

- Guarda el estado en `localStorage` (`kit-datos`).
- Los textos que no ha tocado el usuario salen del `sample` del tema. Si el usuario cambia el título, los demás textos pasan a ser genéricos (`GENERIC`).
- `makePptx()` convierte el mismo modelo a PptxGenJS 3.12.0. Detalles de la conversión:
  - Escala: 144 px = 1 pulgada, y 1 px de fuente = 0,5 pt.
  - Los fondos se rasterizan como JPEG y los stickers como PNG de 480 px, todo mediante canvas.
- La librería se carga desde jsDelivr y, si falla, desde unpkg (`loadLib`). En cdnjs la versión 3.12.0 da 404.
- La descarga usa `claude.use('downloads')`. Si no está disponible (pruebas locales), usa un `<a download>`.

**`tools/build-deck.cjs`** importa `kit.js` y escribe el deck:

- Las diapositivas son la portada, cómo usar, estilos, una portada por cada tema (`t-<id>`, rotando estilo y diseño), estructura y cierre.
- Cualquier cambio en `kit.js` exige volver a ejecutarlo y republicar los dos artifacts.

`web/_test.html` y `web/_vendor/` (una copia local de pptxgen para pruebas) **no se publican**.

## Restricciones de diseño

- **Fuentes de las diapositivas:**
  - Solo se usan Georgia, Trebuchet MS, Verdana, Arial y Courier New, porque están en Windows, Mac y Google Slides.
  - Fredoka y Nunito Sans se usan solo en la interfaz de la web.
- **Tamaño mínimo de texto:** 36 px de lienzo para el contenido y 24 px para el pie, es decir, al menos 18 pt en el pptx. Está pensado para proyectar.
- **CSP del artifact:** los scripts solo pueden venir de CDNs permitidos.
- **Stickers nuevos:** tienen que aparecer también en la «Biblioteca de stickers».
  - Si se añaden a los `st`/EXTRA de un tema, entran solos. Si no son de ningún tema, hay que añadirlos a mano a una hoja de la biblioteca.
  - Cada tema tiene una sola hoja (`stickerSheet`) con 24 huecos: 8×3 en los diseños Clásico y Tarjeta, 6×4 en Banda lateral. Hoy hay 21 stickers por tema más `chispa` (253 en total), así que quedan 2 huecos libres. Si un tema pasa de 23 stickers, hay que reducir el tamaño de la cuadrícula o añadir otra hoja.
  - Hay que actualizar los recuentos que aparecen en los textos de la web y del deck.
- **Verificación del .pptx:** se puede comprobar en PowerPoint real exportando las diapositivas a PNG con COM desde PowerShell. Lo que escribe la vista previa HTML no siempre coincide con el pptx (rotaciones, saltos de línea), así que revísalos los dos.
