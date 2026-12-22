/* ==========================================================
   Briefing · Natalia Soares · interações
   ========================================================== */

const IMG = 'assets/img/';

/* CSP sem 'unsafe-inline': o HTML gerado leva data-style, e as cores são aplicadas
   pelo CSSOM (permitido), nunca como atributo style="". */
function applyDataStyles(root) {
  if (root.nodeType !== 1) return;
  const els = root.matches('[data-style]') ? [root, ...root.querySelectorAll('[data-style]')] : root.querySelectorAll('[data-style]');
  els.forEach((el) => { el.style.cssText = el.dataset.style; el.removeAttribute('data-style'); });
}
new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(applyDataStyles)))
  .observe(document.documentElement, { childList: true, subtree: true });
const STORE = 'briefing-natalia-v3'; // a paleta experimentada fica só neste navegador

/* ---------- Dados ---------- */

const CATS = {
  fenomenos: { name: 'Fenômenos', desc: 'Luz e sombra: suavidade e luz natural.' },
  objetos: { name: 'Objetos', desc: 'Formas que acolhem, se ligam, orientam e refletem.' },
  natureza: { name: 'Natureza', desc: 'Crescimento, raiz, tempo e abertura.' },
  obras: { name: 'Obras de arte', desc: 'Esculturas e pintura: relação, vazio, fragmento e interioridade.' },
  };

/* pal = [hex, peso] · extraído das imagens (median cut + k-means) */
const REFS = [
  { id: 'sombra', cat: 'fenomenos', file: 'sombra.jpg', title: 'Sombra e luz ambiente',
    cap: 'Sombra na parede e a luz do ambiente..',
    read: 'Suavidade, contornos difusos, luz natural. Boa <b>direção para a fotografia</b> e para o clima geral: calma, intimidade.',
    pal: [['#d5bda4',.285],['#cdb59c',.163],['#484845',.148],['#615e59',.123],['#bda78f',.097],['#aa9681',.084],['#85796c',.051],['#1c2327',.05]] },

  { id: 'organico', cat: 'objetos', file: 'objeto-organico.jpg', title: 'Forma orgânica em cerâmica', cap: '',
    read: 'Um círculo que se abre e se dobra sobre si: <b>acolhimento com abertura</b>. Forte candidato a símbolo.',
    pal: [['#7b7978',.176],['#9c9a99',.152],['#8b8a88',.148],['#efede9',.144],['#6a6462',.114],['#b8b3b0',.093],['#d8d1cb',.092],['#543f30',.081]] },
  { id: 'aneis', cat: 'objetos', file: 'aneis-entrelacados.jpg', title: 'Anéis entrelaçados', cap: '',
    read: 'Dois elementos que se ligam sem se fundir: <b>o vínculo terapêutico</b>. Textura de madeira, volume suave.',
    pal: [['#c1c1ca',.299],['#484546',.174],['#67584d',.13],['#2b221e',.13],['#bdbbbd',.127],['#b1a192',.049],['#8c7c70',.048],['#e3cfb9',.042]] },
  { id: 'strelitzia', cat: 'natureza', file: 'strelitzia.jpg', title: 'Estrelítzia (ave-do-paraíso)', cap: 'Strelitizia reginae',
    read: 'Formas que se abrem em direções inesperadas. <b>Acento laranja vibrante</b> sobre verdes profundos.',
    pal: [['#193a16',.242],['#384833',.198],['#061a09',.182],['#f99a0e',.103],['#576858',.102],['#898e8e',.089],['#d9ab91',.051],['#9b522b',.033]] },
  { id: 'raizes', cat: 'natureza', file: 'raizes.jpg', title: 'Raízes', cap: 'Raízes da árvore',
    read: 'O que está por baixo: história, conexões que não se veem. <b>Linhas orgânicas</b> que se cruzam.',
    pal: [['#180f05',.199],['#363012',.192],['#8e6d5a',.131],['#674938',.129],['#b2977c',.128],['#d0bbb1',.086],['#516a15',.071],['#889636',.064]] },
  { id: 'hepworth', cat: 'obras', file: 'obra-circulo-dividido.jpg', title: 'Two Forms (Divided Circle)', cap: '',
    author: 'Barbara Hepworth · 1969',
    ficha: 'Bronze. Duas formas que, separadas, constituem partes de um círculo. Os vazios e o espaço entre as peças são tão importantes quanto a própria matéria.',
    read: 'Duas metades que se olham, com <b>vazios que deixam o mundo atravessar</b>.',
    pal: [['#52592c',.174],['#c7cde6',.161],['#6e723e',.137],['#8f9647',.133],['#ab9d8f',.121],['#2e312d',.111],['#d7c2a1',.089],['#141417',.074]] },
];


const VALUES = [
  ['Sensibilidade', 'Traço fino, transições suaves, nada abrupto'],
  ['Compreensão', 'Clareza e legibilidade sem frieza'],
  ['Singularidade', 'Forma única, feita à mão, nada de template'],
  ['Compromisso', 'Consistência em todas as peças'],
  ['Integridade', 'Forma inteira e honesta, sem excesso de efeito'],
  ['Responsabilidade', 'Informações profissionais visíveis (CRP)'],
  ['Justiça', 'Equilíbrio, mas sem simetria rígida'],
  ['Compaixão', 'Curvas que acolhem, cores quentes'],
  ['Humanidade', 'Textura, imperfeição, luz natural'],
];

/* paleta escolhida para a marca (Opção 3) */
const PALETA = [
  { name: 'Verde sálvia acinzentado', hex: '#ABA688', valor: 'Sensibilidade', use: 'Detalhes e elementos de apoio' },
  { name: 'Verde oliva', hex: '#757054', valor: 'Integridade', use: 'Pessoa 1 na logo · início do degradê · textos' },
  { name: 'Dourado areia', hex: '#D4B585', valor: 'Luz', use: 'Pessoa 2 na logo · a luz para onde o traço se projeta' },
  { name: 'Bege claro', hex: '#ECD9C0', valor: 'Humanidade', use: 'Superfícies e fundos secundários' },
  { name: 'Marfim quente', hex: '#F7EDE3', valor: 'Apoio', use: 'Fundo das peças' },
];
/* papéis na logo: fundo, texto, Cor 1 (pessoa 1 e início do degradê), Cor 2 (pessoa 2 e fim do degradê) */
const BRAND_PAL = { fundo: '#F7EDE3', texto: '#757054', cor1: '#757054', cor2: '#D4B585' };
/* composição invertida (Negativo): fundo oliva, logo e nome em marfim, dourado na luz.
   Os papéis valem sempre o que aparece na tela: "Fundo" é o fundo, "Cor 1" é a pessoa 1, em qualquer modo. */
const BRAND_NEG = { fundo: '#757054', texto: '#F7EDE3', cor1: '#F7EDE3', cor2: '#D4B585' };

const ROLES = [
  ['fundo', 'Fundo', 'base das peças'],
  ['texto', 'Texto', 'nome e textos'],
  ['cor1', 'Cor 1', 'pessoa 1 · início do degradê'],
  ['cor2', 'Cor 2', 'pessoa 2 · fim do degradê'],
];

/* para experimentar, só as cores da paleta escolhida */
const OPTION_GROUPS = [{ name: 'Paleta escolhida', items: PALETA.map((c) => [c.name, c.hex]) }];

/* ---------- Rascunho local (localStorage) ---------- */

const state = (() => {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; }
})();
state.mode = ['degrade', 'negativo', 'mono'].includes(state.mode) ? state.mode : 'degrade';
state.role = state.role || 'cor1';
const save = () => localStorage.setItem(STORE, JSON.stringify(state));

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* ---------- Helpers ---------- */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const toast = (() => {
  const el = $('#toast');
  let t;
  return (msg) => {
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(t);
    t = setTimeout(() => el.classList.remove('is-on'), 1800);
  };
})();

function copy(text, label) {
  const done = () => toast(`Copiado ${label || text}`);
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done);
  } else {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove(); done();
  }
}

/* nº de cores mostradas em cada card; o gerador usa exatamente essas */
const SWATCH_N = 6;
const cardColors = (s) => s.pal.slice(0, SWATCH_N);

const swatchesHTML = (pal) =>
  pal.slice(0, SWATCH_N).map(([c]) => `<button data-style="background:${c}" data-copy="${c.toUpperCase()}" title="${c.toUpperCase()}" aria-label="Copiar ${c}"></button>`).join('');

/* ---------- Cor: conversões ---------- */

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + hexToRgb(a).map((v, i) => Math.round(v + (hexToRgb(b)[i] - v) * t)
  .toString(16).padStart(2, '0')).join('').toUpperCase();
const rgbToHex = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
const alpha = (h, a) => `color-mix(in srgb, ${h} ${Math.round(a * 100)}%, transparent)`;

function rgbToLab([r, g, b]) {
  const f = (c) => { c /= 255; return c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92; };
  const [R, G, B] = [f(r), f(g), f(b)];
  let x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  let y = (R * 0.2126 + G * 0.7152 + B * 0.0722);
  let z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const g3 = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  [x, y, z] = [g3(x), g3(y), g3(z)];
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const dE = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const chroma = (lab) => Math.hypot(lab[1], lab[2]);

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(h1, h2) {
  const [a, b] = [luminance(hexToRgb(h1)), luminance(hexToRgb(h2))].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

function colorName(lab) {
  const [L, a, b] = lab;
  const C = chroma(lab);
  const h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
  const tone = L > 82 ? 'claro' : L > 62 ? 'médio-claro' : L > 40 ? 'médio' : L > 22 ? 'escuro' : 'profundo';
  if (L < 12) return 'Quase preto';
  if (L > 94 && C < 8) return 'Quase branco';
  if (C < 10) return (L > 70 ? 'Cinza quente' : 'Grafite') + ' ' + tone;
  let fam;
  if (h < 40) fam = C > 45 ? 'Vermelho' : 'Rosado';
  else if (h < 70) fam = C > 40 ? 'Laranja' : (L > 65 ? 'Areia' : 'Terracota');
  else if (h < 100) fam = C > 45 ? 'Âmbar' : (L > 65 ? 'Bege' : 'Madeira');
  else if (h < 125) fam = C > 40 ? 'Amarelo-ouro' : 'Oliva';
  else if (h < 160) fam = C > 35 ? 'Verde-limão' : 'Musgo';
  else if (h < 200) fam = 'Verde';
  else if (h < 250) fam = 'Verde-água';
  else if (h < 300) fam = 'Azul';
  else fam = 'Lilás';
  return `${fam} ${tone}`;
}

const samePal = (a, b) => !!a && !!b && ROLES.every(([k]) => (a[k] || '').toUpperCase() === (b[k] || '').toUpperCase());
const pick4 = (p) => Object.fromEntries(ROLES.map(([k]) => [k, p[k].toUpperCase()]));

/* ---------- Valores ---------- */

$('#values').innerHTML = VALUES.map(([v, t]) =>
  `<div class="value reveal" tabindex="0"><span>${v}</span><small>${t}</small></div>`).join('');
$$('.value').forEach((el) => el.addEventListener('click', () => el.classList.toggle('is-on')));

/* ---------- Galeria agrupada por categoria ---------- */

const gallery = $('#gallery');

const cardHTML = (r, i) => `
  <article class="card reveal" data-cat="${r.cat}" data-i="${i}">
    <div class="card__img">
      <img src="${IMG + r.file}" alt="${r.title}" loading="lazy">
    </div>
    <div class="card__body">
      <span class="mono">${CATS[r.cat].name}${r.author ? ' · ' + r.author : ''}</span>
      <h3>${r.title}</h3>
      ${r.cap ? `<p class="card__cap">“${r.cap}”</p>` : ''}
      ${r.ficha ? `<p class="card__ficha">${r.ficha}</p>` : ''}
      <p class="card__read">${r.read}</p>
      <div class="swatches">${swatchesHTML(r.pal)}</div>
    </div>
  </article>`;

// todas as referências juntas, numa galeria só
gallery.innerHTML = `<div class="gallery">${REFS.map((r, i) => cardHTML(r, i)).join('')}</div>`;
const visible = REFS.map((_, i) => i);

/* ---------- Lightbox ---------- */

const lb = $('#lightbox');
let current = 0;

function showRef(i) {
  current = i;
  const r = REFS[i];
  $('#lbImg').src = IMG + r.file;
  $('#lbImg').alt = r.title;
  $('#lbCat').textContent = CATS[r.cat].name + (r.author ? ' · ' + r.author : '');
  $('#lbTitle').textContent = r.title;
  $('#lbCaption').textContent = r.cap ? `“${r.cap}”` : '';
  $('#lbRead').innerHTML = (r.ficha ? `<span class="lb-ficha">${r.ficha}</span>` : '') + r.read;
  $('#lbPal').innerHTML = swatchesHTML(r.pal);
}
function step(d) {
  const pos = visible.indexOf(current);
  showRef(visible[(pos + d + visible.length) % visible.length]);
}

gallery.addEventListener('click', (e) => {
  if (e.target.closest('[data-copy]')) return;
  const card = e.target.closest('.card');
  if (!card) return;
  showRef(+card.dataset.i);
  open(lb);
});
$('.lb-prev').addEventListener('click', () => step(-1));
$('.lb-next').addEventListener('click', () => step(1));

document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-copy]');
  if (c) { e.stopPropagation(); copy(c.dataset.copy); }
});

/* ==========================================================
   Logo NS (natalia-ferreira-logo.svg): camadas do arquivo
   ========================================================== */

const LOGO_DEF = {
  ns: {
    sel: { traco: 'svg > g > path', p1: '#pessoa2', p2: '#pessoa2-2' },  // como estão no arquivo
    grad: { traco: 'Gradiente_sem_nome_350', p2: 'Gradiente_sem_nome_378', barra: 'Gradiente_sem_nome_350-2' },
    barra: 'svg > rect',                                                  // a amostra do degradê que vem no arquivo
    view: [18, 232, 870, 676],                                     // sem a barra de amostra do degradê
    c1: [190, 735.5], c2: [696, 422.2],
    marks: { traco: [477, 571], p1: [190, 735.5], p2: [696, 422.2] },
  },
};
const OP = 'ns';

const LAYERS = [
  ['traco', 'Traço · experiência e conexão', 'Um único traço orgânico que desenha as iniciais NS e liga as duas pessoas. A ponta se projeta em direção à luz e retorna para o oliva.'],
  ['p1', 'Pessoa 1 · oliva', 'Círculo envolvido por um anel aberto. Verde oliva: integridade.'],
  ['p2', 'Pessoa 2 · dourado', 'Círculo no alto, em degradê. Dourado areia: a luz.'],
];

let LOGO = null;

function loadLogo() {
  // o SVG vem de js/logo.js, assim a página abre até direto do arquivo (sem servidor)
  if (typeof LOGO_SVG !== 'string') throw new Error('logo indisponível');
  const doc = new DOMParser().parseFromString(LOGO_SVG, 'image/svg+xml');
  const ser = new XMLSerializer();
  const d = LOGO_DEF[OP];
  const out = { layers: {}, grads: {} };
  Object.entries(d.sel).forEach(([k, sel]) => {
    const el = doc.querySelector(sel);
    if (!el) throw new Error(`camada ${sel} não encontrada`);
    const c = el.cloneNode(true);
    [c, ...c.querySelectorAll('*')].forEach((n) => ['class', 'id', 'data-name', 'stroke', 'stroke-miterlimit'].forEach((a) => n.removeAttribute(a)));
    out.layers[k] = ser.serializeToString(c);
  });
  // degradês originais do arquivo: geometria + paradas (o da barra herda as paradas do 350)
  Object.entries(d.grad).forEach(([k, id]) => {
    const g = doc.getElementById(id);
    if (!g) throw new Error(`degradê ${id} não encontrado`);
    const ref = (g.getAttribute('xlink:href') || g.getAttribute('href') || '').slice(1);
    const fonte = g.querySelector('stop') ? g : doc.getElementById(ref);
    out.grads[k] = {
      attrs: ['x1', 'y1', 'x2', 'y2', 'gradientTransform'].filter((a) => g.hasAttribute(a)).map((a) => `${a}="${g.getAttribute(a)}"`).join(' '),
      stops: [...fonte.querySelectorAll('stop')].map((st) => [st.getAttribute('offset'), st.getAttribute('stop-color').toUpperCase()]),
    };
  });
  const r = doc.querySelector(d.barra);
  if (!r) throw new Error('amostra do degradê não encontrada');
  out.barra = ['x', 'y', 'width', 'height', 'rx', 'ry'].reduce((o, a) => ({ ...o, [a]: +r.getAttribute(a) }), {});
  LOGO = out;
}

let uidN = 0;
/* Degradê de uma camada. Na paleta escolhida (Oliva → Dourado) usa o degradê original do arquivo,
   com as faixas de brilho. Com outras cores, um degradê simples da Cor 1 até a cor escolhida,
   na mesma direção do original (segura a Cor 1 até 40%). */
function gradDef(id, k, a, b) {
  const g = LOGO.grads[k];
  const original = a.toUpperCase() === BRAND_PAL.cor1 && b.toUpperCase() === BRAND_PAL.cor2;
  const stops = original ? g.stops : [['.4', a], ['.9', b]];
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" ${g.attrs}>${
    stops.map(([off, col]) => `<stop offset="${off}" stop-color="${col}"/>`).join('')}</linearGradient>`;
}

/* Amostra do degradê: a barra que vem no próprio arquivo, com o degradê original */
function gradSampleSVG() {
  if (!LOGO) return '';
  const r = LOGO.barra;
  const id = 'lg' + (++uidN);
  return `<svg viewBox="${r.x} ${r.y} ${r.width} ${r.height}" preserveAspectRatio="none" role="img" aria-label="Degradê do oliva ao dourado">
    <defs>${gradDef(id, 'barra', BRAND_PAL.cor1, BRAND_PAL.cor2)}</defs>
    <rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" fill="url(#${id})"/></svg>`;
}
function renderGradSamples() {
  $$('[data-grad-sample]').forEach((el) => { el.innerHTML = gradSampleSVG(); });
}

/* Pinta a logo como no SVG: traço e pessoa 2 em degradê, pessoa 1 na Cor 1.
   A barra de degradê do arquivo é só amostra e não entra na logo. */
function logoSVG(op, c, o = {}) {
  if (!LOGO) return '';
  const d = LOGO_DEF[OP];
  const mode = o.mode || 'degrade';
  const u = 'lg' + (++uidN);
  const a = c.cor1;
  const b = c.cor2;
  const grad = (k) => gradDef(u + k, k, a, b);
  const f = mode === 'mono'
    ? { traco: c.cor1, p1: c.cor1, p2: c.cor1 }
    : { traco: `url(#${u}traco)`, p1: a, p2: `url(#${u}p2)` };
  const defs = mode === 'mono' ? '' : `<defs>${grad('traco')}${grad('p2')}</defs>`;
  const body = ['traco', 'p1', 'p2'].map((k) => `<g fill="${f[k]}"${o.focus && o.focus !== k ? ' opacity=".12"' : ''}>${LOGO.layers[k]}</g>`).join('');
  return `<svg viewBox="${d.view.join(' ')}" role="img" aria-label="${esc(o.label || 'Logo NS')}">${defs}${body}${o.diagram ? diagramOverlay(OP, c, o.focus) : ''}</svg>`;
}

/* eixo entre as duas pessoas (os círculos) + marcadores numerados das camadas */
function diagramOverlay(op, c, focus) {
  const d = LOGO_DEF[op];
  const [x1, y1] = d.c1;
  const [x2, y2] = d.c2;
  const ext = 0.18;
  const ax1 = x1 - (x2 - x1) * ext, ay1 = y1 - (y2 - y1) * ext;
  const ax2 = x2 + (x2 - x1) * ext, ay2 = y2 + (y2 - y1) * ext;
  const marks = LAYERS.map(([k], i) => {
    if (focus && focus !== k) return '';
    const [mx, my] = d.marks[k];
    return `<g transform="translate(${mx} ${my})"><circle r="34" fill="${c.texto}" stroke="${c.fundo}" stroke-width="6"/>
      <text text-anchor="middle" dy="13" font-family="JetBrains Mono, monospace" font-size="38" font-weight="500" fill="${c.fundo}">${i + 1}</text></g>`;
  }).join('');
  const axis = focus ? '' : `<line x1="${ax1}" y1="${ay1}" x2="${ax2}" y2="${ay2}" stroke="${c.texto}" stroke-width="5" stroke-dasharray="18 14" stroke-linecap="round" opacity=".45"/>`;
  return `<g class="logo-ov">${axis}${marks}</g>`;
}

/* ---------- Seção 08: diagrama da logo (sempre na paleta escolhida) ---------- */

function renderLogoSection() {
  $$('[data-logo-hero]').forEach((el) => {
    const op = el.dataset.logoHero;
    el.innerHTML = `
      ${logoSVG(op, BRAND_PAL, { diagram: true, label: 'Logo NS, diagrama das camadas' })}
      <div class="op__axis"><i class="op__axis-line op__axis-line--op2"></i>Eixo entre os círculos (as pessoas): <b>vertical, na diagonal</b></div>`;
  });
  $$('[data-logo-layers]').forEach((el) => {
    const op = el.dataset.logoLayers;
    el.innerHTML = LAYERS.map(([k, name, text], i) => `
      <figure class="layer">
        <div class="layer__img">${logoSVG(op, BRAND_PAL, { focus: k, diagram: true, label: name })}</div>
        <figcaption>
          <span class="layer__n">${i + 1}</span>
          <b>${name}</b>
          <small>${text}</small>
        </figcaption>
      </figure>`).join('') + '<p class="op__note">A barra de degradê que aparece no arquivo é só a amostra do degradê; não faz parte da logo.</p>';
  });
}

/* ==========================================================
   Seção 06: paleta escolhida, logo completa
   ========================================================== */

const rgbTxt = (h) => `rgb(${hexToRgb(h).join(', ')})`;

function renderChosen() {
  const ink = BRAND_PAL.texto, bg = BRAND_PAL.fundo;
  const cr = contrast(ink, bg);
  $('#chosenPal').innerHTML = `
    <div class="chosen__grid">
      ${PALETA.map((c) => {
        const hex = c.hex;
        const on = contrast(hex, '#FFFFFF') >= contrast(hex, ink) ? '#FFFFFF' : ink;
        return `
        <article class="cc">
          <button class="cc__color" data-style="background:${hex};color:${on}" data-copy="${hex}" title="Copiar ${hex}">
            <span class="cc__valor">${c.valor}</span>
            <span class="cc__hint mono">Copiar HEX</span>
          </button>
          <div class="cc__info">
            <b>${c.name}</b>
            <small>${c.use}</small>
            <div class="cc__codes">
              <button class="chip" data-copy="${hex}">${hex}</button>
              <button class="chip" data-copy="${rgbTxt(hex)}">${rgbTxt(hex)}</button>
            </div>
          </div>
        </article>`;
      }).join('')}
    </div>
    <button class="chosen__grad" data-copy="#757054 → #D4B585" title="Copiar as pontas do degradê">
      <span class="chosen__grad-bar" data-grad-sample></span>
      <span class="chosen__grad-info"><b>Degradê · do oliva ao dourado</b><small>O mesmo do arquivo da logo, com as faixas de brilho. Usado no traço e na pessoa 2.</small><code>#757054 → #D4B585</code></span>
    </button>
    <div class="chosen__foot">
      <span class="ratio ratio--${cr >= 4.5 ? 'ok' : 'mid'}">Oliva sobre marfim ${cr.toFixed(1)}:1 · ${cr >= 7 ? 'AAA' : cr >= 4.5 ? 'AA' : 'AA em texto grande (nome, títulos)'}</span>
      <button class="chip" id="chosenCopy">Copiar paleta (HEX)</button>
    </div>`;
  $('#chosenCopy').addEventListener('click', () =>
    copy(PALETA.map((c) => `${c.name} ${c.hex}`).join(' · '), 'a paleta'));
}

function fullLogoHTML(p, mode = 'degrade') {
  const bg = p.fundo;
  const ink = p.texto;
  return `
    <div class="lockup" data-style="background:${bg};color:${ink}">
      ${logoSVG(OP, p, { mode, label: 'Logo NS' })}
      <div class="bp-name">
        <b>Natalia <em data-style="color:${mode === 'mono' ? ink : p.cor2}">Soares</em></b>
        <span>Psicóloga · Psicoterapeuta</span>
      </div>
    </div>`;
}

function renderFullLogo() {
  $('#fullLogo').innerHTML = LOGO ? fullLogoHTML(BRAND_PAL) : '<p class="muted">Carregando a logo…</p>';
}

/* ==========================================================
   Seção 06: paleta escolhida (cliente e designer)
   ========================================================== */

const PALETA_HEX = new Set(PALETA.map((c) => c.hex));
/* cada modo guarda a sua combinação: o Negativo parte da composição invertida */
const basePal = () => (state.mode === 'negativo' ? BRAND_NEG : BRAND_PAL);
const draftKey = () => (state.mode === 'negativo' ? 'draftNeg' : 'draft');
const currentPal = () => {
  const d = state[draftKey()];
  return pick4(d && ROLES.every(([k]) => PALETA_HEX.has((d[k] || '').toUpperCase())) ? d : basePal());
};

function setDraft(p) {
  state[draftKey()] = samePal(p, basePal()) ? null : pick4(p);
  save();
  renderBrand();
}

const optionGroups = () => OPTION_GROUPS;

function renderBrand() {
  const p = currentPal();
  const role = ROLES.find(([k]) => k === state.role) ? state.role : 'cor1';

  // status
  $('#bpStatus').textContent = (samePal(p, basePal()) ? 'Paleta escolhida' : 'Alterada · guardada neste navegador')
    + (state.mode === 'negativo' ? ' · negativo' : '');
  $('#bpReset').disabled = samePal(p, basePal());

  // papéis
  $('#bpRoles').innerHTML = ROLES.map(([k, label, hint]) => `
    <button class="bp-role${k === role ? ' is-on' : ''}" data-role="${k}" role="tab" aria-selected="${k === role}">
      <span class="bp-role__chip" data-style="background:${p[k]}"></span>
      <span><small class="mono">${label}</small><b>${p[k]}</b><em>${hint}</em></span>
    </button>`).join('');

  // opções de cor para o papel ativo
  const label = ROLES.find(([k]) => k === role)[1];
  $('#bpOpts').innerHTML = `
    ${optionGroups().map((g) => `
      <div class="bp-og">
        <span class="bp-og__name">${g.name}</span>
        <div class="bp-og__items">
          ${g.items.map(([n, h]) => `<button class="bp-opt${h.toUpperCase() === p[role] ? ' is-on' : ''}" data-hex="${h.toUpperCase()}"
            data-style="background:${h}" title="${esc(n)} · ${h.toUpperCase()}" aria-label="${label}: ${esc(n)} ${h}"></button>`).join('')}
        </div>
      </div>`).join('')}`;

  renderStage(p);
}

function renderStage(p = currentPal()) {
  const mode = state.mode;
  $$('#bpMode button').forEach((b) => b.classList.toggle('is-active', b.dataset.mode === mode));
  const bg = p.fundo;
  const ink = p.texto;
  $('#bpStage').innerHTML = LOGO ? fullLogoHTML(p, mode) : '<p class="muted">Carregando a logo…</p>';

  const grade = (v) => (v >= 7 ? 'AAA' : v >= 4.5 ? 'AA' : v >= 3 ? 'AA grande' : 'baixo');
  const cls = (v) => (v >= 4.5 ? 'ok' : v >= 3 ? 'mid' : 'low');
  const r = [['Texto', contrast(ink, bg)], ['Cor 1', contrast(p.cor1, bg)], ['Cor 2', contrast(p.cor2, bg)]];
  $('#bpRatio').innerHTML = r.map(([n, v]) => `<span class="ratio ratio--${cls(v)}" title="Contraste com o fundo">${n} ${v.toFixed(1)}:1 · ${grade(v)}</span>`).join('');
}

$('#bpRoles').addEventListener('click', (e) => {
  const b = e.target.closest('[data-role]');
  if (!b) return;
  state.role = b.dataset.role;
  save();
  renderBrand();
});

$('#bpOpts').addEventListener('click', (e) => {
  const b = e.target.closest('[data-hex]');
  if (!b) return;
  setDraft({ ...currentPal(), [state.role]: b.dataset.hex });
});

$('#bpMode').addEventListener('click', (e) => {
  const b = e.target.closest('[data-mode]');
  if (!b) return;
  state.mode = b.dataset.mode;
  save();
  renderBrand();   // o Negativo tem a sua própria combinação de papéis
});

$('#bpSwap').addEventListener('click', () => {
  const p = currentPal();
  setDraft({ ...p, cor1: p.cor2, cor2: p.cor1 });
});
$('#bpReset').addEventListener('click', () => { setDraft(basePal()); toast('Voltou à paleta escolhida'); });

$('#palCopy').addEventListener('click', () => {
  const p = currentPal();
  const modo = { degrade: 'Degradê', negativo: 'Negativo', mono: 'Cor única' }[state.mode];
  const txt = `${modo} · ` + ROLES.map(([k, label]) => `${label}: ${p[k]}`).join(' · ');
  copy(txt, 'a combinação');
});

/* ---------- Modais e drawer ---------- */

function open(el) {
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  if (!el.classList.contains('drawer')) document.body.style.overflow = 'hidden';
}
function close(el) {
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

$('#openLetter').addEventListener('click', () => open($('#letter')));
$$('.lightbox, .modal').forEach((m) => m.addEventListener('click', (e) => {
  if (e.target === m || e.target.closest('[data-close]')) close(m);
}));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') $$('.is-open').forEach(close);
  if (lb.classList.contains('is-open')) {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  }
});

/* ---------- Menu mobile ---------- */

$('#menuToggle').addEventListener('click', () => document.body.classList.toggle('menu-open'));
$$('.sidebar__nav a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

/* ---------- Reveal + scrollspy ---------- */

const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      const el = en.target;
      el.classList.add('is-in');
      io.unobserve(el);
      setTimeout(() => { el.style.transitionDelay = ''; }, 1200);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 60}ms`;
  io.observe(el);
});

const links = $$('.sidebar__nav a');
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main > section').forEach((s) => spy.observe(s));

/* ---------- Carregamento inicial ---------- */

function init() {
  renderChosen();
  renderFullLogo();
  renderBrand();
  try {
    loadLogo();
    renderStage(); renderFullLogo(); renderLogoSection(); renderGradSamples();
  } catch (err) {
    $$('[data-logo-hero], #bpStage, #fullLogo').forEach((el) => { el.innerHTML = `<p class="muted">Não foi possível carregar a logo (${esc(err.message)}).</p>`; });
  }
}
init();
