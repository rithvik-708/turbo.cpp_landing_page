/* Turbo.cpp page runtime: the interactive behavior of the original static page, unchanged.
   Colors come from lib/theme.ts so Canvas/SVG drawing follows the visual identity. */
import { THEME } from './theme';

export function initTurbo() {
  if (typeof window === 'undefined' || window.__turboInit) return;
  window.__turboInit = true;


/* ============================================================
   Utilities
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMobile = () => innerWidth < 768;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function h(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function onVisible(el, cb, margin = '0px') {
  if (!('IntersectionObserver' in window)) { cb(true); return; }
  new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting)), { rootMargin: margin }).observe(el);
}
const sleep = ms => new Promise(r => setTimeout(r, RM ? Math.min(ms, 30) : ms));
const C = THEME;

/* ============================================================
   Navigation
   ============================================================ */
const nav = $('#nav');
const navLinks = $('#navLinks');
const menuBtn = $('#menuBtn');
const setScrolled = () => nav.classList.toggle('scrolled', scrollY > 10);
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'CLOSE' : 'MENU';
});
$$('a', navLinks).forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = 'MENU';
}));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('open')) { menuBtn.click(); menuBtn.focus(); } });
const sectionIds = ['overview','why','architecture','demo','performance','models','benchmarks','docs'];
const linkFor = {}; $$('a', navLinks).forEach(a => linkFor[a.getAttribute('href').slice(1)] = a);
let navTick = false;
function updateActive() {
  navTick = false; setScrolled();
  const y = innerHeight * 0.35; let cur = null;
  for (const id of sectionIds) { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top <= y) cur = id; }
  for (const id in linkFor) {
    const on = id === cur; linkFor[id].classList.toggle('active', on);
    on ? linkFor[id].setAttribute('aria-current', 'location') : linkFor[id].removeAttribute('aria-current');
  }
}
addEventListener('scroll', () => { if (!navTick) { navTick = true; requestAnimationFrame(updateActive); } }, { passive: true });
updateActive();

/* ============================================================
   Layered text reveals
   ============================================================ */
$$('.split').forEach(el => {
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const w = h('span', 'w'); const i = h('span'); i.textContent = part; w.appendChild(i); frag.appendChild(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el);
  $$('.w>span', el).forEach((s, i) => s.style.transitionDelay = (i * 0.045) + 's');
});
if (RM || !('IntersectionObserver' in window)) $$('.rv,.split').forEach(e => e.classList.add('in'));
else {
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv,.split').forEach(e => rio.observe(e));
}

/* ============================================================
   Hover effects: magnetic CTAs, spotlight borders, tilt
   ============================================================ */
if (FINE && !RM) {
  $$('.magnetic').forEach(b => {
    b.style.transition = 'transform .3s cubic-bezier(.2,.7,.2,1), border-color .2s, background .2s';
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px');
      b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px');
    });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
  });
  $$('.tilt').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(1000px) rotateX(${(-y * 2.5).toFixed(2)}deg) rotateY(${(x * 2.5).toFixed(2)}deg)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });
}
$$('.spot').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect(); c.style.setProperty('--px', (e.clientX - r.left) + 'px'); c.style.setProperty('--py', (e.clientY - r.top) + 'px');
}));

/* ============================================================
   Copy to clipboard
   ============================================================ */
async function copyText(text, btn) {
  try { await navigator.clipboard.writeText(text); }
  catch { const ta = h('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch {} ta.remove(); }
  if (btn) { const t = btn.textContent; btn.textContent = 'copied'; btn.classList.add('done'); setTimeout(() => { btn.textContent = t; btn.classList.remove('done'); }, 1400); }
}
document.addEventListener('click', e => { const b = e.target.closest('.copy'); if (b) copyText(b.dataset.copy, b); });

/* ============================================================
   HERO — pipeline visualization + boot sequence
   ============================================================ */
const STAGES = [
  { t: 'GGUF Model', s: '*.gguf · GGUF v2 / v3', m: 'loader/gguf_loader', d: 'One file holds a header, typed key-value metadata (architecture, hyper-parameters, vocabulary, chat template), a tensor directory and aligned weight data.' },
  { t: 'Memory Mapping', s: 'MmapFile · mmap / MapViewOfFile', m: 'loader/mmap_file.hpp', d: 'The file is mapped read-only into the address space. Pages fault in on first touch, and the weights are never copied into a separate heap buffer.' },
  { t: 'Tensor Runtime', s: 'Storage · strided Tensor views', m: 'tensor/tensor.hpp', d: 'Every weight becomes a Tensor view (shape, strides, offset, dtype) over the mapping. Reshape, transpose, slice and broadcast only change metadata.' },
  { t: 'Optimized Kernels', s: 'AVX2 · FMA · F16C · OpenMP', m: 'tensor/quant_math.hpp', d: 'Row-wise GEMM/GEMV over FP32, FP16, Q8_0, Q4_0, Q4_K and Q6_K weights. Each format has a scalar reference kernel and an AVX2 kernel, parallelized over row chunks.' },
  { t: 'Transformer Layers', s: 'RMSNorm · GQA · RoPE · SwiGLU', m: 'nn/transformer_block', d: 'block_count pre-norm decoder blocks: RMSNorm → grouped-query attention with rotary embeddings → residual add → RMSNorm → SwiGLU → residual add.' },
  { t: 'KV Cache', s: '[ctx, n_kv_head, head_dim] · fp32', m: 'core/kv_cache', d: 'The keys and values of every processed position are appended per layer, so each decode step computes only the newest token.' },
  { t: 'Generated Tokens', s: 'Sampler → UTF-8 stream', m: 'core/sampler · core/generate', d: 'Logits for the last position go through repetition penalty and then greedy or temperature → top-k → top-p sampling. Tokens stream out through a UTF-8-safe decoder.' },
];
const pipeBody = $('#pipeBody'), pipeDesc = $('#pipeDesc'), pipeCanvas = $('#pipeCanvas');
const stageEls = STAGES.map((s, i) => {
  const b = h('button', 'stage' + (RM ? ' on' : ' pre'));
  b.type = 'button';
  b.innerHTML = `<span class="n">0${i + 1}</span><span class="t">${s.t}<small>${s.s}</small></span><span class="led" aria-hidden="true"></span>`;
  b.setAttribute('aria-describedby', 'pipeDesc');
  const show = () => { hot = i; stageEls.forEach((x, j) => x.classList.toggle('hot', j === i)); pipeDesc.innerHTML = `<b>${s.t}</b>${s.d} <code>${s.m}</code>`; };
  b.addEventListener('mouseenter', show); b.addEventListener('focus', show); b.addEventListener('click', show);
  pipeBody.appendChild(b);
  return b;
});
let hot = -1;
$('#pipe').addEventListener('mouseleave', () => { if (document.activeElement && stageEls.includes(document.activeElement)) return; hot = -1; stageEls.forEach(x => x.classList.remove('hot')); });

// geometry
let pts = [], segLen = [], totalLen = 0, stageD = [], cw = 0, ch = 0, centers = [];
const pctx = pipeCanvas.getContext('2d');
function measurePipe() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  cw = pipeBody.clientWidth; ch = pipeBody.clientHeight;
  pipeCanvas.width = cw * dpr; pipeCanvas.height = ch * dpr; pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  pts = []; centers = []; stageD = [];
  stageEls.forEach(el => {
    const x = el.offsetLeft + el.offsetWidth / 2, top = el.offsetTop, bot = el.offsetTop + el.offsetHeight;
    pts.push([x, top + 4], [x, bot - 4]);
    centers.push([x, (top + bot) / 2]);
  });
  segLen = []; totalLen = 0;
  for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segLen.push(l); totalLen += l; }
  let acc = 0; for (let i = 0; i < pts.length - 1; i++) { if (i % 2 === 0) stageD.push(acc); acc += segLen[i]; }
  if (RM) drawPipe(0);
}
function pointAt(d) {
  for (let i = 0; i < segLen.length; i++) {
    if (d <= segLen[i]) { const t = d / segLen[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t, i]; }
    d -= segLen[i];
  }
  const p = pts[pts.length - 1]; return [p[0], p[1], segLen.length - 1];
}
const particles = [];
function seedParticles() {
  particles.length = 0;
  const n = isMobile() ? 12 : 26;
  for (let i = 0; i < n; i++) particles.push({ d: Math.random() * totalLen, v: 38 + Math.random() * 46, s: Math.random() < .25 ? 3 : 2, c: Math.random() < .3 ? C.accent2 : C.accent });
}
const ledUntil = STAGES.map(() => 0);
function drawPipe(dt) {
  pctx.clearRect(0, 0, cw, ch);
  // base path (connector segments only: odd segments link bottom of stage i → top of stage i+1)
  pctx.lineWidth = 1;
  for (let i = 1; i < pts.length - 1; i += 2) {
    const a = pts[i], b = pts[i + 1], my = (a[1] + b[1]) / 2;
    pctx.strokeStyle = (hot >= 0 && (i + 1) / 2 === hot) ? C.pathHot : C.pathIdle;
    pctx.beginPath(); pctx.moveTo(a[0], a[1]); pctx.lineTo(a[0], my); pctx.lineTo(b[0], my); pctx.lineTo(b[0], b[1]); pctx.stroke();
  }
  if (RM) return;
  const now = performance.now();
  for (const p of particles) {
    const prev = p.d;
    p.d += p.v * dt * (hot >= 0 ? 1.5 : 1);
    if (p.d > totalLen) p.d -= totalLen;
    for (let k = 0; k < stageD.length; k++) if (prev < stageD[k] && p.d >= stageD[k]) ledUntil[k] = now + 260;
    const [x, y, seg] = pointAt(p.d);
    if (seg % 2 === 0) continue; // inside a stage box: hidden ("processing")
    const a = pts[seg], b = pts[seg + 1], my = (a[1] + b[1]) / 2;
    // follow the orthogonal elbow
    const t = (p.d - stageDOf(seg)) / segLen[seg];
    let px, py;
    const l1 = Math.abs(my - a[1]), l2 = Math.abs(b[0] - a[0]), l3 = Math.abs(b[1] - my), L = l1 + l2 + l3, q = t * L;
    if (q < l1) { px = a[0]; py = a[1] + q; } else if (q < l1 + l2) { px = a[0] + Math.sign(b[0] - a[0]) * (q - l1); py = my; } else { px = b[0]; py = my + (q - l1 - l2); }
    pctx.fillStyle = p.c; pctx.globalAlpha = .9;
    pctx.fillRect(px - p.s / 2, py - p.s / 2, p.s, p.s);
    pctx.globalAlpha = .18; pctx.fillRect(px - p.s * 2, py - p.s * 2, p.s * 4, p.s * 4);
    pctx.globalAlpha = 1;
  }
  stageEls.forEach((el, k) => { const on = now < ledUntil[k] || k === hot; if (el._on !== on) { el._on = on; el.classList.toggle('on', on); } });
}
function stageDOf(seg) { let acc = 0; for (let i = 0; i < seg; i++) acc += segLen[i]; return acc; }
let pipeRun = false, pipeLast = 0;
function pipeLoop(t) { if (!pipeRun) return; const dt = Math.min(.05, (t - pipeLast) / 1000 || 0); pipeLast = t; drawPipe(dt); requestAnimationFrame(pipeLoop); }
// cursor-reactive nodes
if (FINE && !RM) {
  $('#pipe').addEventListener('pointermove', e => {
    const r = pipeBody.getBoundingClientRect(); const mx = e.clientX - r.left, my = e.clientY - r.top;
    stageEls.forEach((el, i) => {
      const [cx, cy] = centers[i] || [0, 0]; const dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy), f = Math.max(0, 1 - d / 260);
      el.style.setProperty('--tx', (dx * .035 * f).toFixed(1) + 'px'); el.style.setProperty('--ty', (dy * .05 * f).toFixed(1) + 'px');
    });
  });
  $('#pipe').addEventListener('pointerleave', () => stageEls.forEach(el => { el.style.setProperty('--tx', '0px'); el.style.setProperty('--ty', '0px'); }));
}
// boot
const bootEl = $('#boot');
const BOOT = [
  ['ok', 'conceptual boot'], ['map', 'MmapFile        model.gguf → read-only mapping'], ['parse', 'GGUFLoader      header · KV metadata · tensor directory'],
  ['bind', 'get_tensor()    views bound to mapped weights'], ['ready', 'runtime ready   waiting for a prompt'],
];
async function boot() {
  measurePipe(); seedParticles();
  if (RM) { bootEl.innerHTML = BOOT.map(b => `<span class="ok">[${b[0]}]</span> ${esc(b[1])}`).join('<br>'); return; }
  stageEls.forEach((el, i) => setTimeout(() => el.classList.remove('pre'), 180 + i * 110));
  let html = '';
  for (const [tag, line] of BOOT) {
    const head = `<span class="ok">[${tag}]</span> `;
    for (let i = 1; i <= line.length; i += 3) { bootEl.innerHTML = html + head + esc(line.slice(0, i)) + '<span class="cursor"></span>'; await sleep(12); }
    html += head + esc(line) + '<br>'; bootEl.innerHTML = html + '<span class="cursor"></span>'; await sleep(140);
  }
}
if ('ResizeObserver' in window) new ResizeObserver(() => { measurePipe(); }).observe(pipeBody); else addEventListener('resize', measurePipe);
onVisible($('#pipe'), v => { if (RM) { drawPipe(0); return; } pipeRun = v; if (v) { pipeLast = performance.now(); requestAnimationFrame(pipeLoop); } });
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(boot);

/* ============================================================
   L1 — Tensor views
   ============================================================ */
const TV = {
  base:    { shape: [4, 6], strides: [6, 1], off: 0, label: 'x', contig: true, note: 'A contiguous, row-major view over the whole Storage.' },
  t:       { shape: [6, 4], strides: [1, 6], off: 0, label: 'x.transpose(0,1)', contig: false, note: 'Shape and strides swap: same Storage, no copy. The view is no longer contiguous, so contiguous() would copy it via the strided walker.' },
  slice:   { shape: [2, 6], strides: [6, 1], off: 6, label: 'x.slice(0,1,3)', contig: true, note: 'Rows 1 and 2. The offset advances by 1 × stride[0] = 6 elements, and nothing is copied.' },
  reshape: { shape: [3, 8], strides: [8, 1], off: 0, label: 'x.reshape({3,8})', contig: true, note: 'The input is contiguous, so reshape only rewrites shape and strides.' },
};
const tvGrid = $('#tvGrid'), tvMem = $('#tvMem'), tvInfo = $('#tvInfo');
const memCells = [];
for (let i = 0; i < 24; i++) { const c = h('i'); c.textContent = i; tvMem.appendChild(c); memCells.push(c); }
function renderTV(key) {
  const v = TV[key]; tvGrid.innerHTML = '';
  tvGrid.style.gridTemplateColumns = `repeat(${v.shape[1]}, auto)`;
  const inView = new Set();
  for (let r = 0; r < v.shape[0]; r++) for (let c = 0; c < v.shape[1]; c++) {
    const idx = v.off + r * v.strides[0] + c * v.strides[1]; inView.add(idx);
    const cell = h('div', 'cell'); cell.textContent = idx; cell.title = `[${r},${c}] → storage[${idx}]`;
    cell.addEventListener('mouseenter', () => { cell.classList.add('x'); memCells[idx].classList.add('x'); tvInfo.querySelector('[data-k=el]').textContent = `[${r},${c}] → ${v.off} + ${r}·${v.strides[0]} + ${c}·${v.strides[1]} = ${idx}`; });
    cell.addEventListener('mouseleave', () => { cell.classList.remove('x'); memCells[idx].classList.remove('x'); });
    tvGrid.appendChild(cell);
  }
  memCells.forEach((m, i) => m.classList.toggle('in', inView.has(i)));
  tvInfo.innerHTML = `<dt>view</dt><dd>${v.label}</dd><dt>shape</dt><dd>[${v.shape}]</dd><dt>strides</dt><dd>{${v.strides}}</dd><dt>offset</dt><dd>${v.off}</dd><dt>contiguous</dt><dd>${v.contig}</dd><dt>cost</dt><dd>O(1) metadata</dd><dt>element</dt><dd data-k="el">hover a cell</dd>`;
    $('#tvCopy').textContent = v.contig ? 'no copy · contiguous' : 'no copy · non-contiguous';
  tvInfo.parentElement.querySelector('p')?.remove();
  tvInfo.parentElement.appendChild(Object.assign(h('p', 'small', esc(v.note)), { style: 'margin-top:10px' }));
}
$$('#tvOps button').forEach(b => b.addEventListener('click', () => { $$('#tvOps button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); renderTV(b.dataset.op); }));
renderTV('base');

/* ============================================================
   L1 — Row-wise GEMM
   ============================================================ */
const MM = { M: 4, K: 8, N: 6 };
const mmEl = $('#mm'), mmInfo = $('#mmInfo');
const grids = {};
function makeGrid(name, rows, cols, label, info) {
  const wrap = h('div', 'mx'); const g = h('div', 'cells'); g.style.gridTemplateColumns = `repeat(${cols}, auto)`;
  const cells = [];
  for (let r = 0; r < rows; r++) { cells.push([]); for (let c = 0; c < cols; c++) { const d = h('div', 'cell'); g.appendChild(d); cells[r].push(d); } }
  const lb = h('button', 'lbl mini', label); lb.type = 'button'; lb.style.border = '0';
  const showInfo = () => { mmInfo.innerHTML = info; };
  lb.addEventListener('click', showInfo); lb.addEventListener('focus', showInfo); g.addEventListener('mouseenter', showInfo);
  wrap.append(g, lb); grids[name] = cells; return wrap;
}
const INFO_X = `<h4>X · activations [M=4, K=8] fp32</h4><dl><dt>layout</dt><dd>row-major, strides {K, 1}</dd><dt>on entry</dt><dd>quantized once per call: Q8_0 blocks (Q8_K for K-quant weights)</dd></dl>`;
const INFO_W = `<h4>W · weight, GGML ne = [in=8, out=6]</h4><dl><dt>strides</dt><dd>{1, in}: memory is [out][in], one row per output feature</dd><dt>storage</dt><dd>external pointer into the mmap, never dequantized to the heap</dd><dt>here</dt><dd>1 cell = one 32-weight block</dd></dl>`;
const INFO_Y = `<h4>Y · output [M=4, N=6] fp32</h4><dl><dt>op</dt><dd>Y[i,j] = dot(X row i, W row j)</dd><dt>parallel</dt><dd>W rows in chunks of 16 · OpenMP schedule(dynamic)</dd></dl>`;
mmEl.append(makeGrid('X', MM.M, MM.K, 'X [4×8]', INFO_X), h('span', 'op', '·'), makeGrid('W', MM.N, MM.K, 'W [6×8] (Wᵀ)', INFO_W), h('span', 'op', '='), makeGrid('Y', MM.M, MM.N, 'Y [4×6]', INFO_Y));
function mmClear() { ['X', 'W', 'Y'].forEach(n => grids[n].flat().forEach(c => c.classList.remove('r', 'c', 'x'))); }
function mmHi(i, j, auto) {
  mmClear();
  grids.X[i].forEach(c => c.classList.add('r'));
  grids.W[j].forEach(c => c.classList.add('c'));
  grids.Y[i][j].classList.add('x');
  if (!auto) mmInfo.innerHTML = `<h4>Y[${i},${j}] = Σₖ X[${i},k] · W[${j},k]</h4>X row ${i} (blue) is dotted with W row ${j} (green). The kernel walks W row ${j} block by block, straight from the mapping: for Q8_0 it multiplies 32 int8 quants against the Q8_0-quantized activation block and scales by both fp16 scales. Every Y cell is independent, which is why rows parallelize cleanly.`;
}
grids.Y.forEach((row, i) => row.forEach((c, j) => { c.addEventListener('mouseenter', () => { mmHover = true; mmHi(i, j); }); }));
let mmHover = false, mmT = 0, mmIdx = 0, mmVis = false;
mmEl.addEventListener('mouseleave', () => { mmHover = false; });
mmInfo.innerHTML = INFO_Y;
function mmAuto() { if (!mmVis || mmHover || RM) return; mmIdx = (mmIdx + 1) % (MM.M * MM.N); mmHi(Math.floor(mmIdx / MM.N), mmIdx % MM.N, true); }
onVisible(mmEl, v => { mmVis = v; clearInterval(mmT); if (v && !RM) mmT = setInterval(mmAuto, 650); });
if (RM) mmHi(0, 0, true);

/* ============================================================
   L2 — GGUF loader
   ============================================================ */
const GG = {
  header: ['Header', 'The magic bytes <code>GGUF</code>, the version (only 2 and 3 are accepted, anything else is rejected), the tensor count and the KV count.'],
  kv: ['KV metadata', 'Typed key-value pairs: <code>general.architecture</code>, then <code>&lt;arch&gt;.block_count</code>, <code>embedding_length</code>, <code>feed_forward_length</code>, <code>attention.head_count{,_kv}</code>, <code>attention.layer_norm_rms_epsilon</code>, <code>rope.freq_base</code>, <code>rope.dimension_count</code>. Also the <code>tokenizer.ggml.*</code> vocabulary and <code>tokenizer.chat_template</code>.'],
  info: ['Tensor info', 'One entry per tensor: name, dimensions (<code>ne</code>), GGML type and offset into the data section. Types other than F32, F16, Q8_0, Q4_0, Q4_K and Q6_K throw <code>Unsupported GGUF tensor type</code>.'],
  pad: ['Alignment padding', '<code>data_offset</code> is rounded up to the file\'s alignment so that every tensor starts on an aligned address.'],
  data: ['Tensor data', '<code>get_tensor(name)</code> returns a <code>Tensor</code> whose <code>Storage</code> wraps <code>base + data_offset + offset</code>. It is a view into the mapping, not a copy.'],
};
const ggInfo = $('#ggInfo'), fbar = $('#fbar');
function ggShow(r) { $$('button', fbar).forEach(b => b.classList.toggle('sel', b.dataset.r === r)); ggInfo.innerHTML = `<h4>${GG[r][0]}</h4>${GG[r][1]}`; }
$$('button', fbar).forEach(b => { b.addEventListener('click', () => ggShow(b.dataset.r)); b.addEventListener('mouseenter', () => ggShow(b.dataset.r)); b.addEventListener('focus', () => ggShow(b.dataset.r)); });
ggShow('header');
const ggSteps = $$('#ggSteps span');
const GG_SEQ = [
  [null, 'GGUF file: a single binary on disk. Nothing has been read yet.'],
  [null, 'Memory mapping: <code>MmapFile</code> maps the whole file read-only. This reserves addresses, it does not read data.'],
  ['kv', 'Metadata parsing: the header and KV pairs are read through the mapping, and hyper-parameters come from the <code>&lt;arch&gt;.*</code> keys.'],
  ['info', 'Tensor offsets: the tensor directory gives each tensor\'s type, shape and offset. Data starts at the aligned <code>data_offset</code>.'],
  ['data', 'Tensor views: each weight is bound as a strided <code>Tensor</code> pointing into the mapped range. No weight bytes are copied.'],
];
let ggBusy = false;
$('#ggPlay').addEventListener('click', async () => {
  if (ggBusy) return; ggBusy = true;
  for (let i = 0; i < GG_SEQ.length; i++) {
    ggSteps.forEach((s, j) => s.classList.toggle('on', j <= i));
    $$('button', fbar).forEach(b => b.classList.toggle('sel', GG_SEQ[i][0] ? b.dataset.r === GG_SEQ[i][0] || (i === 2 && b.dataset.r === 'header') : i === 0));
    $('#vmapSvg').style.opacity = i === 0 ? .25 : 1;
    $('#views').style.opacity = i === 4 ? 1 : .2;
    ggInfo.innerHTML = `<h4>Step ${i + 1} / 5</h4>${GG_SEQ[i][1]}`;
    await sleep(1500);
  }
  $('#vmapSvg').style.opacity = 1; $('#views').style.opacity = 1; ggBusy = false;
});
$('#vmapSvg').style.transition = 'opacity .5s'; $('#views').style.transition = 'opacity .5s';

/* ============================================================
   L3 — Transformer block explorer
   ============================================================ */
const COMP = {
  embed: ['Input embeddings', 'Looks up one row of <code>token_embd.weight</code> per token id and dequantizes it to FP32.', 'Turns discrete token ids into vectors the network can compute with.', 'The first op of every forward pass. Its output is the hidden state <em>x</em> that flows through the residual stream.', 'nn/embedding · <code>Embedding::lookup_row</code>'],
  rms1: ['RMSNorm (attn_norm)', 'Scales <em>x</em> by 1/√(mean(x²) + ε), then by a learned per-channel weight.', 'Keeps activations in a stable range. It is cheaper than LayerNorm because it skips mean subtraction.', 'Pre-norm before attention. ε is read from <code>attention.layer_norm_rms_epsilon</code>.', 'nn/rmsnorm · <code>RMSNorm</code>'],
  qkv: ['Q · K · V projections', 'Three <code>Linear</code> layers (<code>attn_q</code>, <code>attn_k</code>, <code>attn_v</code>) project the normalized state into queries, keys and values.', 'Attention compares queries against keys and mixes values according to the result.', 'With GQA, K and V have fewer heads (<code>head_count_kv</code>) than Q.', 'nn/linear · nn/attention'],
  rope: ['RoPE: rotary positional embedding', 'Rotates pairs of dimensions in Q and K by an angle that depends on the token\'s position.', 'Encodes relative position directly in the q·k dot product, with no learned position table.', 'One precomputed cos/sin table, sized to <code>--ctx-size</code>, is shared by all layers. GGUF <code>llama</code> uses adjacent (2i, 2i+1) pairs, and <code>rope_freqs.weight</code> factors are applied when present.', 'nn/rope · <code>RoPE::apply_in_place</code>'],
  kvc: ['KV cache append', 'Writes this step\'s K and V rows at the current cache length for this layer.', 'Later tokens can attend to earlier ones without recomputing them.', 'Prefill writes many rows per call. Each decode step writes exactly one row per layer.', 'core/kv_cache · <code>KVCache</code>'],
  gqa: ['Grouped-query attention scores', 'Computes q·k / √head_dim against every cached position, with a causal mask.', 'Sharing a KV head across several query heads shrinks the KV cache and memory traffic.', 'Query head <em>h</em> reads KV head <code>h / (n_head / n_head_kv)</code>.', 'nn/attention · <code>MultiHeadAttention</code>'],
  softmax: ['Softmax', 'Turns scores into weights that sum to 1, subtracting the row maximum first.', 'Subtracting the max prevents overflow in exp(), which keeps the result numerically stable.', 'The weights then mix the value vectors into each head\'s output.', 'nn/softmax · <code>Softmax</code> (tested: <code>NumericallyStableSoftmax</code>)'],
  oproj: ['Output projection', 'A <code>Linear</code> layer (<code>attn_output</code>) maps the concatenated heads back to the hidden size.', 'Lets the heads\' outputs combine before rejoining the residual stream.', 'Its result is added to <em>x</em> by the residual connection.', 'nn/linear · nn/attention'],
  res: ['Residual connection', 'Adds a sublayer\'s output back onto its own input.', 'Lets information flow through deep stacks, since each block only adds a correction.', '<em>x = x + Attn(RMSNorm(x))</em>, then <em>x = x + FFN(RMSNorm(x))</em>.', 'nn/transformer_block · <code>TransformerBlock</code>'],
  rms2: ['RMSNorm (ffn_norm)', 'The same normalization, applied before the feed-forward network.', 'Each branch sees a normalized input while the residual stream itself stays untouched.', 'It uses its own learned weight, <code>ffn_norm</code>.', 'nn/rmsnorm · <code>RMSNorm</code>'],
  swiglu: ['SwiGLU feed-forward', '<code>down(silu(gate(x)) · up(x))</code>: two parallel projections, one gated by SiLU, then projected back down.', 'A gated MLP. It is the feed-forward variant LLaMA models were trained with.', 'Its hidden width is <code>feed_forward_length</code>. It acts on each position independently.', 'nn/ffn · <code>FeedForward</code>, nn/swiglu · <code>SwiGLU</code>'],
  next: ['Next layer', 'The block\'s output becomes the input of <code>blk.i+1</code>.', 'Stacking identical blocks with different weights builds depth.', 'After the last block come <code>output_norm</code> and the output projection, and logits are computed for the last position only.', 'model/minigpt · <code>MiniGPT::run_layers</code>'],
};
const tbInfo = $('#tbInfo'), tbBar = $('#tbTitleBar');
function tbShow(k, btn) {
  const c = COMP[k]; $$('#tb .node').forEach(n => n.classList.toggle('sel', n === btn));
  tbBar.textContent = c[0];
  tbInfo.innerHTML = `<h4>${c[0]}</h4><dl><dt>What it does</dt><dd>${c[1]}</dd><dt>Why it exists</dt><dd>${c[2]}</dd><dt>Role</dt><dd>${c[3]}</dd><dt>Module</dt><dd><code>${c[4].replace(/<\/?code>/g, '')}</code></dd></dl>`;
}
$$('#tb .node').forEach(n => n.addEventListener('click', () => tbShow(n.dataset.c, n)));
tbShow('rope', $('#tb .node.rope'));
function layoutSkips() {
  const tb = $('#tb'); const nodes = $$('.node.res', tb); const emb = $('.node[data-c=embed]', tb);
  const mid = el => el.offsetTop + el.offsetHeight / 2;
  const s1 = $('#skip1'), s2 = $('#skip2');
  s1.style.top = mid(emb) + 'px'; s1.style.height = (mid(nodes[0]) - mid(emb)) + 'px';
  s2.style.top = (mid(nodes[0]) + 4) + 'px'; s2.style.height = (mid(nodes[1]) - mid(nodes[0]) - 4) + 'px';
}
if ('ResizeObserver' in window) new ResizeObserver(layoutSkips).observe($('#tb')); else addEventListener('resize', layoutSkips);
layoutSkips();

/* ============================================================
   L4 — Decoder stack
   ============================================================ */
const stackEl = $('#stack');
const io = (t, r) => { const d = h('div', 's io'); d.innerHTML = `<span>${t}</span><span>${r || ''}</span>`; return d; };
stackEl.append(io('logits (last position only)', 'vocab'), io('output.weight · lm_head', 'tied → token_embd if absent'), io('output_norm', 'RMSNorm'));
const blockBtns = [];
['blk.N-1', '…', 'blk.3', 'blk.2', 'blk.1', 'blk.0'].forEach(n => {
  if (n === '…') { stackEl.appendChild(h('div', 'gap', '⋮ block_count blocks, read from GGUF')); return; }
  const b = h('button', 's'); b.type = 'button'; b.innerHTML = `<span>${n}</span><span>TransformerBlock</span>`; b.dataset.n = n;
  b.addEventListener('click', () => selectBlock(b)); stackEl.appendChild(b); blockBtns.push(b);
});
stackEl.append(io('token_embd · Embedding', 'one row / token'), io('token ids', 'Tokenizer'));
const blkTxt = $('#blkTxt'), blkSvg = $('#blkSvg');
const BLK_TXT = {
  all: 'The residual stream (blue) passes straight through each block. Two branches read a normalized copy of it and add their result back (green).',
  attn: 'Attention mixes information across positions. It reads and appends to this block\'s own slice of the KV cache.',
  ffn: 'SwiGLU runs on each position independently: the per-token computation of the block.',
  res: 'The residual stream: x = x + Attn(RMSNorm(x)), then x = x + FFN(RMSNorm(x)).',
  norm: 'Pre-norm: each branch normalizes its own input with RMSNorm. After the last block the stream is normalized once more by output_norm.',
};
let blkMode = 'all';
function applyBlk() {
  const all = blkMode === 'all';
  $('#blkAttn').style.opacity = (all || blkMode === 'attn' || blkMode === 'res' || blkMode === 'norm') ? 1 : .2;
  $('#blkFfn').style.opacity = (all || blkMode === 'ffn' || blkMode === 'res' || blkMode === 'norm') ? 1 : .2;
  $$('rect', blkSvg).forEach(r => {
    const isNorm = r.getAttribute('width') === '90', isBranch = r.getAttribute('width') === '110';
    r.style.opacity = blkMode === 'norm' ? (isNorm ? 1 : .2) : blkMode === 'res' ? (isNorm || isBranch ? .25 : 1) : 1;
  });
  $$('text', blkSvg).forEach(t => t.style.opacity = blkMode === 'res' && !/x (in|out)|\+/.test(t.textContent) ? .3 : 1);
  blkTxt.textContent = BLK_TXT[blkMode];
}
$$('#blkHi button').forEach(b => b.addEventListener('click', () => { $$('#blkHi button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); blkMode = b.dataset.h; applyBlk(); }));
function selectBlock(b) {
  blockBtns.forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', String(x === b)); });
  const n = b.dataset.n;
  $('#blkTitle').textContent = `${n} · inside the block`;
  blkSvg.animate && !RM && blkSvg.animate([{ opacity: .3, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' });
  blkTxt.textContent = `${n} has the same structure as every other block, with its own weights: ${n}.attn_norm, attn_q/k/v, attn_output, ffn_norm, ffn_gate/up/down. ` + BLK_TXT[blkMode];
}
$$('rect,text', blkSvg).forEach(e => e.style.transition = 'opacity .35s');
$('#blkAttn').style.transition = $('#blkFfn').style.transition = 'opacity .35s';
selectBlock(blockBtns[blockBtns.length - 1]);

/* ============================================================
   L5 — Generation loop + KV cache
   ============================================================ */
const KV_TOK = ['the', 'Ġsky', 'Ġis', 'Ġblue', 'Ġbecause', 'Ġof', '→ t6', '→ t7', '→ t8', '→ t9', '→ t10', '→ t11'];
const PROMPT_N = 6, CHUNK = 4, COLS = 12;
const kvGrid = $('#kvGrid');
const kvRows = { tok: [], k: [], v: [] };
[['tok', 'token'], ['k', 'K  ℓ'], ['v', 'V  ℓ']].forEach(([key, lab]) => {
  const row = h('div', 'kv-row'); row.appendChild(h('span', 'h', lab));
  for (let i = 0; i < COLS; i++) { const c = h('div', 'kv-c'); c.textContent = key === 'tok' ? 'pos ' + i : ''; row.appendChild(c); kvRows[key].push(c); }
  kvGrid.appendChild(row);
});
const KV_STEPS = [];
KV_STEPS.push({ phase: 'prefill', from: 0, to: CHUNK, loop: [0, 1, 2, 3, 4, 5], txt: `<strong>Prefill, chunk 1.</strong> Prompt positions 0 to ${CHUNK - 1} go through the model in one batched forward pass, and K/V for all of them are written to the cache. (Chunk size ${CHUNK} here for display; <code class="i">--batch-size</code> defaults to 512.)` });
KV_STEPS.push({ phase: 'prefill', from: CHUNK, to: PROMPT_N, loop: [3, 4, 5], txt: '<strong>Prefill, chunk 2.</strong> The rest of the prompt attends to the cached positions plus itself. Logits are needed only for the last position, which gives the first sampled token.' });
for (let p = PROMPT_N; p < COLS; p++) KV_STEPS.push({ phase: 'decode', from: p, to: p + 1, loop: [4, 5, 6, 7, 8], txt: `<strong>Decode, position ${p}.</strong> Only the new token runs through the layers. Its query attends to all ${p + 1} cached keys (outlined), and exactly one new K/V row is appended. Positions 0 to ${p - 1} are <em>reused</em>, not recomputed.` });
let kvI = 0, kvTimer = 0;
const loopSpans = $$('#genLoop span');
function kvRender() {
  const s = KV_STEPS[kvI - 1];
  for (let i = 0; i < COLS; i++) {
    const filled = s && i < s.to, isNew = s && i >= s.from && i < s.to, cached = filled && !isNew;
    kvRows.tok[i].className = 'kv-c' + (filled ? (isNew ? ' new' : ' tok') : '');
    kvRows.tok[i].textContent = filled ? KV_TOK[i] : 'pos ' + i;
    ['k', 'v'].forEach(r => { const c = kvRows[r][i]; c.className = 'kv-c' + (isNew ? ' new' : cached ? ' cached' : '') + (s && s.phase === 'decode' && r === 'k' && filled ? ' att' : ''); c.textContent = isNew ? 'write' : cached ? 'cached' : ''; });
  }
  loopSpans.forEach((sp, i) => sp.classList.toggle('on', !!s && s.loop.includes(i)));
  $('#kvPhase').textContent = s ? s.phase : 'idle';
  $('#kvNow').textContent = s ? (s.to - s.from) : 0;
  $('#kvNo').textContent = s ? s.to : 0;
  $('#kvExplain').innerHTML = s ? s.txt : 'The grid shows one layer\'s cache: <code class="i">[ctx, n_kv_head, head_dim]</code> FP32 rows, one column per position. Press Play.';
}
function kvStep() { if (kvI >= KV_STEPS.length) { kvStop(); return false; } kvI++; kvRender(); return true; }
function kvStop() { clearInterval(kvTimer); kvTimer = 0; $('#kvPlay').textContent = '▶ Play'; }
$('#kvPlay').addEventListener('click', () => {
  if (kvTimer) { kvStop(); return; }
  if (kvI >= KV_STEPS.length) { kvI = 0; kvRender(); }
  $('#kvPlay').textContent = '❚❚ Pause'; kvStep(); kvTimer = setInterval(kvStep, 1700);
});
$('#kvStep').addEventListener('click', () => { kvStop(); if (!kvStep()) { kvI = 0; kvRender(); } });
$('#kvReset').addEventListener('click', () => { kvStop(); kvI = 0; kvRender(); });
onVisible($('#kvGrid'), v => { if (!v && kvTimer) kvStop(); });
kvRender();

/* Architecture rail sync */
const railLinks = $$('.rail a');
if ('IntersectionObserver' in window) {
  const lio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) railLinks.forEach(a => { const on = a.dataset.layer === e.target.id; a.classList.toggle('active', on); on ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); if (on && innerWidth <= 1024) { const ol = a.closest('ol'); ol.scrollLeft = a.parentElement.offsetLeft - (ol.clientWidth - a.parentElement.offsetWidth) / 2; } });
  }), { rootMargin: '-40% 0px -55% 0px' });
  $$('.layer').forEach(l => lio.observe(l));
}

/* ============================================================
   INFERENCE DEMO — conceptual simulation
   ============================================================ */
// The demo is a scripted simulation, so the prompt is fixed and the answer is pre-written.
const FIXED_PROMPT = 'Why is the sky blue?';
const OUTPUT_TEXT = 'Sunlight contains every visible wavelength. Air molecules are far smaller than those wavelengths, so they scatter light by Rayleigh scattering, whose strength grows as 1/λ⁴: short blue wavelengths are scattered several times more than long red ones. That scattered blue light reaches your eyes from every direction of the sky. Violet scatters even more, but sunlight carries less of it and our eyes are less sensitive to it, so the sky looks blue.';
// The demo markup can be removed from the page (e.g. commented out); skip the demo wiring when it is absent.
if ($("#play")) {
const D = {
  prompt: $('#dPrompt'), model: $('#dModel'), tpl: $('#dTpl'), tplName: $('#dTplName'), toks: $('#dToks'), out: $('#dOut'), explain: $('#dExplain'),
  stages: $$('#dStages li'), phase: $('#dPhase'), np: $('#dNP'), ng: $('#dNG'), kv: $('#dKV'), kvBar: $('#dKVBar'), layers: $('#dLayers'), chain: $('#dChain'),
  run: $('#dRun'), pause: $('#dPause'), reset: $('#dReset'),
};
const SPEEDS = [0.5, 1, 2, 4];
const speed = () => SPEEDS[+$('#dSpeed').value];
const fmt2 = v => (+v).toFixed(2);
[['dTemp', 'oTemp', fmt2], ['dTopk', 'oTopk', v => v], ['dTopp', 'oTopp', fmt2], ['dRep', 'oRep', fmt2], ['dSpeed', 'oSpeed', v => SPEEDS[v] + '×']].forEach(([i, o, f]) => {
  const inp = $('#' + i), out = $('#' + o); const up = () => { out.textContent = f(inp.value); if (i !== 'dSpeed') renderChain(); }; inp.addEventListener('input', up); up();
});
for (let i = 0; i < 16; i++) D.layers.appendChild(h('i'));
const layerCells = $$('i', D.layers);
const MODELS = {
  llama3: { tpl: 'llama3', kind: 'bpe', stop: '<|eot_id|>' },
  llama3b: { tpl: 'llama3', kind: 'bpe', stop: '<|eot_id|>' },
  tiny: { tpl: 'zephyr', kind: 'sp', stop: '</s>' },
};
const SYS = 'You are a helpful assistant.';
function templ(m, user) {
  if (m.tpl === 'llama3') return [['c', '<|start_header_id|>'], ['t', 'system'], ['c', '<|end_header_id|>'], ['t', '\n\n' + SYS], ['c', '<|eot_id|>'], ['c', '<|start_header_id|>'], ['t', 'user'], ['c', '<|end_header_id|>'], ['t', '\n\n' + user], ['c', '<|eot_id|>'], ['c', '<|start_header_id|>'], ['t', 'assistant'], ['c', '<|end_header_id|>'], ['t', '\n\n']];
  return [['c', '<|system|>'], ['t', '\n' + SYS], ['c', '</s>'], ['t', '\n'], ['c', '<|user|>'], ['t', '\n' + user], ['c', '</s>'], ['t', '\n'], ['c', '<|assistant|>'], ['t', '\n']];
}
function pieces(text, kind) {
  const parts = text.match(/\n+|\s?[A-Za-z]+|\s?\d|\s?[^\sA-Za-z\d]+|\s+/g) || [];
  return parts.map(p => kind === 'bpe' ? p.replace(/ /g, 'Ġ').replace(/\n/g, 'Ċ') : p.replace(/ /g, '▁').replace(/\n/g, '<0x0A>'));
}
function renderChain() {
  const t = +$('#dTemp').value, k = +$('#dTopk').value, p = +$('#dTopp').value, r = +$('#dRep').value;
  const steps = [];
  if (r !== 1) steps.push('repeat-penalty');
  if (t === 0) steps.push('greedy (argmax)');
  else { steps.push('temperature'); if (k > 0) steps.push('top-k'); steps.push('softmax'); if (p < 1) steps.push('top-p'); steps.push('sample'); }
  D.chain.innerHTML = steps.map(s => `<span>${s}</span>`).join('');
}
D.prompt.value = FIXED_PROMPT;
function updateTplPreview() {
  const m = MODELS[D.model.value];
  D.tplName.textContent = m.tpl;
  $('#dTokKind').textContent = m.kind === 'bpe' ? 'byte-level BPE · Ġ = space · illustrative split' : 'SentencePiece · ▁ = space · illustrative split';
  D.tpl.innerHTML = templ(m, FIXED_PROMPT).map(([k, v]) => k === 'c' ? `<span class="sp">${esc(v)}</span>` : esc(v)).join('');
}
D.model.addEventListener('change', () => { if (!demo.running) updateTplPreview(); });
updateTplPreview(); renderChain();

const demo = { running: false, paused: false, id: 0 };
function wait(ms) {
  const id = demo.id;
  return new Promise((res, rej) => {
    let left = ms / speed(), last = performance.now();
    const tick = now => { if (id !== demo.id) return rej(new Error('cancel')); if (!demo.paused) left -= now - last; last = now; left <= 0 ? res() : requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}
function stageOn(i) { D.stages.forEach((li, j) => { li.classList.toggle('on', j === i); if (j === i) li.classList.remove('done'); }); }
function stageDone(i) { D.stages[i].classList.remove('on'); D.stages[i].classList.add('done'); }
function setPhase(p) { D.phase.textContent = p; D.phase.className = 'phase ' + p; }
let kvLen = 0;
function setKV(n) { kvLen = n; D.kv.textContent = n; D.kvBar.style.width = Math.min(100, n / 256 * 100) + '%'; }
async function sweep(ms) { for (let i = 0; i < layerCells.length; i++) { layerCells[i].classList.add('on'); if (i > 0) layerCells[i - 1].classList.remove('on'); await wait(ms); } layerCells[layerCells.length - 1].classList.remove('on'); }
function addTok(text, cls) { const s = h('span', 'tk ' + (cls || '')); s.textContent = text; D.toks.appendChild(s); return s; }
async function runDemo() {
  const id = ++demo.id; demo.running = true; demo.paused = false;
  D.run.disabled = true; D.pause.disabled = false; D.pause.textContent = 'Pause'; D.model.disabled = true;
  resetView(true);
  const m = MODELS[D.model.value]; const user = FIXED_PROMPT;
  try {
    // 1. chat template
    stageOn(0); setPhase('template');
    D.explain.innerHTML = `<strong>Chat template.</strong> <code class="i">ChatTemplate::detect</code> finds the <code class="i">${m.tpl}</code> format from <code class="i">tokenizer.chat_template</code>, then wraps the system prompt and the user message in the model's control tokens.`;
    const parts = templ(m, user); D.tpl.innerHTML = '';
    for (const [k, v] of parts) { D.tpl.insertAdjacentHTML('beforeend', k === 'c' ? `<span class="sp">${esc(v)}</span>` : esc(v)); await wait(90); }
    stageDone(0); await wait(300);
    // 2. tokenize
    stageOn(1); setPhase('tokenize');
    D.explain.innerHTML = m.kind === 'bpe'
      ? '<strong>Tokenize.</strong> Byte-level BPE: a pre-tokenizer splits the text, bytes map to printable symbols (<code class="i">Ġ</code> = space), then merges apply by rank. Control tokens are matched longest-first. <em>The split shown here is illustrative.</em>'
      : '<strong>Tokenize.</strong> SentencePiece: <code class="i">▁</code> marks spaces, merges are driven by score, and unknown bytes fall back to <code class="i">&lt;0xXX&gt;</code>. Control tokens are matched longest-first. <em>The split shown here is illustrative.</em>';
    let np = 0;
    for (const [k, v] of parts) {
      const ps = k === 'c' ? [v] : pieces(v, m.kind);
      for (const p of ps) { addTok(p, k === 'c' ? 'ctrl' : ''); np++; D.np.textContent = np; await wait(40); }
    }
    stageDone(1); await wait(300);
    // 3. prefill
    stageOn(2); setPhase('prefill');
    D.explain.innerHTML = `<strong>Chunked prefill.</strong> All ${np} prompt tokens fit in one chunk of <code class="i">--batch-size</code> 512, so they go through the model in one batched pass. That makes it matrix-matrix work, and K/V for every prompt position is written at once.`;
    await wait(400); stageDone(2);
    stageOn(3); await sweep(55); stageDone(3);
    stageOn(4); setKV(np); await wait(500); stageDone(4);
    // 4. decode loop
    setPhase('decode'); D.out.innerHTML = '';
    const outToks = OUTPUT_TEXT.match(/\s?\S+/g); let ng = 0;
    const caret = h('span', 'caret');
    for (let t = 0; t <= outToks.length; t++) {
      const last = t === outToks.length;
      D.explain.innerHTML = t === 0
        ? '<strong>Autoregressive decoding.</strong> From here on, every step runs a <em>single position</em> through all layers. Earlier positions are read from the KV cache, never recomputed.'
        : D.explain.innerHTML;
      stageOn(3); await sweep(t < 3 ? 22 : 9); stageDone(3);
      stageOn(4); setKV(kvLen + 1); await wait(t < 3 ? 260 : 70); stageDone(4);
      stageOn(5);
      const chainEls = $$('span', D.chain);
      for (const c of chainEls) { c.classList.add('on'); await wait(t < 3 ? 120 : 25); c.classList.remove('on'); }
      stageDone(5); stageOn(6);
      if (last) {
        addTok(m.stop, 'ctrl');
        D.explain.innerHTML = `<strong>Stop.</strong> The engine ends a turn when the sampler emits a token like <code class="i">${esc(m.stop)}</code> from the stop set (EOS/EOT plus end-of-turn tokens), so generation ends. Control tokens are never printed. In interactive mode the cache persists for the next turn.`;
      } else {
        $$('.tk.cur', D.toks).forEach(x => x.classList.remove('cur'));
        addTok(outToks[t].replace(/ /g, m.kind === 'bpe' ? 'Ġ' : '▁'), 'gen cur');
        caret.remove(); D.out.appendChild(document.createTextNode(outToks[t])); D.out.appendChild(caret);
        ng++; D.ng.textContent = ng;
        if (t === 2) D.explain.innerHTML = '<strong>Decode step.</strong> New token → embedding → every block (its K/V row appended) → output_norm → lm_head on that one position → sampler chain → token text, buffered until it forms complete UTF-8.';
      }
      await wait(t < 3 ? 260 : 40); stageDone(6);
    }
    caret.remove(); setPhase('done');
  } catch (e) { if (e.message !== 'cancel') console.error(e); return; }
  finishDemo();
}
function finishDemo() { demo.running = false; D.run.disabled = false; D.run.textContent = '▶ Run again'; D.pause.disabled = true; D.model.disabled = false; }
function resetView(keepTpl) {
  D.toks.innerHTML = ''; D.np.textContent = '0'; D.ng.textContent = '0'; setKV(0); setPhase('idle');
  D.stages.forEach(li => li.classList.remove('on', 'done')); layerCells.forEach(c => c.classList.remove('on'));
  if (!keepTpl) { D.out.innerHTML = '<span class="muted">Press Run to start the simulation.</span>'; D.explain.textContent = 'Each stage is explained here as it runs.'; updateTplPreview(); }
  else D.out.innerHTML = '';
}
D.run.addEventListener('click', runDemo);
D.pause.addEventListener('click', () => { demo.paused = !demo.paused; D.pause.textContent = demo.paused ? 'Resume' : 'Pause'; if (demo.paused) setPhase(D.phase.textContent.replace(' (paused)', '') + ' (paused)'); else setPhase(D.phase.textContent.replace(' (paused)', '')); D.phase.className = 'phase ' + D.phase.textContent.split(' ')[0]; });
D.reset.addEventListener('click', () => { demo.id++; demo.paused = false; finishDemo(); D.run.textContent = '▶ Run'; resetView(false); });
}

/* ============================================================
   PERFORMANCE — tabs
   ============================================================ */
const tabs = $$('.perf-tabs [role=tab]');
function selectTab(t, focus) {
  tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
  if (focus) t.focus();
  if (t.id === 't-omp') ompDraw();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    let j = null; if (e.key === 'ArrowRight') j = (i + 1) % tabs.length; else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = tabs.length - 1;
    if (j !== null) { e.preventDefault(); selectTab(tabs[j], true); }
  });
});

/* ---------- A. mmap ---------- */
const NP = 32;
const mk = id => { const el = $('#' + id); const arr = []; for (let i = 0; i < NP; i++) { const c = h('i'); el.appendChild(c); arr.push(c); } return arr; };
const pgFile = mk('pgFile'), pgCache = mk('pgCache'), pgProc = mk('pgProc');
pgFile.forEach((c, i) => { c.style.background = i < 2 ? 'rgba(255,255,255,.12)' : i < 3 ? 'rgba(255,255,255,.07)' : 'rgba(66,217,245,.07)'; c.title = i < 2 ? 'header + KV metadata' : i < 3 ? 'tensor info' : i < 10 ? 'token_embd.weight' : i < 18 ? 'blk.0.*' : 'blk.1.* … output'; });
let pgMode = 'mmap', resident = new Set(), pgBusy = 0;
const pgTouch = [[4, 7], [10, 11, 12, 13, 14, 15, 16, 17], [10, 11, 12, 13, 14, 15, 16, 17]];
function pgPaint() {
  pgCache.forEach((c, i) => c.className = resident.has(i) ? 'res' : '');
  pgProc.forEach((c, i) => { c.className = pgMode === 'read' ? 'cp' : ''; c.style.borderColor = pgMode === 'mmap' ? 'rgba(120,175,255,.35)' : ''; c.style.background = pgMode === 'mmap' && resident.has(i) ? 'rgba(120,175,255,.15)' : ''; });
  $('#pgCacheN').textContent = resident.size + ' resident';
  $('#pgHeapN').textContent = pgMode === 'read' ? NP + ' pages copied' : 'no copy · views into mapping';
  $('#pgThirdLbl').textContent = pgMode === 'read' ? 'process heap buffer (second copy)' : 'process view: mapped address range';
}
async function pgFault(list, explain) {
  const my = ++pgBusy;
  for (const i of list) {
    if (my !== pgBusy) return;
    if (resident.has(i)) { pgCache[i].className = 'hit'; pgProc[i].className = 'hit'; }
    else { pgCache[i].className = 'flt'; await sleep(160); resident.add(i); pgCache[i].className = 'res'; }
    await sleep(60);
  }
  await sleep(500); if (my === pgBusy) pgPaint();
  $('#pgExplain').innerHTML = explain;
}
async function pgLoad() {
  resident = new Set(); pgPaint();
  if (pgMode === 'mmap') {
    await pgFault([0, 1, 2], '<strong>mmap():</strong> parsing reads only the header, metadata and tensor directory, so just those pages fault in. Weight pages stay on disk until a kernel touches them.');
  } else {
    const all = [...Array(NP).keys()];
    await pgFault(all, '<strong>read() into heap:</strong> every page passes through the page cache <em>and</em> gets copied into a heap buffer before inference can start. That is two copies of the weights in RAM.');
    pgPaint();
  }
}
$$('#mmMode button').forEach(b => b.addEventListener('click', () => { $$('#mmMode button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); pgMode = b.dataset.m; pgLoad(); }));
$$('[data-touch]').forEach(b => b.addEventListener('click', () => {
  const k = +b.dataset.touch; const list = pgTouch[k];
  if (pgMode === 'read') { $('#pgExplain').innerHTML = 'With <code class="i">read()</code> the data is already in the heap buffer, so there are no faults. The cost was paid up front by copying the entire file.'; list.forEach(i => { pgProc[i].className = 'hit'; }); setTimeout(pgPaint, 700); return; }
  const before = list.filter(i => resident.has(i)).length;
  pgFault(list, k === 0
    ? '<strong>Embedding lookup:</strong> <code class="i">Embedding</code> dequantizes one row per token, so only the pages holding those rows fault in. The rest of the table can stay on disk.'
    : before === list.length
      ? '<strong>Second touch:</strong> every page is already resident, so these are ordinary memory reads with no faults. (Under memory pressure the OS may still evict clean pages and fault them in again later.)'
      : '<strong>First touch of blk.0:</strong> each page faults once and is filled from the page cache or disk. The tensor view already pointed here; nothing was copied.');
}));
$('#pgReset').addEventListener('click', pgLoad);
pgLoad();

/* ---------- B. SIMD ---------- */
const simdRegs = $('#simdRegs'), simdInstr = $('#simdInstr');
let simdMode = 'avx', simdBusy = 0;
function simdBuild() {
  simdRegs.innerHTML = '';
  const row = (name, labels, cls) => { const r = h('div', 'reg'); r.appendChild(h('span', '', name)); const lanes = labels.map(l => { const d = h('div', 'lane ' + (cls || '')); d.textContent = l; r.appendChild(d); return d; }); simdRegs.appendChild(r); return lanes; };
  if (simdMode === 'f16c') {
    simdRegs._in = row('xmm0 fp16', [0, 1, 2, 3, 4, 5, 6, 7].map(i => 'h' + i), 'half');
    simdRegs._out = row('ymm0 fp32', [0, 1, 2, 3, 4, 5, 6, 7].map(i => 'f' + i));
  } else {
    simdRegs._a = row(simdMode === 'scalar' ? 'a[i]' : 'ymm0 = a', [0, 1, 2, 3, 4, 5, 6, 7].map(i => 'a' + i));
    simdRegs._b = row(simdMode === 'scalar' ? 'b[i]' : 'ymm1 = b', [0, 1, 2, 3, 4, 5, 6, 7].map(i => 'b' + i));
    simdRegs._c = row(simdMode === 'scalar' ? 'acc' : 'ymm2 = acc', Array(8).fill('0'));
  }
  $('#simdCnt').textContent = ' 0'; $('#simdEl').textContent = ' 0'; simdInstr.textContent = simdMode === 'f16c' ? '// widen 8 × fp16 → 8 × fp32' : '// dot product of 16 floats';
}
async function simdRun() {
  const my = ++simdBusy; simdBuild(); let cnt = 0, el = 0;
  const set = (n, e) => { $('#simdCnt').textContent = ' ' + n; $('#simdEl').textContent = ' ' + e; };
  if (simdMode === 'f16c') {
    simdInstr.textContent = '__m128i h = _mm_loadu_si128(src);         // 8 × fp16 = 128 bit'; simdRegs._in.forEach(l => l.classList.add('on')); set(0, 0); await sleep(700); if (my !== simdBusy) return;
    simdInstr.textContent = '__m256  f = _mm256_cvtph_ps(h);           // F16C: one instruction, 8 lanes'; simdRegs._out.forEach(l => l.classList.add('out')); set(++cnt, 8); $('#simdEl').textContent = ' 8 (of 8)';
    return;
  }
  for (let base = 0; base < 16; base += 8) {
    const idx = base / 8;
    [simdRegs._a, simdRegs._b].forEach((r, k) => r.forEach((l, i) => l.textContent = (k ? 'b' : 'a') + (base + i)));
    if (simdMode === 'scalar') {
      for (let i = 0; i < 8; i++) {
        if (my !== simdBusy) return;
        [simdRegs._a, simdRegs._b].forEach(r => r.forEach((l, j) => l.classList.toggle('on', j === i)));
        simdInstr.textContent = `acc = fmaf(a[${base + i}], b[${base + i}], acc);   // 1 element`;
        simdRegs._c[0].textContent = 'Σ' + (base + i); simdRegs._c[0].classList.add('out');
        set(++cnt, ++el); await sleep(240);
      }
    } else {
      if (my !== simdBusy) return;
      simdInstr.textContent = `a = _mm256_loadu_ps(x + ${base}); b = _mm256_loadu_ps(y + ${base});`;
      [simdRegs._a, simdRegs._b].forEach(r => r.forEach(l => l.classList.add('on'))); await sleep(600); if (my !== simdBusy) return;
      simdInstr.textContent = `acc = _mm256_fmadd_ps(a, b, acc);   // 8 multiply-adds, 1 instruction (#${idx + 1})`;
      simdRegs._c.forEach((l, i) => { l.textContent = idx ? `+a${base + i}b${base + i}` : `a${i}b${i}`; l.classList.add('out'); });
      el += 8; set(++cnt, el); await sleep(900);
      [simdRegs._a, simdRegs._b].forEach(r => r.forEach(l => l.classList.remove('on')));
    }
  }
  if (my !== simdBusy) return;
  if (simdMode === 'avx') { simdInstr.textContent = '// then one horizontal sum of the 8 lanes → scalar result'; }
  else simdInstr.textContent = '// 16 scalar multiply-adds for 16 elements';
}
$$('#simdMode button').forEach(b => b.addEventListener('click', () => { $$('#simdMode button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); simdMode = b.dataset.s; simdBusy++; simdBuild(); }));
$('#simdRun').addEventListener('click', simdRun);
simdBuild();

/* ---------- C. Quantization ---------- */
const QF = {
  FP32: { w: 1, B: 4, parts: [['fp32', 4, C.accent2]], f: 'w = x                              // IEEE-754 binary32', d: 'Full precision. Used for norms, small tensors and FP32 GGUF weights.' },
  FP16: { w: 1, B: 2, parts: [['fp16', 2, C.accent2]], f: 'w = fp16_to_fp32(h)                // F16C: _mm256_cvtph_ps', d: 'Half precision. It has a 10-bit mantissa and a smaller range. F16C converts 8 values per instruction.' },
  Q8_0: { w: 32, B: 34, parts: [['d · fp16 · 2 B', 2, C.warn], ['qs · 32 × int8 · 32 B', 32, C.accent]], f: 'w[i] = d · qs[i]', d: 'One fp16 scale per 32 weights, and every weight is a signed 8-bit integer. Rounding error is small relative to the block\'s largest value.' },
  Q4_0: { w: 32, B: 18, parts: [['d · 2 B', 2, C.warn], ['qs · 32 × 4 bit · 16 B', 16, C.accent]], f: 'w[j] = d · ((qs[j] & 0x0F) − 8)   w[j+16] = d · ((qs[j] >> 4) − 8)', d: 'Two 4-bit weights per byte, so only 16 levels per block. The memory footprint is very small but the rounding error is larger.' },
  Q4_K: { w: 256, B: 144, parts: [['d 2 B', 2, C.warn], ['dmin 2 B', 2, C.amberDeep], ['scales 12 B · 8 × (6-bit sc, 6-bit m)', 12, C.accent2], ['qs · 256 × 4 bit · 128 B', 128, C.accent]], f: 'w = d·sc[s] · q − dmin·m[s]        // s = 32-weight sub-block', d: 'A 256-weight super-block with 8 sub-blocks. Each sub-block has its own 6-bit scale and minimum, which lets 4-bit weights follow the local range more closely than Q4_0.' },
  Q6_K: { w: 256, B: 210, parts: [['ql · low 4 bit · 128 B', 128, C.accent], ['qh · high 2 bit · 64 B', 64, C.cyanDeep], ['scales 16 × int8', 16, C.accent2], ['d 2 B', 2, C.warn]], f: 'w = d · sc[s] · (q − 32)           // q = ql | qh << 4, s = 16-weight sub-block', d: '6-bit weights split into low and high bit planes, with a signed 8-bit scale for every 16 weights. Precision sits between Q4_K and Q8_0.' },
};
const qFmt = $('#qFmt'), qBits = $('#qBits'), qBlock = $('#qBlock');
const bpw = k => QF[k].B * 8 / QF[k].w;
Object.keys(QF).forEach(k => {
  const b = h('button'); b.type = 'button'; b.textContent = k; b.dataset.k = k; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => qSel(k)); qFmt.appendChild(b);
  const r = h('button', 'row'); r.type = 'button'; r.dataset.k = k;
  r.innerHTML = `<span>${k}</span><span class="tr"><i style="width:0"></i></span><span>${+bpw(k).toFixed(4)} b/w</span>`;
  r.addEventListener('click', () => qSel(k)); qBits.appendChild(r);
});
qBits.insertAdjacentHTML('afterbegin', '<div class="lbl-sm" style="margin-top:0"><span>bits per weight (theoretical)</span><span>vs FP32</span></div>');
let qBitsShown = false;
function qSel(k) {
  const f = QF[k];
  $$('button', qFmt).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
  $$('.row', qBits).forEach(r => r.classList.toggle('sel', r.dataset.k === k));
  $('#qTitle').textContent = `${k} · block anatomy`;
  $('#qBlkLbl').textContent = f.w > 1 ? `one block = ${f.w} weights` : 'one weight';
  $('#qBlkBytes').textContent = `${f.B} bytes → ${+bpw(k).toFixed(4)} bits/weight · ${(32 / bpw(k)).toFixed(2)}× smaller than FP32 (theoretical)`;
  qBlock.innerHTML = f.parts.map(([n, b, c]) => `<span style="flex:${b} 1 0;background:${c}22;border-bottom:2px solid ${c}" title="${n}">${n}</span>`).join('');
  $('#qFormula').textContent = f.f; $('#qDesc').textContent = f.d;
}
function qBars() { if (qBitsShown) return; qBitsShown = true; $$('.row', qBits).forEach(r => r.querySelector('i').style.width = (bpw(r.dataset.k) / 32 * 100) + '%'); }
onVisible(qBits, v => { if (v) qBars(); });
qSel('Q4_K');

/* ---------- D. OpenMP ---------- */
const ompCanvas = $('#ompCanvas'), octx = ompCanvas.getContext('2d');
let ompSched = 'dynamic', ompPlan = null, ompT0 = 0, ompRunning = false, ompProgress = 1;
const NCHUNK = 16;
function ompPlanMake() {
  const T = +$('#ompT').value, hybrid = $('#ompHybrid').checked;
  const P = hybrid ? Math.max(1, Math.ceil(T / 2)) : T;
  const speedOf = t => (t < P ? 1 : 0.55);
  // deterministic pseudo-jitter so runs are reproducible
  const work = Array.from({ length: NCHUNK }, (_, i) => 1 + ((i * 37) % 7 - 3) * 0.03);
  const lanes = Array.from({ length: T }, (_, t) => ({ t, sp: speedOf(t), jobs: [], end: 0 }));
  if (ompSched === 'static') {
    const per = Math.ceil(NCHUNK / T);
    for (let c = 0; c < NCHUNK; c++) { const L = lanes[Math.min(T - 1, Math.floor(c / per))]; const d = work[c] / L.sp; L.jobs.push({ c, s: L.end, e: L.end + d }); L.end += d; }
  } else {
    for (let c = 0; c < NCHUNK; c++) { const L = lanes.reduce((a, b) => (b.end < a.end ? b : a)); const d = work[c] / L.sp; L.jobs.push({ c, s: L.end, e: L.end + d }); L.end += d; }
  }
  const span = Math.max(...lanes.map(l => l.end));
  return { lanes, span, T, P, hybrid };
}
function ompDraw() {
  if (!ompPlan) ompPlan = ompPlanMake();
  const dpr = Math.min(devicePixelRatio || 1, 2), W = ompCanvas.clientWidth, H = ompCanvas.clientHeight;
  if (!W) return;
  ompCanvas.width = W * dpr; ompCanvas.height = H * dpr; octx.setTransform(dpr, 0, 0, dpr, 0, 0);
  octx.clearRect(0, 0, W, H);
  const { lanes, span } = ompPlan; const maxSpan = ompPlan.maxRef || span;
  const left = 58, right = 12, top = 38, laneH = Math.min(22, (H - top - 12) / lanes.length - 3);
  const now = ompProgress * span;
  // queue
  octx.font = '10px ' + (getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() || 'monospace'); octx.fillStyle = C.dim; octx.fillText('row chunks', 8, 18);
  const qw = (W - left - right) / NCHUNK;
  for (let c = 0; c < NCHUNK; c++) {
    const taken = lanes.some(l => l.jobs.some(j => j.c === c && j.s <= now));
    octx.strokeStyle = 'rgba(255,255,255,.14)'; octx.strokeRect(left + c * qw + 1, 8, qw - 3, 16);
    if (!taken) { octx.fillStyle = 'rgba(120,175,255,.35)'; octx.fillRect(left + c * qw + 1, 8, qw - 3, 16); }
  }
  const sx = (W - left - right) / maxSpan;
  lanes.forEach((L, i) => {
    const y = top + i * (laneH + 3);
    octx.fillStyle = C.muted; octx.fillText(`T${L.t} ${ompPlan.hybrid ? (L.sp === 1 ? 'P' : 'E') : ''}`, 8, y + laneH * .72);
    octx.fillStyle = 'rgba(255,255,255,.03)'; octx.fillRect(left, y, W - left - right, laneH);
    L.jobs.forEach(j => {
      if (j.s > now) return;
      const e = Math.min(j.e, now);
      const hue = C.chunkHueFrom + (j.c / NCHUNK) * C.chunkHueSpan;
      octx.fillStyle = `hsla(${hue},70%,62%,${e < j.e ? .45 : .8})`;
      octx.fillRect(left + j.s * sx + 1, y + 1, Math.max(1, (e - j.s) * sx - 2), laneH - 2);
      if ((j.e - j.s) * sx > 18 && e === j.e) { octx.fillStyle = C.onAccent; octx.fillText(String(j.c), left + j.s * sx + 4, y + laneH * .72); }
    });
    if (ompProgress >= 1 && L.end < span - 1e-6) {
      const x0 = left + L.end * sx, x1 = left + span * sx;
      octx.save(); octx.beginPath(); octx.rect(x0, y, x1 - x0, laneH); octx.clip();
      octx.strokeStyle = 'rgba(243,139,139,.45)'; for (let k = x0 - laneH; k < x1; k += 6) { octx.beginPath(); octx.moveTo(k, y + laneH); octx.lineTo(k + laneH, y); octx.stroke(); }
      octx.restore();
    }
  });
  if (ompProgress >= 1) { octx.strokeStyle = C.warn; octx.setLineDash([3, 3]); octx.beginPath(); octx.moveTo(left + span * sx, top - 6); octx.lineTo(left + span * sx, top + lanes.length * (laneH + 3)); octx.stroke(); octx.setLineDash([]); }
}
function ompRun() {
  ompPlan = ompPlanMake();
  // fixed time axis: the static schedule's span, so both schedules compare on one scale
  const saved = ompSched; ompSched = 'static'; const ref = ompPlanMake().span; ompSched = saved;
  ompPlan.maxRef = Math.max(ref, ompPlan.span);
  const idleLanes = ompPlan.lanes.filter(l => ompPlan.span - l.end > 0.3).length;
  const msg = ompSched === 'dynamic'
    ? `<strong>schedule(dynamic):</strong> each thread grabs the next chunk as soon as it finishes, so ${ompPlan.hybrid ? 'faster P-cores simply take more chunks and ' : ''}all threads finish within about one chunk of each other.`
    : `<strong>schedule(static):</strong> chunks are split evenly up front. ${ompPlan.hybrid && ompPlan.T > 1 ? 'The slower E-core threads finish last, and ' + idleLanes + ' thread(s) sit idle (hatched) waiting for them.' : 'With equal-speed cores and an even split this works well, but any imbalance leaves threads idle.'}`;
  if (RM) { ompProgress = 1; ompDraw(); $('#ompExplain').innerHTML = msg; return; }
  ompProgress = 0; ompT0 = performance.now(); ompRunning = true; $('#ompExplain').innerHTML = 'Distributing chunks…';
  const step = t => { if (!ompRunning) return; ompProgress = Math.min(1, (t - ompT0) / 2600); ompDraw(); if (ompProgress < 1) requestAnimationFrame(step); else { ompRunning = false; $('#ompExplain').innerHTML = msg; } };
  requestAnimationFrame(step);
}
$('#ompT').addEventListener('input', () => { $('#ompTO').textContent = $('#ompT').value; ompRunning = false; ompProgress = 1; ompRun(); });
$('#ompHybrid').addEventListener('change', ompRun);
$$('#ompSched button').forEach(b => b.addEventListener('click', () => { $$('#ompSched button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); ompSched = b.dataset.s; ompRun(); }));
$('#ompRun').addEventListener('click', ompRun);
addEventListener('resize', () => { if (!$('#p-omp').hidden) ompDraw(); });
onVisible(ompCanvas, v => { if (!v) { ompRunning = false; ompProgress = 1; ompDraw(); } });

/* ============================================================
   CLI — flags table + simulated terminal
   ============================================================ */
const FLAGS = [
  ['-m, --model <path>', 'GGUF model file (required)'], ['-p, --prompt <text>', 'prompt (single-shot unless -i is given)'], ['-i, --interactive', 'multi-turn chat mode'],
  ['-s, --system <text>', 'system prompt (default: "You are a helpful assistant.")'], ['--raw', 'do not apply a chat template to the prompt'],
  ['-n, --n-predict <int>', 'max tokens to generate per turn (default 256, -1 = until ctx full)'], ['-c, --ctx-size <int>', 'context size / KV-cache length (default 2048)'],
  ['-t, --threads <int>', 'OpenMP threads (default: all cores)'], ['-b, --batch-size <int>', 'prefill chunk size (default 512)'], ['--temp <float>', 'temperature, 0 = greedy (default 0.8)'],
  ['--top-k <int>', 'top-k sampling, 0 = off (default 40)'], ['--top-p <float>', 'nucleus sampling, 1 = off (default 0.95)'], ['--repeat-penalty <f>', 'repetition penalty, 1 = off (default 1.1)'],
  ['--repeat-last-n <int>', 'window for the repetition penalty (default 64)'], ['--seed <uint64>', 'RNG seed (default: random)'], ['--verbose', 'print model/loader details'], ['-h, --help', 'show this help'],
];
$('#flagBody').innerHTML = FLAGS.map(([f, d]) => `<tr><td><code>${esc(f)}</code></td><td>${esc(d)}</td></tr>`).join('');
const USAGE_OPTS = [
  ['-m, --model <path>', 'GGUF model file (required)'], ['-p, --prompt <text>', 'prompt (single-shot unless -i is given)'], ['-i, --interactive', 'multi-turn chat mode'],
  ['-s, --system <text>', 'system prompt (default: "You are a helpful assistant.")'], ['    --raw', 'do not apply a chat template to the prompt'],
  ['-n, --n-predict <int>', 'max tokens to generate per turn (default 256, -1 = until ctx full)'], ['-c, --ctx-size <int>', 'context size / KV-cache length (default 2048)'],
  ['-t, --threads <int>', 'OpenMP threads (default: all cores)'], ['-b, --batch-size <int>', 'prefill chunk size (default 512)'], ['    --temp <float>', 'temperature, 0 = greedy (default 0.8)'],
  ['    --top-k <int>', 'top-k sampling, 0 = off (default 40)'], ['    --top-p <float>', 'nucleus sampling, 1 = off (default 0.95)'], ['    --repeat-penalty <f>', 'repetition penalty, 1 = off (default 1.1)'],
  ['    --repeat-last-n <int>', 'window for the repetition penalty (default 64)'], ['    --seed <uint64>', 'RNG seed (default: random)'], ['    --verbose', 'print model/loader details'], ['-h, --help', 'show this help'],
];
const usage = argv0 => `Usage: ${argv0} -m <model.gguf> [options]\n\nOptions:\n` + USAGE_OPTS.map(([f, d]) => '  ' + f.padEnd(24) + '  ' + d).join('\n') +
  `\n\nExamples:\n  ${argv0} -m Llama-3.2-1B-Instruct-Q8_0.gguf -p "Why is the sky blue?"\n  ${argv0} -m tinyllama-1.1b-chat.Q4_0.gguf -i --temp 0.7`;

const termOut = $('#termOut'), termIn = $('#termIn'), termPS = $('#termPS');
const T = { mode: 'shell', profile: false, argv0: 'turbo_chat', hist: [], hi: 0 };
function tprint(text, cls) { const s = h('span', cls || ''); s.textContent = text + '\n'; termOut.appendChild(s); termOut.scrollTop = termOut.scrollHeight; }
function tline(html) { const s = h('span'); s.innerHTML = html + '\n'; termOut.appendChild(s); termOut.scrollTop = termOut.scrollHeight; }
function splitArgs(s) { const out = []; const re = /"([^"]*)"|'([^']*)'|(\S+)/g; let m; while ((m = re.exec(s))) out.push(m[1] ?? m[2] ?? m[3]); return out; }
const NUM_FLAGS = { '-n': 'n', '--n-predict': 'n', '-c': 'ctx', '--ctx-size': 'ctx', '-t': 't', '--threads': 't', '-b': 'b', '--batch-size': 'b', '--temp': 'temp', '--top-k': 'topk', '--top-p': 'topp', '--repeat-penalty': 'rep', '--repeat-last-n': 'rln', '--seed': 'seed' };
const README_SAMPLE = { model: 'Llama-3.2-3B-Instruct-Q4_K_M.gguf', prompt: 'What is the capital of France?' };
function perfLine() { return '[perf] prefill: … tok in … ms (… tok/s) | decode: … tok in … ms (… tok/s, … ms/tok) | peak RSS: … MB'; }
function profileTable() {
  const row = (a, b, c, d) => '[profile] ' + a.padEnd(22) + b.padStart(12) + c.padStart(10) + d.padStart(12);
  tprint(''); tprint(row('op', 'total ms', 'calls', 'ms/call'), 'dim');
  ['matmul.weights', 'attention.core', 'rmsnorm', 'swiglu', 'embedding'].forEach(o => tprint(row(o, '…', '…', '…'), 'dim'));
  tprint('# rows are sorted by total time; ops that never ran are omitted (matmul.fp32_generic may also appear)', 'dim');
}
function turbo(args) {
  const o = { model: '', prompt: '', i: false, raw: false, ctx: 2048, temp: 0.8, topk: 40, topp: 0.95, rep: 1.1, seed: null, b: 512 };
  try {
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      const need = () => { if (i + 1 >= args.length) throw new Error('missing value for ' + a); return args[++i]; };
      if (a === '-h' || a === '--help') { tprint(usage(T.argv0)); return; }
      else if (a === '-m' || a === '--model') o.model = need();
      else if (a === '-p' || a === '--prompt') o.prompt = need();
      else if (a === '-s' || a === '--system') need();
      else if (a === '-i' || a === '--interactive') o.i = true;
      else if (a === '--raw') o.raw = true;
      else if (a === '--verbose') o.verbose = true;
      else if (a in NUM_FLAGS) { const v = need(); const n = Number(v); if (!isFinite(n)) throw new Error('stoi/stof: invalid argument'); o[NUM_FLAGS[a]] = n; }
      else if (!o.model && a && a[0] !== '-') o.model = a;
      else throw new Error('unknown argument: ' + a);
    }
    if (!o.model) { tprint(usage(T.argv0)); return; }
    if (o.ctx < 16) throw new Error('--ctx-size must be >= 16');
    if (o.b < 1) throw new Error('--batch-size must be >= 1');
  } catch (e) { tprint('error: ' + e.message + '\n', 'err'); tprint(usage(T.argv0)); return; }
  if (!o.prompt) o.i = true;
  const isSample = o.model === README_SAMPLE.model;
  const tplName = o.raw ? 'raw' : /llama-3/i.test(o.model) ? 'llama3' : /tinyllama/i.test(o.model) ? 'zephyr' : '…';
  if (isSample) tprint('[turbo] model: Llama 3.2 3B Instruct (llama, 28 layers, d=3072, heads 24/8, vocab 128256)', 'dim');
  else tprint('[turbo] model: … (llama, … layers, d=…, heads …/…, vocab …)', 'dim');
  tprint(`[turbo] template: ${tplName} | ctx ${o.ctx} | threads … | temp ${+o.temp} top-k ${o.topk} top-p ${+o.topp} repeat ${+o.rep} seed ${o.seed ?? '…'}`, 'dim');
  tprint(isSample ? '[turbo] mmap+parse: 35.0 ms | total load: 140.0 ms | file: 1925.8 MB' : '[turbo] mmap+parse: … ms | total load: … ms | file: … MB', 'dim');
  if (isSample) tprint('# the three lines above are the README\'s sample output', 'acc2');
  if (o.prompt) {
    if (o.i) tprint('> ' + o.prompt);
    if (isSample && o.prompt === README_SAMPLE.prompt && o.temp === 0 && !o.raw) {
      tprint('The capital of France is Paris.');
      tprint('\n[perf] prefill: 28 tok in ... ms (... tok/s) | decode: 7 tok in ... ms (... tok/s, ... ms/tok) | peak RSS: 2041 MB', 'dim');
      tprint('# output reproduced from the README sample; the browser did not run a model', 'acc2');
    } else if (o.prompt === FIXED_PROMPT && !o.raw) {
      tprint(OUTPUT_TEXT);
      tprint('\n' + perfLine(), 'dim');
      tprint('# pre-written answer for the simulated prompt; the browser did not run a model', 'acc2');
    } else {
      tprint('[simulated: model text is not generated in the browser]', 'wrn');
      tprint('\n' + perfLine(), 'dim');
    }
  }
  if (o.i) {
    tprint("[turbo] interactive mode: type a message, '/reset' to clear context, '/exit' (or Ctrl+C at the prompt) to quit.", 'dim');
    T.mode = 'chat'; termPS.textContent = '>';
  } else if (T.profile) { profileTable(); T.profile = false; }
}
function runCmd(raw) {
  const line = raw.trim();
  if (T.mode === 'chat') {
    tline('<span class="acc">&gt;</span> ' + esc(raw));
    if (!line) return;
    if (['/exit', '/quit', 'exit', 'quit'].includes(line)) { T.mode = 'shell'; termPS.textContent = '$'; if (T.profile) { profileTable(); T.profile = false; } return; }
    if (line === '/reset') { tprint('[turbo] context cleared.', 'dim'); return; }
    tprint('[simulated reply: the browser cannot run the model]', 'wrn'); tprint('\n' + perfLine(), 'dim'); return;
  }
  tline('<span class="acc">$</span> ' + esc(raw));
  if (!line) return;
  let args = splitArgs(line);
  T.profile = false;
  if (/^TURBO_PROFILE=/.test(args[0])) { T.profile = args[0] !== 'TURBO_PROFILE=0'; args = args.slice(1); }
  else if (/^TURBO_REF_DOT=/.test(args[0])) { tprint('# TURBO_REF_DOT=1: quantized dot products use dequantize-then-FP32 (debug)', 'acc2'); args = args.slice(1); }
  const cmd = args[0] || '', rest = args.slice(1), base = cmd.replace(/^(\.\/)?(build\/)?/, '').replace(/\.exe$/, '');
  if (cmd === 'help') {
    tprint('Simulated commands (output format follows the real programs):', 'acc2');
    ['turbo_chat --help', 'turbo_chat -m <model.gguf> -p "<prompt>" [flags]', 'turbo_chat -m <model.gguf> -i       (then /reset, /exit)', 'TURBO_PROFILE=1 build/turbo_chat -m model.gguf -p "Hi" -n 64', 'build/run_loader model.gguf [--dump-row <tensor> <row>]', 'build/benchmark_gemm · build/benchmark_quant', 'clear'].forEach(l => tprint('  ' + l));
    return;
  }
  if (cmd === 'clear') { termOut.innerHTML = ''; return; }
  if (base === 'turbo_chat') { T.argv0 = cmd; turbo(rest); return; }
  if (base === 'run_loader') {
    if (!rest[0]) { tprint('Usage: ' + cmd + ' <model.gguf> [--dump-row <tensor> <row> [count]]'); return; }
    if (rest[1] === '--dump-row') { tprint(`# ${rest[2] || '<tensor>'} row ${rest[3] || '0'}: one dequantized value per line (printf "%.9g")`, 'acc2'); tprint('…\n…\n…', 'dim'); tprint('# values come from your model file; none are shown here', 'wrn'); return; }
    tprint('Model: … [llama]  GGUF v…\n  layers=… hidden=… ffn=… heads=… kv_heads=… head_dim=…\n  ctx_train=… rope_base=… rms_eps=…\n  vocab=… tokenizer=…/… bos=… eos=…\n  tensors=… data_offset=…', 'dim');
    tprint('\nTensors:\n  token_embd.weight  …  […, …]\n  blk.0.attn_norm.weight  …  […]\n  blk.0.attn_q.weight  …  […, …]\n  …', 'dim');
    tprint('# format from GGUFLoader::print_summary(); values depend on the file', 'acc2'); return;
  }
  if (base === 'benchmark_gemm') {
    tprint('--- Turbo Engine Benchmark Suite ---\n');
    [256, 512, 1024, 2048].forEach(n => { tprint(`Benchmarking GEMM: ${n}x${n} * ${n}x${n}`); tprint('Average Latency : … ms\nCompute         : … GFLOPS\nBandwidth       : … GB/s', 'dim'); tprint('-'.repeat(50), 'dim'); });
    tprint('# no published results: run it on your hardware', 'wrn'); return;
  }
  if (base === 'benchmark_quant') {
    tprint('--- Turbo.cpp GEMM Benchmark ---\nMatrix Dimensions: [4096x4096]');
    tprint('FP32 Matmul: … ms | Bandwidth: … GB/s\nQ8_0 Matmul: … ms | Bandwidth: … GB/s\nQ8_0 Speedup Factor: …x\n\nQ4_0 Matmul: … ms | Bandwidth: … GB/s\nQ4_0 Speedup Factor: …x', 'dim');
    tprint('# no published results: run it on your hardware', 'wrn'); return;
  }
  if (base === 'run_generation') { tprint('# minimal library example: greedy, ctx 1024; prints the prompt continuation', 'acc2'); tprint('[simulated: model text is not generated in the browser]', 'wrn'); return; }
  if (['cmake', 'ctest', 'git', 'pacman', 'make', 'ninja'].includes(cmd)) { tprint(`${cmd}: not available in this simulation. See the Documentation section for the exact build steps.`, 'wrn'); return; }
  tprint(`${cmd}: command not found in this simulation (type 'help')`, 'err');
}
$('#termForm').addEventListener('submit', e => { e.preventDefault(); const v = termIn.value; if (v.trim()) { T.hist.push(v); T.hi = T.hist.length; } termIn.value = ''; runCmd(v); });
termIn.addEventListener('keydown', e => {
  if (e.key === 'ArrowUp' && T.hist.length) { e.preventDefault(); T.hi = Math.max(0, T.hi - 1); termIn.value = T.hist[T.hi]; }
  else if (e.key === 'ArrowDown' && T.hist.length) { e.preventDefault(); T.hi = Math.min(T.hist.length, T.hi + 1); termIn.value = T.hist[T.hi] || ''; }
  else if (e.key === 'c' && e.ctrlKey && !termIn.selectionEnd) { if (T.mode === 'chat') { e.preventDefault(); tprint('^C', 'dim'); T.mode = 'shell'; termPS.textContent = '$'; } }
});
$('#termOut').addEventListener('click', () => { if (!getSelection().toString()) termIn.focus({ preventScroll: true }); });
const CMDS = [
  ['Single prompt (README sample)', 'turbo_chat -m Llama-3.2-3B-Instruct-Q4_K_M.gguf -p "What is the capital of France?" --temp 0'],
  ['Single prompt', 'turbo_chat -m Llama-3.2-1B-Instruct-Q8_0.gguf -p "Why is the sky blue?"'],
  ['Inspect a GGUF file', 'build/run_loader model.gguf'],
  ['Help', 'turbo_chat --help'],
];
$('#cmdList').innerHTML = CMDS.map(([t, c], i) => `<div class="cmd"><div class="top"><span>${t}</span><span class="acts"><button class="mini" data-run="${i}" type="button">run ▸</button><button class="mini copy" type="button" data-copy="${esc(c)}">copy</button></span></div><code>${esc(c)}</code></div>`).join('');
let typing = false;
$('#cmdList').addEventListener('click', async e => {
  const b = e.target.closest('[data-run]'); if (!b || typing) return;
  typing = true; const c = CMDS[+b.dataset.run][1];
  if (T.mode === 'chat') runCmd('/exit');
  termIn.value = '';
  for (let i = 0; i < c.length; i += RM ? c.length : 2) { termIn.value = c.slice(0, i + 2); await sleep(8); }
  termIn.value = ''; T.hist.push(c); T.hi = T.hist.length; runCmd(c); typing = false;
});
tprint('# Turbo.cpp CLI · simulated terminal', 'acc2');
tprint("# type 'help', or use the example commands. Nothing here executes native code.", 'dim');

/* ============================================================
   BENCHMARKS — methodology steps
   ============================================================ */
const BTXT = {
  gemm: ['Sizes go from cache-friendly (256) toward RAM-bound (2048), as the source comment puts it. A and B are filled with constant dummy values.', 'Inside the kernel, A and B are packed into contiguous tiles so the inner AVX2+FMA loop streams unit-stride memory.', 'One untimed warm-up call (to warm caches and spin up the thread pool), then 10 timed runs, averaged.', 'GFLOPS = 2·M·N·K / avg time. GB/s = 4·(M·K + K·N + M·N) bytes / avg time, a nominal count of A, B and C traffic. Report your CPU, core count, compiler and flags alongside the numbers.'],
  quant: ['One row of activations against a 4096×4096 weight: the shape of a single decode step\'s projection, which is bound by memory bandwidth.', 'The same shape in three storage formats, filled with constant dummy data (FP32 ones, zeroed quant blocks). Fewer bytes per weight means less data to stream per call.', 'Each format gets an untimed warm-up, then 100 timed X.matmul(W) calls. Tensor::matmul dispatches on dtype: the quantized tensors take the row-wise block kernels.', 'Bandwidth = weight bytes only (4096² × 4 B, or blocks × 34 B / 18 B) divided by the average time, in GiB/s printed as "GB/s". Speedup = FP32 ms / quant ms on the same machine.'],
};
$$('.flow-d').forEach(fd => {
  const key = fd.dataset.bench, out = fd.nextElementSibling;
  const show = b => { $$('button', fd).forEach(x => x.classList.toggle('sel', x === b)); out.textContent = BTXT[key][+b.dataset.i]; };
  $$('button', fd).forEach(b => { b.addEventListener('click', () => show(b)); b.addEventListener('mouseenter', () => show(b)); });
  show($('button', fd));
});

/* ============================================================
   TEST COVERAGE MAP — names copied from tests/*.cpp
   ============================================================ */
const COV = [
  ['Quantization parity', 'tests/test_quant.cpp', ['QuantParity.Avx2MatchesScalarAndFp32Reference', 'QuantParity.MatmulRoutesToBlockKernels', 'QuantParity.EmbeddingRowExtraction', 'Quantization.Q8KQuantizationRoundTrip', 'Quantization.BlockLayoutsAreBinaryExact', 'Quantization.ScalarDotProductQ8_0', 'Quantization.ScalarDotProductQ4_0'], 'QuantParity runs per format: Q8_0 · Q4_0 · Q4_K · Q6_K'],
  ['Synthetic GGUF model', 'tests/test_model.cpp', ['SyntheticModelLoader.HyperParametersArePlumbed', 'SyntheticModelLoader.Fp32WeightOrientation', 'SyntheticModel.ForwardMatchesNaiveReference', 'SyntheticModel.KVCacheIncrementalDecodeMatchesFullForward'], 'SyntheticModel runs with FP32 and Q8_0 weights; prefill+decode vs full forward'],
  ['Tokenizer', 'tests/test_tokenizer.cpp', ['TokenizerTest.BasicBPEEncodeDecode', 'TokenizerTest.GGUFIntegration', 'TokenizerTest.BPE_HelloWorld_Merge', 'TokenizerTest.Llama3BpeMergesAndRoundTrip', 'TokenizerTest.ControlTokensParsedAndHidden', 'TokenizerTest.SentencePieceSpacePrefixAndByteFallback', 'TokenizerTest.Utf8StreamBufferHoldsPartialSequences'], 'BPE + SentencePiece round-trips, control tokens, UTF-8 streaming'],
  ['RoPE', 'tests/test_rope.cpp', ['RoPETest.AdjacentPairsMatchReference', 'RoPETest.NeoxPairsMatchReference', 'RoPETest.FrequencyFactorsDivideTheta', 'RoPETest.PositionOffsetAnd4DLayout'], 'against hand-computed values'],
  ['Sampler', 'tests/test_sampler.cpp', ['SamplerTest.GreedyAndTopK1AreArgmax', 'SamplerTest.FixedSeedIsDeterministic', 'SamplerTest.TopPRestrictsToNucleus', 'SamplerTest.RepeatPenaltyDemotesHistoryTokens'], ''],
  ['Neural network layers', 'tests/test_nn.cpp', ['LayerTest.LinearForwardPass', 'LayerTest.SwiGLUForwardPass', 'LayerTest.SwiGLUInvalidShape', 'LayerTest.EmbeddingForwardPass', 'LayerTest.EmbeddingOutOfBounds', 'LayerTest.RMSNormForwardPass'], ''],
  ['Tensor file · softmax', 'tests/test_tensor.cpp', ['LayerTest.NumericallyStableSoftmax'], 'tensor views and matmul are exercised indirectly by the quant and model tests'],
];
$('#cov').innerHTML = COV.map(([t, f, list, p]) => `<div class="cov-c"><h4>${t}</h4><span class="f">${f}</span><ul>${list.map(n => `<li>${n}</li>`).join('')}</ul>${p ? `<p class="p" style="margin:8px 0 0">${p}</p>` : ''}</div>`).join('') +
  `<div class="cov-c gap"><h4>No dedicated test</h4><span class="f" style="color:var(--text-muted)">honest gaps</span><ul><li>tensor view ops (reshape, transpose, slice)</li><li>chat template detection</li><li>generate() loop</li><li>GGUF loader error paths</li><li>FP32 packed GEMM</li><li>profiler · CLI</li></ul></div>`;

/* ============================================================
   ROADMAP
   ============================================================ */
const ROAD = [
  ['GGUF model loading', 'mmap-backed loader for GGUF v2/v3, with hyper-parameters read from metadata.', 1],
  ['Tensor runtime', 'Strided Storage/Tensor views with O(1) reshape, transpose, slice and broadcast.', 1],
  ['Quantized kernels', 'FP32, FP16, Q8_0, Q4_0, Q4_K and Q6_K, each with scalar and AVX2 kernels.', 1],
  ['Transformer components', 'Embedding, RMSNorm, RoPE, GQA attention, SwiGLU and TransformerBlock.', 1],
  ['Tokenization', 'Byte-level BPE (Llama-3) and SentencePiece (Llama-2, TinyLlama).', 1],
  ['KV cache', 'Per-layer FP32 cache, with chunked prefill then incremental decode.', 1],
  ['CLI generation', 'turbo_chat: single-shot, interactive, raw mode, sampling flags and telemetry.', 1],
  ['Benchmark programs', 'benchmark_gemm and benchmark_quant.', 1],
  ['GoogleTest suite', 'Parity, model, tokenizer, RoPE, sampler and layer tests.', 1],
  ['Additional CPU kernel optimizations', 'A possible direction. Not implemented.', 0],
  ['Broader architecture support', 'A possible direction. Not implemented.', 0],
  ['Expanded benchmark coverage', 'A possible direction, including published results with hardware details. Not implemented.', 0],
  ['Further memory optimizations', 'A possible direction. Not implemented.', 0],
  ['Additional quantization formats', 'A possible direction. Not implemented.', 0],
  ['Improved runtime profiling', 'A possible direction. Not implemented.', 0],
];
const road = $('#roadTrack');
road.innerHTML = ROAD.map(([t, d, done]) => `<div class="ms ${done ? '' : 'prop'}"><div class="dot"></div><span class="tag ${done ? 'ok' : 'prop'}">${done ? 'implemented' : 'proposed'}</span><h4 style="margin-top:10px">${t}</h4><p>${d}</p></div>`).join('');
road.style.setProperty('--split', (ROAD.filter(r => r[2]).length / ROAD.length * 100) + '%');

/* ============================================================
   DOCS — OS tabs
   ============================================================ */
const BUILD = {
  nix: 'cmake -S . -B build -DCMAKE_BUILD_TYPE=Release\ncmake --build build -j\nctest --test-dir build --output-on-failure',
  win: 'pacman -S mingw-w64-ucrt-x86_64-gcc mingw-w64-ucrt-x86_64-cmake mingw-w64-ucrt-x86_64-ninja\ncmake -S . -B build-mingw -G Ninja -DCMAKE_BUILD_TYPE=Release\ncmake --build build-mingw -j\nctest --test-dir build-mingw --output-on-failure',
};
const osBtns = $$('#osTabs button');
function osSel(os) { osBtns.forEach(b => b.setAttribute('aria-selected', String(b.dataset.os === os))); $('#build-nix').hidden = os !== 'nix'; $('#build-win').hidden = os !== 'win'; $('#buildCopy').dataset.copy = BUILD[os]; }
osBtns.forEach(b => b.addEventListener('click', () => osSel(b.dataset.os)));
osSel(/Win/.test(navigator.platform || navigator.userAgent) ? 'win' : 'nix');
}
