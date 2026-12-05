/* ExpoKit — datos compartidos (stickers, temas, fondos y diapositivas).
   Lo usan la web (vista previa + descarga .pptx) y el script que genera el deck de vista previa.
   Lienzo: 1920 x 1080 px (16:9). En PowerPoint: 144 px = 1 pulgada, 1 px de fuente = 0,5 pt. */
(function (root) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Stickers (SVG originales, caja 200x200) ---------- */
  const S = {
    pergamino: '<rect x="48" y="52" width="104" height="100" fill="#F5E3BC"/><rect x="34" y="34" width="132" height="26" rx="13" fill="#C99A5B"/><rect x="34" y="144" width="132" height="26" rx="13" fill="#C99A5B"/><circle cx="47" cy="47" r="7" fill="#A87A3E"/><circle cx="153" cy="157" r="7" fill="#A87A3E"/><path d="M66 82h68M66 102h68M66 122h44" stroke="#8B5E34" stroke-width="7" stroke-linecap="round"/>',
    columna: '<rect x="45" y="30" width="110" height="20" rx="4" fill="#E8E1D3"/><rect x="55" y="50" width="90" height="12" fill="#CFC2A6"/><rect x="62" y="62" width="76" height="92" fill="#F4EFE4"/><path d="M80 66v84M100 66v84M120 66v84" stroke="#C8BBA0" stroke-width="6"/><rect x="52" y="154" width="96" height="14" fill="#CFC2A6"/><rect x="40" y="168" width="120" height="16" rx="4" fill="#E8E1D3"/><path d="M45 30h110v20H45zM40 168h120v16H40z" fill="none" stroke="#A8987A" stroke-width="3"/>',
    reloj: '<rect x="52" y="30" width="96" height="16" rx="6" fill="#7A4A2A"/><rect x="52" y="154" width="96" height="16" rx="6" fill="#7A4A2A"/><path d="M64 46h72c0 32-28 42-28 54s28 22 28 54H64c0-32 28-42 28-54S64 78 64 46z" fill="#E6F1F5" stroke="#7A4A2A" stroke-width="5"/><path d="M78 62h44c-5 14-22 24-22 34 0-10-17-20-22-34z" fill="#E0A458"/><path d="M74 150c5-16 26-24 26-24s21 8 26 24z" fill="#E0A458"/>',
    barras: '<rect x="32" y="32" width="136" height="136" rx="22" fill="#E6EEF9"/><rect x="52" y="112" width="24" height="40" rx="4" fill="#2B6CB0"/><rect x="88" y="88" width="24" height="64" rx="4" fill="#2F855A"/><rect x="124" y="62" width="24" height="90" rx="4" fill="#D69E2E"/><path d="M50 98l38-26 28 10 36-34" stroke="#C53030" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M136 46h18v18" stroke="#C53030" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    moneda: '<circle cx="100" cy="100" r="66" fill="#E9B949"/><circle cx="100" cy="100" r="50" fill="#F4CE6A" stroke="#C98E1E" stroke-width="6"/><text x="100" y="126" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="76" fill="#9A6A0E">$</text>',
    alcancia: '<circle cx="104" cy="40" r="18" fill="#E9B949" stroke="#C98E1E" stroke-width="5"/><ellipse cx="100" cy="115" rx="62" ry="46" fill="#F4A6B8"/><rect x="66" y="146" width="18" height="24" rx="6" fill="#E68AA0"/><rect x="116" y="146" width="18" height="24" rx="6" fill="#E68AA0"/><path d="M70 80l8-22 16 16z" fill="#E68AA0"/><ellipse cx="160" cy="114" rx="12" ry="15" fill="#E68AA0"/><circle cx="157" cy="110" r="3" fill="#B85C74"/><circle cx="157" cy="120" r="3" fill="#B85C74"/><circle cx="130" cy="100" r="5" fill="#4A2C35"/><rect x="86" y="74" width="34" height="7" rx="3.5" fill="#B85C74"/><path d="M40 112c-10-2-14 8-6 12" stroke="#E68AA0" stroke-width="6" fill="none" stroke-linecap="round"/>',
    adn: '<path d="M70 28c0 40 60 46 60 72s-60 32-60 72" stroke="#2F855A" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M130 28c0 40-60 46-60 72s60 32 60 72" stroke="#3182CE" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M78 48h44M88 68h24M88 132h24M78 152h44" stroke="#F6AD55" stroke-width="8" stroke-linecap="round"/>',
    hoja: '<path d="M40 160C40 80 90 35 165 35c0 75-45 125-125 125z" fill="#48BB78"/><path d="M48 152L140 60M88 112l-2-30M108 92l26 2M70 130l-24-2" stroke="#276749" stroke-width="7" stroke-linecap="round" fill="none"/>',
    celula: '<ellipse cx="100" cy="100" rx="72" ry="58" fill="#C6F6D5" stroke="#2F855A" stroke-width="6"/><circle cx="112" cy="92" r="23" fill="#B794F4" stroke="#553C9A" stroke-width="5"/><circle cx="66" cy="80" r="8" fill="#F6AD55"/><circle cx="74" cy="124" r="10" fill="#F6AD55"/><circle cx="142" cy="128" r="7" fill="#F6AD55"/><path d="M50 102c8-7 14 7 22 0" stroke="#2F855A" stroke-width="5" fill="none" stroke-linecap="round"/>',
    globo: '<rect x="92" y="150" width="16" height="18" fill="#4A5568"/><rect x="62" y="164" width="76" height="13" rx="6" fill="#4A5568"/><circle cx="100" cy="90" r="62" fill="#63B3ED"/><path d="M62 62c14-8 30-4 34 8s-10 16-6 28-14 18-24 10-16-36-4-46zM112 40c14 0 30 10 36 26-10 4-20-2-26 6s4 22-6 30-18-6-16-20 0-30 12-42zM122 118c10-4 22 0 24 8-6 10-18 16-26 14s-6-18 2-22z" fill="#48BB78"/><path d="M150 34a76 76 0 0 1 0 112" stroke="#4A5568" stroke-width="6" fill="none" stroke-linecap="round"/>',
    personas: '<circle cx="58" cy="84" r="19" fill="#F6AD55"/><path d="M26 160c0-30 14-46 32-46s32 16 32 46z" fill="#E53E3E"/><circle cx="142" cy="84" r="19" fill="#C68642"/><path d="M110 160c0-30 14-46 32-46s32 16 32 46z" fill="#3182CE"/><circle cx="100" cy="68" r="22" fill="#8D5524"/><path d="M62 166c0-36 16-54 38-54s38 18 38 54z" fill="#38A169"/>',
    mapa: '<path d="M28 70l46-18 52 18 46-18v100l-46 18-52-18-46 18z" fill="#FEFCBF" stroke="#B7791F" stroke-width="5" stroke-linejoin="round"/><path d="M74 52v100M126 70v100" stroke="#B7791F" stroke-width="4"/><path d="M100 136s-30-32-30-58a30 30 0 0 1 60 0c0 26-30 58-30 58z" fill="#E53E3E"/><circle cx="100" cy="78" r="11" fill="#FFFFFF"/>',
    libro: '<path d="M100 62C80 48 52 44 28 50v100c24-6 52-2 72 12z" fill="#FFF8E7" stroke="#7B341E" stroke-width="6" stroke-linejoin="round"/><path d="M100 62c20-14 48-18 72-12v100c-24-6-52-2-72 12z" fill="#FFF8E7" stroke="#7B341E" stroke-width="6" stroke-linejoin="round"/><path d="M44 80c14-2 28 0 40 6M44 102c14-2 28 0 40 6M116 86c12-6 26-8 40-6M116 108c12-6 26-8 40-6" stroke="#C05621" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M138 44v42l10-8 10 8V44z" fill="#C53030"/>',
    pluma: '<path d="M158 30C104 40 66 86 56 144c42-8 88-46 102-114z" fill="#F7FAFC" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><path d="M150 40L60 150M122 72l-22 4M106 92l-24 4" stroke="#4A5568" stroke-width="5" stroke-linecap="round"/><path d="M62 146l-22 30 10 2 20-24z" fill="#2D3748"/>',
    comillas: '<circle cx="100" cy="100" r="68" fill="#9B2C2C"/><text x="100" y="158" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="160" fill="#FFF8E7">&#8220;</text>',
    vela: '<ellipse cx="100" cy="64" rx="34" ry="38" fill="#FEEBC8"/><path d="M100 34c14 16 16 30 0 44-16-14-14-28 0-44z" fill="#F6AD55"/><path d="M100 50c7 8 7 16 0 24-7-8-7-16 0-24z" fill="#FEFCBF"/><rect x="76" y="86" width="48" height="78" rx="6" fill="#FFF5E1" stroke="#B7791F" stroke-width="5"/><path d="M100 78v10" stroke="#2D3748" stroke-width="4"/><rect x="58" y="162" width="84" height="14" rx="7" fill="#B7791F"/>',
    paloma: '<path d="M34 118c26 4 46-6 60-22 10-12 24-18 40-14 10-10 26-10 34 2-10 0-16 4-18 10 0 30-26 52-62 56l14 22c-22-2-38-12-46-24-12-2-20-14-22-30z" fill="#FFFFFF" stroke="#2C5282" stroke-width="5" stroke-linejoin="round"/><path d="M92 100C78 78 82 52 100 36c10 22 10 44-2 64" fill="#E2E8F0" stroke="#2C5282" stroke-width="5" stroke-linejoin="round"/><circle cx="146" cy="84" r="4" fill="#2C5282"/><path d="M166 82l14 6-14 6z" fill="#ED8936"/><path d="M174 96c-4 14-12 22-22 26" stroke="#38A169" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="162" cy="112" rx="9" ry="4.5" fill="#48BB78" transform="rotate(-35 162 112)"/>',
    estrella: '<path d="M100 26l20 46 50 4-38 32 12 50-44-28-44 28 12-50-38-32 50-4z" fill="#F6E05E" stroke="#B7791F" stroke-width="6" stroke-linejoin="round"/>',
    maletin: '<path d="M76 58V44a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v14" stroke="#5A3A22" stroke-width="10" fill="none"/><rect x="30" y="58" width="140" height="104" rx="14" fill="#8B5A2B"/><rect x="30" y="96" width="140" height="8" fill="#6B4423"/><rect x="88" y="88" width="24" height="26" rx="4" fill="#E9B949"/>',
    cohete: '<path d="M82 134c0 18 8 30 18 42 10-12 18-24 18-42z" fill="#F6AD55"/><path d="M100 24c30 20 42 60 30 110H70C58 84 70 44 100 24z" fill="#EDF2F7" stroke="#2D3748" stroke-width="6" stroke-linejoin="round"/><circle cx="100" cy="78" r="14" fill="#4299E1" stroke="#2D3748" stroke-width="6"/><path d="M70 108l-24 32 28-4zM130 108l24 32-28-4z" fill="#ED8936" stroke="#2D3748" stroke-width="5" stroke-linejoin="round"/>',
    bombilla: '<path d="M100 28a50 50 0 0 0-30 90c8 7 10 14 10 22h40c0-8 2-15 10-22a50 50 0 0 0-30-90z" fill="#FAF089" stroke="#B7791F" stroke-width="6"/><path d="M88 124l-6-36 18 14 18-14-6 36" stroke="#B7791F" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="78" y="140" width="44" height="14" rx="4" fill="#A0AEC0"/><rect x="82" y="154" width="36" height="12" rx="4" fill="#718096"/><path d="M92 172h16" stroke="#4A5568" stroke-width="8" stroke-linecap="round"/>',
    pi: '<circle cx="100" cy="100" r="68" fill="#3B5BDB"/><text x="100" y="138" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="112" fill="#FFFFFF">&#960;</text>',
    compas: '<path d="M40 176a70 70 0 0 1 120 0" stroke="#E53E3E" stroke-width="5" stroke-dasharray="10 8" fill="none"/><path d="M100 48L62 160M100 48l38 112" stroke="#718096" stroke-width="12" stroke-linecap="round"/><path d="M62 160l-6 16M138 160l4 16" stroke="#2D3748" stroke-width="6" stroke-linecap="round"/><path d="M76 118c16 8 32 8 48 0" stroke="#4A5568" stroke-width="6" fill="none"/><circle cx="100" cy="40" r="13" fill="#4A5568"/>',
    operaciones: '<rect x="30" y="30" width="66" height="66" rx="14" fill="#4C6EF5"/><rect x="104" y="30" width="66" height="66" rx="14" fill="#F59F00"/><rect x="30" y="104" width="66" height="66" rx="14" fill="#12B886"/><rect x="104" y="104" width="66" height="66" rx="14" fill="#F03E3E"/><path d="M63 47v32M47 63h32M121 63h32M52 126l22 22M74 126l-22 22M121 137h32" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/><circle cx="137" cy="123" r="5" fill="#FFFFFF"/><circle cx="137" cy="151" r="5" fill="#FFFFFF"/>',
    atomo: '<circle cx="100" cy="100" r="80" fill="#1B2559"/><g fill="none" stroke="#4FD1C5" stroke-width="6"><ellipse cx="100" cy="100" rx="66" ry="24"/><ellipse cx="100" cy="100" rx="66" ry="24" transform="rotate(60 100 100)"/><ellipse cx="100" cy="100" rx="66" ry="24" transform="rotate(-60 100 100)"/></g><circle cx="100" cy="100" r="14" fill="#ED64A6"/><circle cx="166" cy="100" r="8" fill="#F6E05E"/>',
    matraz: '<path d="M88 30v46L44 156a12 12 0 0 0 10 18h92a12 12 0 0 0 10-18L112 76V30z" fill="#EBF8FF"/><path d="M64 120h72l24 44a8 8 0 0 1-7 10H47a8 8 0 0 1-7-10z" fill="#9F7AEA"/><circle cx="86" cy="104" r="6" fill="#B794F4"/><circle cx="106" cy="90" r="4" fill="#B794F4"/><circle cx="96" cy="146" r="7" fill="#E9D8FD"/><circle cx="124" cy="156" r="5" fill="#E9D8FD"/><path d="M80 30h40M88 30v46L44 156a12 12 0 0 0 10 18h92a12 12 0 0 0 10-18L112 76V30" fill="none" stroke="#2D3748" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>',
    rayo: '<path d="M114 24L50 112h42l-14 66 68-94h-42z" fill="#F6E05E" stroke="#B7791F" stroke-width="6" stroke-linejoin="round"/>',
    chip: '<path d="M70 28v24M100 28v24M130 28v24M70 148v24M100 148v24M130 148v24M28 70h24M28 100h24M28 130h24M148 70h24M148 100h24M148 130h24" stroke="#A0AEC0" stroke-width="8" stroke-linecap="round"/><rect x="48" y="48" width="104" height="104" rx="14" fill="#2D3748"/><rect x="72" y="72" width="56" height="56" rx="8" fill="#48BB78"/><path d="M86 100h28M100 86v28" stroke="#22543D" stroke-width="6" stroke-linecap="round"/>',
    codigo: '<rect x="26" y="44" width="148" height="112" rx="16" fill="#1A202C"/><path d="M26 68V60a16 16 0 0 1 16-16h116a16 16 0 0 1 16 16v8z" fill="#2D3748"/><circle cx="44" cy="56" r="5" fill="#FC8181"/><circle cx="60" cy="56" r="5" fill="#F6E05E"/><circle cx="76" cy="56" r="5" fill="#68D391"/><path d="M78 92l-24 20 24 20M122 92l24 20-24 20M108 86l-16 54" stroke="#68D391" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    robot: '<path d="M100 30v18" stroke="#4A5568" stroke-width="6"/><circle cx="100" cy="28" r="9" fill="#F56565"/><rect x="30" y="76" width="16" height="32" rx="6" fill="#2C5282"/><rect x="154" y="76" width="16" height="32" rx="6" fill="#2C5282"/><rect x="44" y="46" width="112" height="90" rx="22" fill="#90CDF4" stroke="#2C5282" stroke-width="6"/><circle cx="78" cy="86" r="13" fill="#FFFFFF"/><circle cx="122" cy="86" r="13" fill="#FFFFFF"/><circle cx="80" cy="88" r="6" fill="#1A202C"/><circle cx="124" cy="88" r="6" fill="#1A202C"/><rect x="76" y="110" width="48" height="10" rx="5" fill="#2C5282"/><rect x="66" y="140" width="68" height="34" rx="10" fill="#63B3ED" stroke="#2C5282" stroke-width="6"/>',
    chispa: '<path d="M100 24c6 40 16 52 52 76-36 24-46 36-52 76-6-40-16-52-52-76 36-24 46-36 52-76z" fill="#FFD43B" stroke="#E67700" stroke-width="5" stroke-linejoin="round"/>'
  };
  const LABEL = {
    pergamino: 'pergamino', columna: 'columna griega', reloj: 'reloj de arena', barras: 'gráfico de barras', moneda: 'moneda', alcancia: 'alcancía',
    adn: 'ADN', hoja: 'hoja', celula: 'célula', globo: 'globo terráqueo', personas: 'comunidad', mapa: 'mapa', libro: 'libro abierto', pluma: 'pluma',
    comillas: 'comillas', vela: 'vela', paloma: 'paloma', estrella: 'estrella', maletin: 'maletín', cohete: 'cohete', bombilla: 'bombilla', pi: 'número pi',
    compas: 'compás', operaciones: 'operaciones', atomo: 'átomo', matraz: 'matraz', rayo: 'rayo', chip: 'chip', codigo: 'código', robot: 'robot', chispa: 'destello'
  };

  /* Stickers adicionales (3 más por tema) */
  const loop = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  Object.assign(S, {
    corona: '<path d="M34 140l-8-80 44 34 30-56 30 56 44-34-8 80z" fill="#F6C343" stroke="#B7791F" stroke-width="6" stroke-linejoin="round"/><rect x="34" y="140" width="132" height="26" rx="6" fill="#E0A82E" stroke="#B7791F" stroke-width="6"/><circle cx="100" cy="116" r="10" fill="#E53E3E"/><circle cx="62" cy="122" r="7" fill="#3182CE"/><circle cx="138" cy="122" r="7" fill="#3182CE"/>',
    escudo: '<path d="M100 26l62 22v46c0 40-28 66-62 82-34-16-62-42-62-82V48z" fill="#2B6CB0"/><path d="M100 26v150c34-16 62-42 62-82V48z" fill="#C53030"/><path d="M100 26l62 22v46c0 40-28 66-62 82-34-16-62-42-62-82V48z" fill="none" stroke="#1A365D" stroke-width="6" stroke-linejoin="round"/><path d="M100 64v70M72 92h56" stroke="#F6E05E" stroke-width="10" stroke-linecap="round"/>',
    castillo: '<path d="M100 70V30l30 10-30 10" fill="#E53E3E" stroke="#4A5568" stroke-width="4" stroke-linejoin="round"/><path d="M36 70h20v14h14V70h20v14h20V70h20v14h14V70h20v104H36z" fill="#CBD5E0" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><path d="M84 174v-40a16 16 0 0 1 32 0v40z" fill="#744210"/><rect x="54" y="104" width="16" height="22" rx="4" fill="#4A5568"/><rect x="130" y="104" width="16" height="22" rx="4" fill="#4A5568"/>',
    billete: '<g transform="rotate(-10 100 100)"><rect x="24" y="58" width="152" height="84" rx="10" fill="#9AE6B4" stroke="#276749" stroke-width="6"/><circle cx="100" cy="100" r="25" fill="#C6F6D5" stroke="#276749" stroke-width="5"/><text x="100" y="114" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="40" fill="#276749">$</text><circle cx="48" cy="80" r="6" fill="#276749"/><circle cx="152" cy="120" r="6" fill="#276749"/></g>',
    pastel: '<circle cx="100" cy="100" r="68" fill="#4299E1"/><path d="M100 100V32a68 68 0 0 1 64 46z" fill="#F6AD55"/><path d="M100 100l64-22a68 68 0 0 1-30 81z" fill="#68D391"/><circle cx="100" cy="100" r="68" fill="none" stroke="#2A4365" stroke-width="6"/>',
    calculadora: '<rect x="48" y="26" width="104" height="148" rx="16" fill="#4A5568"/><rect x="62" y="40" width="76" height="34" rx="6" fill="#C6F6D5"/><text x="132" y="66" text-anchor="end" font-family="Courier New, monospace" font-weight="700" font-size="24" fill="#22543D">123</text>' + loop(9, i => '<circle cx="' + (72 + (i % 3) * 28) + '" cy="' + (96 + Math.floor(i / 3) * 28) + '" r="10" fill="#' + (i === 8 ? 'ED8936' : 'E2E8F0') + '"/>'),
    microscopio: '<rect x="40" y="160" width="120" height="16" rx="6" fill="#4A5568"/><path d="M122 160c30-10 36-50 10-72" stroke="#4A5568" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="78" y="30" width="28" height="80" rx="7" transform="rotate(-25 92 70)" fill="#718096"/><rect x="58" y="122" width="64" height="10" rx="3" fill="#A0AEC0"/><circle cx="90" cy="127" r="6" fill="#68D391"/><rect x="66" y="22" width="34" height="14" rx="4" transform="rotate(-25 83 29)" fill="#2D3748"/>',
    mariposa: '<ellipse cx="66" cy="76" rx="38" ry="42" fill="#F687B3" transform="rotate(-20 66 76)"/><ellipse cx="134" cy="76" rx="38" ry="42" fill="#F687B3" transform="rotate(20 134 76)"/><ellipse cx="72" cy="136" rx="26" ry="30" fill="#9F7AEA"/><ellipse cx="128" cy="136" rx="26" ry="30" fill="#9F7AEA"/><circle cx="66" cy="76" r="12" fill="#FEFCBF"/><circle cx="134" cy="76" r="12" fill="#FEFCBF"/><rect x="92" y="56" width="16" height="110" rx="8" fill="#2D3748"/><path d="M96 58c-6-14-16-22-26-24M104 58c6-14 16-22 26-24" stroke="#2D3748" stroke-width="5" fill="none" stroke-linecap="round"/>',
    arbol: '<rect x="88" y="110" width="24" height="64" rx="6" fill="#975A16"/><circle cx="100" cy="70" r="44" fill="#48BB78"/><circle cx="62" cy="98" r="30" fill="#38A169"/><circle cx="138" cy="98" r="30" fill="#38A169"/><circle cx="84" cy="64" r="7" fill="#F56565"/><circle cx="122" cy="86" r="7" fill="#F56565"/><circle cx="70" cy="104" r="6" fill="#F56565"/>',
    bandera: '<rect x="44" y="28" width="10" height="146" rx="5" fill="#4A5568"/><path d="M54 36c30-12 50 12 100 0v72c-50 12-70-12-100 0z" fill="#3182CE" stroke="#2A4365" stroke-width="5" stroke-linejoin="round"/><path d="M57 61c30-11 50 11 94 0v22c-44 11-64-11-94 0z" fill="#FFFFFF"/><ellipse cx="49" cy="174" rx="22" ry="7" fill="#4A5568"/>',
    megafono: '<path d="M58 116l10 44h22l-8-44" fill="#ED8936" stroke="#9C4221" stroke-width="6" stroke-linejoin="round"/><path d="M40 84h28l64-36v104l-64-36H40z" fill="#F6AD55" stroke="#9C4221" stroke-width="6" stroke-linejoin="round"/><path d="M150 76c12 14 12 34 0 48M164 62c20 22 20 54 0 76" stroke="#E53E3E" stroke-width="6" fill="none" stroke-linecap="round"/>',
    edificio: '<path d="M100 26l70 34H30z" fill="#E2E8F0" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><rect x="36" y="60" width="128" height="12" fill="#CBD5E0" stroke="#4A5568" stroke-width="4"/><path d="M52 76v74M80 76v74M120 76v74M148 76v74" stroke="#A0AEC0" stroke-width="14"/><rect x="28" y="150" width="144" height="22" rx="4" fill="#CBD5E0" stroke="#4A5568" stroke-width="4"/><circle cx="100" cy="46" r="7" fill="#D69E2E"/>',
    tintero: '<path d="M150 24L100 92" stroke="#A0AEC0" stroke-width="8" stroke-linecap="round"/><path d="M162 18c-22 4-42 22-48 42 22-4 42-22 48-42z" fill="#F6E05E" stroke="#B7791F" stroke-width="4" stroke-linejoin="round"/><path d="M60 96h80l12 64a14 14 0 0 1-14 16H62a14 14 0 0 1-14-16z" fill="#2D3748"/><rect x="72" y="80" width="56" height="18" rx="4" fill="#4A5568"/><path d="M56 128h88" stroke="#4A5568" stroke-width="6"/>',
    gafas: '<circle cx="62" cy="108" r="32" fill="#BEE3F8" stroke="#2D3748" stroke-width="8"/><circle cx="138" cy="108" r="32" fill="#BEE3F8" stroke="#2D3748" stroke-width="8"/><path d="M94 104c4-8 8-8 12 0M30 100L22 74M170 100l8-26" stroke="#2D3748" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M48 96l14-10M124 96l14-10" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>',
    libros: '<rect x="34" y="132" width="132" height="34" rx="6" fill="#C53030"/><rect x="46" y="96" width="114" height="36" rx="6" fill="#2B6CB0"/><rect x="40" y="58" width="120" height="36" rx="6" fill="#D69E2E" transform="rotate(-6 100 76)"/><path d="M48 149h104M60 114h88" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="4"/>',
    corazon: '<path d="M100 166C40 124 26 96 30 72c4-26 30-40 52-30 10 4 16 12 18 18 2-6 8-14 18-18 22-10 48 4 52 30 4 24-10 52-70 94z" fill="#F56565" stroke="#9B2C2C" stroke-width="6" stroke-linejoin="round"/><path d="M56 72c4-8 12-12 20-10" stroke="#FED7D7" stroke-width="6" fill="none" stroke-linecap="round"/>',
    sol: loop(8, i => '<rect x="94" y="22" width="12" height="30" rx="6" fill="#ED8936" transform="rotate(' + (i * 45) + ' 100 100)"/>') + '<circle cx="100" cy="100" r="42" fill="#F6E05E" stroke="#D69E2E" stroke-width="6"/><path d="M84 106c8 10 24 10 32 0" stroke="#B7791F" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="86" cy="92" r="4" fill="#B7791F"/><circle cx="114" cy="92" r="4" fill="#B7791F"/>',
    arcoiris: '<path d="M24 150a76 76 0 0 1 152 0" stroke="#F56565" stroke-width="16" fill="none"/><path d="M42 150a58 58 0 0 1 116 0" stroke="#F6E05E" stroke-width="16" fill="none"/><path d="M60 150a40 40 0 0 1 80 0" stroke="#4299E1" stroke-width="16" fill="none"/><ellipse cx="40" cy="154" rx="28" ry="18" fill="#FFFFFF" stroke="#A0AEC0" stroke-width="4"/><ellipse cx="160" cy="154" rx="28" ry="18" fill="#FFFFFF" stroke="#A0AEC0" stroke-width="4"/>',
    diana: '<circle cx="100" cy="100" r="68" fill="#F56565"/><circle cx="100" cy="100" r="48" fill="#FFFFFF"/><circle cx="100" cy="100" r="30" fill="#F56565"/><circle cx="100" cy="100" r="12" fill="#FFFFFF"/><path d="M100 100l56-56" stroke="#2D3748" stroke-width="7" stroke-linecap="round"/><path d="M156 44l-2-20 22 4-8 14z" fill="#ED8936"/>',
    crecimiento: '<rect x="30" y="30" width="140" height="140" rx="24" fill="#C6F6D5"/><path d="M48 142l36-38 24 20 44-54" stroke="#2F855A" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M126 66h28v28" stroke="#2F855A" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    portatil: '<rect x="44" y="46" width="112" height="76" rx="8" fill="#2D3748"/><rect x="54" y="56" width="92" height="56" rx="4" fill="#63B3ED"/><path d="M28 132h144l-10 22H38z" fill="#A0AEC0" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><path d="M66 96l14-14 12 10 18-20" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    regla: '<g transform="rotate(-30 100 100)"><rect x="20" y="76" width="160" height="48" rx="6" fill="#F6E05E" stroke="#B7791F" stroke-width="5"/>' + loop(13, i => '<path d="M' + (32 + i * 12) + ' 79v' + (i % 2 ? 10 : 18) + '" stroke="#744210" stroke-width="3"/>') + '</g>',
    transportador: '<path d="M28 140a72 72 0 0 1 144 0z" fill="#BEE3F8" stroke="#2B6CB0" stroke-width="6" stroke-linejoin="round"/><path d="M62 140a38 38 0 0 1 76 0" fill="none" stroke="#2B6CB0" stroke-width="4"/>' + loop(9, i => { const a = Math.PI * (1 - i / 8); return '<path d="M' + (100 + 60 * Math.cos(a)).toFixed(1) + ' ' + (140 - 60 * Math.sin(a)).toFixed(1) + 'L' + (100 + 70 * Math.cos(a)).toFixed(1) + ' ' + (140 - 70 * Math.sin(a)).toFixed(1) + '" stroke="#2B6CB0" stroke-width="4"/>'; }) + '<path d="M100 140L146 94" stroke="#E53E3E" stroke-width="5" stroke-linecap="round"/>',
    infinito: '<rect x="22" y="56" width="156" height="88" rx="44" fill="#E5DBFF"/><path d="M100 100c-20-26-58-26-58 0s38 26 58 0 58-26 58 0-38 26-58 0z" stroke="#7048E8" stroke-width="14" fill="none" stroke-linecap="round"/>',
    iman: '<path d="M52 40h32v66a16 16 0 0 0 32 0V40h32v66a48 48 0 0 1-96 0z" fill="#E53E3E" stroke="#742A2A" stroke-width="5" stroke-linejoin="round"/><rect x="52" y="40" width="32" height="24" fill="#CBD5E0" stroke="#742A2A" stroke-width="5"/><rect x="116" y="40" width="32" height="24" fill="#CBD5E0" stroke="#742A2A" stroke-width="5"/>',
    tubo: '<g transform="rotate(20 100 100)"><rect x="76" y="22" width="48" height="12" rx="4" fill="#A0AEC0"/><path d="M82 34v110a18 18 0 0 0 36 0V34z" fill="#EBF8FF" stroke="#2D3748" stroke-width="6"/><path d="M85 100h30v44a15 15 0 0 1-30 0z" fill="#48BB78"/><circle cx="96" cy="122" r="5" fill="#C6F6D5"/></g>',
    planeta: '<circle cx="100" cy="100" r="50" fill="#ED8936"/><path d="M62 84c20 6 56 6 76 0M58 112c24 8 60 8 84 0" stroke="#C05621" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="104" rx="84" ry="22" fill="none" stroke="#F6E05E" stroke-width="8" transform="rotate(-14 100 104)"/>',
    wifi: '<rect x="30" y="30" width="140" height="140" rx="30" fill="#2B6CB0"/><path d="M58 96a60 60 0 0 1 84 0M72 114a40 40 0 0 1 56 0" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="100" cy="140" r="9" fill="#FFFFFF"/>',
    cursor: '<path d="M60 30l90 76-40 6 24 46-20 10-24-46-30 28z" fill="#F6E05E" stroke="#1A202C" stroke-width="7" stroke-linejoin="round"/>',
    nube: '<path d="M56 146a32 32 0 0 1-4-64 40 40 0 0 1 76-14 30 30 0 0 1 22 78z" fill="#BEE3F8" stroke="#2B6CB0" stroke-width="6" stroke-linejoin="round"/><path d="M84 114l16-16 16 16M100 98v34" stroke="#2B6CB0" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  });
  Object.assign(LABEL, {
    corona: 'corona', escudo: 'escudo', castillo: 'castillo', billete: 'billete', pastel: 'gráfico circular', calculadora: 'calculadora',
    microscopio: 'microscopio', mariposa: 'mariposa', arbol: 'árbol', bandera: 'bandera', megafono: 'megáfono', edificio: 'edificio público',
    tintero: 'tintero', gafas: 'gafas', libros: 'pila de libros', corazon: 'corazón', sol: 'sol', arcoiris: 'arcoíris', diana: 'diana',
    crecimiento: 'crecimiento', portatil: 'portátil', regla: 'regla', transportador: 'transportador', infinito: 'infinito', iman: 'imán',
    tubo: 'tubo de ensayo', planeta: 'planeta', wifi: 'wifi', cursor: 'cursor', nube: 'nube'
  });
  /* Tercera tanda: 5 stickers más por tema */
  Object.assign(S, {
    piramide: '<path d="M100 34L176 160H24z" fill="#F6D58E" stroke="#B7791F" stroke-width="6" stroke-linejoin="round"/><path d="M100 34L122 160" stroke="#B7791F" stroke-width="5"/><path d="M52 112h96M38 136h124M68 88h64" stroke="#C99A3B" stroke-width="4"/><circle cx="160" cy="46" r="16" fill="#F6AD55"/>',
    anfora: '<path d="M84 52c-22 0-30 22-18 36M116 52c22 0 30 22 18 36" stroke="#7B341E" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M84 30h32v14c0 10 26 20 26 58 0 34-20 58-42 70-22-12-42-36-42-70 0-38 26-48 26-58z" fill="#DD6B20" stroke="#7B341E" stroke-width="5" stroke-linejoin="round"/><path d="M62 104h76M66 124h68" stroke="#2D3748" stroke-width="6"/><rect x="80" y="24" width="40" height="10" rx="4" fill="#7B341E"/>',
    casco: '<path d="M100 48c-6-18 0-26 0-26s40 4 52 30c-14-6-34-6-52-4z" fill="#E53E3E" stroke="#9B2C2C" stroke-width="5" stroke-linejoin="round"/><path d="M44 130c0-50 24-82 56-82s56 32 56 82z" fill="#ECC94B" stroke="#975A16" stroke-width="6" stroke-linejoin="round"/><path d="M60 130v34h24v-34M116 130v34h24v-34" fill="#ECC94B" stroke="#975A16" stroke-width="6" stroke-linejoin="round"/><path d="M100 70v60" stroke="#975A16" stroke-width="6"/>',
    velero: '<path d="M100 30v110" stroke="#5F370E" stroke-width="6"/><path d="M106 36c30 20 44 60 44 96h-44z" fill="#FFFFFF" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><path d="M94 52c-20 18-34 48-36 80h36z" fill="#FEFCBF" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><path d="M100 28l24 8-24 8z" fill="#E53E3E"/><path d="M30 140h140l-20 30H50z" fill="#975A16" stroke="#5F370E" stroke-width="5" stroke-linejoin="round"/>',
    llave: '<circle cx="60" cy="100" r="32" fill="#ECC94B" stroke="#975A16" stroke-width="6"/><circle cx="60" cy="100" r="12" fill="#FFFFFF" stroke="#975A16" stroke-width="5"/><path d="M92 100h78M150 100v24M170 100v18" stroke="#D69E2E" stroke-width="13" stroke-linecap="round"/>',
    tarjeta: '<rect x="24" y="52" width="152" height="96" rx="14" fill="#5A67D8"/><rect x="24" y="72" width="152" height="18" fill="#2D3748"/><rect x="40" y="104" width="30" height="22" rx="4" fill="#F6E05E"/><path d="M86 126h70" stroke="#C3DAFE" stroke-width="7" stroke-linecap="round"/>',
    carrito: '<path d="M26 46h24l20 82h86l16-58H62" fill="none" stroke="#2D3748" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="72" y="58" width="30" height="34" rx="4" fill="#F6AD55"/><rect x="106" y="50" width="34" height="42" rx="4" fill="#68D391"/><rect x="144" y="66" width="18" height="26" rx="4" fill="#63B3ED"/><circle cx="82" cy="156" r="13" fill="#2D3748"/><circle cx="144" cy="156" r="13" fill="#2D3748"/>',
    bolsadinero: '<path d="M78 46h44l-8 18c34 14 50 46 50 70 0 22-20 38-64 38s-64-16-64-38c0-24 16-56 50-70z" fill="#C6A15B" stroke="#744210" stroke-width="6" stroke-linejoin="round"/><path d="M82 64h36" stroke="#744210" stroke-width="7" stroke-linecap="round"/><text x="100" y="148" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="56" fill="#744210">$</text>',
    balanza: '<path d="M100 36v120M64 168h72M40 64h120" stroke="#4A5568" stroke-width="8" stroke-linecap="round"/><path d="M40 64l-18 50h36zM160 64l-18 50h36z" fill="none" stroke="#4A5568" stroke-width="4" stroke-linejoin="round"/><path d="M18 114a22 12 0 0 0 44 0zM138 114a22 12 0 0 0 44 0z" fill="#ECC94B" stroke="#975A16" stroke-width="5"/><circle cx="100" cy="34" r="10" fill="#ECC94B" stroke="#975A16" stroke-width="5"/>',
    recibo: '<path d="M50 24h100v150l-12-10-13 10-12-10-13 10-12-10-13 10-12-10-13 10z" fill="#FFFFFF" stroke="#4A5568" stroke-width="6" stroke-linejoin="round"/><path d="M68 54h64M68 78h64M68 102h40" stroke="#A0AEC0" stroke-width="7" stroke-linecap="round"/><path d="M68 132h64" stroke="#2F855A" stroke-width="9" stroke-linecap="round"/>',
    pez: '<path d="M146 100l30-28v56z" fill="#F6AD55" stroke="#9C4221" stroke-width="5" stroke-linejoin="round"/><path d="M30 100c30-40 90-44 120 0-30 44-90 40-120 0z" fill="#4299E1" stroke="#2A4365" stroke-width="5" stroke-linejoin="round"/><circle cx="60" cy="94" r="7" fill="#1A202C"/><path d="M90 76c10 14 10 34 0 48" stroke="#BEE3F8" stroke-width="6" fill="none" stroke-linecap="round"/>',
    hongo: '<rect x="80" y="100" width="40" height="66" rx="16" fill="#FEFCBF" stroke="#975A16" stroke-width="5"/><path d="M28 108c0-44 32-72 72-72s72 28 72 72z" fill="#E53E3E" stroke="#9B2C2C" stroke-width="5" stroke-linejoin="round"/><circle cx="72" cy="78" r="10" fill="#FFFFFF"/><circle cx="118" cy="66" r="13" fill="#FFFFFF"/><circle cx="140" cy="94" r="8" fill="#FFFFFF"/>',
    abeja: '<ellipse cx="72" cy="70" rx="26" ry="18" fill="#BEE3F8" stroke="#4A5568" stroke-width="4" transform="rotate(-30 72 70)"/><ellipse cx="120" cy="66" rx="26" ry="18" fill="#BEE3F8" stroke="#4A5568" stroke-width="4" transform="rotate(30 120 66)"/><ellipse cx="96" cy="118" rx="58" ry="40" fill="#F6E05E" stroke="#1A202C" stroke-width="5"/><path d="M78 82v72M106 80v76" stroke="#1A202C" stroke-width="14"/><circle cx="138" cy="110" r="6" fill="#1A202C"/><path d="M38 118l-14 4" stroke="#1A202C" stroke-width="6" stroke-linecap="round"/>',
    flor: '<path d="M100 120v56" stroke="#38A169" stroke-width="8"/><path d="M100 160c-20-2-30-14-32-26 18 0 30 10 32 26z" fill="#48BB78"/>' + loop(6, i => '<circle cx="' + (100 + 34 * Math.cos(i * Math.PI / 3)).toFixed(0) + '" cy="' + (82 + 34 * Math.sin(i * Math.PI / 3)).toFixed(0) + '" r="22" fill="#F687B3"/>') + '<circle cx="100" cy="82" r="20" fill="#F6E05E"/>',
    bacteria: '<path d="M168 100c10 0 10 14 22 14M32 100c-10 0-10-14-22-14" stroke="#276749" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="30" y="66" width="140" height="68" rx="34" fill="#9AE6B4" stroke="#276749" stroke-width="6"/><circle cx="74" cy="96" r="8" fill="#38A169"/><circle cx="112" cy="108" r="10" fill="#38A169"/><circle cx="140" cy="88" r="6" fill="#38A169"/>',
    casa: '<path d="M46 90v76h108V90L100 46z" fill="#FBD38D" stroke="#975A16" stroke-width="5" stroke-linejoin="round"/><rect x="86" y="118" width="28" height="48" rx="4" fill="#975A16"/><rect x="58" y="104" width="22" height="22" rx="3" fill="#90CDF4" stroke="#975A16" stroke-width="4"/><rect x="122" y="104" width="22" height="22" rx="3" fill="#90CDF4" stroke="#975A16" stroke-width="4"/><path d="M30 96l70-58 70 58" fill="none" stroke="#9B2C2C" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
    urna: '<g transform="rotate(8 100 58)"><path d="M80 30h40v56H80z" fill="#FFFFFF" stroke="#4A5568" stroke-width="4"/><path d="M88 52l8 8 14-16" stroke="#38A169" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="40" y="84" width="120" height="86" rx="10" fill="#4299E1" stroke="#2A4365" stroke-width="5"/><rect x="72" y="80" width="56" height="8" rx="4" fill="#2A4365"/><text x="100" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="26" fill="#FFFFFF">VOTO</text>',
    brujula: '<circle cx="100" cy="100" r="66" fill="#FFFFFF" stroke="#2D3748" stroke-width="8"/><path d="M100 46l16 54h-32z" fill="#E53E3E"/><path d="M84 100h32l-16 54z" fill="#4A5568"/><circle cx="100" cy="100" r="7" fill="#2D3748"/><path d="M100 38v8M100 154v8M38 100h8M154 100h8" stroke="#2D3748" stroke-width="5" stroke-linecap="round"/>',
    bus: '<rect x="30" y="44" width="140" height="104" rx="18" fill="#F6E05E" stroke="#975A16" stroke-width="5"/><rect x="44" y="58" width="50" height="38" rx="6" fill="#BEE3F8"/><rect x="106" y="58" width="50" height="38" rx="6" fill="#BEE3F8"/><rect x="32" y="110" width="136" height="10" fill="#ED8936"/><circle cx="62" cy="152" r="16" fill="#2D3748"/><circle cx="138" cy="152" r="16" fill="#2D3748"/><circle cx="62" cy="152" r="6" fill="#A0AEC0"/><circle cx="138" cy="152" r="6" fill="#A0AEC0"/>',
    burbuja: '<path d="M40 40h120a16 16 0 0 1 16 16v64a16 16 0 0 1-16 16H90l-34 30v-30H40a16 16 0 0 1-16-16V56a16 16 0 0 1 16-16z" fill="#FFFFFF" stroke="#2B6CB0" stroke-width="6" stroke-linejoin="round"/><circle cx="66" cy="88" r="10" fill="#2B6CB0"/><circle cx="100" cy="88" r="10" fill="#2B6CB0"/><circle cx="134" cy="88" r="10" fill="#2B6CB0"/>',
    mascaras: '<path d="M30 46c30 8 60 8 84 0v52c0 30-18 52-42 52S30 128 30 98z" fill="#F6E05E" stroke="#975A16" stroke-width="5" stroke-linejoin="round"/><path d="M48 80c6-6 14-6 20 0M78 80c6-6 14-6 20 0M50 108c12 14 34 14 46 0" stroke="#975A16" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M90 70c26 8 52 8 80 0v50c0 30-18 52-40 52s-40-22-40-52z" fill="#90CDF4" stroke="#2B6CB0" stroke-width="5" stroke-linejoin="round"/><path d="M106 102c6 6 14 6 20 0M136 102c6 6 14 6 20 0M110 146c12-14 30-14 42 0" stroke="#2B6CB0" stroke-width="5" fill="none" stroke-linecap="round"/>',
    lapiz: '<g transform="rotate(45 100 100)"><rect x="80" y="20" width="40" height="120" fill="#F6E05E" stroke="#975A16" stroke-width="5"/><rect x="80" y="20" width="40" height="22" fill="#F687B3" stroke="#975A16" stroke-width="5"/><path d="M80 140l20 38 20-38z" fill="#FBD38D" stroke="#975A16" stroke-width="5" stroke-linejoin="round"/><path d="M93 165l7 13 7-13z" fill="#2D3748"/><path d="M100 46v90" stroke="#ECC94B" stroke-width="5"/></g>',
    taza: '<path d="M74 34c-8 10 8 18 0 30M98 30c-8 10 8 18 0 30M122 34c-8 10 8 18 0 30" stroke="#A0AEC0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M140 88h10a20 20 0 0 1 0 40h-12" stroke="#7B341E" stroke-width="8" fill="none"/><path d="M44 76h96v52a36 36 0 0 1-36 36H80a36 36 0 0 1-36-36z" fill="#FFFFFF" stroke="#7B341E" stroke-width="6" stroke-linejoin="round"/><path d="M52 90h80" stroke="#975A16" stroke-width="10"/><rect x="40" y="166" width="104" height="10" rx="5" fill="#7B341E"/>',
    carta: '<rect x="26" y="50" width="148" height="100" rx="10" fill="#FFFFFF" stroke="#C53030" stroke-width="6"/><path d="M30 56l70 52 70-52" fill="none" stroke="#C53030" stroke-width="6" stroke-linejoin="round"/><path d="M100 140c-14-10-22-18-22-26a10 10 0 0 1 22-4 10 10 0 0 1 22 4c0 8-8 16-22 26z" fill="#F56565"/>',
    marcador: '<rect x="40" y="40" width="100" height="124" rx="8" fill="#2C5282"/><rect x="50" y="40" width="90" height="124" rx="6" fill="#3182CE"/><path d="M112 28v66l14-12 14 12V28z" fill="#F6E05E" stroke="#B7791F" stroke-width="4" stroke-linejoin="round"/><path d="M62 120h60M62 138h44" stroke="#BEE3F8" stroke-width="6" stroke-linecap="round"/>',
    campana: '<rect x="92" y="20" width="16" height="16" rx="5" fill="#975A16"/><circle cx="100" cy="160" r="14" fill="#975A16"/><path d="M100 32c-34 0-48 30-48 64v30l-16 20h128l-16-20V96c0-34-14-64-48-64z" fill="#ECC94B" stroke="#975A16" stroke-width="6" stroke-linejoin="round"/><path d="M70 92c0-20 8-36 22-42" stroke="#FEFCBF" stroke-width="6" fill="none" stroke-linecap="round"/>',
    luna: '<path d="M128 30a72 72 0 1 0 42 120 58 58 0 1 1-42-120z" fill="#FAF089" stroke="#B7791F" stroke-width="6" stroke-linejoin="round"/><circle cx="76" cy="92" r="8" fill="#ECC94B"/><circle cx="96" cy="132" r="6" fill="#ECC94B"/><path d="M160 44l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#F6E05E"/>',
    loto: '<path d="M40 150c40-14 80-14 120 0" stroke="#38A169" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M98 134c-30-4-56-26-62-62 30 4 52 26 62 62zM102 134c30-4 56-26 62-62-30 4-52 26-62 62z" fill="#FBB6CE" stroke="#B83280" stroke-width="5" stroke-linejoin="round"/><path d="M100 40c18 22 22 58 0 94-22-36-18-72 0-94z" fill="#F687B3" stroke="#B83280" stroke-width="5" stroke-linejoin="round"/>',
    faro: '<path d="M124 46l46-14v32zM76 46l-46-14v32z" fill="#FEFCBF"/><path d="M80 60h40l12 108H68z" fill="#FFFFFF" stroke="#2D3748" stroke-width="5" stroke-linejoin="round"/><path d="M76 92h48l3 22H73zM71 136h58l2 18H69z" fill="#E53E3E"/><rect x="76" y="38" width="48" height="24" rx="4" fill="#F6E05E" stroke="#2D3748" stroke-width="5"/><path d="M70 38h60l-30-16z" fill="#E53E3E" stroke="#2D3748" stroke-width="5" stroke-linejoin="round"/><rect x="50" y="166" width="100" height="12" rx="6" fill="#4A5568"/>',
    rama: '<path d="M36 164C76 124 116 84 166 38" stroke="#276749" stroke-width="7" fill="none" stroke-linecap="round"/>' + loop(5, i => { const x = 60 + i * 24, y = 140 - i * 22; return '<ellipse cx="' + (x - 6) + '" cy="' + (y - 18) + '" rx="18" ry="8" fill="#48BB78" transform="rotate(-60 ' + (x - 6) + ' ' + (y - 18) + ')"/><ellipse cx="' + (x + 14) + '" cy="' + (y + 4) + '" rx="18" ry="8" fill="#38A169" transform="rotate(10 ' + (x + 14) + ' ' + (y + 4) + ')"/>'; }) + '<circle cx="92" cy="128" r="9" fill="#553C9A"/><circle cx="134" cy="84" r="9" fill="#553C9A"/>',
    pizarra: '<path d="M100 134v34M76 172l24-34 24 34" stroke="#4A5568" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="28" y="34" width="144" height="100" rx="8" fill="#FFFFFF" stroke="#4A5568" stroke-width="6"/><rect x="48" y="96" width="18" height="24" fill="#4299E1"/><rect x="74" y="80" width="18" height="40" fill="#48BB78"/><rect x="100" y="62" width="18" height="58" fill="#ED8936"/><path d="M128 78l14-14 14 10" stroke="#E53E3E" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    calendario: '<rect x="34" y="40" width="132" height="128" rx="14" fill="#FFFFFF" stroke="#2D3748" stroke-width="6"/><path d="M37 54a11 11 0 0 1 11-11h104a11 11 0 0 1 11 11v22H37z" fill="#E53E3E"/><path d="M66 28v24M134 28v24" stroke="#2D3748" stroke-width="8" stroke-linecap="round"/>' + loop(9, i => '<rect x="' + (52 + (i % 3) * 34) + '" y="' + (90 + Math.floor(i / 3) * 24) + '" width="24" height="16" rx="3" fill="#' + (i === 4 ? 'F6AD55' : 'CBD5E0') + '"/>'),
    trofeo: '<path d="M64 50H42c0 24 12 34 26 36M136 50h22c0 24-12 34-26 36" stroke="#975A16" stroke-width="7" fill="none"/><path d="M64 36h72v40a36 36 0 0 1-72 0z" fill="#ECC94B" stroke="#975A16" stroke-width="5"/><rect x="92" y="110" width="16" height="30" fill="#D69E2E"/><rect x="64" y="140" width="72" height="26" rx="6" fill="#975A16"/><path d="M100 50l6 12 12 2-9 8 2 12-11-6-11 6 2-12-9-8 12-2z" fill="#FEFCBF"/>',
    tienda: '<rect x="40" y="86" width="120" height="82" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/><rect x="56" y="112" width="34" height="56" fill="#4299E1" stroke="#4A5568" stroke-width="4"/><rect x="104" y="112" width="40" height="30" fill="#BEE3F8" stroke="#4A5568" stroke-width="4"/>' + loop(5, i => '<path d="M' + (30 + i * 28) + ' 54h28v32a14 14 0 0 1-28 0z" fill="#' + (i % 2 ? 'FFFFFF' : 'E53E3E') + '" stroke="#4A5568" stroke-width="4"/>') + '<rect x="30" y="40" width="140" height="16" rx="4" fill="#4A5568"/>',
    engranaje: loop(8, i => '<rect x="88" y="26" width="24" height="30" rx="4" fill="#718096" transform="rotate(' + (i * 45) + ' 100 100)"/>') + '<circle cx="100" cy="100" r="54" fill="#718096"/><circle cx="100" cy="100" r="22" fill="#E2E8F0" stroke="#4A5568" stroke-width="5"/>',
    dado: '<g transform="rotate(-8 100 100)"><rect x="34" y="34" width="132" height="132" rx="24" fill="#FFFFFF" stroke="#2D3748" stroke-width="6"/>' + [[66, 66], [134, 66], [100, 100], [66, 134], [134, 134]].map(q => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12" fill="#E53E3E"/>').join('') + '</g>',
    cubo: '<path d="M100 28l64 34v76l-64 34-64-34V62z" fill="#90CDF4" stroke="#2B6CB0" stroke-width="5" stroke-linejoin="round"/><path d="M100 28l64 34-64 34-64-34z" fill="#BEE3F8" stroke="#2B6CB0" stroke-width="5" stroke-linejoin="round"/><path d="M100 96v76l64-34V62z" fill="#63B3ED" stroke="#2B6CB0" stroke-width="5" stroke-linejoin="round"/>',
    raiz: '<rect x="28" y="40" width="144" height="120" rx="22" fill="#FFF3BF"/><path d="M46 104l14-6 16 36 22-82h58" stroke="#E8590C" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="128" y="130" text-anchor="middle" font-family="Verdana, sans-serif" font-weight="700" font-size="52" fill="#1B2B4B">x</text>',
    porcentaje: '<circle cx="100" cy="100" r="68" fill="#12B886"/><text x="100" y="126" text-anchor="middle" font-family="Verdana, sans-serif" font-weight="700" font-size="76" fill="#FFFFFF">%</text>',
    abaco: '<rect x="30" y="34" width="140" height="132" rx="10" fill="#FEFCBF" stroke="#975A16" stroke-width="10"/><path d="M36 70h128M36 100h128M36 130h128" stroke="#A0AEC0" stroke-width="4"/>' + loop(12, i => { const r = Math.floor(i / 4), k = i % 4; return '<circle cx="' + ((r === 1 ? 86 : 52) + k * 22 + (r === 2 ? 30 : 0)) + '" cy="' + (70 + r * 30) + '" r="10" fill="#' + ['E53E3E', '4299E1', '48BB78'][r] + '"/>'; }),
    lupa: '<path d="M118 118l46 46" stroke="#4A5568" stroke-width="18" stroke-linecap="round"/><circle cx="84" cy="84" r="50" fill="#BEE3F8" stroke="#2D3748" stroke-width="10"/><path d="M60 70c6-14 18-22 32-22" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round"/>',
    termometro: '<rect x="84" y="24" width="32" height="112" rx="16" fill="#FFFFFF" stroke="#2D3748" stroke-width="6"/><circle cx="100" cy="148" r="26" fill="#E53E3E" stroke="#2D3748" stroke-width="6"/><rect x="94" y="70" width="12" height="70" fill="#E53E3E"/><path d="M122 50h14M122 72h14M122 94h14" stroke="#2D3748" stroke-width="5" stroke-linecap="round"/>',
    gota: '<path d="M100 24c30 40 52 66 52 94a52 52 0 0 1-104 0c0-28 22-54 52-94z" fill="#4299E1" stroke="#2A4365" stroke-width="6" stroke-linejoin="round"/><path d="M74 118c0 14 8 26 22 30" stroke="#BEE3F8" stroke-width="7" fill="none" stroke-linecap="round"/>',
    molecula: '<path d="M60 66l46 30M106 96l-30 52M106 96l50-12M156 84l10 50" stroke="#4A5568" stroke-width="8" stroke-linecap="round"/><circle cx="60" cy="66" r="24" fill="#E53E3E"/><circle cx="106" cy="96" r="28" fill="#4299E1"/><circle cx="76" cy="148" r="20" fill="#E2E8F0" stroke="#4A5568" stroke-width="4"/><circle cx="156" cy="84" r="18" fill="#E2E8F0" stroke="#4A5568" stroke-width="4"/><circle cx="166" cy="134" r="16" fill="#48BB78"/>',
    telescopio: '<path d="M100 100l-34 70M100 100l34 70M100 100v70" stroke="#4A5568" stroke-width="7" stroke-linecap="round"/><rect x="40" y="62" width="120" height="36" rx="10" fill="#5A67D8" stroke="#2D3748" stroke-width="5" transform="rotate(-25 100 80)"/><rect x="138" y="36" width="30" height="46" rx="6" fill="#434190" stroke="#2D3748" stroke-width="5" transform="rotate(-25 153 59)"/><circle cx="100" cy="100" r="10" fill="#2D3748"/>',
    celular: '<rect x="56" y="22" width="88" height="156" rx="16" fill="#2D3748"/><rect x="64" y="38" width="72" height="116" rx="6" fill="#90CDF4"/><circle cx="100" cy="166" r="6" fill="#A0AEC0"/>' + loop(6, i => '<rect x="' + (72 + (i % 2) * 32) + '" y="' + (48 + Math.floor(i / 2) * 34) + '" width="24" height="24" rx="6" fill="#' + ['F56565', 'F6E05E', '68D391', 'B794F4', 'F6AD55', 'FBB6CE'][i] + '"/>'),
    bateria: '<rect x="26" y="60" width="138" height="80" rx="14" fill="#FFFFFF" stroke="#2D3748" stroke-width="7"/><rect x="164" y="84" width="12" height="32" rx="4" fill="#2D3748"/><rect x="38" y="72" width="34" height="56" rx="5" fill="#48BB78"/><rect x="78" y="72" width="34" height="56" rx="5" fill="#48BB78"/><rect x="118" y="72" width="34" height="56" rx="5" fill="#48BB78"/>',
    mando: '<path d="M56 64h88c26 0 36 30 36 58 0 24-12 40-26 40-16 0-22-26-38-26H84c-16 0-22 26-38 26-14 0-26-16-26-40 0-28 10-58 36-58z" fill="#805AD5" stroke="#44337A" stroke-width="5" stroke-linejoin="round"/><path d="M60 88v28M46 102h28" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/><circle cx="134" cy="92" r="7" fill="#F6E05E"/><circle cx="150" cy="106" r="7" fill="#68D391"/><circle cx="134" cy="120" r="7" fill="#F56565"/><circle cx="118" cy="106" r="7" fill="#63B3ED"/>',
    candado: '<path d="M66 90V68a34 34 0 0 1 68 0v22" stroke="#718096" stroke-width="14" fill="none"/><rect x="44" y="88" width="112" height="86" rx="14" fill="#ECC94B" stroke="#975A16" stroke-width="5"/><circle cx="100" cy="124" r="12" fill="#975A16"/><rect x="95" y="128" width="10" height="24" rx="4" fill="#975A16"/>',
    satelite: '<g transform="rotate(45 100 100)"><rect x="20" y="84" width="48" height="32" fill="#3182CE" stroke="#2A4365" stroke-width="4"/><rect x="132" y="84" width="48" height="32" fill="#3182CE" stroke="#2A4365" stroke-width="4"/><path d="M68 100h64" stroke="#4A5568" stroke-width="6"/><rect x="76" y="76" width="48" height="48" rx="8" fill="#CBD5E0" stroke="#4A5568" stroke-width="5"/></g><path d="M142 40a20 20 0 0 1 16 16M148 24a38 38 0 0 1 28 28" stroke="#E53E3E" stroke-width="5" fill="none" stroke-linecap="round"/>'
  });
  Object.assign(LABEL, {
    piramide: 'pirámide', anfora: 'ánfora', casco: 'casco romano', velero: 'velero', llave: 'llave antigua',
    tarjeta: 'tarjeta', carrito: 'carrito', bolsadinero: 'bolsa de dinero', balanza: 'balanza', recibo: 'recibo',
    pez: 'pez', hongo: 'hongo', abeja: 'abeja', flor: 'flor', bacteria: 'bacteria',
    casa: 'casa', urna: 'urna de votos', brujula: 'brújula', bus: 'autobús', burbuja: 'diálogo',
    mascaras: 'máscaras de teatro', lapiz: 'lápiz', taza: 'taza', carta: 'carta', marcador: 'libro con marcador',
    campana: 'campana', luna: 'luna', loto: 'flor de loto', faro: 'faro', rama: 'rama de olivo',
    pizarra: 'pizarra', calendario: 'calendario', trofeo: 'trofeo', tienda: 'tienda', engranaje: 'engranaje',
    dado: 'dado', cubo: 'cubo', raiz: 'raíz cuadrada', porcentaje: 'porcentaje', abaco: 'ábaco',
    lupa: 'lupa', termometro: 'termómetro', gota: 'gota', molecula: 'molécula', telescopio: 'telescopio',
    celular: 'celular', bateria: 'batería', mando: 'mando de juego', candado: 'candado', satelite: 'satélite'
  });
  /* Tercera tanda: 10 stickers más por tema */
  const ST = 'stroke-linecap="round" stroke-linejoin="round"';
  const star5 = (cx, cy, r, fill) => '<path d="' + loop(10, i => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); }) + 'z" fill="#' + fill + '" stroke="#B7791F" stroke-width="4" stroke-linejoin="round"/>';
  const PT = (r, a) => (100 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1);
  Object.assign(S, {
    /* historia */
    espada: '<g transform="rotate(45 100 100)"><path d="M92 22h16v108H92z" fill="#E2E8F0" stroke="#4A5568" stroke-width="4"/><path d="M92 22l8-12 8 12z" fill="#E2E8F0" stroke="#4A5568" stroke-width="4" stroke-linejoin="round"/><rect x="93" y="142" width="14" height="30" rx="4" fill="#744210"/><rect x="66" y="128" width="68" height="14" rx="7" fill="#B7791F" stroke="#744210" stroke-width="4"/><circle cx="100" cy="178" r="9" fill="#D69E2E" stroke="#744210" stroke-width="4"/></g>',
    sarcofago: '<path d="M70 24h60l18 40-8 112H60L52 64z" fill="#D69E2E" stroke="#744210" stroke-width="5" stroke-linejoin="round"/><path d="M74 36h52l12 34H62z" fill="#2B6CB0"/><circle cx="100" cy="64" r="17" fill="#F6E05E"/><circle cx="94" cy="62" r="2.5" fill="#1A202C"/><circle cx="106" cy="62" r="2.5" fill="#1A202C"/><path d="M68 96h64M66 116h68M64 136h72M62 156h76" stroke="#744210" stroke-width="4"/><path d="M80 102h40v8H80zM80 122h40v8H80zM80 142h40v8H80z" fill="#2B6CB0"/>',
    catapulta: '<path d="M80 128l20-50 20 50" fill="none" stroke="#975A16" stroke-width="10" stroke-linejoin="round"/><path d="M58 120L154 52" stroke="#B7791F" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="40" r="17" fill="#A0AEC0" stroke="#4A5568" stroke-width="4"/><rect x="30" y="126" width="140" height="16" rx="4" fill="#975A16"/><circle cx="54" cy="152" r="18" fill="#744210" stroke="#4A2C0E" stroke-width="5"/><circle cx="146" cy="152" r="18" fill="#744210" stroke="#4A2C0E" stroke-width="5"/>',
    cofre: '<path d="M36 90a64 34 0 0 1 128 0v6H36z" fill="#B7791F" stroke="#744210" stroke-width="5"/><rect x="36" y="94" width="128" height="72" rx="6" fill="#975A16" stroke="#744210" stroke-width="5"/><path d="M38 112h124M62 66v98M138 66v98" stroke="#D69E2E" stroke-width="8"/><rect x="88" y="100" width="24" height="30" rx="4" fill="#F6E05E" stroke="#744210" stroke-width="4"/><circle cx="100" cy="112" r="4" fill="#744210"/><path d="M150 34l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#F6E05E"/>',
    mapatesoro: '<path d="M30 46l44-14 52 14 44-14v122l-44 14-52-14-44 14z" fill="#FEEBC8" stroke="#975A16" stroke-width="5" stroke-linejoin="round"/><path d="M74 32v122M126 46v122" stroke="#D69E2E" stroke-width="3"/><path d="M48 136c20-6 18-40 46-44s26-30 46-32" stroke="#C53030" stroke-width="5" fill="none" stroke-dasharray="8 8" stroke-linecap="round"/><path d="M136 48l20 20M156 48l-20 20" stroke="#C53030" stroke-width="7" stroke-linecap="round"/>',
    antorcha: '<path d="M88 100h24l-6 76h-12z" fill="#975A16" stroke="#744210" stroke-width="4" stroke-linejoin="round"/><rect x="80" y="92" width="40" height="16" rx="4" fill="#718096" stroke="#4A5568" stroke-width="4"/><path d="M100 22c22 22 30 38 22 56-4 10-14 14-22 14s-18-4-22-14c-6-14 4-24 10-30 0 10 4 16 10 16-6-14-4-28 2-42z" fill="#ED8936"/><path d="M100 50c12 14 14 24 10 32-2 4-6 6-10 6s-8-2-10-6c-2-6 2-10 4-12 0 4 2 6 6 6-2-8-2-16 0-26z" fill="#F6E05E"/>',
    laurel: '<path d="M89 161A62 62 0 0 1 60 52M111 161A62 62 0 0 0 140 52" stroke="#2F855A" stroke-width="6" fill="none" stroke-linecap="round"/>' + loop(6, i => { const d = 108 + i * 24, a = d * Math.PI / 180, x = (100 + 62 * Math.cos(a)).toFixed(1), y = (100 + 62 * Math.sin(a)).toFixed(1), x2 = (200 - x).toFixed(1); return '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="19" fill="#48BB78" transform="rotate(' + (d + 25) + ' ' + x + ' ' + y + ')"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="9" ry="19" fill="#48BB78" transform="rotate(' + (-d - 25) + ' ' + x2 + ' ' + y + ')"/>'; }) + '<path d="M86 158l14 10 14-10-4 22-10-6-10 6z" fill="#C53030"/>',
    sello: loop(12, i => '<circle cx="' + PT(56, i * Math.PI / 6).split(' ')[0] + '" cy="' + PT(56, i * Math.PI / 6).split(' ')[1] + '" r="13" fill="#C53030"/>') + '<circle cx="100" cy="100" r="58" fill="#C53030"/><circle cx="100" cy="100" r="40" fill="none" stroke="#9B2C2C" stroke-width="5"/>' + star5(100, 100, 26, 'FED7D7').replace('#B7791F', '#9B2C2C'),
    arcoflecha: '<path d="M60 30c60 20 60 120 0 140" stroke="#975A16" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M60 30v140" stroke="#A0AEC0" stroke-width="3"/><path d="M44 100h116" stroke="#744210" stroke-width="6"/><path d="M178 100l-22-13v26z" fill="#718096"/><path d="M48 100l-12-12M48 100l-12 12M60 100l-12-12M60 100l-12 12" stroke="#E53E3E" stroke-width="5" stroke-linecap="round"/>',
    rueda: loop(8, i => '<rect x="96" y="40" width="8" height="60" fill="#B7791F" transform="rotate(' + (i * 45) + ' 100 100)"/>') + '<circle cx="100" cy="100" r="62" fill="none" stroke="#975A16" stroke-width="16"/><circle cx="100" cy="100" r="71" fill="none" stroke="#4A5568" stroke-width="4"/><circle cx="100" cy="100" r="17" fill="#744210"/>',
    /* economía */
    billetera: '<rect x="46" y="38" width="96" height="44" rx="6" fill="#68D391" stroke="#2F855A" stroke-width="4" transform="rotate(-8 94 60)"/><rect x="30" y="66" width="140" height="96" rx="16" fill="#B7791F" stroke="#744210" stroke-width="5"/><path d="M118 96h52v34h-52a17 17 0 0 1 0-34z" fill="#975A16" stroke="#744210" stroke-width="5"/><circle cx="122" cy="113" r="6" fill="#F6E05E"/>',
    lingote: [[80, 106], [46, 132], [114, 132]].map(([x, y]) => '<path d="M' + x + ' ' + y + 'h44l12 26H' + (x - 12) + 'z" fill="#F6E05E" stroke="#B7791F" stroke-width="5" stroke-linejoin="round"/><path d="M' + (x + 6) + ' ' + (y + 8) + 'h20" stroke="#FFFFF0" stroke-width="4" stroke-linecap="round"/>').join('') + '<path d="M150 66l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#F6E05E" stroke="#B7791F" stroke-width="2"/>',
    banco: '<path d="M100 26l72 36H28z" fill="#CBD5E0" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><rect x="32" y="62" width="136" height="12" fill="#A0AEC0"/>' + loop(4, i => '<rect x="' + (44 + i * 32) + '" y="80" width="16" height="64" fill="#E2E8F0" stroke="#4A5568" stroke-width="4"/>') + '<rect x="26" y="146" width="148" height="14" fill="#A0AEC0" stroke="#4A5568" stroke-width="4"/><rect x="20" y="160" width="160" height="14" rx="3" fill="#718096"/><circle cx="100" cy="48" r="9" fill="#F6E05E" stroke="#B7791F" stroke-width="3"/>',
    etiqueta: '<g transform="rotate(-30 100 100)"><path d="M50 66h80l34 34-34 34H50a10 10 0 0 1-10-10V76a10 10 0 0 1 10-10z" fill="#F6AD55" stroke="#C05621" stroke-width="5" stroke-linejoin="round"/><circle cx="136" cy="100" r="8" fill="#FFFFFF" stroke="#C05621" stroke-width="4"/><text x="84" y="116" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="46" fill="#7B341E">$</text></g>',
    divisas: '<circle cx="70" cy="76" r="40" fill="#F6E05E" stroke="#B7791F" stroke-width="6"/><text x="70" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="44" fill="#975A16">$</text><circle cx="130" cy="126" r="40" fill="#9AE6B4" stroke="#2F855A" stroke-width="6"/><text x="130" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="44" fill="#22543D">€</text><path d="M124 34a50 50 0 0 1 40 36M76 166a50 50 0 0 1-40-36" stroke="#3182CE" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M152 64l12 10 10-14M48 136l-12-10-10 14" stroke="#3182CE" stroke-width="7" fill="none" ' + ST + '/>',
    bolsa: '<rect x="28" y="28" width="144" height="144" rx="18" fill="#1A202C"/>' + loop(5, i => { const h = [40, 56, 30, 64, 50][i], y = [110, 84, 96, 60, 52][i], x = 46 + i * 24; return '<path d="M' + (x + 6) + ' ' + (y - 12) + 'v' + (h + 24) + '" stroke="#A0AEC0" stroke-width="3"/><rect x="' + x + '" y="' + y + '" width="12" height="' + h + '" rx="2" fill="#' + ([0, 1, 0, 1, 1][i] ? '48BB78' : 'F56565') + '"/>'; }),
    fabrica: '<circle cx="152" cy="46" r="10" fill="#CBD5E0"/><circle cx="166" cy="30" r="12" fill="#E2E8F0"/><path d="M28 168V96l36 20V96l36 20V96l36 20V60h24v108z" fill="#A0AEC0" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/>' + loop(3, i => '<rect x="' + (40 + i * 36) + '" y="132" width="20" height="16" fill="#F6E05E" stroke="#4A5568" stroke-width="3"/>'),
    contenedor: '<path d="M100 22v30M74 66l26-14 26 14" stroke="#4A5568" stroke-width="5" fill="none" ' + ST + '/><rect x="24" y="64" width="152" height="84" rx="4" fill="#E53E3E" stroke="#9B2C2C" stroke-width="5"/>' + loop(9, i => '<path d="M' + (40 + i * 15) + ' 76v64" stroke="#9B2C2C" stroke-width="4"/>') + '<path d="M24 172c12-8 24 8 36 0s24 8 36 0 24 8 36 0 24 8 40 0" stroke="#3182CE" stroke-width="6" fill="none" stroke-linecap="round"/>',
    caja: '<path d="M44 92h112l14 70H30z" fill="#4A5568" stroke="#2D3748" stroke-width="5" stroke-linejoin="round"/><rect x="60" y="40" width="80" height="46" rx="6" fill="#2D3748"/><rect x="68" y="48" width="64" height="26" rx="4" fill="#9AE6B4"/><text x="126" y="68" text-anchor="end" font-family="Courier New, monospace" font-weight="700" font-size="20" fill="#22543D">9,99</text><rect x="82" y="86" width="36" height="6" fill="#2D3748"/>' + loop(8, i => '<rect x="' + (54 + (i % 4) * 24) + '" y="' + (104 + Math.floor(i / 4) * 20) + '" width="18" height="12" rx="3" fill="#E2E8F0"/>') + '<rect x="28" y="160" width="144" height="14" rx="3" fill="#A0AEC0"/>',
    frasco: '<path d="M66 50h68v12c18 8 24 24 24 44v50a16 16 0 0 1-16 16H58a16 16 0 0 1-16-16v-50c0-20 6-36 24-44z" fill="#E6FFFA" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/>' + loop(5, i => '<ellipse cx="100" cy="' + (152 - i * 13) + '" rx="40" ry="10" fill="#F6E05E" stroke="#B7791F" stroke-width="4"/>') + '<rect x="62" y="30" width="76" height="20" rx="6" fill="#B7791F" stroke="#744210" stroke-width="4"/>',
    /* biología */
    rana: '<ellipse cx="100" cy="122" rx="62" ry="46" fill="#48BB78" stroke="#276749" stroke-width="5"/><ellipse cx="100" cy="146" rx="36" ry="16" fill="#9AE6B4"/><circle cx="70" cy="72" r="22" fill="#48BB78" stroke="#276749" stroke-width="5"/><circle cx="130" cy="72" r="22" fill="#48BB78" stroke="#276749" stroke-width="5"/><circle cx="70" cy="72" r="12" fill="#FFFFFF"/><circle cx="130" cy="72" r="12" fill="#FFFFFF"/><circle cx="72" cy="74" r="6" fill="#1A202C"/><circle cx="132" cy="74" r="6" fill="#1A202C"/><path d="M72 112c16 14 40 14 56 0" stroke="#276749" stroke-width="5" fill="none" stroke-linecap="round"/>',
    tortuga: '<circle cx="168" cy="112" r="17" fill="#68D391" stroke="#22543D" stroke-width="5"/><circle cx="174" cy="107" r="3" fill="#1A202C"/><rect x="48" y="122" width="24" height="30" rx="10" fill="#68D391" stroke="#22543D" stroke-width="5"/><rect x="124" y="122" width="24" height="30" rx="10" fill="#68D391" stroke="#22543D" stroke-width="5"/><path d="M30 130l-8 8" stroke="#22543D" stroke-width="6" stroke-linecap="round"/><path d="M36 132a64 64 0 0 1 128 0z" fill="#38A169" stroke="#22543D" stroke-width="5" stroke-linejoin="round"/><path d="M82 92l18-10 18 10v18l-18 10-18-10z" fill="#68D391" stroke="#22543D" stroke-width="4"/><path d="M82 92L62 80M118 92l20-12M82 110l-24 16M118 110l24 16M100 120v12" stroke="#22543D" stroke-width="4"/>',
    huella: '<ellipse cx="100" cy="130" rx="36" ry="30" fill="#B7791F"/><circle cx="56" cy="88" r="15" fill="#B7791F"/><circle cx="82" cy="62" r="16" fill="#B7791F"/><circle cx="118" cy="62" r="16" fill="#B7791F"/><circle cx="144" cy="88" r="15" fill="#B7791F"/>',
    pulmones: (() => { const l = '<path d="M84 70c-30-6-50 30-52 70-1 20 10 30 26 26l26-8c8-3 10-10 10-18V84c0-8-4-12-10-14z" fill="#FC8181" stroke="#9B2C2C" stroke-width="5" stroke-linejoin="round"/>'; return l + '<g transform="translate(200 0) scale(-1 1)">' + l + '</g><path d="M100 28v50M100 76l-18 14M100 76l18 14" stroke="#C53030" stroke-width="9" stroke-linecap="round"/>'; })(),
    hueso: '<g transform="rotate(-35 100 100)">' + [[48, 84], [48, 116], [152, 84], [152, 116]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="18" fill="#FFFAF0" stroke="#A0AEC0" stroke-width="5"/>').join('') + '<rect x="48" y="90" width="104" height="20" fill="#FFFAF0"/><path d="M58 88h84M58 112h84" stroke="#A0AEC0" stroke-width="5"/></g>',
    cactus: '<rect x="50" y="60" width="22" height="46" rx="11" fill="#48BB78" stroke="#276749" stroke-width="5"/><rect x="128" y="48" width="22" height="44" rx="11" fill="#48BB78" stroke="#276749" stroke-width="5"/><rect x="60" y="88" width="30" height="18" fill="#48BB78"/><rect x="112" y="76" width="28" height="16" fill="#48BB78"/><rect x="84" y="38" width="32" height="100" rx="16" fill="#48BB78" stroke="#276749" stroke-width="5"/><circle cx="100" cy="36" r="9" fill="#F687B3"/><path d="M94 60l-6-2M106 80l6-2M94 100l-6-2" stroke="#276749" stroke-width="3" stroke-linecap="round"/><rect x="60" y="130" width="80" height="14" rx="4" fill="#ED8936" stroke="#9C4221" stroke-width="5"/><path d="M66 144h68l-8 32H74z" fill="#DD6B20" stroke="#9C4221" stroke-width="5" stroke-linejoin="round"/>',
    brote: '<path d="M100 150V88" stroke="#38A169" stroke-width="7" stroke-linecap="round"/><path d="M100 110c-6-26-30-40-56-36 2 26 26 40 56 36z" fill="#68D391" stroke="#2F855A" stroke-width="4"/><path d="M100 94c4-30 28-46 58-44-2 30-28 46-58 44z" fill="#48BB78" stroke="#2F855A" stroke-width="4"/><path d="M28 154c24-14 120-14 144 0v16H28z" fill="#975A16" stroke="#744210" stroke-width="4" stroke-linejoin="round"/>',
    caracol: '<path d="M24 164h132c14 0 22-12 22-30v-36" stroke="#F6E05E" stroke-width="18" fill="none" ' + ST + '/><path d="M174 92l-8-20M182 92l6-20" stroke="#B7791F" stroke-width="4" stroke-linecap="round"/><circle cx="166" cy="70" r="5" fill="#744210"/><circle cx="188" cy="70" r="5" fill="#744210"/><circle cx="92" cy="110" r="50" fill="#ED8936" stroke="#9C4221" stroke-width="5"/><path d="M86 110a6 6 0 1 1 12 0a14 14 0 1 1-28 0a24 24 0 1 1 48 0a34 34 0 1 1-68 0" stroke="#9C4221" stroke-width="5" fill="none"/>',
    ojo: loop(5, i => '<path d="M' + PT(58, Math.PI * (1.2 + i * 0.15)) + 'L' + PT(76, Math.PI * (1.2 + i * 0.15)) + '" stroke="#2D3748" stroke-width="5" stroke-linecap="round" transform="translate(0 26)"/>') + '<path d="M20 100c40-50 120-50 160 0-40 50-120 50-160 0z" fill="#FFFFFF" stroke="#2D3748" stroke-width="6" stroke-linejoin="round"/><circle cx="100" cy="100" r="32" fill="#3182CE"/><circle cx="100" cy="100" r="14" fill="#1A202C"/><circle cx="110" cy="90" r="6" fill="#FFFFFF"/>',
    pajaro: '<path d="M46 110L20 92l6 30z" fill="#2B6CB0"/><path d="M86 150v20M106 150v20" stroke="#C05621" stroke-width="5" stroke-linecap="round"/><ellipse cx="96" cy="112" rx="52" ry="42" fill="#4299E1" stroke="#2B6CB0" stroke-width="5"/><circle cx="132" cy="78" r="28" fill="#4299E1" stroke="#2B6CB0" stroke-width="5"/><path d="M158 76l22 8-22 8z" fill="#ED8936" stroke="#C05621" stroke-width="3" stroke-linejoin="round"/><circle cx="138" cy="72" r="5" fill="#1A202C"/><path d="M62 100c10 24 40 30 56 18-14-2-30-10-36-26z" fill="#90CDF4" stroke="#2B6CB0" stroke-width="4" stroke-linejoin="round"/>',
    /* ciencias sociales */
    semaforo: '<rect x="94" y="156" width="12" height="26" fill="#4A5568"/><rect x="68" y="20" width="64" height="140" rx="14" fill="#2D3748"/><circle cx="100" cy="52" r="18" fill="#F56565"/><circle cx="100" cy="92" r="18" fill="#F6E05E"/><circle cx="100" cy="132" r="18" fill="#48BB78"/>',
    escuela: '<path d="M100 40V16" stroke="#4A5568" stroke-width="4"/><path d="M100 16h22l-5 6 5 6h-22z" fill="#3182CE"/><rect x="40" y="80" width="120" height="88" fill="#FC8181" stroke="#9B2C2C" stroke-width="5"/><path d="M30 84l70-46 70 46z" fill="#C53030" stroke="#9B2C2C" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="66" r="11" fill="#FFFFFF" stroke="#9B2C2C" stroke-width="3"/><path d="M100 60v6h5" stroke="#2D3748" stroke-width="3" fill="none"/><rect x="52" y="98" width="24" height="22" fill="#BEE3F8" stroke="#9B2C2C" stroke-width="3"/><rect x="124" y="98" width="24" height="22" fill="#BEE3F8" stroke="#9B2C2C" stroke-width="3"/><rect x="86" y="126" width="28" height="42" fill="#975A16"/>',
    hospital: '<rect x="40" y="56" width="120" height="112" rx="6" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/>' + loop(6, i => '<rect x="' + (54 + (i % 3) * 34) + '" y="' + (88 + Math.floor(i / 3) * 26) + '" width="24" height="18" fill="#BEE3F8"/>') + '<rect x="86" y="140" width="28" height="28" fill="#4299E1"/><rect x="74" y="24" width="52" height="52" rx="10" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/><path d="M100 36v28M86 50h28" stroke="#E53E3E" stroke-width="10"/>',
    montana: '<circle cx="156" cy="48" r="16" fill="#F6E05E"/><path d="M14 166l60-100 34 56 22-34 56 78z" fill="#718096" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><path d="M74 66L56 96l10-4 8 8 8-8 10 4z" fill="#FFFFFF"/><path d="M130 88l-12 18 8-2 6 6 6-6 6 2z" fill="#FFFFFF"/>',
    tren: '<path d="M70 144l-20 28M130 144l20 28M58 162h84" stroke="#4A5568" stroke-width="6" stroke-linecap="round"/><rect x="84" y="28" width="32" height="14" rx="4" fill="#2A4365"/><rect x="40" y="40" width="120" height="106" rx="22" fill="#3182CE" stroke="#2A4365" stroke-width="5"/><rect x="56" y="58" width="88" height="40" rx="8" fill="#BEE3F8"/><circle cx="70" cy="122" r="9" fill="#F6E05E"/><circle cx="130" cy="122" r="9" fill="#F6E05E"/>',
    puente: '<path d="M16 160c14-8 28 8 42 0s28 8 42 0 28 8 42 0 28 8 42 0" stroke="#3182CE" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M16 110c14-2 28-26 34-56 10 36 38 56 50 56s40-20 50-56c6 30 20 54 34 56" stroke="#E53E3E" stroke-width="4" fill="none"/>' + loop(5, i => '<path d="M' + (66 + i * 17) + ' 118v-' + [30, 20, 14, 20, 30][i] + '" stroke="#E53E3E" stroke-width="3"/>') + '<path d="M50 46v100M150 46v100" stroke="#C53030" stroke-width="12" stroke-linecap="round"/><path d="M14 120h172" stroke="#9B2C2C" stroke-width="10"/>',
    periodico: '<rect x="34" y="34" width="132" height="132" rx="8" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/><rect x="48" y="46" width="104" height="18" rx="3" fill="#2D3748"/><rect x="48" y="74" width="48" height="40" fill="#A0AEC0"/>' + loop(4, i => '<path d="M106 ' + (78 + i * 11) + 'h46" stroke="#A0AEC0" stroke-width="5"/>') + loop(4, i => '<path d="M48 ' + (126 + i * 10) + 'h104" stroke="#A0AEC0" stroke-width="5"/>'),
    reciclaje: loop(3, i => { const a0 = (i * 120 - 80) * Math.PI / 180, a1 = (i * 120 + 12) * Math.PI / 180, t = a1 + Math.PI / 2, x1 = 100 + 54 * Math.cos(a1), y1 = 100 + 54 * Math.sin(a1), f = v => v.toFixed(1); return '<path d="M' + PT(54, a0) + 'A54 54 0 0 1 ' + PT(54, a1) + '" stroke="#38A169" stroke-width="16" fill="none"/><path d="M' + f(x1 - 18 * Math.cos(a1)) + ' ' + f(y1 - 18 * Math.sin(a1)) + 'L' + f(x1 + 24 * Math.cos(t)) + ' ' + f(y1 + 24 * Math.sin(t)) + 'L' + f(x1 + 18 * Math.cos(a1)) + ' ' + f(y1 + 18 * Math.sin(a1)) + 'z" fill="#38A169"/>'; }),
    pasaporte: '<rect x="50" y="26" width="100" height="148" rx="10" fill="#2C5282" stroke="#1A365D" stroke-width="5"/><circle cx="100" cy="92" r="28" fill="none" stroke="#F6E05E" stroke-width="5"/><path d="M72 92h56M100 64c-12 16-12 40 0 56M100 64c12 16 12 40 0 56" stroke="#F6E05E" stroke-width="4" fill="none"/><rect x="70" y="140" width="60" height="8" rx="4" fill="#F6E05E"/>',
    paz: '<circle cx="100" cy="100" r="66" fill="#9F7AEA" stroke="#553C9A" stroke-width="6"/><circle cx="100" cy="100" r="46" fill="none" stroke="#FFFFFF" stroke-width="10"/><path d="M100 54v92M100 100l-32 32M100 100l32 32" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>',
    /* literatura */
    maquina: '<rect x="62" y="28" width="76" height="42" fill="#FFFFFF" stroke="#A0AEC0" stroke-width="4"/><path d="M72 42h56M72 54h40" stroke="#A0AEC0" stroke-width="4"/><rect x="30" y="64" width="140" height="18" rx="9" fill="#2D3748"/><path d="M36 82h128l10 76H26z" fill="#4A5568" stroke="#2D3748" stroke-width="5" stroke-linejoin="round"/>' + loop(14, i => '<circle cx="' + (46 + (i % 7) * 18) + '" cy="' + (106 + Math.floor(i / 7) * 20) + '" r="7" fill="#E2E8F0"/>') + '<rect x="66" y="142" width="68" height="8" rx="4" fill="#E2E8F0"/>',
    lampara: '<path d="M160 96l-52 20 40 54 34-24z" fill="#FEFCBF" opacity=".8"/><rect x="40" y="160" width="80" height="14" rx="7" fill="#2F855A"/><path d="M70 160L56 104l50-46" stroke="#38A169" stroke-width="9" fill="none" ' + ST + '/><circle cx="56" cy="104" r="8" fill="#276749"/><path d="M100 48l26-8 34 56-52 20z" fill="#48BB78" stroke="#276749" stroke-width="5" stroke-linejoin="round"/><circle cx="134" cy="106" r="10" fill="#F6E05E"/>',
    postit: '<g transform="rotate(-6 100 100)"><path d="M40 40h120v90l-30 30H40z" fill="#FEFCBF" stroke="#D69E2E" stroke-width="5" stroke-linejoin="round"/><path d="M160 130h-30v30z" fill="#F6E05E" stroke="#D69E2E" stroke-width="5" stroke-linejoin="round"/><path d="M58 70h84M58 92h84M58 114h56" stroke="#B7791F" stroke-width="5" stroke-linecap="round"/><rect x="80" y="28" width="40" height="18" fill="#BEE3F8"/></g>',
    boligrafo: '<g transform="rotate(40 100 100)"><rect x="88" y="22" width="24" height="118" rx="6" fill="#3182CE" stroke="#2A4365" stroke-width="4"/><rect x="88" y="22" width="24" height="24" rx="6" fill="#2A4365"/><rect x="110" y="30" width="8" height="50" rx="4" fill="#2A4365"/><path d="M88 140h24l-12 32z" fill="#E2E8F0" stroke="#4A5568" stroke-width="4" stroke-linejoin="round"/></g>',
    telon: '<rect x="26" y="30" width="148" height="140" rx="6" fill="#2D3748"/><circle cx="100" cy="122" r="18" fill="#F6E05E"/><path d="M26 30h74c-6 40-30 90-58 110H26z" fill="#E53E3E"/><path d="M174 30h-74c6 40 30 90 58 110h16z" fill="#E53E3E"/><path d="M26 30h148v20c-12 8-25 8-37 0-12 8-25 8-37 0-12 8-25 8-37 0-12 8-25 8-37 0z" fill="#9B2C2C"/><rect x="22" y="160" width="156" height="16" rx="3" fill="#975A16"/>',
    cuaderno: '<rect x="48" y="28" width="112" height="146" rx="10" fill="#ED64A6" stroke="#97266D" stroke-width="5"/><rect x="68" y="50" width="76" height="30" rx="4" fill="#FFFFFF"/><path d="M76 62h60M76 70h40" stroke="#97266D" stroke-width="3"/>' + loop(7, i => '<rect x="38" y="' + (40 + i * 19) + '" width="22" height="8" rx="4" fill="#CBD5E0" stroke="#4A5568" stroke-width="2"/>'),
    sombrero: '<path d="M100 22L52 150h96z" fill="#553C9A" stroke="#322659" stroke-width="5" stroke-linejoin="round"/><path d="M64 124h72" stroke="#F6E05E" stroke-width="10"/>' + star5(98, 82, 13, 'F6E05E') + '<circle cx="114" cy="104" r="4" fill="#F6E05E"/><circle cx="86" cy="56" r="3" fill="#F6E05E"/><ellipse cx="100" cy="154" rx="76" ry="18" fill="#6B46C1" stroke="#322659" stroke-width="5"/>',
    pensamiento: (() => { const c = [[70, 86, 30], [104, 66, 36], [140, 84, 30], [122, 114, 28], [84, 116, 28]]; return c.map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFFFFF" stroke="#4A5568" stroke-width="10"/>').join('') + c.map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFFFFF"/>').join('') + '<circle cx="54" cy="152" r="12" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/><circle cx="36" cy="174" r="8" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/>' + loop(3, i => '<circle cx="' + (84 + i * 18) + '" cy="94" r="7" fill="#805AD5"/>'); })(),
    audifonos: '<path d="M40 118v-18a60 60 0 0 1 120 0v18" stroke="#2D3748" stroke-width="12" fill="none"/><rect x="26" y="104" width="38" height="60" rx="15" fill="#E53E3E" stroke="#2D3748" stroke-width="5"/><rect x="136" y="104" width="38" height="60" rx="15" fill="#E53E3E" stroke="#2D3748" stroke-width="5"/><path d="M92 120v-28l24-6v28" stroke="#805AD5" stroke-width="5" fill="none" ' + ST + '/><circle cx="86" cy="122" r="8" fill="#805AD5"/><circle cx="110" cy="116" r="8" fill="#805AD5"/>',
    rosa: '<path d="M100 110v66" stroke="#2F855A" stroke-width="7"/><path d="M100 152c-16-12-34-10-42 0 12 10 28 10 42 0z" fill="#48BB78"/><path d="M100 138c14-14 30-14 40-6-10 12-26 14-40 6z" fill="#48BB78"/><circle cx="100" cy="76" r="44" fill="#E53E3E" stroke="#9B2C2C" stroke-width="5"/><path d="M100 76c-14-14 2-30 16-20 16 14 0 40-20 34-24-8-20-44 8-48" stroke="#9B2C2C" stroke-width="5" fill="none" stroke-linecap="round"/>',
    /* religión */
    cruz: '<circle cx="100" cy="74" r="44" fill="#FEFCBF"/><rect x="84" y="24" width="32" height="152" rx="6" fill="#B7791F" stroke="#744210" stroke-width="5"/><rect x="44" y="58" width="112" height="30" rx="6" fill="#B7791F" stroke="#744210" stroke-width="5"/><rect x="87" y="61" width="26" height="24" fill="#B7791F"/>',
    davidestrella: '<circle cx="100" cy="100" r="74" fill="#EBF8FF"/><path d="M100 30l62 108H38z" fill="none" stroke="#2C5282" stroke-width="10" stroke-linejoin="round"/><path d="M100 170L38 62h124z" fill="none" stroke="#3182CE" stroke-width="10" stroke-linejoin="round"/>',
    dharma: loop(8, i => '<path d="M' + PT(14, i * Math.PI / 4) + 'L' + PT(58, i * Math.PI / 4) + '" stroke="#B7791F" stroke-width="6"/><circle cx="' + PT(72, i * Math.PI / 4).split(' ')[0] + '" cy="' + PT(72, i * Math.PI / 4).split(' ')[1] + '" r="8" fill="#D69E2E"/>') + '<circle cx="100" cy="100" r="60" fill="none" stroke="#D69E2E" stroke-width="10"/><circle cx="100" cy="100" r="16" fill="#F6E05E" stroke="#B7791F" stroke-width="5"/>',
    yinyang: '<circle cx="100" cy="100" r="66" fill="#FFFFFF" stroke="#1A202C" stroke-width="5"/><path d="M100 34a66 66 0 0 1 0 132a33 33 0 0 1 0-66a33 33 0 0 0 0-66z" fill="#1A202C"/><circle cx="100" cy="67" r="10" fill="#1A202C"/><circle cx="100" cy="133" r="10" fill="#FFFFFF"/>',
    templo: '<path d="M26 78c30 0 52-16 74-44 22 28 44 44 74 44z" fill="#C53030" stroke="#742A2A" stroke-width="5" stroke-linejoin="round"/><rect x="50" y="78" width="100" height="30" fill="#F6E05E" stroke="#742A2A" stroke-width="5"/><path d="M34 120h132l-16-14H50z" fill="#C53030" stroke="#742A2A" stroke-width="5" stroke-linejoin="round"/><rect x="56" y="120" width="88" height="46" fill="#F6E05E" stroke="#742A2A" stroke-width="5"/><rect x="86" y="132" width="28" height="34" fill="#742A2A"/><rect x="36" y="164" width="128" height="12" rx="3" fill="#A0AEC0"/>',
    mezquita: '<rect x="150" y="62" width="18" height="108" fill="#E2E8F0" stroke="#2C7A7B" stroke-width="5"/><path d="M148 64l11-26 11 26z" fill="#38B2AC" stroke="#2C7A7B" stroke-width="4" stroke-linejoin="round"/><rect x="30" y="104" width="112" height="66" fill="#E2E8F0" stroke="#2C7A7B" stroke-width="5"/><path d="M42 104a44 44 0 0 1 88 0z" fill="#38B2AC" stroke="#2C7A7B" stroke-width="5"/><path d="M86 60V44" stroke="#2C7A7B" stroke-width="4"/><path d="M90 24a10 10 0 1 0 6 16 8 8 0 1 1-6-16z" fill="#D69E2E"/><path d="M72 170v-30a14 14 0 0 1 28 0v30z" fill="#2C7A7B"/>',
    iglesia: '<path d="M100 52V20M90 30h20" stroke="#4A5568" stroke-width="6" stroke-linecap="round"/><rect x="56" y="86" width="88" height="84" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/><path d="M46 92l54-40 54 40z" fill="#2B6CB0" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="112" r="10" fill="#BEE3F8" stroke="#4A5568" stroke-width="4"/><path d="M86 170v-32a14 14 0 0 1 28 0v32z" fill="#975A16"/>',
    diya: '<path d="M100 104v14" stroke="#4A5568" stroke-width="4"/><path d="M100 40c18 20 22 38 14 52-4 6-8 10-14 10s-10-4-14-10c-8-14-4-32 14-52z" fill="#F6AD55"/><path d="M100 66c8 10 10 20 6 26-2 3-4 4-6 4s-4-1-6-4c-4-6-2-16 6-26z" fill="#F6E05E"/><path d="M30 118h140c-6 30-38 46-70 46s-64-16-70-46z" fill="#DD6B20" stroke="#9C4221" stroke-width="5" stroke-linejoin="round"/>' + loop(5, i => '<circle cx="' + (64 + i * 18) + '" cy="138" r="5" fill="#F6E05E"/>'),
    orar: (() => { const h = '<path d="M100 32c-8 0-14 8-16 20L70 116l-26 30 18 20 38-30z" fill="#F6C99C" stroke="#9C6B3F" stroke-width="5" stroke-linejoin="round"/><path d="M44 146l18 20-12 10-18-20z" fill="#3182CE" stroke="#2A4365" stroke-width="4" stroke-linejoin="round"/>'; return h + '<g transform="translate(200 0) scale(-1 1)">' + h + '</g><path d="M60 40l10 10M140 40l-10 10M100 12v14" stroke="#ECC94B" stroke-width="5" stroke-linecap="round"/>'; })(),
    mandala: loop(8, i => '<ellipse cx="100" cy="48" rx="16" ry="28" fill="#F687B3" transform="rotate(' + (i * 45) + ' 100 100)"/>') + loop(8, i => '<ellipse cx="100" cy="64" rx="12" ry="22" fill="#9F7AEA" transform="rotate(' + (i * 45 + 22.5) + ' 100 100)"/>') + '<circle cx="100" cy="100" r="26" fill="#F6E05E" stroke="#D69E2E" stroke-width="5"/><circle cx="100" cy="100" r="10" fill="#ED8936"/>',
    /* negocios */
    acuerdo: '<path d="M14 92l40-18 26 50-38 18z" fill="#2B6CB0" stroke="#1A365D" stroke-width="5" stroke-linejoin="round"/><path d="M186 92l-40-18-26 50 38 18z" fill="#4A5568" stroke="#1A202C" stroke-width="5" stroke-linejoin="round"/><path d="M56 86c20-14 34-18 52-10l34 10c10 4 16 18 8 30l-24 26c-8 8-20 8-28 2l-32-24z" fill="#F6C99C" stroke="#9C6B3F" stroke-width="5" stroke-linejoin="round"/><path d="M100 96c10 6 20 10 30 8M94 112l14 12M84 124l14 12" stroke="#9C6B3F" stroke-width="4" fill="none" stroke-linecap="round"/>',
    corbata: '<path d="M88 48h24l18 96-30 32-30-32z" fill="#E53E3E" stroke="#742A2A" stroke-width="5" stroke-linejoin="round"/><path d="M90 84l22-8M84 118l32-12M80 152l38-14" stroke="#FEB2B2" stroke-width="6" stroke-linecap="round"/><path d="M80 28h40l-8 22H88z" fill="#C53030" stroke="#742A2A" stroke-width="5" stroke-linejoin="round"/>',
    presentacion: '<path d="M62 170l18-40M138 170l-18-40M100 140v34" stroke="#975A16" stroke-width="7" stroke-linecap="round"/><rect x="34" y="30" width="132" height="102" rx="6" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/><rect x="28" y="22" width="144" height="12" rx="4" fill="#4A5568"/><rect x="52" y="90" width="18" height="30" fill="#4299E1"/><rect x="80" y="74" width="18" height="46" fill="#48BB78"/><rect x="108" y="58" width="18" height="62" fill="#ED8936"/><path d="M50 74l30-16 26 6 32-20" stroke="#E53E3E" stroke-width="5" fill="none" ' + ST + '/>',
    embudo: '<path d="M30 34h140l-20 32H50z" fill="#4299E1"/><path d="M54 72h92l-18 32H72z" fill="#48BB78"/><path d="M76 110h48l-14 32H90z" fill="#ED8936"/><rect x="92" y="148" width="16" height="26" rx="3" fill="#E53E3E"/>',
    email: '<rect x="28" y="52" width="144" height="100" rx="10" fill="#FFFFFF" stroke="#2B6CB0" stroke-width="6"/><path d="M32 58l68 52 68-52" stroke="#2B6CB0" stroke-width="6" fill="none" stroke-linejoin="round"/><circle cx="156" cy="56" r="24" fill="#E53E3E" stroke="#FFFFFF" stroke-width="4"/><text x="156" y="64" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="#FFFFFF">@</text>',
    tarjetavisita: '<rect x="40" y="46" width="130" height="80" rx="8" fill="#BEE3F8" stroke="#2B6CB0" stroke-width="4" transform="rotate(-10 105 86)"/><rect x="30" y="78" width="140" height="86" rx="8" fill="#FFFFFF" stroke="#4A5568" stroke-width="5"/><circle cx="66" cy="114" r="20" fill="#ED8936"/><path d="M98 104h56M98 120h40M98 136h48" stroke="#A0AEC0" stroke-width="6" stroke-linecap="round"/>',
    carpeta: '<path d="M26 54a8 8 0 0 1 8-8h40l14 14h78a8 8 0 0 1 8 8v96a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z" fill="#ECC94B" stroke="#975A16" stroke-width="5" stroke-linejoin="round"/><rect x="40" y="70" width="120" height="34" fill="#FFFFFF" stroke="#A0AEC0" stroke-width="3"/><path d="M26 92h148v72a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z" fill="#F6E05E" stroke="#975A16" stroke-width="5" stroke-linejoin="round"/>',
    clip: '<path d="M84 150V58a18 18 0 0 1 36 0v92a30 30 0 0 1-60 0V48a36 36 0 0 1 72 0v78" stroke="#718096" stroke-width="10" fill="none" stroke-linecap="round" transform="translate(100 100) rotate(20) scale(.85) translate(-100 -100)"/>',
    valoracion: star5(52, 108, 28, 'F6E05E') + star5(148, 108, 28, 'F6E05E') + star5(100, 80, 40, 'F6E05E') + '<rect x="36" y="146" width="128" height="20" rx="10" fill="#E2E8F0"/><rect x="36" y="146" width="104" height="20" rx="10" fill="#48BB78"/>',
    meta: '<path d="M130 76V22" stroke="#4A5568" stroke-width="5"/><path d="M130 24h36l-8 12 8 12h-36z" fill="#E53E3E"/><path d="M20 170l56-80 28 36 26-50 50 94z" fill="#A0AEC0" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/><path d="M76 90l-12 18 12-4 12 6z" fill="#FFFFFF"/>',
    /* matemáticas */
    triangulo: '<path d="M44 156V46l116 110z" fill="#BEE3F8" stroke="#2B6CB0" stroke-width="7" stroke-linejoin="round"/><path d="M44 136h20v20" stroke="#2B6CB0" stroke-width="4" fill="none"/><text x="30" y="110" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="28" fill="#C53030">a</text><text x="100" y="184" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="28" fill="#C53030">b</text><text x="114" y="96" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="28" fill="#C53030">c</text>',
    sigma: '<rect x="34" y="34" width="132" height="132" rx="26" fill="#805AD5"/><text x="100" y="140" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="104" fill="#FFFFFF">Σ</text>',
    fraccion: '<circle cx="100" cy="100" r="66" fill="#FEFCBF" stroke="#B7791F" stroke-width="5"/><path d="M100 100V34a66 66 0 1 1-66 66z" fill="#F6AD55" stroke="#B7791F" stroke-width="5" stroke-linejoin="round"/><circle cx="124" cy="80" r="8" fill="#E53E3E"/><circle cx="84" cy="136" r="8" fill="#E53E3E"/><circle cx="134" cy="128" r="8" fill="#E53E3E"/>',
    escuadra: '<path d="M36 164V40l124 124z" fill="#9AE6B4" stroke="#2F855A" stroke-width="6" stroke-linejoin="round"/><path d="M62 138V102l36 36z" fill="#FFFFFF" stroke="#2F855A" stroke-width="4" stroke-linejoin="round"/>' + loop(8, i => '<path d="M38 ' + (58 + i * 13) + 'h' + (i % 2 ? 8 : 14) + '" stroke="#22543D" stroke-width="3"/>'),
    cinta: '<rect x="118" y="128" width="62" height="24" fill="#FEFCBF" stroke="#975A16" stroke-width="4"/>' + loop(6, i => '<path d="M' + (128 + i * 9) + ' 130v' + (i % 2 ? 8 : 13) + '" stroke="#975A16" stroke-width="3"/>') + '<rect x="176" y="122" width="8" height="36" rx="2" fill="#4A5568"/><rect x="26" y="56" width="98" height="98" rx="24" fill="#ECC94B" stroke="#975A16" stroke-width="5"/><circle cx="75" cy="105" r="22" fill="#F6E05E" stroke="#975A16" stroke-width="5"/>',
    plano: '<rect x="28" y="28" width="144" height="144" rx="14" fill="#FFFFFF" stroke="#CBD5E0" stroke-width="4"/>' + loop(5, i => '<path d="M' + (52 + i * 24) + ' 36v128M36 ' + (52 + i * 24) + 'h128" stroke="#E2E8F0" stroke-width="3"/>') + '<path d="M100 36v128M36 100h128" stroke="#4A5568" stroke-width="5"/><path d="M44 156L156 44" stroke="#E53E3E" stroke-width="5" stroke-linecap="round"/><circle cx="76" cy="124" r="8" fill="#3182CE"/><circle cx="124" cy="76" r="8" fill="#3182CE"/>',
    espiral: '<circle cx="100" cy="100" r="70" fill="#FFF5F7"/><path d="M100 100' + loop(8, i => { const r = 6 * (i + 1); return 'a' + r + ' ' + r + ' 0 0 1 ' + (i % 2 ? -2 * r : 2 * r) + ' 0'; }) + '" stroke="#D53F8C" stroke-width="6" fill="none" stroke-linecap="round"/>',
    cilindro: '<path d="M50 50v100a50 18 0 0 0 100 0V50" fill="#90CDF4" stroke="#2B6CB0" stroke-width="5"/><path d="M50 150a50 18 0 0 1 100 0" stroke="#2B6CB0" stroke-width="3" stroke-dasharray="6 6" fill="none"/><ellipse cx="100" cy="50" rx="50" ry="18" fill="#BEE3F8" stroke="#2B6CB0" stroke-width="5"/><path d="M100 50h50" stroke="#E53E3E" stroke-width="4"/><circle cx="100" cy="50" r="4" fill="#E53E3E"/><text x="124" y="44" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="20" fill="#C53030">r</text>',
    ecuacion: '<rect x="22" y="56" width="156" height="88" rx="20" fill="#2F55D4"/><text x="100" y="116" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="44" fill="#FFFFFF">x²+1</text>',
    numeros: loop(3, i => { const x = 30 + i * 48, y = 72 + [10, -8, 8][i]; return '<g transform="rotate(' + [-8, 4, -4][i] + ' ' + (x + 22) + ' ' + (y + 27) + ')"><rect x="' + x + '" y="' + y + '" width="44" height="54" rx="8" fill="#' + ['F56565', '48BB78', '4299E1'][i] + '"/><text x="' + (x + 22) + '" y="' + (y + 40) + '" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="36" fill="#FFFFFF">' + (i + 1) + '</text></g>'; }),
    /* física y química */
    mechero: '<path d="M100 18c16 20 22 36 16 52-2 8-8 12-16 12s-14-4-16-12c-6-16 0-32 16-52z" fill="#4299E1"/><path d="M100 40c8 12 10 22 6 30-2 4-4 6-6 6s-4-2-6-6c-4-8-2-18 6-30z" fill="#BEE3F8"/><rect x="88" y="86" width="24" height="72" fill="#A0AEC0" stroke="#4A5568" stroke-width="4"/><rect x="72" y="134" width="18" height="10" rx="3" fill="#718096"/><rect x="56" y="156" width="88" height="16" rx="6" fill="#4A5568"/>',
    volcan: '<circle cx="80" cy="54" r="14" fill="#CBD5E0"/><circle cx="102" cy="40" r="18" fill="#E2E8F0"/><circle cx="126" cy="52" r="14" fill="#CBD5E0"/><path d="M20 172l52-90h56l52 90z" fill="#975A16" stroke="#5F370E" stroke-width="5" stroke-linejoin="round"/><path d="M72 82c8 8 14 26 8 40 10-6 14-18 20-18s10 12 20 18c-6-14 0-32 8-40z" fill="#E53E3E"/><circle cx="64" cy="66" r="6" fill="#ED8936"/><circle cx="140" cy="70" r="6" fill="#ED8936"/>',
    protectoras: '<path d="M20 98h18M162 98h18" stroke="#2D3748" stroke-width="10" stroke-linecap="round"/><rect x="34" y="70" width="132" height="60" rx="28" fill="#90CDF4" stroke="#2D3748" stroke-width="7"/><path d="M100 72v20" stroke="#2D3748" stroke-width="6"/><path d="M54 88l16-8M120 88l16-8" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>',
    elemento: '<rect x="40" y="36" width="120" height="128" rx="10" fill="#C6F6D5" stroke="#2F855A" stroke-width="6"/><text x="56" y="66" font-family="Arial, sans-serif" font-weight="700" font-size="20" fill="#22543D">8</text><text x="100" y="124" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="60" fill="#22543D">O</text><text x="100" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#2F855A">Oxígeno</text>',
    cometa: '<path d="M130 70L30 120M136 78L58 170M122 64L36 58" stroke="#90CDF4" stroke-width="10" stroke-linecap="round"/><path d="M128 74L50 140" stroke="#BEE3F8" stroke-width="16" stroke-linecap="round"/><circle cx="140" cy="66" r="30" fill="#F6E05E" stroke="#D69E2E" stroke-width="5"/>',
    radiactivo: '<circle cx="100" cy="100" r="70" fill="#F6E05E" stroke="#1A202C" stroke-width="5"/>' + loop(3, i => { const a0 = (i * 120 - 120) * Math.PI / 180, a1 = a0 + Math.PI / 3; return '<path d="M' + PT(18, a0) + 'L' + PT(58, a0) + 'A58 58 0 0 1 ' + PT(58, a1) + 'L' + PT(18, a1) + 'A18 18 0 0 0 ' + PT(18, a0) + 'z" fill="#1A202C"/>'; }) + '<circle cx="100" cy="100" r="11" fill="#1A202C"/>',
    onda: '<rect x="24" y="40" width="152" height="120" rx="16" fill="#1A202C"/><path d="M36 100h128M100 52v96" stroke="#2D3748" stroke-width="3"/><path d="M36 100' + loop(48, i => { const x = 36 + (i + 1) * 128 / 48; return 'L' + x.toFixed(1) + ' ' + (100 - 36 * Math.sin((i + 1) / 48 * 4 * Math.PI)).toFixed(1); }) + '" stroke="#68D391" stroke-width="5" fill="none" ' + ST + '/>',
    hielo: '<path d="M60 52l60-20 46 30-60 20z" fill="#EBF8FF" stroke="#3182CE" stroke-width="5" stroke-linejoin="round"/><path d="M60 52v74l46 36V82z" fill="#BEE3F8" stroke="#3182CE" stroke-width="5" stroke-linejoin="round"/><path d="M106 82l60-20v74l-60 26z" fill="#90CDF4" stroke="#3182CE" stroke-width="5" stroke-linejoin="round"/><path d="M72 78v30M120 98l30-10" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><path d="M40 160c-6-8-6-14 0-20 6 6 6 12 0 20z" fill="#90CDF4"/>',
    gotero: '<g transform="rotate(30 100 100)"><rect x="86" y="18" width="28" height="42" rx="14" fill="#E53E3E"/><rect x="82" y="56" width="36" height="10" rx="3" fill="#4A5568"/><path d="M90 66h20v70l-10 26-10-26z" fill="#EBF8FF" stroke="#4A5568" stroke-width="4" stroke-linejoin="round"/><path d="M93 104h14v32l-7 18-7-18z" fill="#68D391"/></g><path d="M62 186c-8-10-8-18 0-26 8 8 8 16 0 26z" fill="#68D391"/>',
    prisma: '<path d="M14 118L86 98" stroke="#A0AEC0" stroke-width="6" stroke-linecap="round"/><path d="M100 40l56 100H44z" fill="#E2E8F0" stroke="#4A5568" stroke-width="5" stroke-linejoin="round"/>' + loop(5, i => '<path d="M128 ' + (92 + i * 3) + 'L184 ' + (96 + i * 14) + '" stroke="#' + ['E53E3E', 'ED8936', 'ECC94B', '48BB78', '4299E1'][i] + '" stroke-width="6" stroke-linecap="round"/>'),
    /* tecnología */
    dron: '<path d="M76 92L44 64M124 92l32-28M76 112l-32 28M124 112l32 28" stroke="#2D3748" stroke-width="8" stroke-linecap="round"/>' + [[44, 60], [156, 60], [44, 144], [156, 144]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="28" ry="7" fill="#90CDF4" stroke="#2B6CB0" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="6" fill="#2D3748"/>').join('') + '<rect x="70" y="86" width="60" height="32" rx="12" fill="#4A5568"/><circle cx="100" cy="102" r="8" fill="#68D391"/>',
    impresora: '<rect x="34" y="28" width="132" height="144" rx="10" fill="#E2E8F0" stroke="#4A5568" stroke-width="5"/><rect x="48" y="42" width="104" height="104" fill="#2D3748"/><path d="M48 66h104" stroke="#A0AEC0" stroke-width="5"/><rect x="88" y="58" width="24" height="18" rx="3" fill="#ED8936"/><path d="M100 76v12" stroke="#ED8936" stroke-width="4"/><path d="M78 136l22-42 22 42z" fill="#68D391"/><rect x="60" y="136" width="80" height="8" fill="#A0AEC0"/><circle cx="150" cy="158" r="6" fill="#48BB78"/>',
    usb: '<g transform="translate(100 100) rotate(-30) scale(.85) translate(-100 -100)"><rect x="70" y="16" width="60" height="46" rx="4" fill="#CBD5E0" stroke="#4A5568" stroke-width="5"/><rect x="84" y="30" width="10" height="10" fill="#4A5568"/><rect x="106" y="30" width="10" height="10" fill="#4A5568"/><rect x="58" y="60" width="84" height="120" rx="14" fill="#3182CE" stroke="#2A4365" stroke-width="5"/><circle cx="100" cy="140" r="13" fill="#BEE3F8"/></g>',
    raton: '<path d="M100 32c0-10 10-16 22-14" stroke="#4A5568" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M100 32c-34 0-50 24-50 60v30c0 30 20 50 50 50s50-20 50-50V92c0-36-16-60-50-60z" fill="#E2E8F0" stroke="#4A5568" stroke-width="5"/><path d="M100 32v54M52 86h96" stroke="#4A5568" stroke-width="4"/><rect x="94" y="48" width="12" height="22" rx="6" fill="#4A5568"/>',
    teclado: '<rect x="20" y="62" width="160" height="80" rx="10" fill="#4A5568" stroke="#2D3748" stroke-width="5"/>' + loop(24, i => '<rect x="' + (32 + (i % 8) * 18) + '" y="' + (74 + Math.floor(i / 8) * 18) + '" width="14" height="14" rx="3" fill="#E2E8F0"/>') + '<rect x="62" y="128" width="76" height="8" rx="3" fill="#E2E8F0"/>',
    camara: '<rect x="64" y="42" width="44" height="22" rx="6" fill="#2D3748"/><rect x="26" y="58" width="148" height="104" rx="16" fill="#4A5568" stroke="#2D3748" stroke-width="5"/><circle cx="100" cy="110" r="36" fill="#2D3748" stroke="#A0AEC0" stroke-width="6"/><circle cx="100" cy="110" r="20" fill="#3182CE"/><circle cx="92" cy="102" r="6" fill="#BEE3F8"/><circle cx="150" cy="78" r="7" fill="#F6E05E"/>',
    tablet: '<rect x="40" y="26" width="120" height="152" rx="14" fill="#2D3748"/><rect x="50" y="40" width="100" height="120" rx="4" fill="#FEEBC8"/><path d="M60 146l24-34 16 18 14-12 26 28z" fill="#48BB78"/><circle cx="124" cy="66" r="11" fill="#ED8936"/><circle cx="100" cy="169" r="4" fill="#A0AEC0"/>',
    servidor: loop(3, i => { const y = 30 + i * 48; return '<rect x="40" y="' + y + '" width="120" height="40" rx="6" fill="#4A5568" stroke="#2D3748" stroke-width="4"/><circle cx="58" cy="' + (y + 20) + '" r="5" fill="#68D391"/><circle cx="74" cy="' + (y + 20) + '" r="5" fill="#F6E05E"/><path d="M100 ' + (y + 20) + 'h44" stroke="#A0AEC0" stroke-width="5" stroke-linecap="round"/>'; }),
    qr: '<rect x="28" y="28" width="144" height="144" rx="12" fill="#FFFFFF" stroke="#2D3748" stroke-width="5"/>' + [[40, 40], [120, 40], [40, 120]].map(([x, y]) => '<rect x="' + x + '" y="' + y + '" width="40" height="40" fill="#1A202C"/><rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="26" height="26" fill="#FFFFFF"/><rect x="' + (x + 13) + '" y="' + (y + 13) + '" width="14" height="14" fill="#1A202C"/>').join('') + loop(144, k => { const i = k % 12, j = Math.floor(k / 12); if ((i < 5 && j < 5) || (i > 6 && j < 5) || (i < 5 && j > 6)) return ''; return (i * 7 + j * 13 + i * j) % 5 < 2 ? '<rect x="' + (40 + i * 10) + '" y="' + (40 + j * 10) + '" width="10" height="10" fill="#1A202C"/>' : ''; }),
    smartwatch: '<rect x="76" y="16" width="48" height="40" rx="8" fill="#4A5568"/><rect x="76" y="144" width="48" height="40" rx="8" fill="#4A5568"/><rect x="142" y="88" width="8" height="24" rx="3" fill="#718096"/><rect x="58" y="48" width="84" height="104" rx="22" fill="#2D3748"/><rect x="68" y="60" width="64" height="80" rx="14" fill="#1A202C"/><text x="100" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="22" fill="#68D391">10:30</text><path d="M78 116h14l6-10 8 20 6-10h10" stroke="#F56565" stroke-width="4" fill="none" ' + ST + '/>'
  });
  Object.assign(LABEL, {
    espada: 'espada', sarcofago: 'sarcófago', catapulta: 'catapulta', cofre: 'cofre del tesoro', mapatesoro: 'mapa del tesoro', antorcha: 'antorcha', laurel: 'corona de laurel', sello: 'sello de lacre', arcoflecha: 'arco y flecha', rueda: 'rueda de carreta',
    billetera: 'billetera', lingote: 'lingotes de oro', banco: 'banco', etiqueta: 'etiqueta de precio', divisas: 'cambio de divisas', bolsa: 'bolsa de valores', fabrica: 'fábrica', contenedor: 'contenedor', caja: 'caja registradora', frasco: 'frasco de ahorro',
    rana: 'rana', tortuga: 'tortuga', huella: 'huella', pulmones: 'pulmones', hueso: 'hueso', cactus: 'cactus', brote: 'brote', caracol: 'caracol', ojo: 'ojo', pajaro: 'pájaro',
    semaforo: 'semáforo', escuela: 'escuela', hospital: 'hospital', montana: 'montaña', tren: 'tren', puente: 'puente', periodico: 'periódico', reciclaje: 'reciclaje', pasaporte: 'pasaporte', paz: 'símbolo de la paz',
    maquina: 'máquina de escribir', lampara: 'lámpara', postit: 'nota adhesiva', boligrafo: 'bolígrafo', telon: 'escenario', cuaderno: 'cuaderno', sombrero: 'sombrero de mago', pensamiento: 'nube de pensamiento', audifonos: 'audífonos', rosa: 'rosa',
    cruz: 'cruz', davidestrella: 'estrella de David', dharma: 'rueda del dharma', yinyang: 'yin y yang', templo: 'templo', mezquita: 'mezquita', iglesia: 'iglesia', diya: 'lámpara diya', orar: 'manos en oración', mandala: 'mandala',
    acuerdo: 'apretón de manos', corbata: 'corbata', presentacion: 'presentación', embudo: 'embudo de ventas', email: 'correo electrónico', tarjetavisita: 'tarjeta de presentación', carpeta: 'carpeta', clip: 'clip', valoracion: 'valoración', meta: 'meta',
    triangulo: 'triángulo', sigma: 'sumatoria', fraccion: 'fracción', escuadra: 'escuadra', cinta: 'cinta métrica', plano: 'plano cartesiano', espiral: 'espiral', cilindro: 'cilindro', ecuacion: 'ecuación', numeros: 'números',
    mechero: 'mechero', volcan: 'volcán', protectoras: 'gafas de laboratorio', elemento: 'elemento químico', cometa: 'cometa', radiactivo: 'radiactivo', onda: 'onda', hielo: 'cubo de hielo', gotero: 'gotero', prisma: 'prisma',
    dron: 'dron', impresora: 'impresora 3D', usb: 'memoria USB', raton: 'ratón', teclado: 'teclado', camara: 'cámara', tablet: 'tableta', servidor: 'servidor', qr: 'código QR', smartwatch: 'reloj inteligente'
  });
  /* Cuarta tanda: stickers de Política e Inglés (21 por tema) */
  const HAND = (skin, line) => '<rect x="34" y="98" width="20" height="54" rx="10" fill="#' + skin + '" stroke="#' + line + '" stroke-width="5" transform="rotate(-35 44 125)"/>' +
    [[62, 50], [82, 34], [102, 38], [122, 54]].map(f => '<rect x="' + f[0] + '" y="' + f[1] + '" width="20" height="' + (120 - f[1]) + '" rx="10" fill="#' + skin + '" stroke="#' + line + '" stroke-width="5"/>').join('') +
    '<rect x="58" y="94" width="88" height="82" rx="32" fill="#' + skin + '" stroke="#' + line + '" stroke-width="5"/><path d="M66 100h72" stroke="#' + skin + '" stroke-width="8"/>';
  const TXT = (x, y, s, fill, t, face) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + (face || "'Trebuchet MS', Arial, sans-serif") + '" font-size="' + s + '" font-weight="700" fill="#' + fill + '">' + t + '</text>';
  Object.assign(S, {
    /* política */
    capitolio: '<rect x="30" y="150" width="140" height="18" rx="3" fill="#CBD5E0" stroke="#2D3748" stroke-width="4"/><rect x="44" y="100" width="112" height="50" fill="#EDF2F7" stroke="#2D3748" stroke-width="4"/>' +
      loop(5, i => '<rect x="' + (54 + i * 20) + '" y="106" width="10" height="40" rx="2" fill="#CBD5E0"/>') +
      '<path d="M38 100l62-18 62 18z" fill="#E2E8F0" stroke="#2D3748" stroke-width="4" stroke-linejoin="round"/><rect x="72" y="70" width="56" height="14" fill="#E2E8F0" stroke="#2D3748" stroke-width="4"/><path d="M74 70a26 28 0 0 1 52 0z" fill="#F6E05E" stroke="#2D3748" stroke-width="4"/><path d="M100 42V24" stroke="#2D3748" stroke-width="4"/><path d="M100 24l16 6-16 6z" fill="#C53030"/>',
    mazo: '<rect x="36" y="150" width="128" height="22" rx="7" fill="#975A16" stroke="#5F370E" stroke-width="4"/><g transform="rotate(-35 100 92)"><rect x="94" y="82" width="12" height="88" rx="5" fill="#B7791F" stroke="#5F370E" stroke-width="4"/><rect x="60" y="48" width="80" height="38" rx="10" fill="#975A16" stroke="#5F370E" stroke-width="5"/><rect x="72" y="48" width="10" height="38" fill="#D69E2E"/><rect x="118" y="48" width="10" height="38" fill="#D69E2E"/></g>',
    papeleta: '<g transform="rotate(-6 100 96)"><rect x="46" y="28" width="108" height="136" rx="8" fill="#FFFFFF" stroke="#2D3748" stroke-width="5"/><rect x="62" y="48" width="30" height="30" rx="5" fill="none" stroke="#2D3748" stroke-width="4"/><path d="M67 62l9 10 18-24" stroke="#C53030" stroke-width="7" fill="none" ' + ST + '/><path d="M102 64h36M62 102h76M62 122h76M62 142h52" stroke="#A0AEC0" stroke-width="6" stroke-linecap="round"/></g>',
    constitucion: '<rect x="146" y="36" width="10" height="132" rx="3" fill="#EDF2F7" stroke="#A0AEC0" stroke-width="3"/><rect x="48" y="28" width="102" height="146" rx="8" fill="#2C4A8A" stroke="#1A2B50" stroke-width="5"/><rect x="48" y="28" width="18" height="146" fill="#1A2B50"/><rect x="80" y="52" width="56" height="10" rx="5" fill="#E8C35A"/><rect x="86" y="70" width="44" height="6" rx="3" fill="#E8C35A"/>' + star5(108, 122, 26, 'F6E05E'),
    podio: '<path d="M118 74c4-20 10-30 22-40" stroke="#4A5568" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="132" y="20" width="18" height="26" rx="9" fill="#2D3748" transform="rotate(35 141 33)"/><path d="M56 86h88l-12 86H68z" fill="#975A16" stroke="#5F370E" stroke-width="5" stroke-linejoin="round"/><rect x="46" y="72" width="108" height="18" rx="4" fill="#B7791F" stroke="#5F370E" stroke-width="5"/>' + star5(100, 128, 18, 'E8C35A'),
    microfono: '<rect x="76" y="22" width="48" height="86" rx="24" fill="#A0AEC0" stroke="#2D3748" stroke-width="5"/><path d="M80 56h40M80 72h40M80 88h40" stroke="#4A5568" stroke-width="3"/><path d="M58 90c0 30 18 44 42 44s42-14 42-44" stroke="#2D3748" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M100 134v26" stroke="#2D3748" stroke-width="8"/><rect x="64" y="158" width="72" height="14" rx="7" fill="#2D3748"/>',
    banda: '<path d="M40 34l42-6 76 128-34 14z" fill="#C53030" stroke="#822727" stroke-width="5" stroke-linejoin="round"/><path d="M58 32l14-2 70 120-12 5z" fill="#F6E05E"/><circle cx="134" cy="156" r="24" fill="#E8C35A" stroke="#975A16" stroke-width="5"/>' + star5(134, 156, 13, 'FFF5D6'),
    escano: '<path d="M12 152h176" stroke="#2D3748" stroke-width="6" stroke-linecap="round"/>' +
      [[38, 5], [60, 7], [82, 9]].map(r => loop(r[1], i => { const k = i / (r[1] - 1), a = Math.PI + k * Math.PI; return '<circle cx="' + (100 + r[0] * Math.cos(a)).toFixed(1) + '" cy="' + (140 + r[0] * Math.sin(a)).toFixed(1) + '" r="8.5" fill="#' + (k < 0.4 ? 'C53030' : k < 0.62 ? 'D69E2E' : '2B6CB0') + '" stroke="#1A202C" stroke-width="2.5"/>'; })).join('') +
      '<rect x="88" y="124" width="24" height="24" rx="4" fill="#4A5568" stroke="#1A202C" stroke-width="3"/>',
    manoalzada: HAND('F6C99B', '9C5B2E'),
    debate: '<path d="M24 34h92a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12H62l-22 20 4-20H24a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12z" fill="#2B6CB0" stroke="#1A365D" stroke-width="5" stroke-linejoin="round"/><path d="M32 60h70M32 78h48" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M84 90h92a12 12 0 0 1 12 12v40a12 12 0 0 1-12 12h-20l4 22-24-22H84a12 12 0 0 1-12-12v-40a12 12 0 0 1 12-12z" fill="#C53030" stroke="#742A2A" stroke-width="5" stroke-linejoin="round"/><path d="M92 114h76M92 132h50" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>',
    pancarta: '<rect x="94" y="96" width="12" height="84" rx="4" fill="#975A16" stroke="#5F370E" stroke-width="4"/><g transform="rotate(-5 100 70)"><rect x="28" y="28" width="144" height="84" rx="8" fill="#FFF5D6" stroke="#2D3748" stroke-width="5"/><path d="M52 54h96M52 72h96M70 90h60" stroke="#C53030" stroke-width="10" stroke-linecap="round"/></g>',
    chapa: '<circle cx="100" cy="100" r="72" fill="#FFFFFF" stroke="#1A365D" stroke-width="6"/><path d="M40 100a60 60 0 0 1 120 0z" fill="#2B6CB0"/><path d="M40 100a60 60 0 0 0 120 0z" fill="#C53030"/><rect x="40" y="94" width="120" height="12" fill="#FFFFFF"/>' + star5(100, 70, 20, 'FFFFFF').replace('#B7791F', '#E2E8F0') + '<path d="M66 128h68M80 144h40" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>',
    firma: '<rect x="30" y="30" width="108" height="140" rx="6" fill="#FFFFFF" stroke="#2D3748" stroke-width="5"/><path d="M46 56h76M46 74h76M46 92h56" stroke="#A0AEC0" stroke-width="6" stroke-linecap="round"/><path d="M46 138c10-18 18-18 16 0s14-16 18-6 10 6 16-2" stroke="#2B6CB0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M46 152h76" stroke="#2D3748" stroke-width="3"/>' +
      '<g transform="rotate(38 150 110)"><rect x="142" y="48" width="18" height="84" rx="5" fill="#2C4A8A" stroke="#1A202C" stroke-width="4"/><path d="M142 132h18l-9 20z" fill="#E8C35A" stroke="#1A202C" stroke-width="4" stroke-linejoin="round"/></g>',
    banderines: [52, 116].map((y0, row) => '<path d="M10 ' + y0 + 'Q100 ' + (y0 + 60) + ' 190 ' + y0 + '" stroke="#4A5568" stroke-width="4" fill="none"/>' +
      loop(6, i => { const x = 26 + i * 29.6, t = (x - 10) / 180, y = y0 + 60 * t * (1 - t); return '<path d="M' + (x - 12).toFixed(1) + ' ' + y.toFixed(1) + 'h24l-12 32z" fill="#' + ['C53030', 'F6E05E', '2B6CB0', '38A169'][(i + row) % 4] + '" stroke="#1A202C" stroke-width="3" stroke-linejoin="round"/>'; })).join(''),
    credencial: '<rect x="20" y="48" width="160" height="108" rx="12" fill="#EBF4FF" stroke="#2C4A8A" stroke-width="5"/><path d="M20 72V60a12 12 0 0 1 12-12h136a12 12 0 0 1 12 12v12z" fill="#2C4A8A"/><rect x="34" y="84" width="46" height="58" rx="6" fill="#CBD5E0"/><circle cx="57" cy="106" r="11" fill="#718096"/><path d="M41 140c2-16 30-16 32 0z" fill="#718096"/><path d="M94 94h70M94 112h70M94 130h46" stroke="#718096" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="60" r="5" fill="#E8C35A"/>',
    votoelectronico: '<rect x="32" y="26" width="136" height="106" rx="10" fill="#2D3748" stroke="#1A202C" stroke-width="5"/><rect x="44" y="38" width="112" height="82" rx="4" fill="#C6F6D5"/><path d="M72 80l18 18 36-38" stroke="#2F855A" stroke-width="11" fill="none" ' + ST + '/><path d="M60 132h80l12 40H48z" fill="#4A5568" stroke="#1A202C" stroke-width="5" stroke-linejoin="round"/><rect x="74" y="146" width="52" height="10" rx="5" fill="#A0AEC0"/>',
    leyes: '<rect x="28" y="134" width="144" height="30" rx="5" fill="#9B2C2C" stroke="#5A1A1A" stroke-width="4"/><rect x="40" y="104" width="126" height="30" rx="5" fill="#2C4A8A" stroke="#1A2B50" stroke-width="4"/><rect x="32" y="74" width="134" height="30" rx="5" fill="#276749" stroke="#1C4532" stroke-width="4"/><path d="M46 89h24M56 119h24M42 149h24" stroke="#E8C35A" stroke-width="5"/>' +
      '<circle cx="138" cy="42" r="30" fill="#FFF5D6" stroke="#B7791F" stroke-width="5"/>' + TXT(138, 60, 48, 'B7791F', '&#167;', 'Georgia, serif'),
    television: '<path d="M80 22l20 20 20-20" stroke="#1A202C" stroke-width="5" fill="none" ' + ST + '/><path d="M68 150l-8 20M132 150l8 20" stroke="#1A202C" stroke-width="7" stroke-linecap="round"/><rect x="24" y="42" width="152" height="110" rx="12" fill="#4A5568" stroke="#1A202C" stroke-width="5"/><rect x="36" y="54" width="128" height="86" rx="6" fill="#BEE3F8"/><circle cx="100" cy="86" r="15" fill="#2D3748"/><path d="M76 118c2-18 46-18 48 0z" fill="#2D3748"/><rect x="36" y="118" width="128" height="22" fill="#C53030"/><path d="M46 129h64" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>',
    libertad: '<rect x="16" y="80" width="74" height="42" rx="21" fill="none" stroke="#4A5568" stroke-width="13" transform="rotate(-18 53 101)"/><rect x="110" y="80" width="74" height="42" rx="21" fill="none" stroke="#4A5568" stroke-width="13" transform="rotate(-18 147 101)"/><rect x="16" y="80" width="74" height="42" rx="21" fill="none" stroke="#A0AEC0" stroke-width="5" transform="rotate(-18 53 101)"/><rect x="110" y="80" width="74" height="42" rx="21" fill="none" stroke="#A0AEC0" stroke-width="5" transform="rotate(-18 147 101)"/>' +
      '<path d="M100 66V42M84 72L70 56M116 72l14-16M100 136v24M84 130l-14 16M116 130l14 16" stroke="#D69E2E" stroke-width="7" stroke-linecap="round"/>',
    resultados: '<circle cx="100" cy="100" r="72" fill="#2B6CB0" stroke="#1A202C" stroke-width="5"/><path d="M100 100V28a72 72 0 0 1 68.5 94.2z" fill="#C53030" stroke="#1A202C" stroke-width="5" stroke-linejoin="round"/><path d="M100 100l68.5 22.2A72 72 0 0 1 57.7 158.2z" fill="#D69E2E" stroke="#1A202C" stroke-width="5" stroke-linejoin="round"/>',
    cartel: '<path d="M64 120l-14 56M136 120l14 56" stroke="#4A5568" stroke-width="7" stroke-linecap="round"/><path d="M38 28h124a8 8 0 0 1 8 8v60H30V36a8 8 0 0 1 8-8z" fill="#2C4A8A"/><path d="M30 96h140v22a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8z" fill="#C53030"/><rect x="30" y="28" width="140" height="98" rx="8" fill="none" stroke="#1A2B50" stroke-width="5"/>' + star5(100, 62, 24, 'F6E05E') + '<path d="M56 111h88" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>',
    /* inglés */
    bocadillo: '<path d="M40 34h120a20 20 0 0 1 20 20v62a20 20 0 0 1-20 20H94l-36 30 6-30H40a20 20 0 0 1-20-20V54a20 20 0 0 1 20-20z" fill="#FFFFFF" stroke="#C23B52" stroke-width="7" stroke-linejoin="round"/>' + TXT(100, 106, 58, 'C23B52', 'Hi!'),
    abc: [[24, 100, 'E53E3E', 'A', -6], [108, 100, '3182CE', 'B', 5], [64, 34, 'D69E2E', 'C', 4]].map(b => '<g transform="rotate(' + b[4] + ' ' + (b[0] + 34) + ' ' + (b[1] + 34) + ')"><rect x="' + b[0] + '" y="' + b[1] + '" width="68" height="68" rx="9" fill="#' + b[2] + '" stroke="#1A202C" stroke-width="4"/>' + TXT(b[0] + 34, b[1] + 50, 46, 'FFFFFF', b[3]) + '</g>').join(''),
    diccionario: '<rect x="140" y="34" width="12" height="134" rx="3" fill="#F7FAFC" stroke="#A0AEC0" stroke-width="3"/><rect x="46" y="26" width="98" height="148" rx="8" fill="#0E7490" stroke="#164E63" stroke-width="5"/><rect x="46" y="26" width="16" height="148" fill="#164E63"/><rect x="72" y="50" width="62" height="44" rx="6" fill="#FFFFFF"/>' + TXT(103, 82, 26, '0E7490', 'A&#8211;Z') + '<path d="M76 122h54M76 140h36" stroke="#A5F3FC" stroke-width="6" stroke-linecap="round"/>',
    torrereloj: '<path d="M100 22V8" stroke="#2D3748" stroke-width="4"/><path d="M66 70l34-48 34 48z" fill="#4A5568" stroke="#2D3748" stroke-width="5" stroke-linejoin="round"/><rect x="70" y="68" width="60" height="108" fill="#D6BC8A" stroke="#7A5A2E" stroke-width="5"/><circle cx="100" cy="98" r="21" fill="#FFFFF0" stroke="#7A5A2E" stroke-width="4"/><path d="M100 98V84M100 98l10 6" stroke="#1A202C" stroke-width="4" stroke-linecap="round"/><path d="M84 132h32M84 148h32" stroke="#B7935A" stroke-width="4"/><rect x="56" y="170" width="88" height="12" rx="3" fill="#7A5A2E"/>',
    busdos: '<rect x="24" y="40" width="152" height="118" rx="16" fill="#E53E3E" stroke="#822727" stroke-width="5"/><path d="M24 98h152" stroke="#822727" stroke-width="4"/>' + loop(4, i => '<rect x="' + (36 + i * 35) + '" y="52" width="27" height="32" rx="4" fill="#BEE3F8"/>') + loop(3, i => '<rect x="' + (36 + i * 35) + '" y="108" width="27" height="26" rx="4" fill="#BEE3F8"/>') +
      '<rect x="141" y="108" width="24" height="44" rx="3" fill="#BEE3F8"/><circle cx="60" cy="160" r="17" fill="#2D3748" stroke="#1A202C" stroke-width="4"/><circle cx="140" cy="160" r="17" fill="#2D3748" stroke="#1A202C" stroke-width="4"/><circle cx="60" cy="160" r="6" fill="#A0AEC0"/><circle cx="140" cy="160" r="6" fill="#A0AEC0"/>',
    tetera: '<path d="M150 104c22-6 30 14 18 28s-20 6-24 0" fill="none" stroke="#2C5282" stroke-width="8" stroke-linecap="round"/><path d="M48 116c-18-10-28-30-32-44 14 4 28 16 36 28" fill="#FFFFFF" stroke="#2C5282" stroke-width="5" stroke-linejoin="round"/><ellipse cx="98" cy="120" rx="56" ry="46" fill="#FFFFFF" stroke="#2C5282" stroke-width="5"/><path d="M74 78c0-16 48-16 48 0z" fill="#90CDF4" stroke="#2C5282" stroke-width="5"/><circle cx="98" cy="58" r="8" fill="#2C5282"/><path d="M56 118h84" stroke="#90CDF4" stroke-width="9" stroke-linecap="round"/><circle cx="98" cy="140" r="7" fill="#C23B52"/><path d="M62 166h72" stroke="#2C5282" stroke-width="6" stroke-linecap="round"/>',
    buzonrojo: '<path d="M60 64a40 32 0 0 1 80 0v106H60z" fill="#E53E3E" stroke="#822727" stroke-width="5"/><rect x="52" y="58" width="96" height="14" rx="4" fill="#C53030" stroke="#822727" stroke-width="4"/><rect x="74" y="88" width="52" height="9" rx="4" fill="#2D3748"/><rect x="78" y="112" width="44" height="32" rx="4" fill="#FED7D7"/><path d="M86 122h28M86 134h18" stroke="#C53030" stroke-width="4" stroke-linecap="round"/><rect x="50" y="166" width="100" height="14" rx="4" fill="#2D3748"/>',
    cabina: '<rect x="58" y="44" width="84" height="138" rx="6" fill="#E53E3E" stroke="#822727" stroke-width="5"/><path d="M56 48a44 20 0 0 1 88 0z" fill="#C53030" stroke="#822727" stroke-width="5"/><rect x="66" y="54" width="68" height="12" fill="#FFFFF0"/><rect x="68" y="74" width="64" height="88" fill="#BEE3F8" stroke="#822727" stroke-width="4"/><path d="M89 74v88M111 74v88M68 103h64M68 132h64" stroke="#822727" stroke-width="4"/><rect x="128" y="112" width="6" height="16" rx="2" fill="#F6E05E"/>',
    bombin: '<ellipse cx="100" cy="142" rx="80" ry="20" fill="#2D3748" stroke="#1A202C" stroke-width="5"/><path d="M48 140c0-62 22-86 52-86s52 24 52 86z" fill="#2D3748" stroke="#1A202C" stroke-width="5"/><path d="M50 120h100v16H50z" fill="#718096"/><path d="M70 76c6-10 16-14 26-14" stroke="#4A5568" stroke-width="6" fill="none" stroke-linecap="round"/>',
    paraguas: '<path d="M100 104v52c0 20-28 20-28 2" stroke="#2D3748" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M100 30V16" stroke="#2D3748" stroke-width="6" stroke-linecap="round"/><path d="M22 106a78 76 0 0 1 156 0c-13-11-26-11-39 0-13-11-26-11-39 0-13-11-26-11-39 0-13-11-26-11-39 0z" fill="#3182CE" stroke="#1A365D" stroke-width="5" stroke-linejoin="round"/><path d="M61 106c4-42 18-66 39-76M139 106c-4-42-18-66-39-76" stroke="#1A365D" stroke-width="4" fill="none"/><path d="M100 30v76" stroke="#1A365D" stroke-width="4"/>',
    taxi: '<rect x="80" y="42" width="40" height="18" rx="4" fill="#2D3748"/>' + TXT(100, 56, 12, 'F6E05E', 'TAXI', 'Arial, sans-serif') + '<path d="M34 118l16-42c4-10 10-14 20-14h60c10 0 16 4 20 14l16 42z" fill="#F6E05E" stroke="#975A16" stroke-width="5" stroke-linejoin="round"/><path d="M60 114l9-34h25v34zM106 114V80h25l9 34z" fill="#BEE3F8"/><rect x="18" y="112" width="164" height="42" rx="12" fill="#F6E05E" stroke="#975A16" stroke-width="5"/><path d="M22 134h156" stroke="#2D3748" stroke-width="7" stroke-dasharray="10 10"/><circle cx="56" cy="156" r="17" fill="#2D3748"/><circle cx="144" cy="156" r="17" fill="#2D3748"/><circle cx="56" cy="156" r="6" fill="#A0AEC0"/><circle cx="144" cy="156" r="6" fill="#A0AEC0"/>',
    traduccion: '<path d="M20 26h84a12 12 0 0 1 12 12v54a12 12 0 0 1-12 12H58l-22 20 3-20H20a12 12 0 0 1-12-12V38a12 12 0 0 1 12-12z" fill="#ED8936" stroke="#9C4221" stroke-width="5" stroke-linejoin="round"/>' + TXT(62, 80, 38, 'FFFFFF', 'ES') +
      '<path d="M96 82h84a12 12 0 0 1 12 12v54a12 12 0 0 1-12 12h-19l3 20-22-20H96a12 12 0 0 1-12-12V94a12 12 0 0 1 12-12z" fill="#3182CE" stroke="#1A365D" stroke-width="5" stroke-linejoin="round"/>' + TXT(138, 136, 38, 'FFFFFF', 'EN'),
    maleta: '<rect x="76" y="30" width="48" height="28" rx="10" fill="none" stroke="#5F370E" stroke-width="8"/><rect x="28" y="52" width="144" height="112" rx="14" fill="#DD6B20" stroke="#7B341E" stroke-width="5"/><path d="M62 52v112M138 52v112" stroke="#7B341E" stroke-width="6"/><rect x="40" y="82" width="42" height="26" rx="5" fill="#FFFFFF" transform="rotate(-10 61 95)"/><circle cx="118" cy="124" r="15" fill="#F6E05E" stroke="#B7791F" stroke-width="3"/><circle cx="54" cy="170" r="8" fill="#2D3748"/><circle cx="146" cy="170" r="8" fill="#2D3748"/>',
    avion: '<g transform="rotate(35 100 100)"><path d="M86 84L22 120v16l64-18zM114 84l64 36v16l-64-18z" fill="#3182CE" stroke="#1A365D" stroke-width="5" stroke-linejoin="round"/><path d="M90 148l-26 18v10l28-8zM110 148l26 18v10l-28-8z" fill="#3182CE" stroke="#1A365D" stroke-width="4" stroke-linejoin="round"/><path d="M100 18c10 0 14 14 14 30v100c0 10-6 26-14 32-8-6-14-22-14-32V48c0-16 4-30 14-30z" fill="#EDF2F7" stroke="#2D3748" stroke-width="5"/><circle cx="100" cy="48" r="6" fill="#90CDF4"/></g>',
    postal: '<g transform="rotate(-6 100 100)"><rect x="16" y="42" width="168" height="116" rx="8" fill="#FFFAF0" stroke="#975A16" stroke-width="5"/><path d="M100 58v86" stroke="#CBD5E0" stroke-width="3"/><path d="M32 78h52M32 96h52M32 114h40" stroke="#A0AEC0" stroke-width="5" stroke-linecap="round"/><rect x="142" y="54" width="30" height="36" fill="#E53E3E" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="4 3"/><path d="M110 112h62M110 128h62M110 144h42" stroke="#4A5568" stroke-width="4" stroke-linecap="round"/></g>',
    flashcards: '<rect x="50" y="26" width="124" height="86" rx="10" fill="#FEFCBF" stroke="#975A16" stroke-width="4" transform="rotate(9 112 69)"/><g transform="rotate(-6 96 118)"><rect x="26" y="70" width="140" height="96" rx="10" fill="#FFFFFF" stroke="#2B6CB0" stroke-width="5"/>' + TXT(96, 132, 42, '2B6CB0', 'cat') + '</g>' + star5(160, 150, 16, 'F6E05E'),
    hamburguesa: '<path d="M36 94c0-36 28-54 64-54s64 18 64 54z" fill="#ED8936" stroke="#9C4221" stroke-width="5"/><ellipse cx="76" cy="62" rx="4" ry="2.5" fill="#FFF5D6"/><ellipse cx="102" cy="54" rx="4" ry="2.5" fill="#FFF5D6"/><ellipse cx="126" cy="66" rx="4" ry="2.5" fill="#FFF5D6"/><ellipse cx="92" cy="76" rx="4" ry="2.5" fill="#FFF5D6"/>' +
      '<path d="M28 102q12-12 24 0t24 0 24 0 24 0 24 0 24 0" fill="none" stroke="#38A169" stroke-width="9" stroke-linecap="round"/><rect x="32" y="108" width="136" height="24" rx="12" fill="#7B341E" stroke="#4A1F0E" stroke-width="4"/><path d="M40 108h120l-12 14-10-8-12 12-14-10-12 12-14-10-12 12-14-10z" fill="#F6E05E"/><path d="M36 136h128v8c0 12-10 22-22 22H58c-12 0-22-10-22-22z" fill="#ED8936" stroke="#9C4221" stroke-width="5"/>',
    estrellaoro: star5(100, 90, 74, 'F6E05E') + '<circle cx="86" cy="88" r="5" fill="#744210"/><circle cx="114" cy="88" r="5" fill="#744210"/><path d="M86 106c8 8 20 8 28 0" stroke="#744210" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="34" y="158" width="132" height="32" rx="16" fill="#38A169" stroke="#22543D" stroke-width="4"/>' + TXT(100, 181, 21, 'FFFFFF', 'Good job!'),
    saludo: '<g transform="rotate(-18 100 120)">' + HAND('E0A878', '8B5A2B') + '</g><path d="M150 36c12 10 16 22 14 34M168 24c18 14 22 34 20 50" stroke="#3182CE" stroke-width="6" fill="none" stroke-linecap="round"/>',
    altavoz: '<path d="M30 78h30l44-34v112l-44-34H30z" fill="#4A5568" stroke="#1A202C" stroke-width="5" stroke-linejoin="round"/><path d="M124 76c10 14 10 34 0 48M144 60c20 24 20 56 0 80M164 44c28 32 28 80 0 112" stroke="#C23B52" stroke-width="8" fill="none" stroke-linecap="round"/>',
    dona: '<circle cx="100" cy="104" r="68" fill="#D69E2E" stroke="#975A16" stroke-width="5"/><path d="M38 98c0-38 30-60 62-60s62 22 62 60c-8 12-16 2-22 10s-14 6-20 0-14-8-20 0-14 8-20 0-12-8-18 0-14 4-24-10z" fill="#F687B3" stroke="#B83280" stroke-width="4" stroke-linejoin="round"/>' +
      [[64, 70, 'FFFFFF', 20], [86, 52, '4299E1', -30], [128, 58, 'F6E05E', 40], [140, 86, 'FFFFFF', -10], [60, 92, '48BB78', 60], [114, 76, '48BB78', 10]].map(p => '<rect x="' + (p[0] - 7) + '" y="' + (p[1] - 2.5) + '" width="14" height="5" rx="2.5" fill="#' + p[2] + '" transform="rotate(' + p[3] + ' ' + p[0] + ' ' + p[1] + ')"/>').join('') +
      '<circle cx="100" cy="100" r="20" fill="#FFFFFF" stroke="#975A16" stroke-width="5"/>'
  });
  Object.assign(LABEL, {
    capitolio: 'congreso', mazo: 'mazo de juez', papeleta: 'papeleta de voto', constitucion: 'constitución', podio: 'atril', microfono: 'micrófono',
    banda: 'banda presidencial', escano: 'hemiciclo', manoalzada: 'mano alzada', debate: 'debate', pancarta: 'pancarta',
    chapa: 'chapa de campaña', firma: 'firma', banderines: 'banderines', credencial: 'credencial de votante', votoelectronico: 'voto electrónico',
    leyes: 'libros de leyes', television: 'noticiero', libertad: 'cadena rota', resultados: 'resultados', cartel: 'cartel de campaña',
    bocadillo: 'bocadillo «Hi!»', abc: 'bloques ABC', diccionario: 'diccionario', torrereloj: 'torre del reloj', busdos: 'autobús de dos pisos', tetera: 'tetera',
    buzonrojo: 'buzón rojo', cabina: 'cabina telefónica', bombin: 'bombín', paraguas: 'paraguas', taxi: 'taxi',
    traduccion: 'traducción', maleta: 'maleta', avion: 'avión', postal: 'postal', flashcards: 'tarjetas de vocabulario', hamburguesa: 'hamburguesa',
    estrellaoro: 'estrella «Good job!»', saludo: 'saludo', altavoz: 'altavoz', dona: 'dona'
  });
  const EXTRA3 = {
    historia: ['espada', 'sarcofago', 'catapulta', 'cofre', 'mapatesoro', 'antorcha', 'laurel', 'sello', 'arcoflecha', 'rueda'],
    economia: ['billetera', 'lingote', 'banco', 'etiqueta', 'divisas', 'bolsa', 'fabrica', 'contenedor', 'caja', 'frasco'],
    biologia: ['rana', 'tortuga', 'huella', 'pulmones', 'hueso', 'cactus', 'brote', 'caracol', 'ojo', 'pajaro'],
    sociales: ['semaforo', 'escuela', 'hospital', 'montana', 'tren', 'puente', 'periodico', 'reciclaje', 'pasaporte', 'paz'],
    literatura: ['maquina', 'lampara', 'postit', 'boligrafo', 'telon', 'cuaderno', 'sombrero', 'pensamiento', 'audifonos', 'rosa'],
    religion: ['cruz', 'davidestrella', 'dharma', 'yinyang', 'templo', 'mezquita', 'iglesia', 'diya', 'orar', 'mandala'],
    negocios: ['acuerdo', 'corbata', 'presentacion', 'embudo', 'email', 'tarjetavisita', 'carpeta', 'clip', 'valoracion', 'meta'],
    matematicas: ['triangulo', 'sigma', 'fraccion', 'escuadra', 'cinta', 'plano', 'espiral', 'cilindro', 'ecuacion', 'numeros'],
    ciencias: ['mechero', 'volcan', 'protectoras', 'elemento', 'cometa', 'radiactivo', 'onda', 'hielo', 'gotero', 'prisma'],
    tecnologia: ['dron', 'impresora', 'usb', 'raton', 'teclado', 'camara', 'tablet', 'servidor', 'qr', 'smartwatch'],
    politica: ['chapa', 'firma', 'banderines', 'credencial', 'votoelectronico', 'leyes', 'television', 'libertad', 'resultados', 'cartel'],
    ingles: ['traduccion', 'maleta', 'avion', 'postal', 'flashcards', 'hamburguesa', 'estrellaoro', 'saludo', 'altavoz', 'dona']
  };
  const EXTRA2 = { historia: ['piramide', 'anfora', 'casco', 'velero', 'llave'], economia: ['tarjeta', 'carrito', 'bolsadinero', 'balanza', 'recibo'],
    biologia: ['pez', 'hongo', 'abeja', 'flor', 'bacteria'], sociales: ['casa', 'urna', 'brujula', 'bus', 'burbuja'],
    literatura: ['mascaras', 'lapiz', 'taza', 'carta', 'marcador'], religion: ['campana', 'luna', 'loto', 'faro', 'rama'],
    negocios: ['pizarra', 'calendario', 'trofeo', 'tienda', 'engranaje'], matematicas: ['dado', 'cubo', 'raiz', 'porcentaje', 'abaco'],
    ciencias: ['lupa', 'termometro', 'gota', 'molecula', 'telescopio'], tecnologia: ['celular', 'bateria', 'mando', 'candado', 'satelite'],
    politica: ['banda', 'escano', 'manoalzada', 'debate', 'pancarta'], ingles: ['buzonrojo', 'cabina', 'bombin', 'paraguas', 'taxi'] };

  const EXTRA = { historia: ['corona', 'escudo', 'castillo'], economia: ['billete', 'pastel', 'calculadora'], biologia: ['microscopio', 'mariposa', 'arbol'],
    sociales: ['bandera', 'megafono', 'edificio'], literatura: ['tintero', 'gafas', 'libros'], religion: ['corazon', 'sol', 'arcoiris'],
    negocios: ['diana', 'crecimiento', 'portatil'], matematicas: ['regla', 'transportador', 'infinito'], ciencias: ['iman', 'tubo', 'planeta'], tecnologia: ['wifi', 'cursor', 'nube'],
    politica: ['constitucion', 'podio', 'microfono'], ingles: ['torrereloj', 'busdos', 'tetera'] };
  const PAL = { historia: ['9B2C2C', 'B7791F', '2C5282', '276749'], economia: ['1E4E8C', 'B7791F', '2F855A', 'C05621'], biologia: ['2F855A', 'C08A1E', '3182CE', 'B83280'],
    sociales: ['B5432F', '2A7F7F', 'B7791F', '6B46C1'], literatura: ['8E2A2B', 'B7791F', '2C5282', '6B46C1'], religion: ['2C4A8A', 'B7791F', '2F855A', '9B2C2C'],
    negocios: ['C2501A', '2B6CB0', '2F855A', '6B46C1'], matematicas: ['2F55D4', 'D9480F', '0C8599', 'C2255C'], ciencias: ['5B3FC4', '0C8599', 'D6336C', 'D9480F'], tecnologia: ['0F7B5A', '2B6CB0', '805AD5', 'D53F8C'],
    politica: ['B42334', '2B4C9B', 'B7791F', '2F7A5A'], ingles: ['C23B52', '0E7490', 'C26A05', '4C51BF'] };
  const tint = (hex, t) => { const n = parseInt(hex, 16); const m = v => Math.round(v + (255 - v) * t); return ((1 << 24) | (m(n >> 16) << 16) | (m((n >> 8) & 255) << 8) | m(n & 255)).toString(16).slice(1).toUpperCase(); };
  const STYLES = [
    { id: 'divertido', name: 'Divertido', desc: 'Confeti, tarjetas inclinadas y muchos stickers' },
    { id: 'colorido', name: 'Colorido', desc: 'Cada parte con su propio color' },
    { id: 'profesional', name: 'Profesional', desc: 'Sobrio, con stickers discretos' }
  ];

  /* Sticker con borde blanco troquelado y sombra suave. */
  function sticker(name, id, size) {
    const s = size || 200;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="' + s + '" height="' + s + '" role="img" aria-label="Sticker: ' + LABEL[name] + '">' +
      '<defs><filter id="' + id + '" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">' +
      '<feMorphology in="SourceAlpha" operator="dilate" radius="8" result="d"/>' +
      '<feOffset in="d" dx="3" dy="6" result="o"/><feFlood flood-color="#1a1a1a" flood-opacity="0.22"/><feComposite in2="o" operator="in" result="sh"/>' +
      '<feFlood flood-color="#ffffff"/><feComposite in2="d" operator="in" result="w"/>' +
      '<feMerge><feMergeNode in="sh"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<g filter="url(#' + id + ')">' + S[name] + '</g></svg>';
  }

  /* ---------- Temas: cada uno con su propio estilo ---------- */
  const THEMES = [
    { id: 'historia', name: 'Historia', estilo: 'Pergamino clásico', layout: 'center', cover: 'light',
      head: 'Georgia', body: 'Georgia', hb: true, hi: false,
      c: { bg: 'F3E9D2', panel: 'FBF6EA', ink: '3B2A1A', soft: '5C4631', accent: '9B2C2C', accent2: 'C9A26B', on: 'FBF6EA', cbg: 'F3E9D2', cink: '3B2A1A', csoft: '5C4631', caccent: '9B2C2C' },
      st: ['pergamino', 'columna', 'reloj'],
      sample: { titulo: 'La Revolución Francesa', subtitulo: 'Causas, etapas y legado de 1789', idx: ['Contexto histórico', 'Causas principales', 'Etapas de la revolución', 'Legado en el mundo actual'], cmp: ['Antiguo Régimen', 'Después de 1789'] } },
    { id: 'economia', name: 'Economía', estilo: 'Azul marino y dorado', layout: 'left', cover: 'dark',
      head: 'Trebuchet MS', body: 'Arial', hb: true, hi: false,
      c: { bg: 'F6F8FB', panel: 'FFFFFF', ink: '14284B', soft: '4A5568', accent: '8A5E0A', accent2: 'D4A72C', on: 'FFFFFF', cbg: '14284B', cink: 'F7F3E8', csoft: 'C9D3E6', caccent: 'E3B341' },
      st: ['barras', 'moneda', 'alcancia'],
      sample: { titulo: 'La inflación y tu bolsillo', subtitulo: 'Qué es, por qué sube y cómo nos afecta', idx: ['¿Qué es la inflación?', 'Causas', 'Efectos en la familia', 'Cómo protegernos'], cmp: ['Ahorro', 'Consumo'] } },
    { id: 'biologia', name: 'Biología', estilo: 'Verde orgánico', layout: 'split', cover: 'dark',
      head: 'Trebuchet MS', body: 'Verdana', hb: true, hi: false,
      c: { bg: 'EEF6EE', panel: 'FFFFFF', ink: '173D27', soft: '3F5A48', accent: '2F7A4A', accent2: '7FB77E', on: 'FFFFFF', cbg: '1F5E3B', cink: 'F1F8F1', csoft: 'CDE8D2', caccent: 'F6C453' },
      st: ['celula', 'adn', 'hoja'],
      sample: { titulo: 'La célula: unidad de la vida', subtitulo: 'Estructura, tipos y funciones', idx: ['¿Qué es una célula?', 'Partes de la célula', 'Célula animal y vegetal', 'Funciones vitales'], cmp: ['Célula animal', 'Célula vegetal'] } },
    { id: 'sociales', name: 'Ciencias Sociales', estilo: 'Bloques de color', layout: 'left', cover: 'light',
      head: 'Georgia', body: 'Arial', hb: true, hi: false,
      c: { bg: 'FBF4EC', panel: 'FFFFFF', ink: '2B2D42', soft: '4F5368', accent: 'B5432F', accent2: '2A7F7F', on: 'FFFFFF', cbg: 'FBF4EC', cink: '2B2D42', csoft: '4F5368', caccent: 'B5432F' },
      st: ['globo', 'personas', 'mapa'],
      sample: { titulo: 'La migración en América Latina', subtitulo: 'Causas, rutas y retos de una sociedad en movimiento', idx: ['¿Qué es la migración?', 'Causas y motivos', 'Impacto en las comunidades', 'Derechos y desafíos'], cmp: ['País de origen', 'País de destino'] } },
    { id: 'literatura', name: 'Literatura', estilo: 'Editorial burdeos', layout: 'center', cover: 'dark',
      head: 'Georgia', body: 'Georgia', hb: false, hi: true,
      c: { bg: 'FBF7EF', panel: 'FFFFFF', ink: '2E1A12', soft: '5A4436', accent: '8E2A2B', accent2: 'D9A441', on: 'FFFFFF', cbg: '5C1A1B', cink: 'FBF1E6', csoft: 'EBD3C5', caccent: 'F0C062' },
      st: ['libro', 'pluma', 'comillas'],
      sample: { titulo: 'Cien años de soledad', subtitulo: 'Gabriel García Márquez y el realismo mágico', idx: ['El autor y su época', 'Argumento', 'Personajes principales', 'Temas y estilo'], cmp: ['Realidad', 'Fantasía'] } },
    { id: 'religion', name: 'Religión', estilo: 'Azul sereno y oro', layout: 'center', cover: 'dark',
      head: 'Georgia', body: 'Trebuchet MS', hb: false, hi: false,
      c: { bg: 'F5F2EA', panel: 'FFFFFF', ink: '1E2A4A', soft: '4A5470', accent: '7D5F17', accent2: 'D4B35F', on: 'FFFFFF', cbg: '1E2A4A', cink: 'F7F1E3', csoft: 'D3D8E8', caccent: 'E2C275' },
      st: ['vela', 'paloma', 'estrella'],
      sample: { titulo: 'Las grandes religiones del mundo', subtitulo: 'Creencias, símbolos y valores compartidos', idx: ['¿Qué es la religión?', 'Religiones principales', 'Símbolos y celebraciones', 'Valores en común'], cmp: ['Creencias', 'Prácticas'] } },
    { id: 'negocios', name: 'Negocios', estilo: 'Carbón y naranja', layout: 'split', cover: 'dark',
      head: 'Arial', body: 'Arial', hb: true, hi: false,
      c: { bg: 'F7F7F5', panel: 'FFFFFF', ink: '22262E', soft: '4A505C', accent: 'B9471A', accent2: 'F26B1D', on: 'FFFFFF', cbg: '22262E', cink: 'F5F5F2', csoft: 'C4C8D0', caccent: 'F7893F' },
      st: ['cohete', 'bombilla', 'maletin'],
      sample: { titulo: 'Mi primer emprendimiento', subtitulo: 'De la idea al plan de negocio', idx: ['La idea', 'Cliente y mercado', 'Modelo de negocio', 'Plan de acción'], cmp: ['Fortalezas', 'Riesgos'] } },
    { id: 'matematicas', name: 'Matemáticas', estilo: 'Papel cuadriculado', layout: 'left', cover: 'light',
      head: 'Verdana', body: 'Verdana', hb: true, hi: false,
      c: { bg: 'FAFCFF', panel: 'FFFFFF', ink: '1B2B4B', soft: '45556F', accent: '2F55D4', accent2: 'F08C00', on: 'FFFFFF', cbg: 'FAFCFF', cink: '1B2B4B', csoft: '45556F', caccent: '2F55D4' },
      st: ['pi', 'compas', 'operaciones'],
      sample: { titulo: 'El teorema de Pitágoras', subtitulo: 'Historia, demostración y aplicaciones', idx: ['¿Quién fue Pitágoras?', 'El teorema', 'Demostración paso a paso', 'Aplicaciones reales'], cmp: ['Fórmula', 'Ejemplo resuelto'] } },
    { id: 'ciencias', name: 'Física y Química', estilo: 'Laboratorio nocturno', layout: 'left', cover: 'dark',
      head: 'Trebuchet MS', body: 'Arial', hb: true, hi: false,
      c: { bg: 'F3F4FB', panel: 'FFFFFF', ink: '1B1F3B', soft: '494F73', accent: '5B3FC4', accent2: '1FA3A0', on: 'FFFFFF', cbg: '161A33', cink: 'EEF0FF', csoft: 'BFC5EA', caccent: '5EEAD4' },
      st: ['atomo', 'matraz', 'rayo'],
      sample: { titulo: 'Los estados de la materia', subtitulo: 'Sólido, líquido, gaseoso y sus cambios', idx: ['¿Qué es la materia?', 'Los estados', 'Cambios de estado', 'Experimentos en casa'], cmp: ['Cambio físico', 'Cambio químico'] } },
    { id: 'tecnologia', name: 'Tecnología', estilo: 'Terminal digital', layout: 'split', cover: 'dark',
      head: 'Courier New', body: 'Verdana', hb: true, hi: false,
      c: { bg: 'F1F5F9', panel: 'FFFFFF', ink: '0F172A', soft: '475569', accent: '0F7B5A', accent2: '34D399', on: 'FFFFFF', cbg: '0F172A', cink: 'E2E8F0', csoft: 'A9B6C8', caccent: '34D399' },
      st: ['robot', 'chip', 'codigo'],
      sample: { titulo: 'Inteligencia artificial', subtitulo: 'Cómo funciona y cómo usarla con responsabilidad', idx: ['¿Qué es la IA?', 'Cómo aprende una máquina', 'Usos en la vida diaria', 'Ética y responsabilidad'], cmp: ['Ventajas', 'Riesgos'] } },
    { id: 'politica', name: 'Política', estilo: 'Pleno parlamentario', layout: 'left', cover: 'dark',
      head: 'Georgia', body: 'Arial', hb: true, hi: false,
      c: { bg: 'F5F6FA', panel: 'FFFFFF', ink: '1A2340', soft: '4A5270', accent: 'B42334', accent2: 'C9A227', on: 'FFFFFF', cbg: '1B2A4A', cink: 'F4F1EA', csoft: 'C9D0E3', caccent: 'E8C35A' },
      st: ['capitolio', 'mazo', 'papeleta'],
      sample: { titulo: 'La democracia y el voto', subtitulo: 'Cómo elegimos a quienes nos gobiernan', idx: ['¿Qué es la democracia?', 'Los poderes del Estado', 'El voto y las elecciones', 'Participación ciudadana'], cmp: ['Democracia', 'Dictadura'] } },
    { id: 'ingles', name: 'Inglés', estilo: 'Bocadillos de diálogo', layout: 'left', cover: 'light',
      head: 'Trebuchet MS', body: 'Verdana', hb: true, hi: false,
      c: { bg: 'FBF8F3', panel: 'FFFFFF', ink: '1E2A3A', soft: '4A5568', accent: 'B83250', accent2: '0E7490', on: 'FFFFFF', cbg: 'FFF4E6', cink: '1E2A3A', csoft: '4A5568', caccent: 'B83250' },
      st: ['bocadillo', 'abc', 'diccionario'],
      sample: { titulo: 'My Daily Routine', subtitulo: 'Talking about habits with the present simple', idx: ['Key vocabulary', 'The present simple', 'My daily routine', "Let's practice!"], cmp: ['Weekdays', 'Weekends'] } }
  ];

  THEMES.forEach(t => { t.st = t.st.concat(EXTRA[t.id], EXTRA2[t.id], EXTRA3[t.id]); t.pal = PAL[t.id]; });
  /* Tema especial: biblioteca con todos los stickers del kit */
  const SUBJECTS = THEMES.slice();
  THEMES.push({ id: 'stickers', kind: 'pack', name: 'Biblioteca de stickers', estilo: 'Todos los stickers del kit', layout: 'center', cover: 'light',
    head: 'Trebuchet MS', body: 'Verdana', hb: true, hi: false,
    c: { bg: 'F7F5F0', panel: 'FFFFFF', ink: '1F2433', soft: '4A5068', accent: '6B46C1', accent2: 'B794F4', on: 'FFFFFF', cbg: 'F7F5F0', cink: '1F2433', csoft: '4A5068', caccent: '6B46C1' },
    st: SUBJECTS.map(t => t.st[0]), pal: ['6B46C1', 'C2255C', '0C8599', 'D9480F'],
    sample: { titulo: 'Biblioteca de stickers', subtitulo: 'Todos los stickers del kit, listos para copiar y pegar', idx: GENERIC_IDX(), cmp: ['', ''] } });
  function GENERIC_IDX() { return ['Introducción', 'Desarrollo del tema', 'Ejemplos y casos', 'Conclusiones']; }

  const STACK = {
    'Georgia': "Georgia, 'Times New Roman', serif",
    'Trebuchet MS': "'Trebuchet MS', Arial, sans-serif",
    'Verdana': 'Verdana, Arial, sans-serif',
    'Arial': 'Arial, Helvetica, sans-serif',
    'Courier New': "'Courier New', Courier, monospace"
  };

  /* ---------- Fondos (un motivo distinto por tema) ---------- */
  const R = (x, y, w, h, f, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#' + f + '"' + (extra || '') + '/>';
  const MOTIF = {
    historia(t, v, u) {
      const c = t.c;
      const dia = (x, y) => '<rect x="' + (x - 12) + '" y="' + (y - 12) + '" width="24" height="24" fill="#' + c.accent + '" transform="rotate(45 ' + x + ' ' + y + ')"/>';
      return (v === 'cover'
        ? '<defs><radialGradient id="g' + u + '" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#FAF3E3"/><stop offset="1" stop-color="#E6D3AA"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#g' + u + ')"/>'
        : R(0, 0, 1920, 1080, c.bg)) +
        '<rect x="40" y="40" width="1840" height="1000" fill="none" stroke="#8B5E34" stroke-width="4"/><rect x="58" y="58" width="1804" height="964" fill="none" stroke="#8B5E34" stroke-width="1.5"/>' +
        dia(40, 40) + dia(1880, 40) + dia(40, 1040) + dia(1880, 1040);
    },
    economia(t, v, u) {
      const c = t.c;
      if (v === 'cover') {
        let bars = '';
        [180, 260, 220, 340, 300, 430, 520].forEach((h, i) => { bars += R(1180 + i * 100, 1080 - h, 64, h, 'FFFFFF', ' opacity="0.05"'); });
        return R(0, 0, 1920, 1080, c.cbg) +
          '<defs><pattern id="p' + u + '" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M120 0H0V120" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="2"/></pattern></defs><rect width="1920" height="1080" fill="url(#p' + u + ')"/>' + bars +
          '<path d="M1100 960l160-90 140 40 170-170 130 50 220-230" fill="none" stroke="#' + c.caccent + '" stroke-opacity="0.45" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
          R(0, 1064, 1920, 16, c.caccent);
      }
      let bars = '';
      [60, 100, 80, 140, 120, 180].forEach((h, i) => { bars += R(1560 + i * 56, 1080 - h, 36, h, c.ink, ' opacity="0.05"'); });
      return R(0, 0, 1920, 1080, c.bg) + R(0, 0, 1920, 22, c.ink) + R(0, 22, 1920, 6, c.accent2) + bars;
    },
    biologia(t, v) {
      const c = t.c;
      if (v === 'cover') return R(0, 0, 1920, 1080, c.cbg) + '<circle cx="1500" cy="560" r="520" fill="#246A44"/><circle cx="1500" cy="560" r="360" fill="#2A774D"/><circle cx="120" cy="1020" r="220" fill="#246A44"/><circle cx="1880" cy="80" r="140" fill="#2A774D"/>';
      return R(0, 0, 1920, 1080, c.bg) + '<circle cx="1840" cy="1000" r="320" fill="#D9EDDB"/><circle cx="1660" cy="1090" r="170" fill="#C8E5CB"/><circle cx="-30" cy="-40" r="210" fill="#DFF0E1"/>';
    },
    sociales(t, v) {
      const c = t.c;
      if (v === 'cover') return R(0, 0, 1920, 1080, c.bg) + R(1240, 0, 340, 540, 'F2C6B8') + R(1580, 0, 340, 360, 'E9B44C') + R(1580, 360, 340, 360, 'CFE5E3') + R(1240, 540, 340, 540, '2A7F7F') + R(1580, 720, 340, 360, 'C8553D') + R(0, 0, 24, 1080, 'C8553D');
      return R(0, 0, 1920, 1080, c.bg) + R(0, 0, 24, 360, 'C8553D') + R(0, 360, 24, 360, '2A7F7F') + R(0, 720, 24, 360, 'E9B44C') +
        R(1800, 960, 120, 120, 'CFE5E3') + R(1680, 1000, 120, 80, 'F2C6B8') + R(1800, 880, 120, 80, 'E9B44C', ' opacity="0.6"');
    },
    literatura(t, v) {
      const c = t.c;
      if (v === 'cover') return R(0, 0, 1920, 1080, c.cbg) + '<text x="1560" y="1060" text-anchor="middle" font-family="Georgia, serif" font-size="1100" fill="#FFFFFF" fill-opacity="0.06">&#8220;</text><rect x="48" y="48" width="1824" height="984" fill="none" stroke="#' + c.caccent + '" stroke-opacity="0.55" stroke-width="2"/>';
      let lines = '';
      for (let y = 300; y < 1080; y += 64) lines += '<path d="M0 ' + y + 'H1920" stroke="#D8E1EE" stroke-width="2"/>';
      return R(0, 0, 1920, 1080, c.bg) + lines + '<path d="M84 0V1080" stroke="#E3A6A6" stroke-width="3"/>';
    },
    religion(t, v) {
      const c = t.c;
      if (v === 'cover') {
        let rays = '';
        for (let i = 0; i < 18; i++) rays += '<path d="M960 -120L' + (960 + 2600 * Math.cos((i * 20 + 5) * Math.PI / 180)).toFixed(0) + ' ' + (-120 + 2600 * Math.sin((i * 20 + 5) * Math.PI / 180)).toFixed(0) + 'L' + (960 + 2600 * Math.cos((i * 20 + 13) * Math.PI / 180)).toFixed(0) + ' ' + (-120 + 2600 * Math.sin((i * 20 + 13) * Math.PI / 180)).toFixed(0) + 'z" fill="#' + c.caccent + '" fill-opacity="0.06"/>';
        return R(0, 0, 1920, 1080, c.cbg) + rays + '<rect x="56" y="56" width="1808" height="968" rx="24" fill="none" stroke="#' + c.caccent + '" stroke-opacity="0.5" stroke-width="2"/>';
      }
      return R(0, 0, 1920, 1080, c.bg) + '<rect x="40" y="40" width="1840" height="1000" rx="24" fill="none" stroke="#' + c.accent2 + '" stroke-width="2.5"/><path d="M960 22l10 18 18 0-14 12 6 18-20-11-20 11 6-18-14-12 18 0z" fill="#' + c.accent2 + '"/>';
    },
    negocios(t, v) {
      const c = t.c;
      if (v === 'cover') return R(0, 0, 1920, 1080, c.cbg) + '<path d="M1360 0H1920V1080H1100z" fill="#2C313B"/><path d="M1300 0h60L1100 1080h-60z" fill="#' + c.accent2 + '"/>';
      return R(0, 0, 1920, 1080, c.bg) + '<path d="M1640 0H1920V1080H1440z" fill="#EDEDEA"/>' + R(0, 0, 14, 1080, c.accent2);
    },
    matematicas(t, v, u) {
      const c = t.c;
      const grid = '<defs><pattern id="m' + u + '" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#DCE6F5" stroke-width="2"/></pattern><pattern id="M' + u + '" width="240" height="240" patternUnits="userSpaceOnUse"><path d="M240 0H0V240" fill="none" stroke="#BFD1EC" stroke-width="3"/></pattern></defs>' +
        R(0, 0, 1920, 1080, c.bg) + '<rect width="1920" height="1080" fill="url(#m' + u + ')"/><rect width="1920" height="1080" fill="url(#M' + u + ')"/>';
      if (v === 'cover') return grid + '<circle cx="1560" cy="520" r="330" fill="none" stroke="#' + c.accent + '" stroke-opacity="0.16" stroke-width="6"/><path d="M1260 860L1860 860L1260 300z" fill="#' + c.accent2 + '" fill-opacity="0.08" stroke="#' + c.accent2 + '" stroke-opacity="0.3" stroke-width="5"/>' + R(1260, 812, 48, 48, 'FFFFFF', ' fill-opacity="0" stroke="#' + c.accent2 + '" stroke-opacity="0.4" stroke-width="4"');
      return grid;
    },
    ciencias(t, v) {
      const c = t.c;
      if (v === 'cover') {
        const stars = [[140, 120], [420, 80], [760, 160], [980, 60], [300, 980], [640, 1010], [1040, 940], [1820, 980], [1860, 120], [220, 520], [1120, 420]];
        return R(0, 0, 1920, 1080, c.cbg) +
          '<g fill="none" stroke="#2E3566" stroke-width="3"><ellipse cx="1500" cy="540" rx="560" ry="200"/><ellipse cx="1500" cy="540" rx="560" ry="200" transform="rotate(60 1500 540)"/><ellipse cx="1500" cy="540" rx="560" ry="200" transform="rotate(-60 1500 540)"/></g>' +
          stars.map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#FFFFFF" fill-opacity="0.5"/>').join('');
      }
      const hex = (x, y) => '<path d="M' + x + ' ' + (y - 60) + 'l52 30v60l-52 30-52-30v-60z" fill="none" stroke="#' + c.accent + '" stroke-opacity="0.16" stroke-width="4"/>';
      return R(0, 0, 1920, 1080, c.bg) + hex(1760, 960) + hex(1864, 900) + hex(1864, 1020) + hex(1656, 1020);
    },
    politica(t, v) {
      const c = t.c;
      const seats = (cx, cy, r0, rows, step, dot, cols, op) => { let o = ''; for (let k = 0; k < rows; k++) { const r = r0 + k * step, n = Math.max(3, Math.round(r / (dot * 1.25))); for (let i = 0; i < n; i++) { const f = i / (n - 1), a = Math.PI + f * Math.PI; o += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * Math.sin(a)).toFixed(1) + '" r="' + dot + '" fill="#' + cols[f < 0.4 ? 0 : f < 0.62 ? 1 : 2] + '" fill-opacity="' + op + '"/>'; } } return o; };
      if (v === 'cover') return R(0, 0, 1920, 1080, c.cbg) + seats(1500, 1000, 240, 6, 64, 15, ['B42334', 'E8C35A', '6E8BD8'], 0.55) + R(0, 1024, 1920, 14, c.caccent) + R(0, 1038, 1920, 42, 'B42334');
      return R(0, 0, 1920, 1080, c.bg) + R(0, 0, 1920, 18, c.ink) + R(0, 18, 1920, 6, c.accent) + seats(1800, 1080, 90, 4, 46, 10, [c.ink, c.ink, c.ink], 0.08);
    },
    ingles(t, v) {
      const c = t.c, p = t.pal;
      const bub = (x, y, w, h, col, op, tail) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h * 0.22).toFixed(0) + '" fill="#' + col + '" fill-opacity="' + op + '"/>' +
        '<path d="M' + (x + w * tail) + ' ' + (y + h - 2) + 'l' + (-h * 0.18).toFixed(0) + ' ' + (h * 0.3).toFixed(0) + 'l' + (h * 0.4).toFixed(0) + ' ' + (-h * 0.3).toFixed(0) + 'z" fill="#' + col + '" fill-opacity="' + op + '"/>';
      if (v === 'cover') return R(0, 0, 1920, 1080, c.cbg) + '<text x="1560" y="1000" text-anchor="middle" font-family="Georgia, serif" font-size="560" font-weight="700" fill="#' + c.cink + '" fill-opacity="0.05">Aa</text>' +
        bub(1240, 120, 540, 300, p[0], 0.16, 0.3) + bub(1360, 520, 460, 250, p[1], 0.16, 0.7) + bub(1120, 830, 300, 150, p[2], 0.18, 0.4) + R(0, 0, 1920, 14, p[0]);
      return R(0, 0, 1920, 1080, c.bg) + bub(1700, 40, 180, 100, p[0], 0.12, 0.3) + bub(1740, 900, 150, 84, p[1], 0.12, 0.6) + R(0, 1066, 1920, 14, p[0]);
    },
    stickers(t, v, u) {
      return '<defs><pattern id="k' + u + '" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="24" cy="24" r="2.4" fill="#DDD6C8"/></pattern></defs>' +
        R(0, 0, 1920, 1080, t.c.bg) + '<rect width="1920" height="1080" fill="url(#k' + u + ')"/>';
    },
    tecnologia(t, v, u) {
      const c = t.c;
      const dark = v === 'cover';
      const dots = '<defs><pattern id="d' + u + '" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="2.2" fill="#' + (dark ? '24324A' : 'CBD5E1') + '"/></pattern></defs>';
      if (dark) return dots + R(0, 0, 1920, 1080, c.cbg) + '<rect width="1920" height="1080" fill="url(#d' + u + ')"/><path d="M1180 120h-40v840h40M1860 120h40v840h-40" fill="none" stroke="#' + c.caccent + '" stroke-opacity="0.35" stroke-width="6"/>';
      return dots + R(0, 0, 1920, 1080, c.bg) + '<rect width="1920" height="1080" fill="url(#d' + u + ')"/>' + R(0, 0, 1920, 52, c.ink) + '<circle cx="40" cy="26" r="9" fill="#FC8181"/><circle cx="70" cy="26" r="9" fill="#F6E05E"/><circle cx="100" cy="26" r="9" fill="#68D391"/>';
    }
  };
  /* Capa extra de fondo según el estilo */
  function overlay(th, v, style, u, design) {
    const p = th.pal;
    if (style === 'colorido') {
      const h = v === 'cover' ? 36 : 14;
      return p.map((col, i) => R(i * 480, 1080 - h, 480, h, col)).join('') +
        (v === 'cover'
          ? p.map((col, i) => R(0, i * 60, 18, 60, col)).join('') + '<circle cx="1900" cy="20" r="250" fill="#' + p[1] + '" fill-opacity="0.32"/><circle cx="1900" cy="20" r="150" fill="#' + p[3] + '" fill-opacity="0.32"/>' + (design === 'b' ? '' : '<circle cx="40" cy="1060" r="200" fill="#' + p[2] + '" fill-opacity="0.3"/>')
          : '<circle cx="1910" cy="10" r="150" fill="#' + tint(p[1], 0.8) + '"/>' + (design === 'b' ? '' : '<circle cx="10" cy="1070" r="120" fill="#' + tint(p[2], 0.8) + '"/>'));
    }
    if (style === 'divertido') {
      let seed = 7;
      for (const ch of th.id + v) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647;
      const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
      const spots = [];
      const n = v === 'cover' ? 44 : 30;
      for (let i = 0; i < n; i++) {
        const side = i % 3;
        let x, y;
        if (side === 0) { x = 20 + rnd() * 80; y = 20 + rnd() * 1040; }
        else if (side === 1) { x = 1820 + rnd() * 80; y = 20 + rnd() * 1040; }
        else { x = 160 + rnd() * 1600; y = 14 + rnd() * 50; }
        spots.push([x, y]);
      }
      const cols = p.concat([th.c.accent2]);
      return spots.map(([x, y], i) => {
        const col = cols[i % cols.length], k = i % 4, r = (rnd() * 360).toFixed(0);
        if (k === 0) return '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (8 + rnd() * 8).toFixed(0) + '" fill="#' + col + '"/>';
        if (k === 1) return '<rect x="' + (x - 11).toFixed(0) + '" y="' + (y - 11).toFixed(0) + '" width="22" height="22" rx="5" fill="#' + col + '" transform="rotate(' + r + ' ' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"/>';
        if (k === 2) return '<path d="M' + (x - 22).toFixed(0) + ' ' + y.toFixed(0) + 'q11-14 22 0t22 0" fill="none" stroke="#' + col + '" stroke-width="6" stroke-linecap="round" transform="rotate(' + r + ' ' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"/>';
        return '<path d="M' + x.toFixed(0) + ' ' + (y - 13).toFixed(0) + 'l13 22h-26z" fill="#' + col + '" transform="rotate(' + r + ' ' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"/>';
      }).join('');
    }
    return '';
  }
  function bgSVG(th, v, u, style, design) {
    let body;
    if (design === 'b') {
      const band = th.pal[0];
      body = MOTIF[th.id](th, v, u) + (v === 'cover'
        ? '<path d="M0 0H1080L1010 1080H0z" fill="#' + band + '"/><path d="M1080 0h16l-70 1080h-16z" fill="#' + tint(band, 0.5) + '"/>'
        : R(0, 0, 560, 1080, band) + R(560, 0, 10, 1080, tint(band, 0.5))) + overlay(th, v, style, u, design);
    } else if (design === 'c') {
      const r = v === 'cover' ? [260, 170, 1400, 740] : [80, 80, 1760, 920];
      body = MOTIF[th.id](th, 'cover', u) + overlay(th, v, style, u, design) +
        '<rect x="' + (r[0] + 10) + '" y="' + (r[1] + 16) + '" width="' + r[2] + '" height="' + r[3] + '" rx="40" fill="#000000" fill-opacity="0.18"/>' +
        '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="40" fill="#' + th.c.bg + '"/>';
    } else body = MOTIF[th.id](th, v, u) + overlay(th, v, style, u, design);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" preserveAspectRatio="none" aria-hidden="true">' + body + '</svg>';
  }

  /* ---------- Las 9 diapositivas de cada plantilla ---------- */
  const SLIDE_NAMES = ['Portada', 'Índice', 'Idea principal', 'Línea de tiempo', 'Comparación', 'Cita o dato', 'Conclusiones', 'Fuentes y cierre', 'Stickers para decorar'];
  const GENERIC = { idx: ['Introducción', 'Desarrollo del tema', 'Ejemplos y casos', 'Conclusiones'], cmp: ['Primer elemento', 'Segundo elemento'] };

  function defaults(th) {
    return { titulo: th.sample.titulo, subtitulo: th.sample.subtitulo, nombre: 'Tu nombre', curso: '3.º de secundaria', colegio: 'Nombre del colegio', fecha: '',
      idx: th.sample.idx.slice(), cmp: th.sample.cmp.slice() };
  }
  function titleSize(s, w) {
    const n = (s || '').length;
    const k = w / 1100;
    if (n > 60) return 72;
    if (n > 42) return Math.round(84 * Math.min(1.1, k));
    if (n > 26) return Math.round(100 * Math.min(1.08, k));
    return 112;
  }

  /* Diseños: cambian la distribución de cada diapositiva. Se combinan con los 3 estilos. */
  const DESIGNS = [
    { id: 'a', name: 'Clásico', desc: 'Título arriba y contenido a lo ancho' },
    { id: 'b', name: 'Banda lateral', desc: 'Franja de color con el título a la izquierda' },
    { id: 'c', name: 'Tarjeta', desc: 'Contenido en una tarjeta sobre el fondo del tema' }
  ];

  function build(th, info, style, design) {
    style = style || 'colorido';
    const D = design || 'a';
    const fun = style === 'divertido', pro = style === 'profesional';
    const c = th.c, dark = th.cover === 'dark', p = th.pal;
    const I = Object.assign(defaults(th), info || {});
    const who = [I.nombre, I.curso].filter(Boolean).join(' · ');
    const st = th.st;
    const head = fun ? 'Trebuchet MS' : th.head, hb = fun ? true : th.hb, hi = fun ? false : th.hi;
    const P = i => pro ? c.accent : p[i % 4];
    const cardFill = i => pro ? c.panel : tint(p[i % 4], fun ? 0.84 : 0.92);
    const cardLine = i => pro ? c.accent2 : p[i % 4];
    const LW = fun ? 6 : 3, RAD = fun ? 44 : 24;
    const tilt = i => fun ? (i % 2 ? 1.6 : -1.6) : 0;
    const T = o => Object.assign({ t: 'text', face: th.body, color: c.ink, size: 36, align: 'left', valign: 'top', lh: 1.3, tag: 'p' }, o);
    const H = o => T(Object.assign({ face: head, bold: hb, italic: hi, lh: 1.08, tag: 'h2' }, o));
    const stk = (name, x, y, s, rot) => ({ t: 'sticker', name, x, y, s, rot: rot || 0 });
    const pillW = (txt, size) => Math.round(txt.length * (size * 0.68 + 6) + 64);
    const BAND = p[0], onB = 'FFFFFF', softB = tint(BAND, 0.72);
    const NUM = (x, y, d, i, size) => [{ t: 'ellipse', x, y, w: d, h: d, fill: P(i), line: c.bg, lw: fun ? 8 : 6 },
      H({ x, y, w: d, h: d, text: String(i + 1), size, color: c.on, align: 'center', valign: 'middle', bold: true, italic: false, tag: 'p' })];
    const card = (x, y, w, h, i, rot) => ({ t: 'rect', x, y, w, h, fill: cardFill(i), r: RAD, line: cardLine(i), lw: LW, rot: rot === undefined ? tilt(i) : rot });

    const eyebrow = (x, y, align, onDark, size, txt) => {
      txt = (txt || th.name).toUpperCase();
      if (fun) {
        const w = pillW(txt, size), px = align === 'center' ? Math.round(960 - w / 2) : x, h = size + 30;
        return [{ t: 'rect', x: px, y: y - 12, w, h, fill: D === 'b' && x < 560 ? p[1] : p[0], r: h / 2, rot: -2 },
          T({ x: px, y: y - 12, w, h, text: txt, size, bold: true, color: 'FFFFFF', spacing: 3, align: 'center', valign: 'middle', rot: -2 })];
      }
      const col = onDark === 'band' ? softB : onDark ? c.caccent : (pro ? c.accent : p[0]);
      return [T({ x, y, w: align === 'center' ? 1400 : (onDark === 'band' ? 440 : 1300), h: size + 16, text: txt, size, bold: true, color: col, spacing: 3, align })];
    };
    const header = (title, sname, ebTxt) => {
      if (D === 'b') {
        const els = eyebrow(64, 96, 'left', 'band', 24, ebTxt).concat([H({ x: 64, y: 150, w: 440, h: 420, text: title, size: 64, color: onB })]);
        if (sname) els.push(stk(sname, pro ? 150 : 120, pro ? 700 : 640, pro ? 200 : 260, -6));
        if (fun && sname) els.push(stk('chispa', 380, 590, 110, 10));
        return els;
      }
      if (D === 'c') {
        const els = eyebrow(260, 118, 'center', false, 26, ebTxt).concat([H({ x: 260, y: 160, w: 1400, h: 100, text: title, size: 68, align: 'center' })]);
        if (sname) els.push(stk(sname, pro ? 1680 : 1640, pro ? 50 : 36, pro ? 150 : 190, 8));
        if (fun && sname) els.push(stk(st[3 + (title.length % 3)], 70, 40, 150, -12));
        return els;
      }
      const els = eyebrow(128, 100, 'left', false, 26, ebTxt).concat([H({ x: 128, y: 150, w: 1300, h: 110, text: title, size: 72 })]);
      if (sname) els.push(stk(sname, pro ? 1660 : 1630, pro ? 80 : 66, pro ? 150 : 200, 8));
      if (fun && sname) els.push(stk(st[3 + (title.length % 3)], 1450, 100, 140, -12));
      return els;
    };
    const footer = (n, onDark) => {
      const y = D === 'c' ? 944 : 1000;
      const col = onDark ? c.csoft : c.soft;
      return [
        D === 'b' ? T({ x: 64, y, w: 440, h: 36, text: who, size: 24, color: softB }) : T({ x: D === 'c' ? 160 : 128, y, w: 1100, h: 36, text: who, size: 24, color: col }),
        T({ x: D === 'c' ? 1560 : 1592, y, w: 200, h: 36, text: String(n), size: 24, color: col, align: 'right' })
      ];
    };
    const ink = dark ? c.cink : c.ink, soft = dark ? c.csoft : c.soft, acc = dark ? c.caccent : (pro ? c.accent : p[0]);
    const slides = [];
    const QUOTE = '“Escribe aquí una cita o un dato que sorprenda a tu audiencia.”', AUTHOR = '— Nombre del autor o de la fuente';
    const BUL = ['Primer punto clave con un ejemplo', 'Segundo punto clave', 'Tercer punto clave'];
    const MAIN = 'Escribe aquí la idea principal de tu tema en dos o tres frases claras. Explica por qué es importante.';
    const DATO = 'Agrega aquí un dato interesante y anota de dónde lo sacaste.';
    const HECHO = i => 'Hecho ' + (i + 1) + ': qué pasó y por qué importa';
    const CONC = 'Resume en una o dos frases lo más importante que aprendiste.';
    const FUENTES = ['Apellido, N. (Año). Título del libro. Editorial.', 'Apellido, N. (Año). Título del artículo. Nombre de la revista, volumen(número), páginas.', 'Autor u organización. (Año). Título de la página. Sitio web. Enlace'];
    const CHAR = ['Característica 1', 'Característica 2', 'Característica 3'];
    const lineCol = pro ? c.accent2 : tint(p[0], 0.55);
    const sub2 = [I.colegio, I.fecha].filter(Boolean).join(' · ');

    /* 1. Portada */
    if (D === 'b') {
      const els = (fun ? eyebrow(100, 190, 'left', 'band', 28) : [T({ x: 100, y: 190, w: 880, h: 44, text: th.name.toUpperCase(), size: 28, bold: true, color: softB, spacing: 3 })]).concat([
        H({ x: 100, y: 240, w: 880, h: 350, text: I.titulo, size: titleSize(I.titulo, 880), color: onB, valign: 'bottom', tag: 'h1', lh: 1.04 }),
        { t: 'rect', x: 100, y: 622, w: 120, h: 10, fill: fun ? p[1] : softB, r: 5 },
        T({ x: 100, y: 664, w: 880, h: 120, text: I.subtitulo, size: 40, color: tint(BAND, 0.82) }),
        T({ x: 100, y: 846, w: 880, h: 48, text: who, size: 36, bold: true, color: onB }),
        T({ x: 100, y: 900, w: 880, h: 48, text: sub2, size: 32, color: softB })
      ]);
      if (th.kind === 'pack') {
        const spots = [[1100, 90, 170], [1300, 90, 170], [1500, 90, 170], [1700, 90, 170], [1100, 400, 170], [1300, 400, 170], [1500, 400, 170], [1700, 400, 170], [1100, 700, 170], [1300, 700, 170], [1500, 700, 170], [1700, 700, 170]];
        st.forEach((nm, i) => els.push(stk(nm, spots[i][0], spots[i][1], spots[i][2], pro ? 0 : (i % 2 ? 9 : -9))));
      } else if (pro) els.push(stk(st[0], 1310, 350, 380, -6));
      else {
        els.push(stk(st[0], 1290, 300, 440, -6), stk(st[1], 1650, 90, 210, 10), stk(st[2], 1160, 780, 200, -8), stk('chispa', 1700, 820, 140, 6));
        if (fun) els.push(stk(st[3], 1180, 90, 170, -10), stk(st[4], 1710, 570, 160, 12));
      }
      slides.push({ name: SLIDE_NAMES[0], bg: 'cover', els });
    } else if (D === 'c') {
      const els = eyebrow(260, 230, 'center', false, 28).concat([
        H({ x: 340, y: 270, w: 1240, h: 300, text: I.titulo, size: titleSize(I.titulo, 1240), color: c.ink, align: 'center', valign: 'bottom', tag: 'h1', lh: 1.04 }),
        { t: 'rect', x: 900, y: 600, w: 120, h: 10, fill: fun ? p[1] : (pro ? c.accent : p[0]), r: 5 },
        T({ x: 340, y: 630, w: 1240, h: 110, text: I.subtitulo, size: 40, color: c.soft, align: 'center' }),
        T({ x: 340, y: 760, w: 1240, h: 48, text: who, size: 36, bold: true, color: c.ink, align: 'center' }),
        T({ x: 340, y: 814, w: 1240, h: 44, text: sub2, size: 32, color: c.soft, align: 'center' })
      ]);
      if (th.kind === 'pack') {
        const spots = [[70, 70], [70, 330], [70, 590], [80, 840], [1690, 70], [1700, 330], [1690, 590], [1700, 840], [470, 20], [1290, 20], [470, 940], [1290, 940]];
        st.forEach((nm, i) => els.push(stk(nm, spots[i][0], spots[i][1], i > 7 ? 130 : (pro ? 140 : 170), pro ? 0 : (i % 2 ? 9 : -9))));
      } else if (pro) els.push(stk(st[0], 150, 90, 200, -8), stk(st[1], 1570, 740, 180, 8));
      else {
        els.push(stk(st[0], 100, 60, 250, -10), stk(st[1], 1550, 60, 240, 8), stk(st[2], 1530, 740, 240, -6), stk('chispa', 170, 800, 150, 8));
        if (fun) els.push(stk(st[3], 40, 430, 170, 10), stk(st[4], 1720, 440, 160, -10));
      }
      slides.push({ name: SLIDE_NAMES[0], bg: 'cover', els });
    } else {
      const L = th.layout, center = L === 'center';
      const tx = center ? 260 : 128, tw = center ? 1400 : (L === 'split' ? 1000 : 1100), al = center ? 'center' : 'left';
      const els = eyebrow(tx, 190, al, dark, 28).concat([
        H({ x: tx, y: 240, w: tw, h: 350, text: I.titulo, size: titleSize(I.titulo, tw), color: ink, align: al, valign: 'bottom', tag: 'h1', lh: 1.04 }),
        { t: 'rect', x: center ? 900 : tx, y: 622, w: 120, h: 10, fill: fun ? p[1] : acc, r: 5 },
        T({ x: tx, y: 664, w: tw, h: 120, text: I.subtitulo, size: 40, color: soft, align: al }),
        T({ x: tx, y: 846, w: tw, h: 48, text: who, size: 36, bold: true, color: ink, align: al }),
        T({ x: tx, y: 900, w: tw, h: 48, text: sub2, size: 32, color: soft, align: al })
      ]);
      if (th.kind === 'pack') {
        const spots = [[70, 70], [70, 330], [70, 590], [80, 840], [1670, 70], [1680, 330], [1670, 590], [1680, 840], [470, 30], [1290, 30], [470, 950], [1290, 950]];
        const s = pro ? 140 : 170;
        st.forEach((nm, i) => els.push(stk(nm, spots[i][0], spots[i][1], i > 7 ? 130 : s, pro ? 0 : (i % 2 ? 9 : -9))));
      } else if (pro) {
        if (L === 'center') els.push(stk(st[0], 110, 100, 170, -8), stk(st[1], 1640, 100, 170, 8));
        else if (L === 'split') els.push(stk(st[0], 1230, 270, 500, -4));
        else els.push(stk(st[0], 1360, 280, 380, -6));
      } else {
        if (L === 'center') els.push(stk(st[0], 96, 86, 210, -12), stk(st[1], 1616, 90, 210, 10), stk(st[2], 1640, 790, 190, -6), stk('chispa', 120, 820, 140, 8));
        else if (L === 'split') els.push(stk(st[0], 1190, 230, 560, -6), stk(st[1], 1620, 110, 220, 10), stk(st[2], 1640, 770, 200, -8));
        else els.push(stk(st[0], 1320, 170, 330, -8), stk(st[1], 1570, 440, 290, 10), stk(st[2], 1300, 650, 260, 6), stk('chispa', 1690, 150, 130, 0));
        if (fun) {
          if (L === 'center') els.push(stk(st[3], 90, 470, 150, 10), stk(st[4], 1680, 470, 150, -10));
          else if (L === 'split') els.push(stk(st[3], 1250, 790, 180, 8), stk(st[4], 1260, 60, 150, -10));
          else els.push(stk(st[3], 1640, 760, 190, -10), stk(st[4], 1560, 120, 120, 14));
        }
      }
      slides.push({ name: SLIDE_NAMES[0], bg: 'cover', els });
    }
    /* Biblioteca: una hoja de stickers por tema */
    if (th.kind === 'pack') {
      SUBJECTS.forEach((t, i) => {
        slides.push(stickerSheet(t.name, t.st.concat(i === SUBJECTS.length - 1 ? ['chispa'] : []), i + 2, t.name));
      });
      return slides;
    }
    const push = (k, els, n, bg, onDark) => slides.push({ name: SLIDE_NAMES[k], bg: bg || 'content', els: els.concat(footer(n, onDark)) });

    if (D === 'b') {
      /* Banda lateral: título en la franja izquierda, contenido de x=600 a x=1820 */
      { const els = header('Índice', st[0]);
        I.idx.forEach((txt, i) => {
          const x = 600 + (i % 2) * 630, y = 130 + Math.floor(i / 2) * 400;
          els.push(card(x, y, 590, 360, i), H({ x: x + 44, y: y + 24, w: 300, h: 130, text: String(i + 1), size: 104, color: P(i), italic: false, tag: 'p' }),
            T({ x: x + 44, y: y + 170, w: 502, h: 160, text: txt, size: 44 }));
        });
        push(1, els, 2); }
      { const els = header('Idea principal', st[1]).concat([T({ x: 600, y: 130, w: 1220, h: 170, text: MAIN, size: 40 })]);
        BUL.forEach((b, i) => { const x = 600 + i * 415; els.push(card(x, 330, 390, 300, i), ...NUM(x + 36, 356, 72, i, 36), T({ x: x + 36, y: 450, w: 318, h: 160, text: b, size: 36 })); });
        els.push({ t: 'rect', x: 600, y: 670, w: 1220, h: 250, fill: pro ? c.panel : tint(p[2], fun ? 0.8 : 0.9), r: RAD, line: pro ? c.accent2 : p[2], lw: LW },
          stk(st[6], 636, 695, 200, -6), H({ x: 870, y: 700, w: 900, h: 56, text: 'Dato curioso', size: 44, color: pro ? c.accent : c.ink, tag: 'h3' }),
          T({ x: 870, y: 770, w: 920, h: 130, text: DATO, size: 36, color: c.soft }));
        push(2, els, 3); }
      { const els = header('Línea de tiempo', st[2]);
        els.push({ t: 'rect', x: 696, y: 170, w: 8, h: 650, fill: lineCol, r: 4 });
        for (let i = 0; i < 4; i++) {
          const y = 140 + i * 195, d = fun ? 76 : 60;
          els.push({ t: 'ellipse', x: 700 - d / 2, y: y + 60 - d / 2, w: d, h: d, fill: P(i), line: c.bg, lw: 8 },
            H({ x: 780, y, w: 280, h: 120, text: '[Año]', size: 52, color: P(i), valign: 'middle', tag: 'h3', italic: false }),
            T({ x: 1060, y, w: 760, h: 120, text: HECHO(i), size: 36, valign: 'middle' }));
        }
        push(3, els, 4); }
      { const els = header('Comparación', st[0]);
        [0, 1].forEach(i => { const x = 600 + i * 640;
          els.push(card(x, 130, 580, 790, i), H({ x: x + 44, y: 170, w: 492, h: 130, text: I.cmp[i], size: 48, tag: 'h3' }),
            { t: 'rect', x: x + 44, y: 320, w: 96, h: 8, fill: pro ? (i ? c.accent2 : c.accent) : P(i), r: 4 },
            T({ x: x + 44, y: 360, w: 492, h: 500, bullets: CHAR, size: 40, color: c.soft })); });
        els.push({ t: 'ellipse', x: 1154, y: 469, w: 112, h: 112, fill: pro ? c.accent : p[2], line: c.bg, lw: 8 },
          H({ x: 1154, y: 469, w: 112, h: 112, text: 'VS', size: 36, color: c.on, align: 'center', valign: 'middle', bold: true, italic: false, tag: 'p' }));
        push(4, els, 5); }
      { const els = [H({ x: 100, y: 70, w: 300, h: 260, text: '“', size: 240, color: tint(BAND, 0.5), italic: false, tag: 'p' }),
          H({ x: 100, y: 300, w: 880, h: 420, text: QUOTE, size: 64, color: onB, valign: 'middle', italic: !fun, tag: 'p', lh: 1.15 }),
          { t: 'rect', x: 100, y: 750, w: 120, h: 8, fill: fun ? p[1] : softB, r: 4 },
          T({ x: 100, y: 780, w: 880, h: 50, text: AUTHOR, size: 36, color: tint(BAND, 0.82) })];
        if (pro) els.push(stk(st[1], 1330, 360, 340, -6));
        else els.push(stk(st[1], 1300, 300, 400, -6), stk(st[2], 1660, 760, 200, 8));
        if (fun) els.push(stk(st[5], 1650, 110, 180, 12), stk('chispa', 1180, 120, 140, -8));
        push(5, els, 6, 'cover', dark); }
      { const els = header('Conclusiones', st[1]);
        for (let i = 0; i < 3; i++) { const y = 130 + i * 265;
          els.push(card(600, y, 1220, 235, i, fun ? (i % 2 ? 0.8 : -0.8) : 0), H({ x: 640, y, w: 140, h: 235, text: String(i + 1), size: 104, color: P(i), valign: 'middle', italic: false, tag: 'p' }),
            H({ x: 800, y: y + 34, w: 980, h: 60, text: 'Conclusión ' + (i + 1), size: 44, tag: 'h3' }),
            T({ x: 800, y: y + 104, w: 980, h: 110, text: CONC, size: 36, color: c.soft })); }
        push(6, els, 7); }
      { const els = header('Fuentes consultadas', st[2]).concat([
          T({ x: 600, y: 130, w: 1220, h: 450, bullets: FUENTES, size: 36, color: c.soft }),
          { t: 'rect', x: 600, y: 620, w: 1220, h: 300, fill: c.accent, r: fun ? 48 : 28, rot: fun ? -1 : 0 },
          H({ x: 650, y: 650, w: 700, h: 140, text: '¡Gracias!', size: 96, color: c.on, valign: 'middle', italic: hi, tag: 'p' }),
          T({ x: 650, y: 800, w: 700, h: 56, text: '¿Preguntas?', size: 40, color: c.on }),
          T({ x: 1360, y: 650, w: 420, h: 240, text: who, size: 36, color: c.on, align: 'right', valign: 'middle' })]);
        if (fun) els.push(stk(st[3], 1690, 540, 150, -10));
        push(7, els, 8); }
    } else if (D === 'c') {
      /* Tarjeta: contenido centrado dentro de un panel claro (x 80-1840, y 80-1000) */
      { const els = header('Índice', st[0]);
        I.idx.forEach((txt, i) => { const x = 160 + i * 410;
          els.push(card(x, 310, 370, 600, i), ...NUM(x + 125, 350, 120, i, 56), T({ x: x + 30, y: 510, w: 310, h: 360, text: txt, size: 40, align: 'center' })); });
        push(1, els, 2); }
      { const els = header('Idea principal', st[1]).concat([T({ x: 260, y: 290, w: 1400, h: 170, text: MAIN, size: 40, align: 'center' })]);
        BUL.forEach((b, i) => { const x = 200 + i * 520; els.push(card(x, 490, 480, 240, i), ...NUM(x + 30, 520, 64, i, 32), T({ x: x + 110, y: 516, w: 340, h: 190, text: b, size: 36 })); });
        els.push(stk(st[6], 200, 755, 160, -6), H({ x: 390, y: 770, w: 600, h: 56, text: 'Dato curioso', size: 40, color: pro ? c.accent : c.ink, tag: 'h3' }),
          T({ x: 390, y: 830, w: 1350, h: 90, text: DATO, size: 36, color: c.soft, lh: 1.2 }));
        push(2, els, 3); }
      { const els = header('Línea de tiempo', st[2]);
        els.push({ t: 'rect', x: 200, y: 596, w: 1520, h: fun ? 12 : 8, fill: lineCol, r: 6 });
        for (let i = 0; i < 4; i++) {
          const x = 300 + i * 440, d = fun ? 76 : 60, up = i % 2 === 0;
          els.push({ t: 'ellipse', x: x - d / 2, y: 600 - d / 2, w: d, h: d, fill: P(i), line: c.bg, lw: 8 },
            H({ x: x - 200, y: up ? 330 : 650, w: 400, h: 70, text: '[Año]', size: 52, color: P(i), align: 'center', tag: 'h3', italic: false }),
            T({ x: x - 200, y: up ? 410 : 730, w: 400, h: 140, text: HECHO(i), size: 36, align: 'center' }));
        }
        push(3, els, 4); }
      { const els = header('Comparación', st[0]);
        [0, 1].forEach(i => { const x = 160 + i * 820;
          els.push({ t: 'rect', x, y: 300, w: 780, h: 120, fill: P(i), r: RAD },
            H({ x: x + 40, y: 300, w: 700, h: 120, text: I.cmp[i], size: 44, color: c.on, align: 'center', valign: 'middle', tag: 'h3' }),
            card(x, 440, 780, 470, i), T({ x: x + 50, y: 480, w: 680, h: 400, bullets: CHAR, size: 40, color: c.soft })); });
        els.push({ t: 'ellipse', x: 904, y: 304, w: 112, h: 112, fill: pro ? c.accent2 : p[2], line: c.bg, lw: 8 },
          H({ x: 904, y: 304, w: 112, h: 112, text: 'VS', size: 36, color: c.on, align: 'center', valign: 'middle', bold: true, italic: false, tag: 'p' }));
        push(4, els, 5); }
      { const els = [H({ x: 360, y: 260, w: 1200, h: 420, text: QUOTE, size: 68, color: c.ink, align: 'center', valign: 'middle', italic: !fun, tag: 'p', lh: 1.15 }),
          { t: 'rect', x: 900, y: 714, w: 120, h: 8, fill: fun ? p[1] : (pro ? c.accent : p[0]), r: 4 },
          T({ x: 360, y: 750, w: 1200, h: 50, text: AUTHOR, size: 36, color: c.soft, align: 'center' })];
        if (pro) els.push(stk(st[1], 150, 90, 200, -8));
        else els.push(stk(st[1], 120, 70, 250, -10), stk(st[2], 1540, 730, 240, 8));
        if (fun) els.push(stk(st[5], 1560, 60, 190, 12), stk('chispa', 150, 770, 160, -8));
        push(5, els, 6, 'cover', dark); }
      { const els = header('Conclusiones', st[1]);
        for (let i = 0; i < 3; i++) { const x = 200 + i * 520;
          els.push(card(x, 370, 480, 540, i), ...NUM(x + 180, 300, 120, i, 56),
            H({ x: x + 40, y: 450, w: 400, h: 60, text: 'Conclusión ' + (i + 1), size: 44, align: 'center', tag: 'h3' }),
            T({ x: x + 40, y: 530, w: 400, h: 340, text: CONC, size: 36, color: c.soft, align: 'center' })); }
        push(6, els, 7); }
      { const els = header('Fuentes consultadas', st[2]).concat([
          T({ x: 160, y: 300, w: 960, h: 600, bullets: FUENTES, size: 36, color: c.soft }),
          { t: 'ellipse', x: 1200, y: 300, w: 560, h: 560, fill: c.accent },
          H({ x: 1240, y: 400, w: 480, h: 130, text: '¡Gracias!', size: 88, color: c.on, align: 'center', valign: 'middle', italic: hi, tag: 'p' }),
          T({ x: 1240, y: 530, w: 480, h: 56, text: '¿Preguntas?', size: 40, color: c.on, align: 'center' }),
          T({ x: 1270, y: 640, w: 420, h: 130, text: who, size: 36, color: c.on, align: 'center' })]);
        if (fun) els.push(stk(st[3], 1640, 730, 160, -10));
        push(7, els, 8); }
    } else {
    /* 2. Índice */
    {
      const els = header('Índice', null);
      I.idx.forEach((txt, i) => {
        const y = 320 + i * 150;
        els.push({ t: fun ? 'rect' : 'ellipse', x: 128, y, w: 100, h: 100, fill: P(i), r: 28, rot: fun ? tilt(i) * 4 : 0 });
        els.push(H({ x: 128, y, w: 100, h: 100, text: String(i + 1), size: 48, color: c.on, align: 'center', valign: 'middle', bold: true, italic: false, tag: 'p' }));
        els.push(T({ x: 272, y, w: 1020, h: 100, text: txt, size: 44, valign: 'middle' }));
      });
      els.push(stk(st[0], pro ? 1420 : 1360, pro ? 400 : 360, pro ? 320 : 400, -6));
      if (fun) els.push(stk(st[4], 1660, 700, 170, 12));
      push(1, els, 2);
    }
    /* 3. Idea principal */
    {
      const s = pro ? 170 : 210;
      const els = header('Idea principal', null).concat([
        T({ x: 128, y: 300, w: 980, h: 170, text: MAIN, size: 40 }),
        T({ x: 128, y: 520, w: 980, h: 400, bullets: BUL, size: 40, color: c.soft }),
        { t: 'rect', x: 1200, y: 290, w: 592, h: 640, fill: cardFill(1), r: RAD, line: cardLine(1), lw: LW, rot: tilt(1) },
        stk(st[1], 1496 - s / 2, 320, s, -6),
        H({ x: 1248, y: 560, w: 496, h: 56, text: 'Dato curioso', size: 44, color: pro ? c.accent : c.ink, tag: 'h3' }),
        T({ x: 1248, y: 630, w: 496, h: 270, text: DATO, size: 36, color: c.soft })
      ]);
      push(2, els, 3);
    }
    /* 4. Línea de tiempo */
    {
      const els = header('Línea de tiempo', st[2]);
      els.push({ t: 'rect', x: 160, y: 566, w: 1600, h: fun ? 12 : 8, fill: lineCol, r: 6 });
      for (let i = 0; i < 4; i++) {
        const x = 280 + i * 453, d = fun ? 76 : 60;
        els.push({ t: 'ellipse', x: x - d / 2, y: 570 - d / 2, w: d, h: d, fill: P(i), line: c.bg, lw: 8 });
        els.push(H({ x: x - 210, y: 430, w: 420, h: 70, text: '[Año]', size: 52, color: P(i), align: 'center', tag: 'h3', italic: false }));
        els.push(T({ x: x - 210, y: 636, w: 420, h: 240, text: HECHO(i), size: 36, align: 'center' }));
      }
      push(3, els, 4);
    }
    /* 5. Comparación */
    {
      const els = header('Comparación', st[0]);
      [0, 1].forEach(i => {
        const x = 128 + i * 864;
        els.push({ t: 'rect', x, y: 300, w: 800, h: 630, fill: cardFill(i), r: RAD, line: cardLine(i), lw: LW, rot: tilt(i) });
        els.push(H({ x: x + 56, y: 340, w: 688, h: 70, text: I.cmp[i], size: 48, tag: 'h3' }));
        els.push({ t: 'rect', x: x + 56, y: 424, w: 96, h: 8, fill: pro ? (i ? c.accent2 : c.accent) : P(i), r: 4 });
        els.push(T({ x: x + 56, y: 464, w: 688, h: 430, bullets: CHAR, size: 40, color: c.soft }));
      });
      els.push({ t: 'ellipse', x: 904, y: 559, w: 112, h: 112, fill: pro ? c.accent : p[2], line: c.bg, lw: 8 });
      els.push(H({ x: 904, y: 559, w: 112, h: 112, text: 'VS', size: 36, color: c.on, align: 'center', valign: 'middle', bold: true, italic: false, tag: 'p' }));
      push(4, els, 5);
    }
    /* 6. Cita o dato destacado */
    {
      const els = [
        H({ x: 360, y: 270, w: 1200, h: 420, text: QUOTE, size: 72, color: ink, align: 'center', valign: 'middle', italic: !fun, tag: 'p', lh: 1.15 }),
        { t: 'rect', x: 900, y: 724, w: 120, h: 8, fill: fun ? p[1] : acc, r: 4 },
        T({ x: 260, y: 760, w: 1400, h: 50, text: AUTHOR, size: 36, color: soft, align: 'center' })
      ];
      if (pro) els.push(stk(st[1], 130, 130, 170, -8));
      else els.push(stk(st[1], 110, 110, 220, -10), stk(st[2], 1600, 760, 210, 8));
      if (fun) els.push(stk(st[5], 1640, 110, 170, 12), stk('chispa', 150, 780, 150, -8));
      push(5, els, 6, 'cover', dark);
    }
    /* 7. Conclusiones */
    {
      const els = header('Conclusiones', st[1]);
      for (let i = 0; i < 3; i++) {
        const x = 128 + i * 565;
        els.push({ t: 'rect', x, y: 310, w: 533, h: 620, fill: cardFill(i), r: RAD, line: cardLine(i), lw: LW, rot: tilt(i) });
        els.push(H({ x: x + 44, y: 340, w: 300, h: 120, text: String(i + 1), size: 104, color: P(i), italic: false, tag: 'p' }));
        els.push(H({ x: x + 44, y: 480, w: 445, h: 60, text: 'Conclusión ' + (i + 1), size: 44, tag: 'h3' }));
        els.push(T({ x: x + 44, y: 556, w: 445, h: 340, text: CONC, size: 36, color: c.soft }));
      }
      push(6, els, 7);
    }
    /* 8. Fuentes y cierre */
    {
      const els = header('Fuentes consultadas', null).concat([
        T({ x: 128, y: 300, w: 1000, h: 640, bullets: FUENTES, size: 36, color: c.soft, lh: 1.3 }),
        { t: 'rect', x: 1200, y: 300, w: 592, h: 630, fill: c.accent, r: fun ? 48 : 28, rot: fun ? -2 : 0 },
        H({ x: 1230, y: 420, w: 532, h: 130, text: '¡Gracias!', size: 96, color: c.on, align: 'center', valign: 'middle', italic: hi, tag: 'p' }),
        T({ x: 1230, y: 560, w: 532, h: 56, text: '¿Preguntas?', size: 40, color: c.on, align: 'center' }),
        T({ x: 1230, y: 740, w: 532, h: 120, text: who, size: 36, color: c.on, align: 'center' }),
        stk(st[2], pro ? 1640 : 1600, pro ? 230 : 210, pro ? 160 : 210, 10)
      ]);
      if (fun) els.push(stk(st[3], 1140, 820, 170, -10));
      push(7, els, 8);
    }
    }
    /* 9. Hoja de stickers: todos los del tema en una sola diapositiva */
    slides.push(stickerSheet('Stickers para decorar', st.concat('chispa'), 9, SLIDE_NAMES[8]));
    return slides;

    /* Hoja de stickers: hasta 24, con su nombre.
       A y C: cuadrícula de 8 columnas y 3 filas. B: 6 columnas y 4 filas a la derecha de la banda.
       La última fila incompleta queda centrada. */
    function stickerSheet(title, names, n, name, eyebrowTxt) {
      const els = header(title, null, eyebrowTxt);
      const INSTR = 'Copia y pega estos stickers en tus diapositivas: puedes girarlos y cambiar su tamaño.';
      let g;
      if (D === 'b') {
        els.push(T({ x: 64, y: 600, w: 440, h: 300, text: INSTR, size: 34, color: tint(BAND, 0.85) }));
        g = { cols: 6, x0: 600, cw: 203, y0: 70, rh: 230, s: 124 };
      } else if (D === 'c') {
        els.push(T({ x: 260, y: 262, w: 1400, h: 44, text: INSTR, size: 30, color: c.soft, align: 'center', lh: 1.2 }));
        g = { cols: 8, x0: 200, cw: 190, y0: 322, rh: 205, s: 112 };
      } else {
        els.push(T({ x: 128, y: 266, w: 1660, h: 44, text: INSTR, size: 32, color: c.soft }));
        g = { cols: 8, x0: 128, cw: 208, y0: 336, rh: 216, s: 122 };
      }
      const rows = Math.ceil(names.length / g.cols);
      names.forEach((nm, i) => {
        const r = Math.floor(i / g.cols), inRow = r === rows - 1 ? names.length - r * g.cols : g.cols;
        const cx = g.x0 + ((i % g.cols) + (g.cols - inRow) / 2 + 0.5) * g.cw, y = g.y0 + r * g.rh;
        els.push(stk(nm, cx - g.s / 2, y, g.s, fun ? (i % 2 ? 8 : -8) : 0),
          T({ x: cx - g.cw / 2 + 4, y: y + g.s + 4, w: g.cw - 8, h: 66, text: LABEL[nm], size: 28, color: c.soft, align: 'center', lh: 1.1 }));
      });
      return { name, bg: 'content', els: els.concat(footer(n)) };
    }
  }

  /* ---------- Render HTML (vista previa web y deck) ---------- */
  const VALIGN = { top: 'flex-start', middle: 'center', bottom: 'flex-end' };
  function elHTML(e, u) {
    const rot = e.rot ? 'transform:rotate(' + e.rot + 'deg);' : '';
    const box = 'position:absolute;left:' + e.x + 'px;top:' + e.y + 'px;width:' + (e.w || e.s) + 'px;height:' + (e.h || e.s) + 'px;';
    if (e.t === 'rect' || e.t === 'ellipse') {
      return '<div style="' + box + rot + 'box-sizing:border-box;background:#' + e.fill + ';border-radius:' + (e.t === 'ellipse' ? '50%' : (e.r || 0) + 'px') + ';' + (e.line ? 'border:' + (e.lw || 3) + 'px solid #' + e.line + ';' : '') + '"></div>';
    }
    if (e.t === 'sticker') {
      return '<div style="' + box + rot + '">' + sticker(e.name, u, e.s) + '</div>';
    }
    const font = 'margin:0;font-family:' + STACK[e.face] + ';font-size:' + e.size + 'px;line-height:' + e.lh + ';color:#' + e.color + ';font-weight:' + (e.bold ? 700 : 400) + ';font-style:' + (e.italic ? 'italic' : 'normal') + ';text-align:' + e.align + ';' + (e.spacing ? 'letter-spacing:' + (e.spacing * 2) + 'px;' : '');
    const inner = e.bullets
      ? '<ul style="' + font + 'padding-left:1.1em">' + e.bullets.map(b => '<li style="margin-bottom:0.4em">' + esc(b) + '</li>').join('') + '</ul>'
      : '<' + e.tag + ' style="' + font + '">' + esc(e.text) + '</' + e.tag + '>';
    return '<div style="' + box + rot + 'display:flex;flex-direction:column;justify-content:' + VALIGN[e.valign] + '">' + inner + '</div>';
  }
  function slideInner(th, slide, uid, style, design) {
    return '<div style="position:absolute;left:0;top:0;width:1920px;height:1080px">' + bgSVG(th, slide.bg, uid + 'b', style, design) + '</div>' +
      slide.els.map((e, i) => elHTML(e, uid + 's' + i)).join('');
  }

  const api = { THEMES, STYLES, DESIGNS, GENERIC, STICKERS: S, LABEL, STACK, SLIDE_NAMES, sticker, bgSVG, build, defaults, slideInner, elHTML, esc, tint };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KIT = api;
})(typeof window !== 'undefined' ? window : globalThis);
