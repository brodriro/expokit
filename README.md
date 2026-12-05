# ExpoKit 🎨

**Tu próxima exposición, lista en 2 minutos.** Toca tu materia en el horario, elige cómo se ve, ponle tu nombre y descarga una presentación con diseño profesional y stickers para decorarla. Ábrela en PowerPoint, Google Slides o Canva.

![La web de ExpoKit: eliges tu materia en el horario, luego el estilo y el diseño, y ves la diapositiva real al instante](docs/img/web.png)

---

## Tan fácil como mirar tu horario

La web está pensada para que la entiendas sin leer instrucciones. Son tres pasos, siempre a la vista en la parte de arriba, y cada uno se marca con un sello ✓ cuando lo completas.

1. **📅 Elige tu materia en el horario.** Cada materia es un bloque de color con su sticker, ordenado por días y horas, como el horario que pegas en tu cuaderno. La que eliges se levanta, queda sujeta con cinta y toda la página toma su color.
2. **🎨 Elige cómo se ve.** Una cuadrícula de 3×3 te muestra la portada real en los 3 estilos y los 3 diseños, todas al mismo tamaño, para que las compares de un vistazo y toques la que más te guste.
3. **✏️ Escribe tus datos.** Título, subtítulo, tu nombre, curso, colegio, fecha, las 4 partes del índice y las dos cosas que comparas. Lo que dejes vacío queda con el texto de ejemplo.

Mientras tanto, la **diapositiva real** se queda fija a la izquierda y cambia con cada letra que escribes: lo que ves es exactamente lo que descargas. Puedes recorrer las 9 diapositivas con las flechas (también con ← y → del teclado) y ver todos los stickers del tema. El botón **Descargar .pptx** está siempre a mano, arriba y al final del formulario.

- 💾 **Tus datos se guardan solos** en el navegador: si cierras la página, al volver sigue todo como lo dejaste.
- 🔗 **La dirección guarda tu combinación.** El enlace termina en `#materia-estilo-diseño` (por ejemplo, `#biologia-divertido-b`), así que puedes compartirlo y se abre con esa misma elección.
- 📱 **También se ve en el celular**, aunque está pensada para armar tu exposición en la computadora.

---

## ¿Por qué ExpoKit?

Armar una buena exposición en el colegio no debería consumir la tarde entera eligiendo colores y fuentes. ExpoKit te entrega la estructura y el diseño para que te concentres en lo importante: **qué vas a contar**.

- ✏️ **Personalizada antes de descargarla.** Escribe el título, el subtítulo, tu nombre, el curso, el colegio, el índice y la comparación. La vista previa cambia mientras escribes.
- 🧭 **Te guía mientras escribes.** Cada diapositiva trae un texto de ejemplo que te dice qué poner: la idea principal, un dato curioso, cuatro hitos en la línea de tiempo y la bibliografía en formato APA.
- 📽️ **Pensada para proyectarse.** Ningún texto baja de 18 pt, así que se lee bien desde la última fila.
- 🧩 **100 % editable.** Cada texto y cada sticker es un elemento suelto: puedes moverlo, girarlo, cambiarlo de tamaño o borrarlo.
- 🔤 **Se ve igual en cualquier computadora.** Solo usa fuentes que vienen con Windows y Mac y que están en Google Slides.

---

## 12 temas, cada uno con su personalidad

Historia, Economía, Biología, Ciencias Sociales, Literatura, Religión, Negocios, Matemáticas, Física y Química, Tecnología, Política e Inglés. Cada tema tiene su propia paleta, sus fuentes y un fondo que lo representa: pergamino para Historia, papel cuadriculado para Matemáticas, una terminal para Tecnología, un hemiciclo parlamentario para Política y bocadillos de diálogo para Inglés.

![Las portadas de los 12 temas y la biblioteca de stickers](docs/img/temas.png)

---

## 9 combinaciones por tema

Combina **3 estilos** con **3 diseños** hasta encontrar el que va contigo.

| Estilo | Para qué sirve |
|---|---|
| 🎉 **Divertido** | Confeti, tarjetas inclinadas, etiquetas de colores y muchos stickers |
| 🌈 **Colorido** | Cada parte de la exposición tiene su propio color |
| 💼 **Profesional** | Sobrio y ordenado, con stickers discretos, para exposiciones formales |

| Diseño | Cómo se ve |
|---|---|
| **Clásico** | El título arriba y el contenido a todo lo ancho |
| **Banda lateral** | Una franja de color a la izquierda con el título y un sticker |
| **Tarjeta** | El contenido flota sobre una tarjeta encima del fondo del tema |

![Un mismo tema en sus 9 combinaciones de estilo y diseño](docs/img/variantes.png)

---

## 9 diapositivas que cuentan una historia completa

Portada, índice, idea principal, línea de tiempo, comparación, cita destacada, conclusiones, fuentes con «¡Gracias!» y **una hoja con los 22 stickers** del tema para copiar y pegar donde quieras.

![Las 9 diapositivas de una plantilla con el diseño Banda lateral](docs/img/plantilla.png)

---

## 253 stickers originales

Cada tema trae 21 stickers dibujados para él: una corona de laurel para Historia, un ADN para Biología, un dron para Tecnología, una papeleta de voto para Política, un autobús de dos pisos para Inglés… ¿Solo quieres los stickers? Elige **«Biblioteca de stickers»** y descarga una presentación con todos, ordenados por tema y con su nombre.

---

## Cómo se usa

1. **Toca tu materia** en el horario (o la «Biblioteca de stickers» si solo quieres stickers).
2. **Elige la portada** que más te guste en la cuadrícula de estilos y diseños.
3. **Escribe tus datos** y mira cómo cambia la diapositiva.
4. **Descarga** el `.pptx` y termínalo en PowerPoint, Google Slides o Canva.

---

## Para desarrolladores

ExpoKit es una web estática, sin dependencias ni paso de compilación.

- `web/kit.js` es la única fuente del diseño: stickers, temas, fondos y el modelo de cada diapositiva. Lo usan la web, la exportación a `.pptx` y el generador del deck.
- `web/index.html` y `web/app.js` contienen la interfaz (el horario, la cuadrícula de estilos, el formulario y la vista previa) y la exportación con [PptxGenJS](https://gitbrent.github.io/PptxGenJS/).
- `PRODUCT.md` describe para quién es ExpoKit y sus principios; `DESIGN.md` documenta el sistema visual de la web: colores por materia, tipografía, sombras y componentes.
- `tools/build-deck.cjs` genera `deck/project/`, el deck de vista previa.

```bash
python -m http.server 5178 --directory web   # abre http://localhost:5178
node tools/build-deck.cjs <URL de la web>    # regenera el deck
```

Para revisar las diapositivas, abre `http://localhost:5178/_test.html?t=<tema>&s=<estilo>&d=<a|b|c>`.

`web/_shot.html` genera las imágenes de este README. Con el servidor local en marcha, abre:

- `?m=temas`
- `?m=variantes&t=<tema>`
- `?m=plantilla&t=<tema>&s=<estilo>&d=<a|b|c>`

Luego haz una captura de 1440 px de ancho y guárdala en `docs/img/`.
