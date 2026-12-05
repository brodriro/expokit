// Genera el deck de vista previa (formato Slides) a partir de web/kit.js.
// Uso: node tools/build-deck.cjs [URL de la web]
const fs = require('fs');
const path = require('path');
const KIT = require('../web/kit.js');

const ROOT = path.join(__dirname, '..', 'deck');
const P = path.join(ROOT, 'project');
fs.mkdirSync(path.join(P, 'slides'), { recursive: true });
const webUrl = process.argv[2] || '';
const esc = KIT.esc;

const css = `section{padding:128px;background:#F7F4EE;color:#1F2433;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box}
section.tema{padding:0}
section.oscuro{background:#1B2340;color:#F6F1E7}
.eyebrow{font-size:26px;font-weight:700;letter-spacing:4px;text-transform:uppercase;color:#B5432F;margin:0 0 28px}
.oscuro .eyebrow{color:#FFC857}
.titulo{font-family:Georgia,'Times New Roman',serif;font-size:104px;line-height:1.04;margin:0;font-weight:700;color:#F6F1E7}
.titulo-2{font-family:Georgia,'Times New Roman',serif;font-size:72px;line-height:1.08;margin:0 0 56px;font-weight:700;color:#1B2340}
.lead{font-size:36px;line-height:1.4;color:#C9D0E6;margin:40px 0 0}
.pasos{display:flex;gap:40px}
.paso{flex:1;background:#FFFFFF;border-radius:28px;padding:48px;border:3px solid #E6DED0}
.paso .num{width:88px;height:88px;border-radius:50%;background:#1B2340;color:#FFC857;font-size:44px;line-height:88px;text-align:center;font-weight:700;margin:0 0 32px;font-family:Georgia,serif}
.paso h3{font-family:Georgia,'Times New Roman',serif;font-size:44px;line-height:1.1;margin:0 0 16px;color:#1B2340}
.paso .txt{font-size:30px;line-height:1.4;margin:0;color:#4A5068}
.nota{font-size:28px;line-height:1.4;color:#4A5068;margin:48px 0 0}
.grid8{display:grid;grid-template-columns:repeat(5,1fr);gap:24px}
.tile{background:#FFFFFF;border-radius:22px;padding:32px 36px;border:3px solid #E6DED0}
.tile .n{font-family:Georgia,serif;font-size:56px;line-height:1;font-weight:700;color:#B5432F;margin:0 0 16px}
.tile h3{font-size:34px;line-height:1.15;margin:0 0 10px;color:#1B2340;font-family:Georgia,'Times New Roman',serif}
.tile .txt{font-size:24px;color:#4A5068;margin:0;line-height:1.35}
.cta{font-size:40px;line-height:1.35;color:#F6F1E7;margin:40px 0 0}
.cta a{color:#FFC857}
.fuentes{font-size:28px;line-height:1.45;color:#C9D0E6;margin:56px 0 0}
`;

const slides = {};
const stk = (name, id, x, y, s, rot) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;transform:rotate(${rot}deg)">${KIT.sticker(name, id, s)}</div>`;

// Portada del deck
slides.cover = `<section id="cover" class="oscuro" data-transition="fade">
<div style="position:absolute;left:1090px;top:110px;width:860px;height:860px;border-radius:50%;background:#232C4F"></div>
${[['pergamino', 1180, 150, 250, -10], ['adn', 1470, 110, 230, 8], ['libro', 1680, 330, 220, -6], ['pi', 1160, 430, 220, 6], ['cohete', 1420, 380, 270, -4], ['globo', 1240, 680, 230, 10], ['atomo', 1500, 680, 230, -8], ['robot', 1720, 600, 190, 12], ['chispa', 1730, 130, 130, 0]].map((a, i) => stk(a[0], 'cv' + i, a[1], a[2], a[3], a[4])).join('\n')}
<div style="position:absolute;left:128px;top:0;width:960px;height:1080px;display:flex;flex-direction:column;justify-content:center">
<p class="eyebrow">ExpoKit · Exposiciones de secundaria</p>
<h1 class="titulo">ExpoKit: plantillas escolares con stickers</h1>
<p class="lead">10 temas con 3 estilos y 3 diseños cada uno, más una biblioteca con todos los stickers. Elige, personaliza con tu nombre y descarga en PowerPoint.</p>
</div>
<aside>Este deck es la vista previa de ExpoKit: una portada de muestra por tema. Las plantillas completas (10 diapositivas cada una) se descargan como .pptx desde la web de ExpoKit.</aside>
</section>`;

slides['como-usar'] = `<section id="como-usar">
<h2 class="titulo-2">Cómo usar ExpoKit</h2>
<div class="pasos">
<div class="paso"><p class="num">1</p><h3>Elige tu tema</h3><p class="txt">Diez temas, tres estilos (divertido, colorido o profesional) y tres diseños (clásico, banda lateral o tarjeta): Historia, Economía, Biología, Ciencias Sociales, Literatura, Religión, Negocios, Matemáticas, Física y Química, y Tecnología.</p></div>
<div class="paso"><p class="num">2</p><h3>Personaliza</h3><p class="txt">Escribe el título, el subtítulo, tu nombre, el curso, el colegio y la fecha. La vista previa se actualiza al instante.</p></div>
<div class="paso"><p class="num">3</p><h3>Descarga el .pptx</h3><p class="txt">Ábrelo en PowerPoint, Google Slides o Canva y reemplaza los textos de ejemplo por tu contenido.</p></div>
</div>
<p class="nota">Cada sticker es una imagen aparte: puedes moverlo, cambiarlo de tamaño o borrarlo.</p>
</section>`;

slides.estilos = `<section id="estilos">
<h2 class="titulo-2">Tres estilos y tres diseños para cada tema</h2>
<div class="pasos">
<div class="paso"><div style="height:150px;position:relative">${stk('chispa', 'es0', 0, 0, 140, -10)}${stk('corona', 'es1', 150, 10, 130, 8)}</div><h3>Divertido</h3><p class="txt">Confeti en los bordes, tarjetas un poco inclinadas, etiquetas de colores y más stickers.</p></div>
<div class="paso"><div style="height:150px;position:relative">${stk('operaciones', 'es2', 0, 0, 140, -6)}${stk('arcoiris', 'es3', 150, 10, 130, 6)}</div><h3>Colorido</h3><p class="txt">Cada parte de la exposición con su propio color: índice, tarjetas, línea de tiempo y comparación.</p></div>
<div class="paso"><div style="height:150px;position:relative">${stk('maletin', 'es4', 0, 10, 130, 0)}</div><h3>Profesional</h3><p class="txt">Sobrio y ordenado, con pocos stickers y más pequeños. Ideal para exposiciones formales.</p></div>
</div>
<p class="nota">Además, cada tema tiene 3 diseños de página: Clásico, Banda lateral (título en una franja de color) y Tarjeta (contenido sobre una tarjeta). Son 9 combinaciones por tema; las portadas siguientes muestran algunas.</p>
</section>`;
const order = ['cover', 'como-usar', 'estilos'];
KIT.THEMES.forEach((th, i) => {
  const id = 't-' + th.id;
  const sty = ['divertido', 'colorido', 'profesional'][i % 3];
  const des = ['a', 'b', 'c'][(i + Math.floor(i / 3)) % 3], desName = KIT.DESIGNS.find(d => d.id === des).name;
  const s = KIT.build(th, { nombre: 'Tu nombre', curso: '3.º de secundaria', colegio: 'Nombre del colegio', fecha: '2026' }, sty, des)[0];
  const bg = th.cover === 'dark' ? th.c.cbg : th.c.bg;
  slides[id] = `<section id="${id}" class="tema" style="background:#${bg}"${i < KIT.THEMES.length - 1 ? ' data-transition="fade"' : ''}>
${KIT.slideInner(th, s, 'z' + th.id.slice(0, 4), sty, des)}
<aside>${esc(`Tema ${i + 1} de ${KIT.THEMES.length}: ${th.name}, mostrado en estilo ${sty} con el diseño «${desName}». Se puede combinar con cualquiera de los 3 estilos y los 3 diseños. Paleta: ${th.estilo}. Fuentes: ${th.head} (títulos) y ${th.body} (texto). Stickers: ${th.st.map(n => KIT.LABEL[n]).join(', ')}.`)}</aside>
</section>`;
  order.push(id);
});

const desc = ['Título, subtítulo, nombre, curso y colegio', 'Las cuatro partes que escribes en la web', 'Texto, tres puntos clave y un dato curioso', 'Cuatro hitos con año y explicación', 'Dos columnas frente a frente', 'Una frase grande para captar atención', 'Tres ideas finales en tarjetas', 'Bibliografía en formato APA y ¡Gracias!', 'Los primeros 11 stickers del tema para copiar y pegar', 'Otros 10 stickers del tema'];
slides.estructura = `<section id="estructura">
<h2 class="titulo-2">Cada plantilla trae 10 diapositivas</h2>
<div class="grid8">
${KIT.SLIDE_NAMES.map((n, i) => `<div class="tile"><p class="n">${i + 1}</p><h3>${esc(n)}</h3><p class="txt">${esc(desc[i])}</p></div>`).join('\n')}
</div>
</section>`;
order.push('estructura');

slides.cierre = `<section id="cierre" class="oscuro">
${stk('estrella', 'ci0', 1560, 140, 220, 10)}${stk('bombilla', 'ci1', 1600, 640, 230, -8)}
<p class="eyebrow">Siguiente paso</p>
<h2 class="titulo" style="max-width:1300px">Elige tu tema y descarga tu plantilla</h2>
<p class="cta">${webUrl ? `Abre la web: <a href="${esc(webUrl)}">ExpoKit</a>` : 'Abre la web de ExpoKit para personalizar y descargar.'}</p>
<p class="fuentes">Fuentes usadas: Georgia, Trebuchet MS, Verdana, Arial y Courier New. Vienen instaladas en Windows y Mac, y están en Google Slides, así que el diseño se ve igual en cualquier computadora.</p>
</section>`;
order.push('cierre');

const deck = {
  v: 5,
  createdOnFiles: { v: 1, at: '2026-12-04T23:01:42Z' },
  lists: 'css',
  format: { v: 1, shared: ['project/deck.css'] },
  title: 'ExpoKit — Plantillas escolares',
  order,
  cover: 'cover',
  sections: {
    s1: { description: 'Qué es ExpoKit, cómo usarlo y sus tres estilos', start: 'cover' },
    s2: { description: 'Una portada de muestra por cada uno de los 10 temas y la biblioteca de stickers', start: 't-historia' },
    s3: { description: 'Qué incluye cada plantilla y dónde descargarla', start: 'estructura' }
  },
  faces: {},
  designSystems: []
};
fs.writeFileSync(path.join(P, 'deck.json'), JSON.stringify(deck, null, 1));
fs.writeFileSync(path.join(P, 'deck.css'), css);
for (const [id, html] of Object.entries(slides)) fs.writeFileSync(path.join(P, 'slides', id + '.html'), html + '\n');
const sizes = Object.entries(slides).map(([id, h]) => id + ':' + Math.round(h.length / 1024) + 'KB');
console.log('ok', order.length, 'slides', sizes.join(' '));
