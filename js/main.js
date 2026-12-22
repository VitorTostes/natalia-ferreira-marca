/* ==========================================================
   Briefing · Natalia Ferreira · interações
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
  fenomenos: { name: 'Fenômenos', desc: 'Luz, cor e sombra: a mesma coisa vista de ângulos diferentes.' },
  objetos: { name: 'Objetos', desc: 'Formas que acolhem, se ligam, orientam e refletem.' },
  natureza: { name: 'Natureza', desc: 'Crescimento, raiz, tempo e abertura.' },
  obras: { name: 'Obras de arte', desc: 'Esculturas e pintura: relação, vazio, fragmento e interioridade.' },
  ia: { name: 'Referências IA', desc: 'Composições geradas por IA, enviadas como clima de marca: creme, sálvia, oliva e dourado. Nome e dados nas peças são ilustrativos.' },
  };

/* pal = [hex, peso] · extraído das imagens (median cut + k-means) */
const REFS = [
  { id: 'iridescencia', cat: 'fenomenos', file: 'iridescencia.jpg', title: 'Iridescência',
    cap: 'Mudança de cores em uma superfície, Iridescência',
    read: 'A cor muda conforme o ângulo de quem olha: <b>uma pessoa, muitas percepções</b>. Serve como acabamento holográfico ou gradiente vivo.',
    pal: [['#384c37',.23],['#476b4f',.213],['#7d977d',.151],['#4b8875',.145],['#888f44',.096],['#7ab8bf',.072],['#a8ca22',.052],['#1ed549',.04]] },
  { id: 'refracao', cat: 'fenomenos', file: 'refracao.jpg', title: 'Refração da luz',
    cap: 'Fenômeno da refração da luz ..',
    read: 'A luz branca atravessa o prisma e mostra o espectro. O processo terapêutico <b>revela nuances que já estavam lá</b>.',
    pal: [['#5e4a31',.183],['#443c2d',.176],['#a78450',.166],['#f6e9cc',.159],['#342d1f',.131],['#766448',.103],['#d0b884',.066],['#44739e',.017]] },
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
  { id: 'bussola', cat: 'objetos', file: 'bussola.jpg', title: 'Bússola', cap: '',
    read: 'Orientação sem imposição: a pessoa escolhe o caminho. <b>Latão e tons quentes</b>.',
    pal: [['#fddcae',.354],['#f9c786',.16],['#dd9549',.11],['#97411d',.094],['#c16930',.087],['#fcd49e',.087],['#e8ad65',.056],['#5d2814',.052]] },
  { id: 'espelho', cat: 'objetos', file: 'espelho.jpg', title: 'Espelho', cap: 'Espelho como objeto ..',
    read: 'Reflexo, ver-se através do outro. Na ACP o terapeuta <b>reflete sentimentos</b> como um espelho.',
    pal: [['#72716f',.239],['#5e5c5b',.171],['#494645',.159],['#81807f',.143],['#383824',.107],['#6f502b',.081],['#191f0f',.074],['#c0bdb7',.025]] },

  { id: 'strelitzia', cat: 'natureza', file: 'strelitzia.jpg', title: 'Estrelítzia (ave-do-paraíso)', cap: 'Strelitizia reginae',
    read: 'Formas que se abrem em direções inesperadas. <b>Acento laranja vibrante</b> sobre verdes profundos.',
    pal: [['#193a16',.242],['#384833',.198],['#061a09',.182],['#f99a0e',.103],['#576858',.102],['#898e8e',.089],['#d9ab91',.051],['#9b522b',.033]] },
  { id: 'vitoria', cat: 'natureza', file: 'vitoria-regia.jpg', title: 'Vitória-régia', cap: 'Vitória regia',
    read: 'Círculo que sustenta, borda que acolhe, <b>textura radial</b>. É leve e ainda assim aguenta peso.',
    pal: [['#a2b02a',.204],['#0d4210',.181],['#010501',.156],['#86911a',.153],['#b9c458',.115],['#062907',.094],['#5b5a12',.05],['#d8e09f',.047]] },
  { id: 'raizes', cat: 'natureza', file: 'raizes.jpg', title: 'Raízes', cap: 'Raízes da árvore',
    read: 'O que está por baixo: história, conexões que não se veem. <b>Linhas orgânicas</b> que se cruzam.',
    pal: [['#180f05',.199],['#363012',.192],['#8e6d5a',.131],['#674938',.129],['#b2977c',.128],['#d0bbb1',.086],['#516a15',.071],['#889636',.064]] },
  { id: 'tronco', cat: 'natureza', file: 'aneis-tronco.jpg', title: 'Anéis do tronco', cap: 'Estrutura da árvore',
    read: 'O tempo marcado no corpo, e nenhum anel é igual a outro. <b>Padrão de linhas</b> excelente para fundos e texturas.',
    pal: [['#9a664c',.158],['#a47155',.157],['#8f5c44',.142],['#af7d5f',.134],['#744331',.133],['#82503b',.129],['#bb8b6d',.08],['#613426',.067]] },

  { id: 'bicho', cat: 'obras', file: 'obra-bicho.jpg', title: 'Bicho', cap: '',
    author: 'Lygia Clark · década de 1960',
    ficha: 'Escultura em alumínio com dobradiças. Série <i>Bichos</i>; o título específico desta peça não foi identificado.',
    read: 'Muda de forma quando alguém a manipula. <b>A obra só se completa na relação</b>.',
    pal: [['#c3c2bc',.279],['#d5d3cd',.274],['#fcf9f2',.113],['#a8a69a',.094],['#edebe2',.068],['#89877a',.063],['#5b5a50',.056],['#2a2721',.053]] },
  { id: 'hepworth', cat: 'obras', file: 'obra-circulo-dividido.jpg', title: 'Two Forms (Divided Circle)', cap: '',
    author: 'Barbara Hepworth · 1969',
    ficha: 'Bronze. Duas formas que, separadas, constituem partes de um círculo. Os vazios e o espaço entre as peças são tão importantes quanto a própria matéria.',
    read: 'Duas metades que se olham, com <b>vazios que deixam o mundo atravessar</b>.',
    pal: [['#52592c',.174],['#c7cde6',.161],['#6e723e',.137],['#8f9647',.133],['#ab9d8f',.121],['#2e312d',.111],['#d7c2a1',.089],['#141417',.074]] },
  { id: 'sonho', cat: 'obras', file: 'obra-o-sonho.jpg', title: 'O Sonho (Le Rêve)', cap: '',
    author: 'Pablo Picasso · 1932',
    ficha: 'Óleo sobre tela.',
    read: 'Interioridade, devaneio, curvas. Cores intensas (vermelho, verde, amarelo) como <b>contraponto aos terrosos</b>.',
    pal: [['#bbb997',.286],['#c7caba',.179],['#20120a',.15],['#ab1f0c',.122],['#274834',.109],['#5e1911',.072],['#cab340',.051],['#82775d',.031]] },

  /* Musgo e Ouro (as cores da logo) entram de propósito na paleta das referências IA */
  { id: 'ia-aplicacoes', cat: 'ia', file: 'ia-aplicacoes.jpg', title: 'Aplicações da marca', cap: '',
    author: 'Gerada por IA',
    ficha: 'Musgo #34533F e Ouro #D8AD59, as cores da logo, foram somados à paleta extraída desta imagem.',
    read: 'Papel creme, sálvia e <b>dourado em hot stamping</b>; laminação fosca e verniz localizado. Clima sereno e acolhedor.',
    pal: [['#ebdbcc',.253],['#d5bea7',.144],['#6d5939',.112],['#9d8360',.082],['#34533f',.08],['#d8ad59',.08],['#e3cfbc',.172],['#3d2e17',.032]] },
  { id: 'ia-cartao', cat: 'ia', file: 'ia-cartao.jpg', title: 'Cartão de visita', cap: '',
    author: 'Gerada por IA',
    ficha: 'Musgo #34533F e Ouro #D8AD59, as cores da logo, foram somados à paleta extraída desta imagem.',
    read: 'Frente creme e verso <b>verde-oliva profundo</b> com linhas douradas: a dupla escuro + ouro aplicada no cartão.',
    pal: [['#f0dcc3',.228],['#3f3a16',.259],['#ae8f6b',.136],['#5a4d29',.064],['#34533f',.08],['#d8ad59',.08],['#dec09f',.09],['#c7a782',.086]] },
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

const BASE_PALETTE = [
  /* todas as cores abaixo são bolinhas dos cards de referência */
  { name: 'Cerâmica', hex: '#EFEDE9', src: 'Forma orgânica em cerâmica' },
  { name: 'Areia de luz', hex: '#D5BDA4', src: 'Sombra e luz ambiente' },
  { name: 'Madeira', hex: '#9A664C', src: 'Anéis do tronco' },
  { name: 'Latão / Terracota', hex: '#97411D', src: 'Bússola' },
  { name: 'Laranja estrelítzia', hex: '#F99A0E', src: 'Estrelítzia' },
  { name: 'Verde iridescente', hex: '#4B8875', src: 'Iridescência' },
  { name: 'Musgo da iridescência', hex: '#384C37', src: 'Iridescência' },
  { name: 'Grafite da sombra', hex: '#484845', src: 'Sombra e luz ambiente' },
];

/* paleta escolhida para a marca */
const BRAND_PAL = { fundo: '#EBE3D7', texto: '#1F1C18', cor1: '#34533F', cor2: '#D8AD59' };
const BRAND = [
  { k: 'cor2', name: 'Ouro', valor: 'Luz', use: 'Pessoa 2 na logo · a luz para onde o traço se projeta' },
  { k: 'cor1', name: 'Musgo', valor: 'Integridade', use: 'Pessoa 1 na logo · início do degradê' },
  { k: 'fundo', name: 'Bege', valor: 'Humanidade', use: 'Fundo das peças' },
  { k: 'texto', name: 'Preto', valor: 'Compreensão', use: 'Texto · bom contraste e legibilidade' },
];

const ROLES = [
  ['fundo', 'Fundo', 'base das peças'],
  ['texto', 'Texto', 'nome e textos'],
  ['cor1', 'Cor 1', 'pessoa 1 · início do degradê'],
  ['cor2', 'Cor 2', 'pessoa 2 · fim do degradê'],
];

/* opções de cor para cada papel (Ouro e Musgo sempre presentes) */
const OPTION_GROUPS = [
  { name: 'Paleta escolhida', items: [['Ouro', '#D8AD59'], ['Musgo', '#34533F'], ['Bege', '#EBE3D7'], ['Preto', '#1F1C18']] },
  { name: 'Site', items: [['Papel', '#F4EEE5'], ['Card', '#FBF8F3'], ['Papel 2', '#EBE3D7'], ['Tinta', '#1F1C18'],
    ['Tinta 2', '#4A443D'], ['Verde iridescente', '#4CA26E'], ['Terracota', '#9C4D23'], ['Madeira', '#9E6B50']] },
  { name: 'Referências IA', items: [['Creme', '#F0DCC3'], ['Linho', '#EBDBCC'], ['Areia', '#D5BEA7'], ['Caramelo', '#AE8F6B'],
    ['Oliva claro', '#9D8360'], ['Oliva', '#6D5939'], ['Oliva escuro', '#5A4D29'], ['Verde-oliva', '#3F3A16']] },
  { name: 'Referências', items: BASE_PALETTE.map((p) => [p.name, p.hex]) },
];

/* ---------- Rascunho local (localStorage) ---------- */

const state = (() => {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; }
})();
state.mode = ['degrade', 'negativo', 'mono'].includes(state.mode) ? state.mode : 'degrade';
state.role = state.role || 'cor1';
state.op = state.op === 'op1' ? 'op1' : 'op2';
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
const groupKeys = ['fenomenos', 'objetos', 'natureza', 'obras', 'ia'];

const cardHTML = (r, i) => `
  <article class="card reveal" data-cat="${r.cat}" data-i="${i}">
    <div class="card__img">
      <img src="${IMG + r.file}" alt="${r.title}" loading="lazy">
    </div>
    <div class="card__body">
      ${r.author ? `<span class="mono">${r.author}</span>` : ''}
      <h3>${r.title}</h3>
      ${r.cap ? `<p class="card__cap">“${r.cap}”</p>` : ''}
      ${r.ficha ? `<p class="card__ficha">${r.ficha}</p>` : ''}
      <p class="card__read">${r.read}</p>
      <div class="swatches">${swatchesHTML(r.pal)}</div>
    </div>
  </article>`;

gallery.innerHTML = groupKeys.map((k, gi) => {
  const items = REFS.map((r, i) => [r, i]).filter(([r]) => r.cat === k);
  return `
    <section class="gal-group" data-group="${k}">
      <header class="gal-group__head reveal">
        <span class="gal-group__n">${String(gi + 1).padStart(2, '0')}</span>
        <div><h3>${CATS[k].name}</h3><p>${CATS[k].desc}</p></div>
        <span class="mono">${items.length} ${items.length > 1 ? 'imagens' : 'imagem'}</span>
      </header>
      <div class="gallery">${items.map(([r, i]) => cardHTML(r, i)).join('')}</div>
    </section>`;
}).join('');

// contadores dos filtros
$$('#filters button').forEach((b) => {
  const f = b.dataset.filter;
  $('sup', b).textContent = f === 'all' ? REFS.length : REFS.filter((r) => r.cat === f).length;
});

let visible = REFS.map((_, i) => i);
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  $$('#filters button').forEach((x) => x.classList.toggle('is-active', x === b));
  const f = b.dataset.filter;
  $$('.gal-group').forEach((g) => {
    const show = f === 'all' || g.dataset.group === f;
    g.hidden = !show;
    if (show) $$('.reveal', g).forEach((el) => el.classList.add('is-in'));
  });
  visible = REFS.map((r, i) => [r, i]).filter(([r]) => f === 'all' || r.cat === f).map(([, i]) => i);
});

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
   Logo: as duas propostas do SVG (camadas nomeadas)
   ========================================================== */

const LOGO_DEF = {
  op1: {
    ids: { traco: 'experiencia-conexão-iniciais-inclinado', p1: 'pessoa1-inclinado', p2: 'pessoa-2-inclinado' },
    view: [1204, 187, 953, 745],
    gA: { x1: 1233.7, y1: 559.6, x2: 2126.3, y2: 559.6 },
    c1: [1375.7, 495.1], c2: [2034.2, 511.5],
    marks: { traco: [1713, 232], p1: [1375.7, 495.1], p2: [2034.2, 511.5] },
  },
  op2: {
    ids: { traco: 'experiencia-conexão-iniciais', p1: 'pessoa1', p2: 'pessoa2' },
    view: [36, 72, 966, 894],
    gA: { x1: 23.1, y1: 409.9, x2: 1134.9, y2: 409.9, t: 'translate(-135.7 652.3) rotate(-42.1)' },
    c1: [233.7, 762.7], c2: [855.9, 227.9],
    marks: { traco: [374, 175], p1: [233.7, 762.7], p2: [855.9, 227.9] },
  },
};

const LAYERS = [
  ['traco', 'Traço · experiência e conexão', 'Um único traço orgânico, feito à mão, que desenha as iniciais NF e liga as duas pessoas. A ponta se projeta em direção à luz e retorna para o musgo.'],
  ['p1', 'Pessoa 1 · musgo', 'Círculo maior, envolvido por um anel aberto. Musgo: integridade.'],
  ['p2', 'Pessoa 2 · ouro', 'Círculo menor, também com anel aberto. Ouro: a luz.'],
];

let LOGO = null;

function loadLogo() {
  // o SVG vem de js/logo.js, assim a página abre até direto do arquivo (sem servidor)
  if (typeof LOGO_SVG !== 'string') throw new Error('logo indisponível');
  const doc = new DOMParser().parseFromString(LOGO_SVG, 'image/svg+xml');
  const ser = new XMLSerializer();
  const out = {};
  Object.entries(LOGO_DEF).forEach(([op, d]) => {
    out[op] = {};
    Object.entries(d.ids).forEach(([k, id]) => {
      const el = doc.getElementById(id);
      if (!el) throw new Error(`camada ${id} não encontrada`);
      const c = el.cloneNode(true);
      [c, ...c.querySelectorAll('*')].forEach((n) => ['class', 'id', 'data-name'].forEach((a) => n.removeAttribute(a)));
      out[op][k] = ser.serializeToString(c);
    });
  });
  LOGO = out;
}

let uidN = 0;
/* Pinta a logo como no SVG: traço em degradê Cor 1 → Cor 2 (parada em 40%),
   pessoa 1 na Cor 1 e pessoa 2 na Cor 2. A barra de degradê do arquivo é só amostra e não entra. */
function logoSVG(op, c, o = {}) {
  if (!LOGO) return '';
  const d = LOGO_DEF[op];
  const L = LOGO[op];
  const mode = o.mode || 'degrade';
  const u = 'lg' + (++uidN);
  const a = mode === 'negativo' ? c.fundo : c.cor1;
  const b = c.cor2;
  const f = mode === 'mono'
    ? { traco: c.cor1, p1: c.cor1, p2: c.cor1 }
    : { traco: `url(#${u}a)`, p1: a, p2: b };
  const grad = (id, g, stops) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}"${g.t ? ` gradientTransform="${g.t}"` : ''}>${
    stops.map(([s, col]) => `<stop offset="${s}" stop-color="${col}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>${grad(u + 'a', d.gA, [[0, a], [0.4, mix(a, b, 0.035)], [1, b]])}</defs>`;
  const layers = ['traco', 'p1', 'p2'];
  const body = layers.map((k) => `<g fill="${f[k]}"${o.focus && o.focus !== k ? ' opacity=".12"' : ''}>${L[k]}</g>`).join('');
  const vb = d.view.join(' ');
  return `<svg class="logo--${op}" viewBox="${vb}" role="img" aria-label="${esc(o.label || `Logo ${op.toUpperCase()}`)}">${defs}${body}${o.diagram ? diagramOverlay(op, c, o.focus) : ''}</svg>`;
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

/* ---------- Seção 08: diagramas das propostas (sempre nas cores originais da logo) ---------- */

function renderLogoSection() {
  $$('[data-logo-hero]').forEach((el) => {
    const op = el.dataset.logoHero;
    el.innerHTML = `
      ${logoSVG(op, BRAND_PAL, { diagram: true, label: `Proposta ${op === 'op1' ? '1' : '2'}, diagrama das camadas` })}
      <div class="op__axis"><i class="op__axis-line op__axis-line--${op}"></i>Eixo entre os círculos (as pessoas): <b>${op === 'op1' ? 'horizontal' : 'vertical'}</b></div>`;
  });
  $$('[data-logo-layers]').forEach((el) => {
    const op = el.dataset.logoLayers;
    const d = LOGO_DEF[op];
    el.innerHTML = LAYERS.map(([k, name, text], i) => `
      <figure class="layer">
        <div class="layer__img">${logoSVG(op, BRAND_PAL, { focus: k, diagram: true, label: name })}</div>
        <figcaption>
          <span class="layer__n">${i + 1}</span>
          <b>${name}</b>
          <code>#${esc(d.ids[k])}</code>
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
      ${BRAND.map((c) => {
        const hex = BRAND_PAL[c.k];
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
    <div class="chosen__foot">
      <span class="ratio ratio--ok">Preto sobre bege ${cr.toFixed(1)}:1 · ${cr >= 7 ? 'AAA' : 'AA'}</span>
      <button class="chip" id="chosenCopy">Copiar paleta (HEX)</button>
    </div>`;
  $('#chosenCopy').addEventListener('click', () =>
    copy(BRAND.map((c) => `${c.name} ${BRAND_PAL[c.k]}`).join(' · '), 'a paleta'));
}

function fullLogoHTML(p, mode = 'degrade') {
  const bg = mode === 'negativo' ? p.cor1 : p.fundo;
  const ink = mode === 'negativo' ? p.fundo : p.texto;
  return `
    <div class="lockup" data-style="background:${bg};color:${ink}">
      ${logoSVG(state.op, p, { mode, label: `Logo ${state.op === 'op1' ? 'OP 1' : 'OP 2'}` })}
      <div class="bp-name">
        <b>Natalia <em data-style="color:${mode === 'mono' ? ink : p.cor2}">Ferreira</em></b>
        <span>Psicóloga · Psicoterapeuta (ACP)</span>
      </div>
    </div>`;
}

function renderFullLogo() {
  $$('.seg--op button').forEach((b) => b.classList.toggle('is-active', b.dataset.op === state.op));
  $('#fullLogo').innerHTML = LOGO ? fullLogoHTML(BRAND_PAL) : '<p class="muted">Carregando a logo…</p>';
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('.seg--op [data-op]');
  if (!b) return;
  state.op = b.dataset.op;
  save();
  renderFullLogo();
  renderStage();
});

/* ==========================================================
   Seção 06: paleta escolhida (cliente e designer)
   ========================================================== */

const currentPal = () => pick4(state.draft && ROLES.every(([k]) => /^#[0-9A-F]{6}$/i.test(state.draft[k] || '')) ? state.draft : BRAND_PAL);

function setDraft(p) {
  state.draft = samePal(p, BRAND_PAL) ? null : pick4(p);
  save();
  renderBrand();
}

const optionGroups = () => OPTION_GROUPS;

function renderBrand() {
  const p = currentPal();
  const role = ROLES.find(([k]) => k === state.role) ? state.role : 'cor1';

  // status
  $('#bpStatus').textContent = samePal(p, BRAND_PAL) ? 'Paleta escolhida' : 'Alterada · guardada neste navegador';
  $('#bpReset').disabled = samePal(p, BRAND_PAL);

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
      </div>`).join('')}
    <label class="bp-custom">
      <input type="color" id="bpCustom" value="${p[role].toLowerCase()}" aria-label="Outra cor para ${label}">
      <span>Outra cor para <b>${label}</b></span>
    </label>`;

  renderStage(p);
}

function renderStage(p = currentPal()) {
  const mode = state.mode;
  $$('#bpMode button').forEach((b) => b.classList.toggle('is-active', b.dataset.mode === mode));
  $$('.seg--op button').forEach((b) => b.classList.toggle('is-active', b.dataset.op === state.op));
  const bg = mode === 'negativo' ? p.cor1 : p.fundo;
  const ink = mode === 'negativo' ? p.fundo : p.texto;
  $('#bpStage').innerHTML = LOGO ? fullLogoHTML(p, mode) : '<p class="muted">Carregando a logo…</p>';

  const grade = (v) => (v >= 7 ? 'AAA' : v >= 4.5 ? 'AA' : v >= 3 ? 'AA grande' : 'baixo');
  const cls = (v) => (v >= 4.5 ? 'ok' : v >= 3 ? 'mid' : 'low');
  const r = [['Texto', contrast(ink, bg)], ['Cor 1', contrast(mode === 'negativo' ? p.fundo : p.cor1, bg)], ['Cor 2', contrast(p.cor2, bg)]];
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
$('#bpOpts').addEventListener('change', (e) => {
  if (e.target.id === 'bpCustom') setDraft({ ...currentPal(), [state.role]: e.target.value.toUpperCase() });
});

$('#bpMode').addEventListener('click', (e) => {
  const b = e.target.closest('[data-mode]');
  if (!b) return;
  state.mode = b.dataset.mode;
  save();
  renderStage();
});

$('#bpSwap').addEventListener('click', () => {
  const p = currentPal();
  setDraft({ ...p, cor1: p.cor2, cor2: p.cor1 });
});
$('#bpReset').addEventListener('click', () => { setDraft(BRAND_PAL); toast('Voltou à paleta escolhida'); });

$('#palCopy').addEventListener('click', () => {
  const p = currentPal();
  const txt = ROLES.map(([k, label]) => `${label}: ${p[k]}`).join(' · ');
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
    renderStage(); renderFullLogo(); renderLogoSection();
  } catch (err) {
    $$('[data-logo-hero], #bpStage, #fullLogo').forEach((el) => { el.innerHTML = `<p class="muted">Não foi possível carregar a logo (${esc(err.message)}).</p>`; });
  }
}
init();
