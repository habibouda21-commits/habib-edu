'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB SMART BOARD – محرك الرسم (Vector Ink Engine)
   • كل كتابة تُحفظ كمسار رقمي قابل للتحرير (نقاط + ضغط) وليس صورة.
   • 4 طبقات: الخلفية/PDF · الحبر المثبّت · الخط الجاري (منخفض التأخير) · الأدوات والتحديد.
   • القلم: ضغط · نقاط مدمجة (coalesced) · رفض راحة اليد · إصبعان للتكبير والتحريك.
   ========================================================= */
const SBE = (() => {
  const S = SBSci, GAP = 60, CM = 40;   // 1 سم = 40 وحدة
  const dist = (a, b, c, d) => Math.hypot(c - a, d - b);
  const segDist = (px, py, x1, y1, x2, y2) => { const L = (x2 - x1) ** 2 + (y2 - y1) ** 2; let t = L ? ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - x1 - t * (x2 - x1), py - y1 - t * (y2 - y1)); };
  const rid = () => Math.random().toString(36).slice(2, 10);
  const RTL = /[֐-ࣿ]/;
  /* ---------- مقاس العناصر ---------- */
  const BB = new WeakMap();
  function bbox(it) {
    let b = BB.get(it); if (b) return b;
    if (it.t === 's') { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const p = it.p; for (let i = 0; i < p.length; i += 3) { if (p[i] < x0) x0 = p[i]; if (p[i] > x1) x1 = p[i]; if (p[i + 1] < y0) y0 = p[i + 1]; if (p[i + 1] > y1) y1 = p[i + 1]; } const m = it.w * 1.2; b = [x0 - m, y0 - m, x1 + m, y1 + m]; }
    else if (it.t === 'sh') { const m = it.w + (it.k === 'arrow' || it.k === 'darrow' ? 20 : 2); b = [Math.min(it.a[0], it.b[0]) - m, Math.min(it.a[1], it.b[1]) - m, Math.max(it.a[0], it.b[0]) + m, Math.max(it.a[1], it.b[1]) + m]; }
    else if (it.t === 'tx') { const lines = textLines(it); b = [it.x, it.y, it.x + it.w, it.y + lines.length * it.s * 1.45 + 8]; }
    else if (it.t === 'eq') { b = [it.x, it.y - it.s, it.x + (it.mw || eqWidth(it)), it.y + it.s * .45]; }
    else if (it.t === 'tb') { b = [it.x, it.y, it.x + it.cw.reduce((a, c) => a + c, 0), it.y + it.rh * it.v.length]; }
    else b = [it.x, it.y, it.x + it.w, it.y + it.h];
    BB.set(it, b); return b;
  }
  const dirty = it => BB.delete(it);
  let mctx = null; const measure = () => mctx || (mctx = document.createElement('canvas').getContext('2d'));
  function eqWidth(it) { const c = measure(); let w = 0; for (const r of S.eqRuns(it.v, it.m)) { c.font = `${(r.v === 'n' ? it.s : it.s * .62)}px Cairo, sans-serif`; w += c.measureText(r.t).width; } it.mw = w; return w; }
  const TL = new WeakMap();
  function textLines(it) { const k = TL.get(it); if (k && k.v === it.v && k.w === it.w && k.s === it.s) return k.lines; const c = measure(); c.font = `${it.b ? 700 : 400} ${it.s}px Cairo, sans-serif`; const out = [];
    for (const para of String(it.v).split('\n')) { const words = para.split(/(\s+)/); let line = ''; for (const w of words) { const t = line + w; if (c.measureText(t).width > it.w - 8 && line.trim()) { out.push(line); line = w.trimStart(); } else line = t; } out.push(line); }
    TL.set(it, {v:it.v, w:it.w, s:it.s, lines:out}); return out; }

  /* ---------- رسم العناصر (إحداثيات الصفحة) ---------- */
  const assets = {img:new Map(), pdf:new Map(), pdfDocs:new Map()};
  let onAsset = () => {};
  function imgOf(key) {
    let e = assets.img.get(key); if (e) return e.ready ? e.im : null;
    e = {ready:false}; assets.img.set(key, e);
    SBStore.getBlob(key).then(blob => { if (!blob) return; const im = new Image(); im.onload = () => { e.ready = true; e.im = im; onAsset(); }; im.src = URL.createObjectURL(blob); });
    return null;
  }
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/';
  let pdfLib = null;
  async function pdfjs() { if (pdfLib) return pdfLib; const lib = await import(PDFJS + 'pdf.min.mjs'); try { const code = await (await fetch(PDFJS + 'pdf.worker.min.mjs')).text(); lib.GlobalWorkerOptions.workerPort = new Worker(URL.createObjectURL(new Blob([code], {type:'text/javascript'})), {type:'module'}); } catch { lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs'; } pdfLib = lib; return lib; }
  async function pdfDoc(key) { if (!assets.pdfDocs.has(key)) assets.pdfDocs.set(key, (async () => { const lib = await pdfjs(), blob = await SBStore.getBlob(key); if (!blob) throw new Error('ملف PDF غير متاح على هذا الجهاز'); return lib.getDocument({data:new Uint8Array(await blob.arrayBuffer())}).promise; })()); return assets.pdfDocs.get(key); }
  // صفحة PDF مصيّرة بدقة تناسب التكبير الحالي (تُخزَّن مؤقتًا بمستويات)
  function pdfPage(pg, scale) {
    const lvl = scale > 2.2 ? 3 : scale > 1.2 ? 2 : scale > .6 ? 1 : .5, key = `${pg.pdf.k}#${pg.pdf.n}@${lvl}`; let e = assets.pdf.get(key);
    if (e) return e.ready ? e.c : (assets.pdf.get(`${pg.pdf.k}#${pg.pdf.n}@1`)?.c || null);
    e = {ready:false}; assets.pdf.set(key, e);
    pdfDoc(pg.pdf.k).then(async doc => { const p = await doc.getPage(pg.pdf.n), v1 = p.getViewport({scale:1}), sc = Math.min(4096 / v1.width, pg.w * lvl * (devicePixelRatio || 1) / v1.width), vp = p.getViewport({scale:sc});
      const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height); await p.render({canvasContext:c.getContext('2d'), viewport:vp}).promise; e.c = c; e.ready = true; onAsset(); }).catch(err => { e.err = err.message; });
    return null;
  }
  function strokeWidths(it) {
    const p = it.p, n = p.length / 3, out = new Float32Array(n), k = it.k;
    for (let i = 0; i < n; i++) { const pr = p[i * 3 + 2] || .5; let w = k === 'ink' ? it.w * (.3 + 1.25 * pr) : k === 'pencil' ? it.w * (.55 + .7 * pr) : k === 'hl' ? it.w : it.w * (.78 + .45 * pr);
      if (k === 'ink') { const tap = Math.min(1, (i + 1) / 4, (n - i) / 4); w *= .45 + .55 * tap; } out[i] = w; }
    return out;
  }
  function drawStroke(c, it) {
    const p = it.p, n = p.length / 3; if (!n) return;
    c.save(); c.strokeStyle = c.fillStyle = it.c; c.lineCap = it.k === 'hl' ? 'square' : 'round'; c.lineJoin = 'round'; c.globalAlpha = it.k === 'hl' ? .38 : it.k === 'pencil' ? .82 * (it.o ?? 1) : (it.o ?? 1);
    if (it.k === 'hl') c.globalCompositeOperation = 'multiply';
    if (n === 1) { c.beginPath(); c.arc(p[0], p[1], it.w / 2, 0, 7); c.fill(); c.restore(); return; }
    const ws = strokeWidths(it); let uniform = true; for (let i = 1; i < n; i++) if (Math.abs(ws[i] - ws[0]) > .25) { uniform = false; break; }
    if (uniform) { c.lineWidth = ws[0]; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i * 3], p[i * 3 + 1], (p[i * 3] + p[i * 3 + 3]) / 2, (p[i * 3 + 1] + p[i * 3 + 4]) / 2); c.lineTo(p[(n - 1) * 3], p[(n - 1) * 3 + 1]); c.stroke(); }
    else { let mx = p[0], my = p[1]; for (let i = 1; i < n; i++) { const x = p[i * 3], y = p[i * 3 + 1], nx = i < n - 1 ? (x + p[i * 3 + 3]) / 2 : x, ny = i < n - 1 ? (y + p[i * 3 + 4]) / 2 : y;
      c.lineWidth = (ws[i - 1] + ws[i]) / 2; c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(x, y, nx, ny); c.stroke(); mx = nx; my = ny; } }
    if (it.k === 'pencil') { c.globalAlpha = .18; c.lineWidth = Math.max(.6, ws[0] * .35); c.beginPath(); for (let i = 0; i < n; i++) { const j = ((i * 7919) % 13) / 13 - .5; c[i ? 'lineTo' : 'moveTo'](p[i * 3] + j * ws[0], p[i * 3 + 1] - j * ws[0]); } c.stroke(); }
    c.restore();
  }
  function drawShape(c, it) {
    const [x1, y1] = it.a, [x2, y2] = it.b; c.save(); c.strokeStyle = it.c; c.fillStyle = it.f || it.c; c.lineWidth = it.w; c.lineCap = 'round'; c.lineJoin = 'round'; if (it.k === 'dash') c.setLineDash([it.w * 3, it.w * 2.5]);
    c.beginPath();
    if (it.k === 'rect') c.rect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
    else if (it.k === 'ellipse') c.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, Math.PI * 2);
    else if (it.k === 'tri') { c.moveTo((x1 + x2) / 2, Math.min(y1, y2)); c.lineTo(Math.max(x1, x2), Math.max(y1, y2)); c.lineTo(Math.min(x1, x2), Math.max(y1, y2)); c.closePath(); }
    else if (it.k === 'rtri') { c.moveTo(Math.min(x1, x2), Math.min(y1, y2)); c.lineTo(Math.min(x1, x2), Math.max(y1, y2)); c.lineTo(Math.max(x1, x2), Math.max(y1, y2)); c.closePath(); }
    else if (it.k === 'circle') { const r = Math.hypot(x2 - x1, y2 - y1); c.arc(x1, y1, r, 0, Math.PI * 2); }
    else { c.moveTo(x1, y1); c.lineTo(x2, y2); }
    if (it.f && it.k !== 'line' && it.k !== 'arrow' && it.k !== 'darrow' && it.k !== 'dash') { c.globalAlpha = .22; c.fill(); c.globalAlpha = 1; }
    c.stroke(); c.setLineDash([]);
    const hs = Math.max(14, it.w * 4); c.fillStyle = it.c;
    if (it.k === 'arrow' || it.k === 'darrow') S.arrowHead(c, x1, y1, x2, y2, hs); if (it.k === 'darrow') S.arrowHead(c, x2, y2, x1, y1, hs);
    if (it.lab) { c.font = `600 ${Math.max(20, it.w * 7)}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(it.lab, (x1 + x2) / 2, (y1 + y2) / 2 - hs); }
    c.restore();
  }
  function drawText(c, it) { const lines = textLines(it), rtl = RTL.test(it.v); c.save(); c.fillStyle = it.c; c.font = `${it.b ? 700 : 400} ${it.s}px Cairo, sans-serif`; c.textBaseline = 'top'; c.direction = rtl ? 'rtl' : 'ltr'; c.textAlign = rtl ? 'right' : 'left';
    lines.forEach((l, i) => c.fillText(l, rtl ? it.x + it.w - 4 : it.x + 4, it.y + 4 + i * it.s * 1.45)); c.restore(); }
  function drawTable(c, it) { c.save(); c.strokeStyle = it.c; c.lineWidth = 2; c.fillStyle = it.c; const W = it.cw.reduce((a, b) => a + b, 0), H = it.rh * it.v.length;
    if (it.hd) { c.globalAlpha = .1; c.fillRect(it.x, it.y, W, it.rh); c.globalAlpha = 1; }
    c.strokeRect(it.x, it.y, W, H); let x = it.x; for (let j = 0; j < it.cw.length - 1; j++) { x += it.cw[j]; c.beginPath(); c.moveTo(x, it.y); c.lineTo(x, it.y + H); c.stroke(); }
    for (let i = 1; i < it.v.length; i++) { c.beginPath(); c.moveTo(it.x, it.y + i * it.rh); c.lineTo(it.x + W, it.y + i * it.rh); c.stroke(); }
    c.textBaseline = 'middle'; const fs = Math.min(it.rh * .48, 30); it.v.forEach((row, i) => { let cx = it.x; row.forEach((cell, j) => { const rtl = RTL.test(cell); c.font = `${i === 0 && it.hd ? 700 : 400} ${fs}px Cairo, sans-serif`; c.direction = rtl ? 'rtl' : 'ltr'; c.textAlign = 'center';
      if (/[_^]|->/.test(cell)) { const w = S.drawEq(measure(), S.eqRuns(cell, 'chem'), 0, 0, fs, it.c) ; S.drawEq(c, S.eqRuns(cell, 'chem'), cx + it.cw[j] / 2 - w / 2, it.y + i * it.rh + it.rh / 2 + fs * .35, fs, it.c); } else c.fillText(cell, cx + it.cw[j] / 2, it.y + i * it.rh + it.rh / 2, it.cw[j] - 8); cx += it.cw[j]; }); });
    c.restore(); }
  function drawItem(c, it) {
    if (it.t === 's') drawStroke(c, it);
    else if (it.t === 'sh') drawShape(c, it);
    else if (it.t === 'tx') drawText(c, it);
    else if (it.t === 'eq') { const w = S.drawEq(c, S.eqRuns(it.v, it.m), it.x, it.y, it.s, it.c); it.mw = w; }
    else if (it.t === 'tb') drawTable(c, it);
    else if (it.t === 'st') { const d = S.STAMPS[it.k]; if (!d) return; c.save(); c.translate(it.x, it.y); c.strokeStyle = c.fillStyle = it.c; c.lineWidth = it.lw || 3; c.lineJoin = 'round'; d.d(c, it.w, it.h); c.restore(); }
    else if (it.t === 'im') { const im = imgOf(it.k); if (im) c.drawImage(im, it.x, it.y, it.w, it.h); else { c.save(); c.strokeStyle = '#adb5bd'; c.setLineDash([8, 6]); c.strokeRect(it.x, it.y, it.w, it.h); c.restore(); } }
  }
  /* ---------- تحويل العناصر (نقل/تكبير) ---------- */
  function transform(it, f, k = 1) {
    if (it.t === 's') { for (let i = 0; i < it.p.length; i += 3) { const [x, y] = f(it.p[i], it.p[i + 1]); it.p[i] = Math.round(x * 10) / 10; it.p[i + 1] = Math.round(y * 10) / 10; } it.w = Math.max(.5, it.w * Math.sqrt(k)); }
    else if (it.t === 'sh') { it.a = f(...it.a); it.b = f(...it.b); }
    else if (it.t === 'tx') { [it.x, it.y] = f(it.x, it.y); it.s *= k; it.w *= k; }
    else if (it.t === 'eq') { [it.x, it.y] = f(it.x, it.y); it.s *= k; delete it.mw; }
    else if (it.t === 'tb') { [it.x, it.y] = f(it.x, it.y); it.cw = it.cw.map(w => w * k); it.rh *= k; }
    else { [it.x, it.y] = f(it.x, it.y); it.w *= k; it.h *= k; }
    dirty(it);
  }
  function hitItem(it, x, y, r) {
    const b = bbox(it); if (x < b[0] - r || x > b[2] + r || y < b[1] - r || y > b[3] + r) return false;
    if (it.t === 's') { const p = it.p; for (let i = 0; i < p.length - 3; i += 3) if (segDist(x, y, p[i], p[i + 1], p[i + 3], p[i + 4]) < r + it.w / 2) return true; return p.length === 3 && dist(x, y, p[0], p[1]) < r + it.w; }
    if (it.t === 'sh' && (it.k === 'line' || it.k === 'arrow' || it.k === 'darrow' || it.k === 'dash')) return segDist(x, y, ...it.a, ...it.b) < r + it.w;
    return true;
  }
  const inPoly = (x, y, poly) => { let ins = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; };
  const clone = o => JSON.parse(JSON.stringify(o));

  /* ---------- سجل التراجع لكل سبورة ---------- */
  const HIST = new Map();
  const hist = id => { if (!HIST.has(id)) HIST.set(id, {u:[], r:[]}); return HIST.get(id); };

  /* =========================== العرض =========================== */
  class View {
    constructor(host, board, o = {}) {
      this.host = host; this.b = board; this.o = o; this.ro = !!o.ro; this.allowDraw = !o.ro;
      host.classList.add('sbv'); host.innerHTML = '<canvas class="sbc sbbg"></canvas><canvas class="sbc sbink"></canvas><canvas class="sbc sblive"></canvas><canvas class="sbc sbover"></canvas><textarea class="sbtext" spellcheck="false" hidden></textarea>';
      [this.cBg, this.cInk, this.cLive, this.cOver] = host.querySelectorAll('canvas'); this.ta = host.querySelector('textarea');
      this.xBg = this.cBg.getContext('2d'); this.xInk = this.cInk.getContext('2d');
      this.xLive = this.cLive.getContext('2d', {desynchronized:true}) || this.cLive.getContext('2d'); this.xOver = this.cOver.getContext('2d');
      this.v = board._view || null; this.ptr = new Map(); this.sel = null; this.guides = board._guides || {ruler:null, prot:null}; this.laser = [];
      onAsset = () => SBE.views.forEach(v => v.request());
      this.ro_ = new ResizeObserver(() => this.resize()); this.ro_.observe(host);
      this.bind(); this.layout(); this.resize(); SBE.views.add(this);
    }
    destroy() { this.ro_.disconnect(); SBE.views.delete(this); this.b._view = this.v; this.b._guides = this.guides; this.host.innerHTML = ''; }
    get T() { return SBE.tool; }
    /* ---------- التخطيط ---------- */
    layout() { const b = this.b; if (b.mode === 'infinite') { b.pages.forEach(p => { p.ox = 0; p.oy = 0; }); return; }
      let y = 0, x = 0; for (const p of b.pages) { if (SBE.prefs.flow === 'h') { p.ox = x; p.oy = -p.h / 2; x += p.w + GAP; } else { p.ox = -p.w / 2; p.oy = y; y += p.h + GAP; } } }
    resize() { const r = this.host.getBoundingClientRect(); if (!r.width) return; const d = devicePixelRatio || 1; this.W = r.width; this.H = r.height; this.dpr = d;
      for (const c of [this.cBg, this.cInk, this.cLive, this.cOver]) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
      if (!this.v) this.fit(); this.render(); }
    fit(pi) { const b = this.b, p = b.pages[pi ?? this.cur()] || b.pages[0]; if (b.mode === 'infinite') { this.v = {s:1, x:this.W / 2, y:80}; return this.request(); }
      const s = Math.min((this.W - 40) / p.w, SBE.prefs.flow === 'h' ? (this.H - 40) / p.h : 4); this.v = {s, x:this.W / 2 - (p.ox + p.w / 2) * s, y:SBE.prefs.flow === 'h' ? this.H / 2 - (p.oy + p.h / 2) * s : 20 - p.oy * s}; this.request(); }
    toWorld(cx, cy) { const r = this.host.getBoundingClientRect(); return [(cx - r.left - this.v.x) / this.v.s, (cy - r.top - this.v.y) / this.v.s]; }
    toScreen(x, y) { return [x * this.v.s + this.v.x, y * this.v.s + this.v.y]; }
    pageAt(x, y, loose) { const b = this.b; if (b.mode === 'infinite') return b.pages[0]; let best = null, bd = 1e9;
      for (const p of b.pages) { if (x >= p.ox && x <= p.ox + p.w && y >= p.oy && y <= p.oy + p.h) return p; if (loose) { const d = Math.max(p.ox - x, x - p.ox - p.w, 0) + Math.max(p.oy - y, y - p.oy - p.h, 0); if (d < bd) { bd = d; best = p; } } } return loose ? best : null; }
    cur() { const b = this.b; if (b.mode === 'infinite' || !this.v) return 0; const [, cy] = [0, (this.H / 2 - this.v.y) / this.v.s], cx = (this.W / 2 - this.v.x) / this.v.s; let bi = 0, bd = 1e9;
      b.pages.forEach((p, i) => { const d = SBE.prefs.flow === 'h' ? Math.abs(p.ox + p.w / 2 - cx) : Math.abs(p.oy + p.h / 2 - cy); if (d < bd) { bd = d; bi = i; } }); return bi; }
    goPage(i) { const p = this.b.pages[i]; if (!p) return; if (SBE.prefs.flow === 'h') this.v.x = this.W / 2 - (p.ox + p.w / 2) * this.v.s; else this.v.y = 20 - p.oy * this.v.s; this.request(); this.o.onView?.(this); }
    zoomAt(f, sx = this.W / 2, sy = this.H / 2) { const s = Math.max(.08, Math.min(8, this.v.s * f)), k = s / this.v.s; this.v.x = sx - (sx - this.v.x) * k; this.v.y = sy - (sy - this.v.y) * k; this.v.s = s; this.request(); this.o.onView?.(this); }
    /* ---------- الرسم ---------- */
    request() { if (this._raf) return; this._raf = requestAnimationFrame(() => { this._raf = 0; this.render(); }); }
    setW(c) { const {s, x, y} = this.v, d = this.dpr; c.setTransform(d * s, 0, 0, d * s, d * x, d * y); }
    visible() { const {s, x, y} = this.v; return [-x / s, -y / s, (this.W - x) / s, (this.H - y) / s]; }
    render() {
      if (!this.v || !this.W) return; const b = this.b, cb = this.xBg, ci = this.xInk, [vx0, vy0, vx1, vy1] = this.visible(), dark = document.body.dataset.theme === 'dark';
      cb.setTransform(1, 0, 0, 1, 0, 0); cb.fillStyle = dark ? '#0d1320' : '#e9edf2'; cb.fillRect(0, 0, this.cBg.width, this.cBg.height);
      ci.setTransform(1, 0, 0, 1, 0, 0); ci.clearRect(0, 0, this.cInk.width, this.cInk.height);
      for (const p of b.pages) {
        const inf = b.mode === 'infinite', x0 = inf ? vx0 : p.ox, y0 = inf ? vy0 : p.oy, x1 = inf ? vx1 : p.ox + p.w, y1 = inf ? vy1 : p.oy + p.h;
        if (!inf && (x1 < vx0 || x0 > vx1 || y1 < vy0 || y0 > vy1)) continue;
        this.setW(cb); const bg = p.bg || 'white'; cb.save(); if (!inf) { cb.shadowColor = 'rgba(0,0,0,.18)'; cb.shadowBlur = 14 * this.dpr; cb.shadowOffsetY = 3 * this.dpr; }
        cb.fillStyle = bg === 'custom' ? (p.bgColor || b.bgColor || '#fff') : S.BG_FILL[bg] || '#ffffff'; cb.fillRect(x0, y0, x1 - x0, y1 - y0); cb.restore();
        if (p.pdf) { const pc = pdfPage(p, this.v.s); if (pc) cb.drawImage(pc, p.ox, p.oy, p.w, p.h); else { cb.save(); cb.fillStyle = '#868e96'; cb.font = '28px Cairo, sans-serif'; cb.textAlign = 'center'; cb.fillText('… جارٍ تحميل صفحة PDF', p.ox + p.w / 2, p.oy + p.h / 2); cb.restore(); } }
        if (p.bgImg) { const im = imgOf(p.bgImg); if (im) cb.drawImage(im, p.ox, p.oy, p.w, p.h); }
        cb.save(); if (!inf) { cb.beginPath(); cb.rect(p.ox, p.oy, p.w, p.h); cb.clip(); } S.drawBg(cb, bg, Math.max(x0, vx0), Math.max(y0, vy0), Math.min(x1, vx1), Math.min(y1, vy1), this.v.s, p.ox, p.oy); cb.restore();
        this.setW(ci); ci.save(); if (!inf) { ci.beginPath(); ci.rect(p.ox, p.oy, p.w, p.h); ci.clip(); } ci.translate(p.ox, p.oy);
        const lx0 = vx0 - p.ox, ly0 = vy0 - p.oy, lx1 = vx1 - p.ox, ly1 = vy1 - p.oy;
        for (const it of p.items) { if (it._hide) continue; const bb = bbox(it); if (bb[2] < lx0 || bb[0] > lx1 || bb[3] < ly0 || bb[1] > ly1) continue; drawItem(ci, it); }
        ci.restore();
      }
      this.renderOver(); this.o.onRender?.(this);
    }
    renderOver() {
      const c = this.xOver; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cOver.width, this.cOver.height); this.setW(c); const s = this.v.s;
      const R = this.guides.ruler; if (R) { c.save(); c.translate(R.x, R.y); c.rotate(R.a); c.fillStyle = 'rgba(200,220,255,.5)'; c.strokeStyle = 'rgba(40,80,160,.8)'; c.lineWidth = 1.5 / s; c.fillRect(-R.L / 2, 0, R.L, 90); c.strokeRect(-R.L / 2, 0, R.L, 90);
        c.fillStyle = '#1c3a80'; c.font = `${14 / Math.max(.6, s)}px Cairo, sans-serif`; c.textAlign = 'center';
        for (let u = 0; u <= R.L; u += CM / 10) { const x = -R.L / 2 + u, mm = Math.round(u / CM * 10), L = mm % 10 === 0 ? 26 : mm % 5 === 0 ? 17 : 10; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, L); c.stroke(); if (mm % 10 === 0) c.fillText(mm / 10, x, L + 16); }
        c.font = `700 ${16 / Math.max(.6, s)}px Cairo, sans-serif`; c.fillText(((R.a * 180 / Math.PI % 360 + 360) % 360).toFixed(0) + '°', 0, 74); c.beginPath(); c.arc(R.L / 2 - 24, 60, 14, 0, 7); c.fillStyle = 'rgba(28,58,128,.85)'; c.fill(); c.fillStyle = '#fff'; c.fillText('↻', R.L / 2 - 24, 66); c.restore(); }
      const P = this.guides.prot; if (P) { c.save(); c.translate(P.x, P.y); c.rotate(P.a); c.fillStyle = 'rgba(255,236,200,.5)'; c.strokeStyle = 'rgba(160,90,20,.85)'; c.lineWidth = 1.5 / s; c.beginPath(); c.moveTo(-P.R, 0); c.arc(0, 0, P.R, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#7a4a10'; c.font = `${13 / Math.max(.6, s)}px Cairo, sans-serif`; c.textAlign = 'center';
        for (let d = 0; d <= 180; d++) { const a = Math.PI + d * Math.PI / 180, L = d % 10 === 0 ? 24 : d % 5 === 0 ? 15 : 8; c.beginPath(); c.moveTo(Math.cos(a) * P.R, Math.sin(a) * P.R); c.lineTo(Math.cos(a) * (P.R - L), Math.sin(a) * (P.R - L)); c.stroke(); if (d % 10 === 0) c.fillText(d, Math.cos(a) * (P.R - 40), Math.sin(a) * (P.R - 40) + 5); }
        const am = Math.PI + P.m * Math.PI / 180; c.strokeStyle = '#e8590c'; c.lineWidth = 3 / s; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(am) * P.R * 1.08, Math.sin(am) * P.R * 1.08); c.stroke(); c.beginPath(); c.arc(Math.cos(am) * P.R * 1.08, Math.sin(am) * P.R * 1.08, 12, 0, 7); c.fillStyle = '#e8590c'; c.fill();
        c.fillStyle = '#7a4a10'; c.font = `700 ${18 / Math.max(.6, s)}px Cairo, sans-serif`; c.fillText(P.m.toFixed(0) + '°', 0, -P.R * .3); c.beginPath(); c.arc(P.R - 20, 20, 14, 0, 7); c.fillStyle = 'rgba(160,90,20,.85)'; c.fill(); c.fillStyle = '#fff'; c.fillText('↻', P.R - 20, 26); c.restore(); }
      if (this.sel) { const {pg, box, poly} = this.sel; c.save(); c.translate(pg.ox, pg.oy); c.strokeStyle = '#1D7FD8'; c.lineWidth = 1.5 / s; c.setLineDash([6 / s, 4 / s]);
        if (poly && !box) { c.beginPath(); poly.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.stroke(); }
        if (box) { c.strokeRect(box[0], box[1], box[2] - box[0], box[3] - box[1]); c.setLineDash([]); c.fillStyle = '#fff'; c.lineWidth = 2 / s; const h = 9 / s; c.beginPath(); c.arc(box[2], box[3], h, 0, 7); c.fill(); c.stroke(); } c.restore(); }
      if (this.laser.length) { const now = performance.now(); this.laser = this.laser.filter(q => now - q[2] < 700); c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
        for (let i = 1; i < this.laser.length; i++) { const [x0, y0, t0] = this.laser[i - 1], [x1, y1] = this.laser[i]; c.strokeStyle = `rgba(255,40,40,${Math.max(0, 1 - (now - t0) / 700)})`; c.lineWidth = 7 / s; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
        const l = this.laser[this.laser.length - 1]; if (l) { c.fillStyle = 'rgba(255,40,40,.9)'; c.shadowColor = 'red'; c.shadowBlur = 12; c.beginPath(); c.arc(l[0], l[1], 7 / s, 0, 7); c.fill(); } c.restore(); if (this.laser.length) requestAnimationFrame(() => this.renderOver()); }
    }
    /* ---------- التعديل وسجل التراجع ---------- */
    page(id) { return this.b.pages.find(p => p.id === id); }
    commit(op, noHist) { if (!noHist) { const h = hist(this.b.id); h.u.push(op); if (h.u.length > 300) h.u.shift(); h.r.length = 0; } this.o.onChange?.(this, op); }
    apply(op, dir) {   // dir: 1 تنفيذ، -1 تراجع
      const b = this.b, pg = op.pg && this.page(op.pg);
      if (op.t === 'add' || op.t === 'del') { if (!pg) return; const add = (op.t === 'add') === (dir > 0);
        if (add) op.items.forEach((it, i) => { if (!pg.items.some(x => x.id === it.id)) pg.items.splice(op.idx?.[i] ?? pg.items.length, 0, it); }); else { const ids = new Set(op.items.map(i => i.id)); pg.items = pg.items.filter(x => !ids.has(x.id)); } }
      else if (op.t === 'mod') { if (!pg) return; const src = dir > 0 ? op.after : op.before; for (const it of src) { const i = pg.items.findIndex(x => x.id === it.id); if (i >= 0) pg.items[i] = clone(it); } }
      else if (op.t === 'pages') { b.pages = (dir > 0 ? op.after : op.before).slice(); this.layout(); }
      else if (op.t === 'order') { if (!pg) return; const ids = dir > 0 ? op.after : op.before, m = new Map(pg.items.map(i => [i.id, i])); pg.items = [...ids.map(id => m.get(id)).filter(Boolean), ...pg.items.filter(i => !ids.includes(i.id))]; }
      else if (op.t === 'pmod') { if (!pg) return; Object.assign(pg, dir > 0 ? op.after : op.before); }
      else if (op.t === 'erase') { if (!pg) return; const [rm, ad] = dir > 0 ? [op.removed, op.added] : [op.added, op.removed]; const ids = new Set(rm.map(i => i.id)); pg.items = pg.items.filter(x => !ids.has(x.id)); pg.items.push(...ad.map(clone)); }
    }
    undo() { const h = hist(this.b.id), op = h.u.pop(); if (!op) return false; this.apply(op, -1); h.r.push(op); this.sel = null; this.render(); this.o.onChange?.(this, {...op, undo:true}); this.o.onSelect?.(this, null); return true; }
    redo() { const h = hist(this.b.id), op = h.r.pop(); if (!op) return false; this.apply(op, 1); h.u.push(op); this.sel = null; this.render(); this.o.onChange?.(this, {...op, redo:true}); return true; }
    canUndo() { return hist(this.b.id).u.length > 0; } canRedo() { return hist(this.b.id).r.length > 0; }
    addItems(pg, items, select) { const op = {t:'add', pg:pg.id, items:items.map(clone)}; pg.items.push(...items); this.commit(op); this.render(); if (select) this.selectIds(pg, items.map(i => i.id)); }
    pagesOp(mut) { const before = this.b.pages.slice(); mut(this.b.pages); const op = {t:'pages', before, after:this.b.pages.slice()}; this.layout(); this.commit(op); this.render(); }
    pageMod(pg, after) { const before = {}; for (const k in after) before[k] = pg[k]; Object.assign(pg, after); this.commit({t:'pmod', pg:pg.id, before, after}); this.render(); }
    /* ---------- التحديد ---------- */
    selectIds(pg, ids) { const items = pg.items.filter(i => ids.includes(i.id)); if (!items.length) { this.sel = null; this.renderOver(); this.o.onSelect?.(this, null); return; }
      const bb = items.map(bbox), box = [Math.min(...bb.map(b => b[0])), Math.min(...bb.map(b => b[1])), Math.max(...bb.map(b => b[2])), Math.max(...bb.map(b => b[3]))]; this.sel = {pg, ids:new Set(ids), box}; this.renderOver(); this.o.onSelect?.(this, this.sel); }
    selItems() { return this.sel ? this.sel.pg.items.filter(i => this.sel.ids.has(i.id)) : []; }
    modifySel(fn) { if (!this.sel) return; const items = this.selItems(), before = items.map(clone); items.forEach(fn); items.forEach(dirty); this.commit({t:'mod', pg:this.sel.pg.id, before, after:items.map(clone)}); this.selectIds(this.sel.pg, [...this.sel.ids]); this.render(); }
    deleteSel() { if (!this.sel) return; const pg = this.sel.pg, ids = this.sel.ids, items = pg.items.filter(i => ids.has(i.id)), idx = items.map(i => pg.items.indexOf(i)); pg.items = pg.items.filter(i => !ids.has(i.id)); this.commit({t:'del', pg:pg.id, items:items.map(clone), idx}); this.sel = null; this.render(); this.o.onSelect?.(this, null); }
    dupSel() { if (!this.sel) return; const items = this.selItems().map(clone).map(i => { i.id = rid(); transform(i, (x, y) => [x + 30, y + 30]); return i; }); this.addItems(this.sel.pg, items, true); }
    /* ---------- أحداث المؤشر ---------- */
    bind() {
      const el = this.cOver; el.style.touchAction = 'none';
      el.addEventListener('pointerdown', e => this.down(e)); el.addEventListener('pointermove', e => this.move(e)); el.addEventListener('pointerup', e => this.up(e)); el.addEventListener('pointercancel', e => this.up(e, true));
      el.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey || e.metaKey) this.zoomAt(Math.exp(-e.deltaY * .0025), e.offsetX, e.offsetY); else { this.v.x -= e.shiftKey ? e.deltaY : e.deltaX; this.v.y -= e.shiftKey ? 0 : e.deltaY; this.request(); this.o.onView?.(this); } }, {passive:false});
      el.addEventListener('contextmenu', e => e.preventDefault());
      el.addEventListener('dblclick', e => { const [x, y] = this.toWorld(e.clientX, e.clientY), pg = this.pageAt(x, y); if (!pg || this.ro) return; const lx = x - pg.ox, ly = y - pg.oy;
        const it = [...pg.items].reverse().find(i => (i.t === 'tx' || i.t === 'eq' || i.t === 'tb') && hitItem(i, lx, ly, 6)); if (it) this.editItem(pg, it, lx, ly); });
    }
    pinchStart() { const [a, b] = [...this.ptr.values()]; this.pinch = {d:dist(a.x, a.y, b.x, b.y), cx:(a.x + b.x) / 2, cy:(a.y + b.y) / 2, v:{...this.v}}; }
    down(e) {
      if (this.ta && !this.ta.hidden && this.ta.onblur) { this.ta.onblur(); return; }
      const P = SBE.prefs, T = this.T; try { this.cOver.setPointerCapture?.(e.pointerId); } catch {}
      if (e.pointerType === 'pen') SBE.penSeen = true;
      this.ptr.set(e.pointerId, {x:e.offsetX, y:e.offsetY, type:e.pointerType});
      const touch = e.pointerType === 'touch', palm = touch && (P.palm === 'on' || (P.palm === 'auto' && SBE.penSeen));
      if (touch && this.ptr.size >= 2) { if (this.act && this.act.kind === 'draw') { if (this.act.it.p.length < 30) this.cancelDraw(); else this.finishDraw(); } this.act = {kind:'pinch'}; this.pinchStart(); return; }
      if (e.button === 1 || SBE.space || T.k === 'hand' || palm || (touch && P.finger === false) || (this.ro && !this.allowDraw) || (e.pointerType === 'mouse' && e.button === 2)) { this.act = {kind:'pan', sx:e.offsetX, sy:e.offsetY, v:{...this.v}}; return; }
      const [x, y] = this.toWorld(e.clientX, e.clientY);
      if (this.guideDown(e, x, y)) return;
      if (T.k === 'laser') { this.act = {kind:'laser'}; this.laser.push([x, y, performance.now()]); this.renderOver(); this.o.onLaser?.(x, y); return; }
      const pg = this.pageAt(x, y, true); if (!pg) return; const lx = x - pg.ox, ly = y - pg.oy;
      if (this.sel && (T.k === 'select' || T.k === 'lasso')) { const bx = this.sel.box, hr = 16 / this.v.s;
        if (this.sel.pg === pg && dist(lx, ly, bx[2], bx[3]) < hr) { this.act = {kind:'scale', pg, before:this.selItems().map(clone), ax:bx[0], ay:bx[1], d0:Math.max(1, dist(bx[0], bx[1], lx, ly))}; return; }
        if (this.sel.pg === pg && lx >= bx[0] && lx <= bx[2] && ly >= bx[1] && ly <= bx[3]) { this.act = {kind:'move', pg, before:this.selItems().map(clone), lx, ly, dx:0, dy:0}; return; } }
      if (this.sel) { this.sel = null; this.o.onSelect?.(this, null); this.renderOver(); }
      if (T.k === 'text') return this.textAt(pg, lx, ly);
      if (T.k === 'select' || T.k === 'lasso') { this.act = {kind:T.k, pg, a:[lx, ly], poly:[[lx, ly]]}; this.sel = {pg, poly:this.act.poly, ids:new Set()}; return; }
      if (T.k === 'eraser' || T.k === 'oeraser') { this.act = {kind:'erase', pg, removed:new Map(), added:[], obj:T.k === 'oeraser'}; this.eraseAt(pg, lx, ly); return; }
      if (T.k === 'shape') { const it = {id:rid(), t:'sh', k:T.shape, a:[lx, ly], b:[lx, ly], c:T.color, w:T.w, f:T.fill ? T.color : null}; this.act = {kind:'shape', pg, it}; return; }
      if (T.k === 'stamp') { const d = S.STAMPS[T.stamp]; if (!d) return; const w = 220, h = w / d.r; const it = {id:rid(), t:'st', k:T.stamp, x:lx - w / 2, y:ly - h / 2, w, h, c:T.color, lw:Math.max(2, T.w * .8)}; this.act = {kind:'stamp', pg, it, a:[lx, ly], moved:false}; this.drawLiveItem(pg, it); return; }
      if (['pen', 'ink', 'pencil', 'hl'].includes(T.k)) {
        const pr = e.pointerType === 'pen' ? (e.pressure || .5) : .5, it = {id:rid(), t:'s', k:T.k, c:T.k === 'hl' ? T.hl : T.color, w:T.k === 'hl' ? T.hlw : T.w, o:T.o ?? 1, p:[lx, ly, pr]};
        this.act = {kind:'draw', pg, it, snap:this.snapLine(x, y)}; if (this.act.snap) { const q = this.snapPt(x, y); it.p[0] = q[0] - pg.ox; it.p[1] = q[1] - pg.oy; }
        this.xLive.setTransform(1, 0, 0, 1, 0, 0); this.xLive.clearRect(0, 0, this.cLive.width, this.cLive.height); this.liveDot(pg, it); this.o.onStroke?.('start', pg, it);
      }
    }
    move(e) {
      const q = this.ptr.get(e.pointerId); if (q) { q.x = e.offsetX; q.y = e.offsetY; } const A = this.act;
      if (!A) { if (this.T.k === 'laser' && e.pointerType === 'mouse' && this.o.laserHover) { const [x, y] = this.toWorld(e.clientX, e.clientY); this.laser.push([x, y, performance.now()]); this.renderOver(); this.o.onLaser?.(x, y); } return; }
      if (A.kind === 'pinch') { if (this.ptr.size < 2) return; const [a, b] = [...this.ptr.values()], d = dist(a.x, a.y, b.x, b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, P = this.pinch;
        const s = Math.max(.08, Math.min(8, P.v.s * d / P.d)), k = s / P.v.s; this.v = {s, x:cx - (P.cx - P.v.x) * k, y:cy - (P.cy - P.v.y) * k}; this.request(); this.o.onView?.(this); return; }
      if (A.kind === 'pan') { this.v.x = A.v.x + e.offsetX - A.sx; this.v.y = A.v.y + e.offsetY - A.sy; this.request(); this.o.onView?.(this); return; }
      if (A.kind === 'guide') return this.guideMove(e);
      let evs = e.getCoalescedEvents?.() || []; if (!evs.length) evs = [e]; const [wx, wy] = this.toWorld(e.clientX, e.clientY);
      if (A.kind === 'laser') { for (const ev of evs) { const [x, y] = this.toWorld(ev.clientX, ev.clientY); this.laser.push([x, y, performance.now()]); } this.renderOver(); this.o.onLaser?.(wx, wy); return; }
      const lx = wx - A.pg.ox, ly = wy - A.pg.oy;
      if (A.kind === 'draw') { const it = A.it, minD = .6 / this.v.s;
        for (const ev of evs) { let [x, y] = this.toWorld(ev.clientX, ev.clientY); if (A.snap) [x, y] = this.snapPt(x, y); x -= A.pg.ox; y -= A.pg.oy; const n = it.p.length;
          if (dist(it.p[n - 3], it.p[n - 2], x, y) < minD) continue; const pr = ev.pointerType === 'pen' ? (ev.pressure || it.p[n - 1]) : .5; it.p.push(Math.round(x * 10) / 10, Math.round(y * 10) / 10, Math.round(pr * 100) / 100); this.liveSeg(A.pg, it); }
        this.o.onStroke?.('move', A.pg, it); return; }
      if (A.kind === 'erase') { for (const ev of evs) { const [x, y] = this.toWorld(ev.clientX, ev.clientY); this.eraseAt(A.pg, x - A.pg.ox, y - A.pg.oy); } return; }
      if (A.kind === 'shape') { let [bx, by] = [lx, ly]; if (e.shiftKey || SBE.prefs.snapShapes) { const [ax, ay] = A.it.a; if (['rect', 'ellipse', 'tri', 'rtri'].includes(A.it.k)) { const m = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); bx = ax + Math.sign(bx - ax || 1) * m; by = ay + Math.sign(by - ay || 1) * m; }
          else { const ang = Math.atan2(by - ay, bx - ax), sn = Math.round(ang / (Math.PI / 12)) * Math.PI / 12, L = dist(ax, ay, bx, by); bx = ax + Math.cos(sn) * L; by = ay + Math.sin(sn) * L; } }
        A.it.b = [bx, by]; dirty(A.it); this.drawLiveItem(A.pg, A.it); return; }
      if (A.kind === 'stamp') { const d = S.STAMPS[A.it.k]; if (dist(A.a[0], A.a[1], lx, ly) > 12) { A.moved = true; const dx = lx - A.a[0], dy = ly - A.a[1], w = Math.max(30, Math.abs(dx)), h = w / (d.r || 1);
          Object.assign(A.it, {x:dx < 0 ? A.a[0] - w : A.a[0], y:dy < 0 ? A.a[1] - h : A.a[1], w, h}); this.drawLiveItem(A.pg, A.it); } return; }
      if (A.kind === 'select' || A.kind === 'lasso') { if (A.kind === 'select') { const [ax, ay] = A.a; A.poly.length = 0; A.poly.push([ax, ay], [lx, ay], [lx, ly], [ax, ly], [ax, ay]); } else A.poly.push([lx, ly]); this.renderOver(); return; }
      if (A.kind === 'move') { const dx = lx - A.lx, dy = ly - A.ly; A.dx += dx; A.dy += dy; A.lx = lx; A.ly = ly; for (const it of this.selItems()) transform(it, (x, y) => [x + dx, y + dy]); this.sel.box = this.sel.box.map((v, i) => v + (i % 2 ? dy : dx)); this.request(); return; }
      if (A.kind === 'scale') { const k = Math.max(.05, dist(A.ax, A.ay, lx, ly) / A.d0); const items = this.selItems(); items.forEach((it, i) => { const src = clone(A.before[i]); Object.assign(it, src); dirty(it); transform(it, (x, y) => [A.ax + (x - A.ax) * k, A.ay + (y - A.ay) * k], k); });
        const bb = items.map(bbox); this.sel.box = [Math.min(...bb.map(b => b[0])), Math.min(...bb.map(b => b[1])), Math.max(...bb.map(b => b[2])), Math.max(...bb.map(b => b[3]))]; this.request(); return; }
    }
    up(e, cancel) {
      this.ptr.delete(e.pointerId); const A = this.act; if (!A) return;
      if (A.kind === 'pinch') { if (this.ptr.size < 2) this.act = this.ptr.size === 1 ? null : null; return; }
      this.act = null;
      if (A.kind === 'draw') { if (cancel && A.it.p.length < 9) return this.cancelDraw(A); return this.finishDraw(A); }
      if (A.kind === 'erase') { if (A.removed.size || A.added.length) { const removed = [...A.removed.values()], addIds = new Set(A.added.map(i => i.id)); this.commit({t:'erase', pg:A.pg.id, removed, added:A.pg.items.filter(i => addIds.has(i.id)).map(clone)}); } return; }
      if (A.kind === 'shape') { this.clearLive(); const it = A.it; if (dist(...it.a, ...it.b) < 4) return; this.addItems(A.pg, [it]); return; }
      if (A.kind === 'stamp') { this.clearLive(); this.addItems(A.pg, [A.it]); return; }
      if (A.kind === 'select' || A.kind === 'lasso') { const poly = A.poly, xs = poly.map(p => p[0]), ys = poly.map(p => p[1]), r = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
        const tiny = r[2] - r[0] < 4 && r[3] - r[1] < 4;
        const ids = tiny ? [...A.pg.items].reverse().filter(i => hitItem(i, A.a[0], A.a[1], 8 / this.v.s)).slice(0, 1).map(i => i.id)
          : A.pg.items.filter(i => { const b = bbox(i); if (A.kind === 'select') return b[0] >= r[0] && b[2] <= r[2] && b[1] >= r[1] && b[3] <= r[3] || (b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1] && i.t === 's' && this.strokeIn(i, p => p[0] >= r[0] && p[0] <= r[2] && p[1] >= r[1] && p[1] <= r[3]));
            if (i.t === 's') return this.strokeIn(i, p => inPoly(p[0], p[1], poly)); const c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return inPoly(c[0], c[1], poly); }).map(i => i.id);
        this.sel = null; if (ids.length) this.selectIds(A.pg, ids); else { this.renderOver(); this.o.onSelect?.(this, null); } return; }
      if (A.kind === 'move') { if (Math.abs(A.dx) + Math.abs(A.dy) > .5) this.commit({t:'mod', pg:A.pg.id, before:A.before, after:this.selItems().map(clone)}); this.o.onSelect?.(this, this.sel); return; }
      if (A.kind === 'scale') { this.commit({t:'mod', pg:A.pg.id, before:A.before, after:this.selItems().map(clone)}); this.o.onSelect?.(this, this.sel); return; }
      if (A.kind === 'guide') { this.act = null; return; }
    }
    strokeIn(it, f) { const p = it.p; let n = 0, k = 0; for (let i = 0; i < p.length; i += 3) { n++; if (f([p[i], p[i + 1]])) k++; } return k / n > .6; }
    /* ---------- الخط الجاري (منخفض التأخير) ---------- */
    liveDot(pg, it) { const c = this.xLive; this.setW(c); c.translate(pg.ox, pg.oy); c.fillStyle = it.c; c.globalAlpha = it.k === 'hl' ? .38 : 1; c.beginPath(); c.arc(it.p[0], it.p[1], strokeWidths({...it, p:it.p.slice(0, 3)})[0] / 2, 0, 7); c.fill(); c.globalAlpha = 1; }
    liveSeg(pg, it) {
      const c = this.xLive, p = it.p, n = p.length / 3;
      if (it.k === 'hl') { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cLive.width, this.cLive.height); this.setW(c); c.translate(pg.ox, pg.oy); drawStroke(c, it); return; }
      if (n < 2) return; this.setW(c); c.translate(pg.ox, pg.oy);
      const ws = strokeWidths({...it, p:p.slice(Math.max(0, (n - 3) * 3))}), i = n - 1, x = p[i * 3 - 3], y = p[i * 3 - 2], x2 = p[i * 3], y2 = p[i * 3 + 1];
      const mx0 = n > 2 ? (p[i * 3 - 6] + x) / 2 : p[0], my0 = n > 2 ? (p[i * 3 - 5] + y) / 2 : p[1], mx1 = (x + x2) / 2, my1 = (y + y2) / 2;
      c.strokeStyle = it.c; c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = it.k === 'pencil' ? .82 : (it.o ?? 1); c.lineWidth = ws[ws.length - 2] || ws[0];
      c.beginPath(); c.moveTo(mx0, my0); c.quadraticCurveTo(x, y, mx1, my1); c.stroke(); c.globalAlpha = 1;
    }
    clearLive() { this.xLive.setTransform(1, 0, 0, 1, 0, 0); this.xLive.clearRect(0, 0, this.cLive.width, this.cLive.height); }
    drawLiveItem(pg, it) { this.clearLive(); const c = this.xLive; this.setW(c); c.translate(pg.ox, pg.oy); drawItem(c, it); }
    cancelDraw(A = this.act) { this.act = null; this.clearLive(); this.o.onStroke?.('cancel', A?.pg, A?.it); }
    finishDraw(A = this.act) {
      this.act = null; const it = A.it, pg = A.pg;
      if (SBE.prefs.shapeRec && it.k !== 'hl' && it.p.length >= 18) { const sh = recognize(it); if (sh) { this.clearLive(); this.addItems(pg, [sh]); this.o.onStroke?.('end', pg, sh); return; } }
      pg.items.push(it); const c = this.xInk; this.setW(c); c.save(); if (this.b.mode !== 'infinite') { c.beginPath(); c.rect(pg.ox, pg.oy, pg.w, pg.h); c.clip(); } c.translate(pg.ox, pg.oy); drawItem(c, it); c.restore();
      this.clearLive(); this.commit({t:'add', pg:pg.id, items:[clone(it)]}); this.o.onStroke?.('end', pg, it);
    }
    /* ---------- الممحاة: جزئية (تقسم الخط) أو كاملة (تحذف العنصر) ---------- */
    eraseAt(pg, x, y) {
      const A = this.act, r = (SBE.tool.ew || 18) / 2 / Math.min(this.v.s, 1.5) + 2; let changed = false;
      for (const it of [...pg.items]) { if (!hitItem(it, x, y, r)) continue; changed = true;
        if (A.obj || it.t !== 's') { pg.items = pg.items.filter(i => i !== it); if (!A.added.some(a => a.id === it.id)) A.removed.set(it.id, clone(it)); else A.added = A.added.filter(a => a.id !== it.id); continue; }
        const p = it.p, segs = []; let cur = [];
        for (let i = 0; i < p.length; i += 3) { if (dist(p[i], p[i + 1], x, y) < r + it.w / 2) { if (cur.length >= 6) segs.push(cur); cur = []; } else cur.push(p[i], p[i + 1], p[i + 2]); } if (cur.length >= 6) segs.push(cur);
        if (segs.length === 1 && segs[0].length === p.length) continue;
        pg.items = pg.items.filter(i => i !== it); if (A.added.some(a => a.id === it.id)) A.added = A.added.filter(a => a.id !== it.id); else A.removed.set(it.id, clone(it));
        for (const sp of segs) { const n = {...clone(it), id:rid(), p:sp}; pg.items.push(n); A.added.push(n); } }
      if (changed) this.request();
      this.laser = []; const c = this.xOver; this.renderOver(); this.setW(c); c.save(); c.strokeStyle = '#868e96'; c.lineWidth = 1.5 / this.v.s; c.beginPath(); c.arc(pg.ox + x, pg.oy + y, r, 0, 7); c.stroke(); c.restore();
    }
    /* ---------- النص والجداول والمعادلات ---------- */
    textAt(pg, lx, ly, it) {
      if (this.ro) return; const ta = this.ta, T = this.T, edit = !!it; it = it || {id:rid(), t:'tx', x:lx, y:ly - T.ts * .7, w:Math.min(700, pg.w ? pg.w - lx - 20 : 700), s:T.ts, c:T.color, v:'', b:false};
      if (it.w < 160) it.w = 400; const [sx, sy] = this.toScreen(pg.ox + it.x, pg.oy + it.y);
      Object.assign(ta.style, {left:sx + 'px', top:sy + 'px', width:it.w * this.v.s + 'px', fontSize:it.s * this.v.s + 'px', color:it.c, fontWeight:it.b ? 700 : 400, minHeight:it.s * this.v.s * 1.6 + 'px'}); ta.value = it.v; ta.hidden = false; ta.dir = 'auto'; setTimeout(() => ta.focus(), 0);
      if (edit) it._hide = true, this.render();
      const before = edit ? clone(it) : null;
      const done = () => { ta.onblur = null; ta.onkeydown = null; const v = ta.value.replace(/\s+$/, ''); ta.hidden = true; delete it._hide;
        if (edit) { if (!v) { const i = pg.items.indexOf(it); pg.items.splice(i, 1); this.commit({t:'del', pg:pg.id, items:[before], idx:[i]}); } else if (v !== before.v) { it.v = v; dirty(it); this.commit({t:'mod', pg:pg.id, before:[before], after:[clone(it)]}); } this.render(); }
        else if (v) { it.v = v; this.addItems(pg, [it]); } };
      ta.onblur = done; ta.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Escape' || (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey))) ta.blur(); };
    }
    editItem(pg, it, lx, ly) {
      if (it.t === 'tx') return this.textAt(pg, 0, 0, it);
      if (it.t === 'eq') return this.o.onEditEq?.(this, pg, it);
      if (it.t === 'tb') { let cx = it.x, j = 0; while (j < it.cw.length - 1 && lx > cx + it.cw[j]) cx += it.cw[j++]; const i = Math.max(0, Math.min(it.v.length - 1, Math.floor((ly - it.y) / it.rh))), ta = this.ta, before = clone(it);
        const [sx, sy] = this.toScreen(pg.ox + cx, pg.oy + it.y + i * it.rh); Object.assign(ta.style, {left:sx + 'px', top:sy + 'px', width:it.cw[j] * this.v.s + 'px', fontSize:Math.min(it.rh * .48, 30) * this.v.s + 'px', color:it.c, minHeight:it.rh * this.v.s + 'px', fontWeight:400}); ta.value = it.v[i][j]; ta.hidden = false; setTimeout(() => { ta.focus(); ta.select(); }, 0);
        ta.onblur = () => { ta.onblur = null; ta.hidden = true; if (ta.value !== before.v[i][j]) { it.v[i][j] = ta.value; this.commit({t:'mod', pg:pg.id, before:[before], after:[clone(it)]}); this.render(); } };
        ta.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter' || ev.key === 'Tab' || ev.key === 'Escape') { ev.preventDefault(); ta.blur(); if (ev.key !== 'Escape') { const nj = (j + 1) % it.cw.length, ni = nj === 0 ? i + 1 : i; if (ni < it.v.length) { let x = it.x; for (let k = 0; k < nj; k++) x += it.cw[k]; this.editItem(pg, it, x + 2, it.y + ni * it.rh + 2); } } } }; }
    }
    centerPoint() { const [x, y] = [(this.W / 2 - this.v.x) / this.v.s, (this.H / 2 - this.v.y) / this.v.s], pg = this.pageAt(x, y, true); return {pg, x:x - pg.ox, y:y - pg.oy}; }
    /* ---------- المسطرة والمنقلة ---------- */
    toggleGuide(k) { if (this.guides[k]) this.guides[k] = null; else { const c = this.centerPoint(), wx = c.pg.ox + c.x, wy = c.pg.oy + c.y; this.guides[k] = k === 'ruler' ? {x:wx, y:wy, a:0, L:CM * 20} : {x:wx, y:wy + 150, a:0, R:300, m:60}; } this.renderOver(); return !!this.guides[k]; }
    guideDown(e, x, y) {
      if (e.pointerType === 'pen' && !this.guides.prot) return false;   // القلم يكتب على المسطرة، الإصبع/الفأرة يحرّكها
      const R = this.guides.ruler, P = this.guides.prot, loc = (G) => { const dx = x - G.x, dy = y - G.y, c = Math.cos(-G.a), s = Math.sin(-G.a); return [dx * c - dy * s, dx * s + dy * c]; };
      if (P) { const [u, v] = loc(P), am = Math.PI + P.m * Math.PI / 180;
        if (dist(u, v, Math.cos(am) * P.R * 1.08, Math.sin(am) * P.R * 1.08) < 26 / this.v.s + 6) { this.act = {kind:'guide', g:'prot', mode:'arm'}; return true; }
        if (e.pointerType !== 'pen' && dist(u, v, P.R - 20, 20) < 22 / this.v.s + 6) { this.act = {kind:'guide', g:'prot', mode:'rot'}; return true; }
        if (e.pointerType !== 'pen' && v <= 0 && Math.hypot(u, v) <= P.R) { this.act = {kind:'guide', g:'prot', mode:'move', ox:x - P.x, oy:y - P.y}; return true; } }
      if (R && e.pointerType !== 'pen') { const [u, v] = loc(R);
        if (dist(u, v, R.L / 2 - 24, 60) < 22 / this.v.s + 6) { this.act = {kind:'guide', g:'ruler', mode:'rot'}; return true; }
        if (u >= -R.L / 2 && u <= R.L / 2 && v >= 0 && v <= 90) { this.act = {kind:'guide', g:'ruler', mode:'move', ox:x - R.x, oy:y - R.y}; return true; } }
      return false;
    }
    guideMove(e) { const A = this.act, G = this.guides[A.g], [x, y] = this.toWorld(e.clientX, e.clientY);
      if (A.mode === 'move') { G.x = x - A.ox; G.y = y - A.oy; }
      else if (A.mode === 'rot') { let a = Math.atan2(y - G.y, x - G.x) - Math.atan2(A.g === 'ruler' ? 60 : 20, A.g === 'ruler' ? G.L / 2 - 24 : G.R - 20); const d = a * 180 / Math.PI, sn = Math.round(d / 15) * 15; if (Math.abs(d - sn) < 2) a = sn * Math.PI / 180; G.a = a; }
      else if (A.mode === 'arm') { const dx = x - G.x, dy = y - G.y, c = Math.cos(-G.a), s = Math.sin(-G.a), u = dx * c - dy * s, v = dx * s + dy * c; let m = (Math.atan2(v, u) * 180 / Math.PI + 360) % 360 - 180; if (m < 0 && m > -90) m = 0; if (m <= -90) m = 180; G.m = Math.round(Math.max(0, Math.min(180, m))); }
      this.renderOver(); }
    snapLine(x, y) { const R = this.guides.ruler; if (!R) return false; const dx = x - R.x, dy = y - R.y, c = Math.cos(-R.a), s = Math.sin(-R.a), u = dx * c - dy * s, v = dx * s + dy * c; return Math.abs(u) <= R.L / 2 + 20 && v > -36 / this.v.s && v < 8 / this.v.s; }
    snapPt(x, y) { const R = this.guides.ruler, dx = x - R.x, dy = y - R.y, ca = Math.cos(R.a), sa = Math.sin(R.a), u = dx * ca + dy * sa; return [R.x + u * ca, R.y + u * sa]; }
    /* ---------- تطبيق عمليات قادمة من البث المباشر ---------- */
    applyRemote(op) { if (op.t === 'live') { const pg = this.page(op.pg); if (!pg) return; this.remoteLive = this.remoteLive || new Map(); if (op.end) this.remoteLive.delete(op.it.id); else this.remoteLive.set(op.it.id, {pg, it:op.it}); this.clearLive(); const c = this.xLive; for (const {pg:p, it} of this.remoteLive.values()) { this.setW(c); c.save(); c.translate(p.ox, p.oy); drawItem(c, it); c.restore(); } return; }
      if (op.t === 'laser') { this.laser.push([op.x, op.y, performance.now()]); this.renderOver(); return; }
      this.apply(op, op.undo ? -1 : 1); this.render(); }
  }
  /* ---------- تحويل الرسم اليدوي إلى شكل منتظم (اختياري) ---------- */
  function recognize(it) {
    const p = it.p, n = p.length / 3, pts = []; for (let i = 0; i < n; i++) pts.push([p[i * 3], p[i * 3 + 1]]);
    const [x0, y0] = pts[0], [x1, y1] = pts[n - 1], L = pts.reduce((a, q, i) => i ? a + dist(...pts[i - 1], ...q) : 0, 0), chord = dist(x0, y0, x1, y1), b = bbox({...it, w:0}), bw = b[2] - b[0], bh = b[3] - b[1], base = {id:rid(), t:'sh', c:it.c, w:Math.max(2, it.w), f:null};
    if (chord / L > .96 && L > 40) return {...base, k:'line', a:[x0, y0], b:[x1, y1]};
    if (chord > Math.max(bw, bh) * .2 || L < 120) return null;
    const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, rs = pts.map(q => dist(cx, cy, q[0] / 1, q[1])), rm = rs.reduce((a, r) => a + r, 0) / n, dev = Math.sqrt(rs.reduce((a, r) => a + (r - rm) ** 2, 0) / n) / rm;
    if (dev < .12 && Math.abs(bw / bh - 1) < .35) return {...base, k:'ellipse', a:[b[0], b[1]], b:[b[2], b[3]]};
    const near = pts.filter(q => Math.min(q[0] - b[0], b[2] - q[0], q[1] - b[1], b[3] - q[1]) < Math.max(bw, bh) * .1).length / n;
    if (near > .85) return {...base, k:'rect', a:[b[0], b[1]], b:[b[2], b[3]]};
    if (dev < .2) return {...base, k:'ellipse', a:[b[0], b[1]], b:[b[2], b[3]]};
    return null;
  }
  /* ---------- رسم صفحة كاملة إلى canvas (للتصدير والصور المصغرة) ---------- */
  async function renderPage(b, pg, scale = 1, opts = {}) {
    if (pg.pdf) { for (let i = 0; i < 80 && !pdfPage(pg, scale); i++) await new Promise(r => setTimeout(r, 100)); }
    const keys = [...pg.items.filter(i => i.t === 'im').map(i => i.k), pg.bgImg].filter(Boolean);
    for (const k of keys) for (let i = 0; i < 50 && !imgOf(k); i++) await new Promise(r => setTimeout(r, 60));
    let w = pg.w, h = pg.h, ox = 0, oy = 0;
    if (b.mode === 'infinite') { const bb = pg.items.map(bbox); if (bb.length) { ox = Math.min(...bb.map(q => q[0])) - 40; oy = Math.min(...bb.map(q => q[1])) - 40; w = Math.max(...bb.map(q => q[2])) - ox + 40; h = Math.max(...bb.map(q => q[3])) - oy + 40; } else { w = 1600; h = 1000; } }
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * scale)); c.height = Math.max(1, Math.round(h * scale)); const x = c.getContext('2d'); x.scale(scale, scale); x.translate(-ox, -oy);
    const bg = pg.bg || 'white'; x.fillStyle = bg === 'custom' ? (pg.bgColor || b.bgColor || '#fff') : S.BG_FILL[bg] || '#fff'; x.fillRect(ox, oy, w, h);
    if (pg.pdf) { const pc = pdfPage(pg, scale); if (pc) x.drawImage(pc, 0, 0, pg.w, pg.h); } if (pg.bgImg) { const im = imgOf(pg.bgImg); if (im) x.drawImage(im, 0, 0, pg.w, pg.h); }
    if (!opts.noBg) S.drawBg(x, bg, ox, oy, ox + w, oy + h, scale, 0, 0);
    for (const it of pg.items) drawItem(x, it);
    return c;
  }
  return {View, bbox, transform, drawItem, renderPage, pdfjs, pdfDoc, recognize, rid, clone, hist, views:new Set(), penSeen:false, space:false,
    tool:{k:'pen', color:'#0F172A', w:4, o:1, hl:'#FFD43B', hlw:22, ew:24, ts:36, shape:'rect', fill:false, stamp:'beaker'},
    prefs:{palm:'auto', finger:true, flow:'v', shapeRec:false, snapShapes:false, bar:'top', lang:'ar'}};
})();
