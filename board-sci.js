'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB SMART BOARD – الأدوات العلمية (دوال خالصة)
   محرر المعادلات (كيمياء/فيزياء) · موازنة المعادلات · الرسومات المعملية والدوائر · الخلفيات · كاتب PDF
   ========================================================= */
(function (root) {
  /* ---------- 1) تنسيق المعادلات: نص → مقاطع (عادي/سفلي/علوي) ---------- */
  const GREEK = {alpha:'α', beta:'β', gamma:'γ', Gamma:'Γ', delta:'δ', Delta:'Δ', epsilon:'ε', theta:'θ', lambda:'λ', mu:'μ', nu:'ν', pi:'π', rho:'ρ', sigma:'σ', Sigma:'Σ', tau:'τ', phi:'φ', Phi:'Φ', omega:'ω', Omega:'Ω', eta:'η',
    sum:'∑', sqrt:'√', inf:'∞', deg:'°', pm:'±', times:'×', div:'÷', approx:'≈', le:'≤', ge:'≥', ne:'≠', cdot:'·', prop:'∝', int:'∫', partial:'∂', nabla:'∇', angle:'∠', perp:'⊥', para:'∥', therefore:'∴', heat:'Δ'};
  const ARROWS = [['<=>', '⇌'], ['<->', '⇄'], ['->', '→'], ['<-', '←'], ['=>', '⇒'], ['>=', '≥'], ['<=', '≤'], ['!=', '≠'], ['+-', '±'], ['~=', '≈']];
  function eqRuns(src, mode = 'chem') {
    let s = String(src || '');
    s = s.replace(/\\vec\{?([A-Za-z])\}?/g, '$1⃗').replace(/\\([A-Za-z]+)/g, (m, n) => GREEK[n] ?? m);
    for (const [a, b] of ARROWS) s = s.split(a).join(b);
    const runs = []; const push = (t, v) => { if (!t) return; const l = runs[runs.length - 1]; if (l && l.v === v) l.t += t; else runs.push({t, v}); };
    const grab = i => { if (s[i] === '{') { const j = s.indexOf('}', i); const e = j < 0 ? s.length : j; return [s.slice(i + 1, e), e + 1]; }
      const m = /^[0-9]*[+\-−]|^[0-9.]+|^[A-Za-z]|^./.exec(s.slice(i)); return m ? [m[0], i + m[0].length] : ['', i]; };
    let i = 0, afterDot = false;
    while (i < s.length) {
      const ch = s[i];
      if (ch === '_' || ch === '^') { const [t, j] = grab(i + 1); push(t.replace(/-/g, '−'), ch === '_' ? 'b' : 'p'); i = j; continue; }
      if (mode === 'chem') {
        if ((ch === '.' || ch === '*' || ch === '·') && /[A-Za-z0-9)\]]/.test(s[i - 1] || '') && /[0-9A-Z(]/.test(s[i + 1] || '')) { push('·', 'n'); i++; afterDot = true; continue; }
        if (/[0-9]/.test(ch) && /[A-Za-z)\]]/.test(s[i - 1] || '') && !afterDot) { let j = i; while (j < s.length && /[0-9]/.test(s[j])) j++; push(s.slice(i, j), 'b'); i = j; continue; }
        if (!/[0-9]/.test(ch)) afterDot = false;
      }
      push(ch, 'n'); i++;
    }
    return runs;
  }
  // رسم المقاطع على canvas: يعيد العرض الكلي. x,y = خط الأساس من اليسار
  function drawEq(ctx, runs, x, y, size, color, font = 'Cairo, "Segoe UI", sans-serif') {
    ctx.save(); ctx.fillStyle = color; ctx.textBaseline = 'alphabetic'; ctx.direction = 'ltr'; ctx.textAlign = 'left'; let cx = x;
    for (const r of runs) { const sz = r.v === 'n' ? size : size * 0.62, dy = r.v === 'b' ? size * 0.28 : r.v === 'p' ? -size * 0.42 : 0;
      ctx.font = `${Math.round(sz * 100) / 100}px ${font}`; ctx.fillText(r.t, cx, y + dy); cx += ctx.measureText(r.t).width; }
    ctx.restore(); return cx - x;
  }
  const eqHTML = (src, mode) => eqRuns(src, mode).map(r => { const t = String(r.t).replace(/[&<>]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;'}[c])); return r.v === 'b' ? `<sub>${t}</sub>` : r.v === 'p' ? `<sup>${t}</sup>` : t; }).join('');

  /* ---------- 2) موازنة المعادلات الكيميائية (حذف غاوسي بكسور دقيقة) ---------- */
  function parseFormula(f) {
    let s = String(f).trim().replace(/\((s|l|g|aq)\)\s*$/i, '').replace(/[·*]/g, '.');
    if (/^e\^?\{?[-−]\}?$/.test(s)) return {'(+)':-1};
    let charge = 0; const cm = /\^?\{?([0-9]*)([+\-−])\}?$/.exec(s);
    if (cm && (s.includes('^') || /[A-Za-z)\]][0-9]*[+\-−]$/.test(s))) { charge = (cm[1] ? +cm[1] : 1) * (cm[2] === '+' ? 1 : -1); s = s.slice(0, cm.index).replace(/\^$/, ''); }
    const parts = s.split('.'), tot = {};
    for (let part of parts) { let mult = 1; const lm = /^(\d+)/.exec(part); if (lm && parts.length > 1) { mult = +lm[1]; part = part.slice(lm[1].length); }
      const stack = [{}]; let i = 0;
      while (i < part.length) { const c = part[i];
        if (c === '(' || c === '[') { stack.push({}); i++; continue; }
        if (c === ')' || c === ']') { i++; let n = ''; while (/[0-9]/.test(part[i] || '')) n += part[i++]; const g = stack.pop(), top = stack[stack.length - 1]; for (const k in g) top[k] = (top[k] || 0) + g[k] * (n ? +n : 1); continue; }
        const m = /^[A-Z][a-z]?/.exec(part.slice(i)); if (!m) throw new Error('رمز غير مفهوم في «' + f + '»');
        i += m[0].length; let n = ''; while (/[0-9]/.test(part[i] || '')) n += part[i++]; const top = stack[stack.length - 1]; top[m[0]] = (top[m[0]] || 0) + (n ? +n : 1); }
      if (stack.length !== 1) throw new Error('أقواس غير متوازنة في «' + f + '»');
      for (const k in stack[0]) tot[k] = (tot[k] || 0) + stack[0][k] * mult; }
    if (charge) tot['(+)'] = charge;
    return tot;
  }
  const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
  class Fr { constructor(n, d = 1n) { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; this.n = n / g; this.d = d / g; }
    sub(o) { return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); } mul(o) { return new Fr(this.n * o.n, this.d * o.d); } div(o) { return new Fr(this.n * o.d, this.d * o.n); } get z() { return this.n === 0n; } }
  function balance(eq) {
    const sides = String(eq).split(/\s*(?:<=>|⇌|->|→|=)\s*/); if (sides.length !== 2) throw new Error('اكتب المعادلة على صورة: المتفاعلات -> النواتج');
    const strip = x => x.trim().replace(/^\d+\s*/, '');
    const L = sides[0].split(/\s+\+\s+/).map(strip).filter(Boolean), R = sides[1].split(/\s+\+\s+/).map(strip).filter(Boolean);
    if (!L.length || !R.length) throw new Error('أحد طرفي المعادلة فارغ');
    const sp = [...L, ...R], comp = sp.map(parseFormula), els = [...new Set(comp.flatMap(c => Object.keys(c)))];
    const M = els.map(e => sp.map((_, j) => new Fr(BigInt((comp[j][e] || 0) * (j < L.length ? 1 : -1)))));
    const rows = M.length, cols = sp.length, piv = []; let r = 0;
    for (let c = 0; c < cols && r < rows; c++) { let p = r; while (p < rows && M[p][c].z) p++; if (p === rows) continue; [M[r], M[p]] = [M[p], M[r]];
      const pv = M[r][c]; M[r] = M[r].map(v => v.div(pv)); for (let i = 0; i < rows; i++) if (i !== r && !M[i][c].z) { const f = M[i][c]; M[i] = M[i].map((v, k) => v.sub(f.mul(M[r][k]))); } piv.push(c); r++; }
    const free = [...Array(cols).keys()].filter(c => !piv.includes(c));
    if (free.length !== 1) throw new Error(free.length ? 'المعادلة لها أكثر من موازنة ممكنة – راجع الصيغ' : 'لا يمكن موازنة هذه المعادلة – تأكد من الصيغ والطرفين');
    const fc = free[0], x = Array(cols).fill(null); x[fc] = new Fr(1n); piv.forEach((c, i) => { x[c] = new Fr(-M[i][fc].n, M[i][fc].d); });
    let l = 1n; for (const v of x) l = l * v.d / gcd(l, v.d); let ints = x.map(v => v.n * (l / v.d)); const sg = ints[0] < 0n ? -1n : 1n; ints = ints.map(v => v * sg);
    if (ints.some(v => v <= 0n)) throw new Error('لا توجد موازنة بمعاملات موجبة – راجع الطرفين');
    let g = ints[0]; for (const v of ints) g = gcd(g, v); ints = ints.map(v => Number(v / g));
    const fmt = (arr, off) => arr.map((s, i) => (ints[i + off] === 1 ? '' : ints[i + off]) + s).join(' + ');
    return {coefs:ints, text:`${fmt(L, 0)} -> ${fmt(R, L.length)}`};
  }

  /* ---------- 3) الرسومات المعملية والعلمية (تُرسم داخل صندوق w×h) ---------- */
  const STAMPS = {
    beaker:{n:'كأس زجاجي', g:'chem', r:0.9, d(c, w, h) { c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .06, 0); c.lineTo(w * .1, h * .06); c.lineTo(w * .1, h * .94); c.quadraticCurveTo(w * .1, h, w * .2, h); c.lineTo(w * .8, h); c.quadraticCurveTo(w * .9, h, w * .9, h * .94); c.lineTo(w * .9, h * .06); c.lineTo(w * .94, 0); c.lineTo(w, 0); c.stroke(); c.globalAlpha *= .18; c.fillRect(w * .1, h * .45, w * .8, h * .55); c.globalAlpha /= .18; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(w * .78, h * (.2 + i * .14)); c.lineTo(w * .9, h * (.2 + i * .14)); c.stroke(); } }},
    flask:{n:'دورق مخروطي', g:'chem', r:0.75, d(c, w, h) { c.beginPath(); c.moveTo(w * .38, 0); c.lineTo(w * .38, h * .35); c.lineTo(0, h * .95); c.quadraticCurveTo(0, h, w * .06, h); c.lineTo(w * .94, h); c.quadraticCurveTo(w, h, w, h * .95); c.lineTo(w * .62, h * .35); c.lineTo(w * .62, 0); c.stroke(); c.globalAlpha *= .18; c.beginPath(); c.moveTo(w * .2, h * .65); c.lineTo(w * .8, h * .65); c.lineTo(w, h * .97); c.lineTo(0, h * .97); c.fill(); c.globalAlpha /= .18; }},
    tube:{n:'أنبوب اختبار', g:'chem', r:0.28, d(c, w, h) { c.beginPath(); c.moveTo(0, 0); c.lineTo(0, h - w / 2); c.arc(w / 2, h - w / 2, w / 2, Math.PI, 0, true); c.lineTo(w, 0); c.stroke(); c.globalAlpha *= .2; c.fillRect(0, h * .55, w, h * .45 - w / 2); c.beginPath(); c.arc(w / 2, h - w / 2, w / 2, 0, Math.PI); c.fill(); c.globalAlpha /= .2; }},
    burette:{n:'سحاحة', g:'chem', r:0.18, d(c, w, h) { c.strokeRect(w * .2, 0, w * .6, h * .82); for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(w * .2, h * .08 * i); c.lineTo(w * .5, h * .08 * i); c.stroke(); } c.fillRect(0, h * .83, w, h * .04); c.beginPath(); c.moveTo(w * .4, h * .87); c.lineTo(w * .5, h); c.lineTo(w * .6, h * .87); c.stroke(); }},
    bunsen:{n:'موقد بنزن', g:'chem', r:0.5, d(c, w, h) { c.strokeRect(w * .4, h * .3, w * .2, h * .6); c.beginPath(); c.moveTo(w * .1, h); c.lineTo(w * .9, h); c.lineTo(w * .75, h * .9); c.lineTo(w * .25, h * .9); c.closePath(); c.stroke(); c.save(); c.fillStyle = '#ff922b'; c.beginPath(); c.moveTo(w * .5, 0); c.quadraticCurveTo(w * .7, h * .18, w * .58, h * .3); c.lineTo(w * .42, h * .3); c.quadraticCurveTo(w * .3, h * .18, w * .5, 0); c.fill(); c.restore(); }},
    galv:{n:'خلية جلفانية', g:'chem', r:1.6, d(c, w, h) { const b = (x) => { c.beginPath(); c.moveTo(x, h * .35); c.lineTo(x, h); c.lineTo(x + w * .36, h); c.lineTo(x + w * .36, h * .35); c.stroke(); c.globalAlpha *= .15; c.fillRect(x, h * .55, w * .36, h * .45); c.globalAlpha /= .15; }; b(0); b(w * .64);
      c.fillRect(w * .12, h * .2, w * .05, h * .65); c.fillRect(w * .83, h * .2, w * .05, h * .65); c.lineWidth *= 3; c.beginPath(); c.moveTo(w * .26, h * .75); c.lineTo(w * .26, h * .42); c.lineTo(w * .74, h * .42); c.lineTo(w * .74, h * .75); c.stroke(); c.lineWidth /= 3;
      c.beginPath(); c.moveTo(w * .145, h * .2); c.lineTo(w * .145, 0); c.lineTo(w * .855, 0); c.lineTo(w * .855, h * .2); c.stroke(); c.beginPath(); c.arc(w * .5, 0, h * .09, 0, 7); c.fillStyle = '#fff'; c.fill(); c.stroke(); c.fillStyle = c.strokeStyle; c.font = `${h * .1}px sans-serif`; c.textAlign = 'center'; c.fillText('V', w * .5, h * .035); c.font = `${h * .08}px sans-serif`; c.fillText('قنطرة ملحية', w * .5, h * .38); c.fillText('(−) أنود', w * .145, h * .15); c.fillText('كاثود (+)', w * .855, h * .15); }},
    elec:{n:'خلية تحليل كهربائي', g:'chem', r:1.1, d(c, w, h) { c.beginPath(); c.moveTo(0, h * .3); c.lineTo(0, h); c.lineTo(w, h); c.lineTo(w, h * .3); c.stroke(); c.globalAlpha *= .15; c.fillRect(0, h * .5, w, h * .5); c.globalAlpha /= .15; c.fillRect(w * .2, h * .2, w * .07, h * .65); c.fillRect(w * .73, h * .2, w * .07, h * .65);
      c.beginPath(); c.moveTo(w * .235, h * .2); c.lineTo(w * .235, h * .05); c.lineTo(w * .44, h * .05); c.moveTo(w * .56, h * .05); c.lineTo(w * .765, h * .05); c.lineTo(w * .765, h * .2); c.stroke(); c.lineWidth *= 2; c.beginPath(); c.moveTo(w * .46, 0); c.lineTo(w * .46, h * .1); c.moveTo(w * .54, h * .02); c.lineTo(w * .54, h * .08); c.stroke(); c.lineWidth /= 2; }},
    battery:{n:'بطارية', g:'phys', r:2, d(c, w, h) { c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w * .44, h / 2); c.moveTo(w * .56, h / 2); c.lineTo(w, h / 2); c.stroke(); c.lineWidth *= 2; c.beginPath(); c.moveTo(w * .44, 0); c.lineTo(w * .44, h); c.stroke(); c.lineWidth *= 2; c.beginPath(); c.moveTo(w * .56, h * .25); c.lineTo(w * .56, h * .75); c.stroke(); c.lineWidth /= 4; }},
    resistor:{n:'مقاومة', g:'phys', r:3, d(c, w, h) { c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w * .2, h / 2); for (let i = 0; i < 6; i++) c.lineTo(w * (.2 + .1 * i + .05), i % 2 ? h : 0); c.lineTo(w * .8, h / 2); c.lineTo(w, h / 2); c.stroke(); }},
    bulb:{n:'مصباح', g:'phys', r:1, d(c, w, h) { const r = Math.min(w, h) * .35; c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.stroke(); c.beginPath(); c.moveTo(w / 2 - r * .7, h / 2 - r * .7); c.lineTo(w / 2 + r * .7, h / 2 + r * .7); c.moveTo(w / 2 + r * .7, h / 2 - r * .7); c.lineTo(w / 2 - r * .7, h / 2 + r * .7); c.moveTo(0, h / 2); c.lineTo(w / 2 - r, h / 2); c.moveTo(w / 2 + r, h / 2); c.lineTo(w, h / 2); c.stroke(); }},
    switch:{n:'مفتاح', g:'phys', r:2.5, d(c, w, h) { c.beginPath(); c.moveTo(0, h * .8); c.lineTo(w * .3, h * .8); c.lineTo(w * .68, h * .1); c.moveTo(w * .7, h * .8); c.lineTo(w, h * .8); c.stroke(); c.beginPath(); c.arc(w * .3, h * .8, h * .08, 0, 7); c.arc(w * .7, h * .8, h * .08, 0, 7); c.fill(); }},
    ammeter:{n:'أميتر', g:'phys', r:1, d(c, w, h) { meter(c, w, h, 'A'); }},
    voltmeter:{n:'فولتميتر', g:'phys', r:1, d(c, w, h) { meter(c, w, h, 'V'); }},
    capacitor:{n:'مكثف', g:'phys', r:2, d(c, w, h) { c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w * .45, h / 2); c.moveTo(w * .55, h / 2); c.lineTo(w, h / 2); c.stroke(); c.lineWidth *= 2; c.beginPath(); c.moveTo(w * .45, 0); c.lineTo(w * .45, h); c.moveTo(w * .55, 0); c.lineTo(w * .55, h); c.stroke(); c.lineWidth /= 2; }},
    lens:{n:'عدسة محدبة', g:'phys', r:0.3, d(c, w, h) { c.beginPath(); c.moveTo(w / 2, 0); c.quadraticCurveTo(w * 1.3, h / 2, w / 2, h); c.quadraticCurveTo(-w * .3, h / 2, w / 2, 0); c.stroke(); c.globalAlpha *= .15; c.fill(); c.globalAlpha /= .15; }},
    mirror:{n:'مرآة مقعرة', g:'phys', r:0.3, d(c, w, h) { c.beginPath(); c.moveTo(w * .2, 0); c.quadraticCurveTo(w * 1.2, h / 2, w * .2, h); c.stroke(); for (let i = 0; i < 10; i++) { const t = (i + .5) / 10, x = .2 * w + 2 * t * (1 - t) * w, y = t * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * .15, y - h * .03); c.stroke(); } }},
    magnet:{n:'مغناطيس', g:'phys', r:3, d(c, w, h) { c.save(); c.fillStyle = '#e03131'; c.fillRect(0, 0, w / 2, h); c.fillStyle = '#1c7ed6'; c.fillRect(w / 2, 0, w / 2, h); c.fillStyle = '#fff'; c.font = `bold ${h * .6}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('N', w / 4, h / 2); c.fillText('S', w * .75, h / 2); c.restore(); c.strokeRect(0, 0, w, h); }},
    spring:{n:'نابض', g:'phys', r:3, d(c, w, h) { c.beginPath(); c.moveTo(0, h / 2); for (let i = 0; i <= 40; i++) { const t = i / 40; c.lineTo(w * (.1 + .8 * t), h / 2 + Math.sin(t * Math.PI * 16) * h / 2); } c.lineTo(w, h / 2); c.stroke(); }},
    incline:{n:'مستوى مائل', g:'phys', r:1.7, d(c, w, h) { c.beginPath(); c.moveTo(0, h); c.lineTo(w, h); c.lineTo(w, 0); c.closePath(); c.stroke(); c.strokeRect(w * .45, h * .18, w * .16, h * .2); c.beginPath(); c.arc(0, h, w * .15, -Math.atan(h / w), 0); c.stroke(); }},
    axes:{n:'محوران x–y', g:'phys', r:1.3, d(c, w, h) { c.beginPath(); c.moveTo(w * .08, h); c.lineTo(w * .08, 0); c.moveTo(0, h * .92); c.lineTo(w, h * .92); c.stroke(); arrowHead(c, w * .08, h * .1, w * .08, 0, h * .05); arrowHead(c, w * .9, h * .92, w, h * .92, h * .05); c.font = `${h * .07}px sans-serif`; c.fillText('y', w * .11, h * .06); c.fillText('x', w * .95, h * .88); for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(w * .08 + i * w * .09, h * .92); c.lineTo(w * .08 + i * w * .09, h * .94); c.moveTo(w * .06, h * .92 - i * h * .09); c.lineTo(w * .08, h * .92 - i * h * .09); c.stroke(); } }},
    benzene:{n:'حلقة البنزين', g:'chem', r:1.15, d(c, w, h) { const R = Math.min(w / 2, h / 2) * .95, cx = w / 2, cy = h / 2, p = i => [cx + R * Math.cos(Math.PI / 6 + i * Math.PI / 3), cy + R * Math.sin(Math.PI / 6 + i * Math.PI / 3)]; c.beginPath(); for (let i = 0; i <= 6; i++) c[i ? 'lineTo' : 'moveTo'](...p(i)); c.stroke(); c.beginPath(); c.arc(cx, cy, R * .58, 0, 7); c.stroke(); }},
    hexagon:{n:'حلقة سداسية', g:'chem', r:1.15, d(c, w, h) { const R = Math.min(w / 2, h / 2) * .95, cx = w / 2, cy = h / 2; c.beginPath(); for (let i = 0; i <= 6; i++) c[i ? 'lineTo' : 'moveTo'](cx + R * Math.cos(Math.PI / 6 + i * Math.PI / 3), cy + R * Math.sin(Math.PI / 6 + i * Math.PI / 3)); c.stroke(); }},
    chain:{n:'سلسلة كربونية (زجزاج)', g:'chem', r:3, d(c, w, h) { c.beginPath(); for (let i = 0; i <= 6; i++) c[i ? 'lineTo' : 'moveTo'](w * i / 6, i % 2 ? 0 : h); c.stroke(); }},
    dbond:{n:'رابطة ثنائية', g:'chem', r:4, d(c, w, h) { c.beginPath(); c.moveTo(0, h * .25); c.lineTo(w, h * .25); c.moveTo(0, h * .75); c.lineTo(w, h * .75); c.stroke(); }},
    tbond:{n:'رابطة ثلاثية', g:'chem', r:4, d(c, w, h) { c.beginPath(); [0.1, .5, .9].forEach(y => { c.moveTo(0, h * y); c.lineTo(w, h * y); }); c.stroke(); }},
  };
  function meter(c, w, h, L) { const r = Math.min(w, h) * .4; c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.moveTo(0, h / 2); c.lineTo(w / 2 - r, h / 2); c.moveTo(w / 2 + r, h / 2); c.lineTo(w, h / 2); c.stroke(); c.save(); c.font = `bold ${r}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = c.strokeStyle; c.fillText(L, w / 2, h / 2 + r * .05); c.restore(); }
  function arrowHead(c, x1, y1, x2, y2, s) { const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - s * Math.cos(a - .45), y2 - s * Math.sin(a - .45)); c.lineTo(x2 - s * Math.cos(a + .45), y2 - s * Math.sin(a + .45)); c.closePath(); c.fill(); }

  /* ---------- 4) الخلفيات التعليمية ---------- */
  const BGS = {white:'أبيض', lined:'مسطّر', grid:'مربعات', dots:'نقاط', math:'رياضيات (ورق بياني)', chem:'كيمياء (شبكة سداسية)', phys:'فيزياء (محاور وشبكة)', green:'سبورة خضراء', black:'سبورة سوداء', custom:'لون مخصص'};
  const BG_FILL = {green:'#1f3b2d', black:'#15181d'};
  // يرسم نمط الخلفية فوق المستطيل المرئي (إحداثيات العالم). s = مقياس العرض
  function drawBg(c, type, x0, y0, x1, y1, s, ox = 0, oy = 0) {
    const dark = type === 'green' || type === 'black', lw = 1 / s; c.save(); c.lineWidth = lw;
    const line = (col, step, offx = 0) => { c.strokeStyle = col; c.beginPath(); const sx = Math.floor((x0 - ox) / step) * step + ox, sy = Math.floor((y0 - oy) / step) * step + oy;
      for (let x = sx; x <= x1; x += step) { c.moveTo(x + offx, y0); c.lineTo(x + offx, y1); } for (let y = sy; y <= y1; y += step) { c.moveTo(x0, y); c.lineTo(x1, y); } c.stroke(); };
    if (type === 'lined') { c.strokeStyle = 'rgba(80,130,200,.35)'; c.beginPath(); const sy = Math.floor((y0 - oy) / 36) * 36 + oy; for (let y = sy; y <= y1; y += 36) { if (y - oy < 80) continue; c.moveTo(x0, y); c.lineTo(x1, y); } c.stroke(); c.strokeStyle = 'rgba(220,60,60,.45)'; c.beginPath(); c.moveTo(ox + 90, y0); c.lineTo(ox + 90, y1); c.stroke(); }
    else if (type === 'grid') line('rgba(80,130,200,.22)', 40);
    else if (type === 'math') { line('rgba(80,160,200,.16)', 10); line('rgba(80,160,200,.34)', 50); }
    else if (type === 'dots') { c.fillStyle = 'rgba(80,100,140,.45)'; const st = 30, sx = Math.floor((x0 - ox) / st) * st + ox, sy = Math.floor((y0 - oy) / st) * st + oy, r = Math.max(1.1, 1.6 / s) ; if ((x1 - x0) / st * (y1 - y0) / st < 60000) for (let x = sx; x <= x1; x += st) for (let y = sy; y <= y1; y += st) c.fillRect(x - r / 2, y - r / 2, r, r); }
    else if (type === 'chem') { c.strokeStyle = 'rgba(120,90,200,.2)'; const a = 30, hh = a * Math.sqrt(3); c.beginPath(); const sy = Math.floor((y0 - oy) / hh) * hh + oy, sx = Math.floor((x0 - ox) / (3 * a)) * 3 * a + ox;
      if ((x1 - x0) * (y1 - y0) / (a * hh) < 40000) for (let y = sy; y <= y1 + hh; y += hh) for (let x = sx; x <= x1 + 3 * a; x += 3 * a) { for (const [dx, dy] of [[0, 0], [1.5 * a, hh / 2]]) { const cx = x + dx, cy = y + dy; for (let i = 0; i < 6; i++) { const t1 = i * Math.PI / 3, t2 = (i + 1) * Math.PI / 3; c.moveTo(cx + a * Math.cos(t1), cy + a * Math.sin(t1)); c.lineTo(cx + a * Math.cos(t2), cy + a * Math.sin(t2)); } } } c.stroke(); }
    else if (type === 'phys') { line('rgba(230,120,40,.15)', 20); line('rgba(230,120,40,.3)', 100); }
    else if (dark) line('rgba(255,255,255,.045)', 80);
    c.restore();
  }

  /* ---------- 5) كاتب PDF مستقل (صفحات JPEG) – يعمل دون إنترنت ---------- */
  function makePdf(pages) {   // pages: [{jpeg:Uint8Array, w, h (بكسل), pw, ph (نقطة)}]
    const enc = new TextEncoder(), chunks = [], offs = []; let len = 0;
    const add = d => { const b = typeof d === 'string' ? enc.encode(d) : d; chunks.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; add(`${n} 0 obj\n`); body(); add('\nendobj\n'); };
    add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'); const N = pages.length, kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
    obj(1, () => add('<< /Type /Catalog /Pages 2 0 R >>')); obj(2, () => add(`<< /Type /Pages /Count ${N} /Kids [${kids}] >>`));
    pages.forEach((p, i) => { const po = 3 + i * 3, co = po + 1, io = po + 2, cs = `q ${p.pw} 0 0 ${p.ph} 0 0 cm /Im0 Do Q`;
      obj(po, () => add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.pw} ${p.ph}] /Resources << /XObject << /Im0 ${io} 0 R >> >> /Contents ${co} 0 R >>`));
      obj(co, () => add(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
      obj(io, () => { add(`<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`); add(p.jpeg); add('\nendstream'); }); });
    const xref = len, total = 3 + N * 3; add(`xref\n0 ${total}\n0000000000 65535 f \n`); for (let i = 1; i < total; i++) add(String(offs[i]).padStart(10, '0') + ' 00000 n \n');
    add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    const out = new Uint8Array(len); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; } return out;
  }

  /* ---------- 6) لوحات الرموز ---------- */
  const SYMBOLS = {
    chem:['→', '⇌', '←', '↑', '↓', 'Δ', '°C', '(s)', '(l)', '(g)', '(aq)', '·', '⁺', '⁻', 'e⁻', 'ΔH', 'K_c', 'pH', '[H^+]', 'mol', 'M', 'mol/L'],
    phys:['Δ', 'λ', 'θ', 'ω', 'Ω', 'μ', 'π', 'ρ', 'σ', 'ε', 'φ', 'α', 'β', 'γ', '∑', '√', '∞', '±', '×', '÷', '≈', '≤', '≥', '≠', '∝', '°', 'v⃗', 'F⃗', 'm/s', 'm/s²', 'N', 'J', 'W', 'Pa', 'Hz', 'V', 'A', 'C', 'T', 'kg'],
  };

  const API = {eqRuns, drawEq, eqHTML, parseFormula, balance, STAMPS, arrowHead, BGS, BG_FILL, drawBg, makePdf, SYMBOLS, GREEK};
  root.SBSci = API; if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
