{
  const K = window.KIT;
  const $ = id => document.getElementById(id);
  const PERSONAL = ['nombre', 'curso', 'colegio', 'fecha'];
  const TOPIC = ['titulo', 'subtitulo', 'idx0', 'idx1', 'idx2', 'idx3', 'cmp0', 'cmp1'];
  /* Color de cada materia en el horario (solo interfaz). Todos llevan texto blanco con contraste AA,
     salvo la biblioteca, que es amarilla con tinta. */
  const HC = { historia: 'A1452A', economia: '1E4E8C', biologia: '2F7A4A', sociales: '0E7C86', literatura: '8E2A5A', religion: '7A5A12', negocios: 'B4461A', matematicas: '2F55D4', ciencias: '5B3FC4', tecnologia: '3A4A63', politica: '9B1C31', ingles: 'BE185D', stickers: 'F2B705' };
  const INK = { stickers: '1B2340' };
  const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const POR_FILA = DIAS.length;
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  let theme = K.THEMES[0], style = 'colorido', design = 'a', cur = 0, edited = {};
  let info = { nombre: '', curso: '', colegio: '', fecha: '' };
  let done = { materia: false, look: false };
  try {
    const s = JSON.parse(localStorage.getItem('kit-datos') || 'null');
    if (s) {
      info = Object.assign(info, s.info || {}); edited = s.edited || {}; done = Object.assign(done, s.done || {});
      if (K.STYLES.some(x => x.id === s.style)) style = s.style;
      if (K.DESIGNS.some(x => x.id === s.design)) design = s.design;
      if (K.THEMES.some(x => x.id === s.theme)) theme = K.THEMES.find(x => x.id === s.theme);
    }
  } catch (e) { /* sin almacenamiento */ }
  const save = () => { try { localStorage.setItem('kit-datos', JSON.stringify({ info, edited, style, design, theme: theme.id, done })); } catch (e) { /* nada */ } };

  /* Datos efectivos. Título, subtítulo, índice y comparación: lo que escribió la alumna;
     si no escribió nada, el ejemplo del tema; y si ya cambió el título, textos genéricos
     para que no quede el índice del tema de ejemplo. */
  const sampleOf = (th, f) => {
    const d = K.defaults(th);
    if (f.startsWith('idx')) return d.idx[+f[3]];
    if (f.startsWith('cmp')) return d.cmp[+f[3]];
    return d[f];
  };
  const genericOf = f => f === 'subtitulo' ? 'Escribe aquí tu subtítulo' : f.startsWith('idx') ? K.GENERIC.idx[+f[3]] : K.GENERIC.cmp[+f[3]];
  const valueOf = (th, f) => {
    const v = (info[f] || '').trim();
    if (edited[f] && v) return v;
    const newTopic = edited.titulo && (info.titulo || '').trim();
    if (newTopic && f !== 'titulo') return genericOf(f);
    return sampleOf(th, f);
  };
  const data = th => {
    const d = K.defaults(th);
    const o = {};
    ['titulo', 'subtitulo'].forEach(f => { o[f] = valueOf(th, f); });
    PERSONAL.forEach(f => { o[f] = (info[f] || '').trim() || d[f]; });
    o.idx = [0, 1, 2, 3].map(i => valueOf(th, 'idx' + i));
    o.cmp = [0, 1].map(i => valueOf(th, 'cmp' + i));
    return o;
  };

  /* Diapositiva escalada dentro de un marco 16:9 */
  const ro = new ResizeObserver(es => es.forEach(e => { const sl = e.target.firstElementChild; if (sl) sl.style.transform = 'scale(' + (e.target.clientWidth / 1920) + ')'; }));
  let n = 0;
  function paint(frame, th, slide, s, d) {
    frame.innerHTML = '<div class="sl" style="background:#' + (slide.bg === 'cover' ? th.c.cbg : th.c.bg) + '">' + K.slideInner(th, slide, 'u' + (n++), s || style, d || design) + '</div>';
    frame.firstElementChild.style.transform = 'scale(' + (frame.clientWidth / 1920) + ')';
    ro.observe(frame);
  }

  /* Marca */
  $('marca').innerHTML = K.sticker('chispa', 'mk', 38) + 'ExpoKit';

  /* ---------- Paso 1: el horario ---------- */
  const SUBJ = K.THEMES.filter(t => !t.kind), PACK = K.THEMES.find(t => t.kind === 'pack');
  const horario = $('horario');
  const matBtn = th => '<button class="mat" type="button" data-id="' + th.id + '" aria-pressed="false" style="--c:#' + HC[th.id] + (INK[th.id] ? ';--ci:#' + INK[th.id] : '') + '">' +
    '<b>' + K.esc(th.name) + '</b><span>' + K.esc(th.estilo) + '</span>' +
    '<i class="st" aria-hidden="true">' + K.sticker(th.st[0], 'h' + th.id, 66) + '</i></button>';
  let hh = '<span class="esq" aria-hidden="true"></span>' + DIAS.map(d => '<span class="dia" aria-hidden="true">' + d + '</span>').join('');
  Array.from({ length: Math.ceil(SUBJ.length / POR_FILA) }, (_, r) => r).forEach(r => {
    hh += '<span class="hora" aria-hidden="true">' + (r + 1) + '.ª hora</span>' + SUBJ.slice(r * POR_FILA, r * POR_FILA + POR_FILA).map(matBtn).join('');
  });
  hh += '<span class="hora" aria-hidden="true">Taller</span>' +
    '<button class="mat taller" type="button" data-id="' + PACK.id + '" aria-pressed="false" style="--c:#' + HC.stickers + ';--ci:#' + INK.stickers + '">' +
    '<span class="tx"><b>' + K.esc(PACK.name) + '</b><span>Solo stickers: todos los del kit, ordenados por materia</span></span>' +
    '<span class="desfile" aria-hidden="true">' + SUBJ.map(t => '<i>' + K.sticker(t.st[1], 'dp' + t.id, 54) + '</i>').join('') + '</span></button>';
  horario.innerHTML = hh;
  horario.addEventListener('click', e => {
    const b = e.target.closest('.mat');
    if (!b) return;
    done.materia = true;
    select(b.dataset.id, true);
  });

  /* ---------- Vista previa grande + miniaturas ---------- */
  const thumbs = $('thumbs');
  let thumbKey = '', total = K.SLIDE_NAMES.length;
  function makeThumbs(slides) {
    const key = theme.id + '|' + slides.map(s => s.name).join('|');
    if (key === thumbKey) return;
    thumbKey = key;
    thumbs.innerHTML = slides.map((s, i) => '<button class="th" type="button" data-i="' + i + '" aria-label="Ver diapositiva ' + (i + 1) + ': ' + K.esc(s.name) + '"><div class="frame" aria-hidden="true"></div><small>' + (i + 1) + '. ' + K.esc(s.name) + '</small></button>').join('');
  }
  const go = i => { cur = Math.max(0, Math.min(total - 1, i)); render(); const b = thumbs.children[cur]; if (b) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
  thumbs.addEventListener('click', e => { const b = e.target.closest('.th'); if (b) go(+b.dataset.i); });
  $('prev').addEventListener('click', () => go(cur - 1));
  $('next').addEventListener('click', () => go(cur + 1));
  document.addEventListener('keydown', e => {
    if (e.target.closest('input')) return;
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft') go(cur - 1);
  });

  const nameOf = (list, id) => list.find(x => x.id === id).name;
  function render() {
    const slides = K.build(theme, data(theme), style, design);
    total = slides.length;
    if (cur >= total) cur = 0;
    makeThumbs(slides);
    paint($('big'), theme, slides[cur]);
    $('big').setAttribute('aria-label', 'Diapositiva ' + (cur + 1) + ' de ' + total + ': ' + slides[cur].name);
    $('donde').textContent = (cur + 1) + ' de ' + total + ' · ' + slides[cur].name;
    $('prev').disabled = cur === 0;
    $('next').disabled = cur === total - 1;
    thumbs.querySelectorAll('.th').forEach((b, i) => { paint(b.querySelector('.frame'), theme, slides[i]); b.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
    $('vTitulo').textContent = 'Así queda tu ' + theme.name;
    const look = nameOf(K.STYLES, style) + ' · ' + nameOf(K.DESIGNS, design);
    $('elegido').innerHTML = 'Elegiste <b>' + K.esc(look) + '</b>.';
    $('resumen').textContent = theme.name + ' · ' + look + ' · ' + total + ' diapositivas';
  }

  /* ---------- Paso 2: matriz estilo × diseño, a la misma escala ---------- */
  const matriz = $('matriz');
  matriz.innerHTML = '<span aria-hidden="true"></span>' + K.STYLES.map(s => '<span class="ce" data-s="' + s.id + '" title="' + K.esc(s.desc) + '">' + K.esc(s.name) + '</span>').join('') +
    K.DESIGNS.map(d => '<span class="fi" data-d="' + d.id + '" title="' + K.esc(d.desc) + '">' + K.esc(d.name) + '</span>' +
      K.STYLES.map(s => '<button class="var" type="button" data-s="' + s.id + '" data-d="' + d.id + '" aria-pressed="false" aria-label="Estilo ' + K.esc(s.name) + ', diseño ' + K.esc(d.name) + '"><div class="frame" aria-hidden="true"></div></button>').join('')).join('');
  function paintMatrix() {
    const d = data(theme);
    matriz.querySelectorAll('.var').forEach(b => paint(b.querySelector('.frame'), theme, K.build(theme, d, b.dataset.s, b.dataset.d)[0], b.dataset.s, b.dataset.d));
  }
  function markLook() {
    matriz.querySelectorAll('.var').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === style && b.dataset.d === design ? 'true' : 'false'));
    matriz.querySelectorAll('.ce').forEach(c => c.classList.toggle('on', c.dataset.s === style));
    matriz.querySelectorAll('.fi').forEach(c => c.classList.toggle('on', c.dataset.d === design));
  }
  matriz.addEventListener('click', e => {
    const b = e.target.closest('.var');
    if (!b) return;
    style = b.dataset.s; design = b.dataset.d; done.look = true;
    save(); markLook(); render(); seal(); setHash();
  });
  function setHash() { const h = '#' + theme.id + '-' + style + '-' + design; if (location.hash !== h) history.replaceState(null, '', h); }

  /* ---------- Sellos de los pasos ---------- */
  function seal() {
    const st = { materia: done.materia, look: done.look, datos: !!(info.nombre || '').trim() };
    document.querySelectorAll('[data-p]').forEach(el => el.classList.toggle('hecho', !!st[el.dataset.p]));
  }

  function select(id, push) {
    theme = K.THEMES.find(t => t.id === id) || K.THEMES[0];
    const root = document.documentElement.style;
    root.setProperty('--acc', '#' + (theme.kind === 'pack' ? '6B46C1' : HC[theme.id]));
    horario.querySelectorAll('.mat').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === theme.id ? 'true' : 'false'));
    document.querySelectorAll('.solo-tema').forEach(el => { el.hidden = theme.kind === 'pack'; });
    const stk = theme.st.concat('chispa');
    $('stkTitulo').textContent = theme.kind === 'pack' ? 'Stickers de todas las materias' : 'Stickers de ' + theme.name + ' (' + stk.length + ')';
    $('stks').innerHTML = (theme.kind === 'pack' ? SUBJ.map(t => t.st[0]) : stk).map((s, i) => '<div title="' + K.esc(K.LABEL[s]) + '">' + K.sticker(s, 'pk' + i, 56) + '</div>').join('');
    cur = 0;
    fillForm(); save(); paintMatrix(); markLook(); render(); seal();
    if (push) setHash();
  }

  function fillForm() {
    TOPIC.forEach(f => { $('f-' + f).value = valueOf(theme, f); });
    PERSONAL.forEach(f => { $('f-' + f).value = info[f] || ''; });
  }

  /* ---------- Paso 3: formulario ---------- */
  let t;
  $('form').addEventListener('input', e => {
    const f = e.target.name;
    if (!f) return;
    info[f] = e.target.value;
    if (TOPIC.includes(f)) edited[f] = true;
    save();
    clearTimeout(t);
    t = setTimeout(() => {
      if (f === 'titulo') TOPIC.filter(k => k !== 'titulo' && !edited[k]).forEach(k => { $('f-' + k).value = valueOf(theme, k); });
      render(); seal();
      if (PERSONAL.includes(f) || f === 'titulo' || f === 'subtitulo') paintMatrix();
    }, 160);
  });
  $('reset').addEventListener('click', () => {
    edited = {}; TOPIC.forEach(f => { info[f] = ''; }); save(); fillForm(); render(); paintMatrix();
    $('estado').textContent = 'Título, subtítulo, índice y comparación vuelven al ejemplo del tema.';
  });

  /* ---------- Exportar a PowerPoint ---------- */
  const PX = 144;
  /* Carga PptxGenJS probando varios CDN permitidos, uno tras otro. */
  const LIBS = [
    'https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js',
    'https://unpkg.com/pptxgenjs@3.12.0/dist/pptxgen.bundle.js'
  ];
  let libP = null;
  function loadLib() {
    if (window.PptxGenJS) return Promise.resolve();
    if (libP) return libP;
    libP = (async () => {
      for (const src of LIBS) {
        try {
          await new Promise((res, rej) => {
            const s = document.createElement('script');
            s.src = src; s.async = true; s.onload = res; s.onerror = () => { s.remove(); rej(new Error(src)); };
            document.head.appendChild(s);
          });
          if (window.PptxGenJS) return;
        } catch (e) { /* probar el siguiente */ }
      }
      libP = null;
      throw new Error('no se pudo cargar el generador de PowerPoint. Revisa tu conexión e inténtalo de nuevo');
    })();
    return libP;
  }
  loadLib().catch(() => {});
  function raster(svg, w, h, type) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        const g = cv.getContext('2d');
        g.drawImage(img, 0, 0, w, h);
        res(cv.toDataURL(type, 0.92).replace(/^data:/, ''));
      };
      img.onerror = () => rej(new Error('No se pudo dibujar una imagen.'));
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  async function makePptx(th, d) {
    const pptx = new window.PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.author = d.nombre || '';
    pptx.title = d.titulo || th.name;
    pptx.subject = th.name;
    const bgs = {
      cover: await raster(K.bgSVG(th, 'cover', 'xc', style, design), 1920, 1080, 'image/jpeg'),
      content: await raster(K.bgSVG(th, 'content', 'xd', style, design), 1920, 1080, 'image/jpeg')
    };
    const stc = {};
    for (const s of K.build(th, d, style, design)) {
      const sl = pptx.addSlide();
      sl.background = { data: bgs[s.bg] };
      for (const e of s.els) {
        const box = { x: e.x / PX, y: e.y / PX, w: (e.w || e.s) / PX, h: (e.h || e.s) / PX };
        if (e.t === 'rect' || e.t === 'ellipse') {
          const shape = e.t === 'ellipse' ? pptx.ShapeType.ellipse : (e.r ? pptx.ShapeType.roundRect : pptx.ShapeType.rect);
          const o = Object.assign({}, box, { fill: { color: e.fill }, line: e.line ? { color: e.line, width: e.lw * 0.5 } : { type: 'none' } });
          if (e.r && e.t === 'rect') o.rectRadius = e.r / PX;
          if (e.rot) o.rotate = e.rot;
          sl.addShape(shape, o);
        } else if (e.t === 'sticker') {
          if (!stc[e.name]) stc[e.name] = await raster(K.sticker(e.name, 'r' + e.name, 480), 480, 480, 'image/png');
          sl.addImage(Object.assign({}, box, { data: stc[e.name], rotate: e.rot || 0, altText: 'Sticker: ' + K.LABEL[e.name] }));
        } else {
          const o = Object.assign({}, box, {
            fontFace: e.face, fontSize: e.size / 2, color: e.color, bold: !!e.bold, italic: !!e.italic,
            align: e.align, valign: e.valign, margin: 0, lineSpacingMultiple: e.lh, fit: 'shrink'
          });
          if (e.spacing) o.charSpacing = e.spacing;
          if (e.rot) o.rotate = e.rot;
          if (e.bullets) sl.addText(e.bullets.map(b => ({ text: b, options: { bullet: { indent: 24 }, paraSpaceAfter: 12, breakLine: true } })), o);
          else sl.addText(e.text, o);
        }
      }
    }
    return pptx.write({ outputType: 'blob' });
  }

  const fileName = d => (d.titulo || theme.name).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').toLowerCase().slice(0, 50) + '-' + style + '-' + K.DESIGNS.find(x => x.id === design).name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-') + '.pptx';
  const MSG = { declined: 'Descarga cancelada.', rate_limited: 'Espera un momento y vuelve a intentarlo.', host_unavailable: 'Esta app no puede guardar archivos: abre la página en un navegador o en una computadora.' };

  $('form').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('bajar'), btn2 = $('bajar2'), st = $('estado');
    btn.disabled = true; btn2.disabled = true; st.textContent = 'Preparando tu presentación…';
    try {
      await loadLib();
      const d = data(theme);
      const blob = await makePptx(theme, d);
      const name = fileName(d);
      const dl = (window.claude && window.claude.use) ? await window.claude.use('downloads') : null;
      if (dl) {
        await dl.save({ filename: name, data: blob });
        st.textContent = 'Listo: ' + name;
      } else if (!window.claude) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
        st.textContent = 'Listo: ' + name;
      } else {
        st.textContent = 'La descarga no está disponible en esta vista.';
      }
    } catch (err) {
      st.textContent = (err && MSG[err.code]) || ('No se pudo descargar' + (err && err.message ? ': ' + err.message : '.'));
    } finally { btn.disabled = false; btn2.disabled = false; }
  });

  /* Inicio */
  const fromHash = () => {
    const [id, s, d] = (location.hash || '').slice(1).split('-');
    return { id: K.THEMES.some(t => t.id === id) ? id : null, s: K.STYLES.some(x => x.id === s) ? s : null, d: K.DESIGNS.some(x => x.id === d) ? d : null };
  };
  const applyHash = () => {
    const h = fromHash();
    if (h.s) style = h.s;
    if (h.d) design = h.d;
    select(h.id || theme.id, false);
  };
  window.addEventListener('hashchange', applyHash);
  applyHash();
}
