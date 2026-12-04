'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB EDU – Virtual Science Labs · الدفعة الثانية من التجارب
   الحسابات كلها من LabEngine (labengine.js + labengine2.js).
   ========================================================= */
(() => {
const LE = LabEngine;
/* ---------- عناصر تحكم موحّدة ---------- */
const U = {
  rng:(k, label, v, min, max, step, unit = '', shown) => `<div class="lctl"><div class="lctlh"><span>${label}</span><output><bdi dir="ltr">${shown ?? v}${unit ? ' ' + unit : ''}</bdi></output></div><input type="range" class="lrange" min="${min}" max="${max}" step="${step}" value="${v}" data-k="${k}"></div>`,
  seg:(k, opts, cur) => `<div class="seg">${opts.map(([v, l]) => `<button type="button" data-set="${k}=${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`,
  sel:(k, opts, cur, dis) => `<select class="inp" data-k="${k}" ${dis ? 'disabled' : ''}>${opts.map(([v, l]) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${l}</option>`).join('')}</select>`,
  lab:t => `<label class="fl">${t}</label>`,
  disp:items => `<div class="ldisp">${items.map(([l, v, u, c, live]) => `<div class="${c || ''}"><span>${l}</span><b><bdi dir="ltr"${live ? ` data-l="${live}"` : ''}>${v}</bdi></b>${u ? `<small>${u}</small>` : ''}</div>`).join('')}</div>`,
  btns:arr => `<div class="cta lxb">${arr.filter(Boolean).map(([act, l, cls, dis]) => `<button type="button" class="btn ${cls || 'btn-line'} btn-sm" data-act="${act}" ${dis ? 'disabled' : ''}>${l}</button>`).join('')}</div>`,
  eq:t => `<bdi dir="ltr">${t}</bdi>`,
};
const setK = (st, a, strs = []) => { if (!a.k) return false; st[a.k] = strs.includes(a.k) ? a.v : +a.v; return true; };
const cvFit = cv => { const k = devicePixelRatio || 1, w = Math.round(cv.clientWidth * k), h = Math.round(cv.clientHeight * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.direction = 'ltr'; return {c, W:w, H:h, k}; };
const css = v => getComputedStyle(document.body).getPropertyValue(v).trim();
const live = (root, k, v) => { const e = root.querySelector(`[data-l="${k}"]`); if (e && e.textContent !== v) e.textContent = v; };
// حلقة تحريك تتوقف تلقائيًا عند مغادرة الصفحة
const loop = (root, fn) => { let last = performance.now(); const f = now => { if (!root.isConnected) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt, now); requestAnimationFrame(f); }; requestAnimationFrame(f); };
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const sci = (x, d = 2) => { if (!Number.isFinite(x)) return '—'; if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e < 4) return x.toFixed(Math.max(0, d + 1 - Math.max(0, e + 1))); return `${(x / 10 ** e).toFixed(d)}×10${String(e).replace('-', '⁻').replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])}`; };
const beaker = (x, y, w, h, fill, lvl = .7, extra = '') => `<path d="M${x} ${y}v${h - 8}a8 8 0 0 0 8 8h${w - 16}a8 8 0 0 0 8-8v-${h - 8}" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${x + 1.5} ${y + h * (1 - lvl)}h${w - 3}v${h * lvl - 9}a6.5 6.5 0 0 1-6.5 6.5h-${w - 16}a6.5 6.5 0 0 1-6.5-6.5z" fill="${fill}" style="transition:fill .6s"/>${extra}`;

/* =====================================================================
   الكيمياء
   ===================================================================== */

/* 9) قياس pH */
exp({id:'ph', subject:'chem', grade:'11', unit:'الأحماض والقواعد', lesson:'الرقم الهيدروجيني pH', title:'قياس الرقم الهيدروجيني للمحاليل', icon:'🧫', minRec:3,
  objectives:['قياس pH لمحاليل أحماض وقواعد قوية وضعيفة بتراكيز مختلفة.', 'المقارنة بين مقياس pH والكاشف العام وورق تباع الشمس.', 'تفسير أثر التخفيف ودرجة التأين في قيمة pH.'],
  concepts:['pH و pOH', '[H⁺] و [OH⁻]', 'الحمض القوي والضعيف', 'درجة التأين α', 'الكواشف'],
  safety:['الأحماض والقواعد المركزة تسبب حروقًا: النظارة والقفازات إلزامية.', 'اغسل قطب مقياس pH بالماء المقطر بين القياسات.', 'لا تتذوق المحاليل ولا تشمها مباشرة.'],
  tools:[['مقياس pH الرقمي', 'يقيس pH لأقرب 0.01 بعد معايرته بمحاليل منظِّمة.'], ['الكاشف العام', 'يتلون حسب pH تقريبيًا من 0 إلى 14.'], ['ورق تباع الشمس', 'أحمر في الوسط الحمضي وأزرق في القاعدي، ولا يحدد القيمة.'], ['الماء المقطر', 'للتخفيف عشر مرات في كل خطوة.']],
  hints:['pH = −log[H⁺]، و pH + pOH = 14 عند 25°C.', 'الحمض القوي يتأين كليًا: [H⁺] = C. الضعيف: [H⁺] ≈ √(Ka·C).', 'التخفيف 10 مرات يرفع pH الحمض القوي بمقدار 1، والضعيف بنحو 0.5 فقط.'],
  questions:[{q:'محلول HCl تركيزه 0.001 M قيمة pH له:', o:['1', '2', '3', '11'], a:2},
    {q:'عند تخفيف حمض الإيثانويك 10 مرات فإن درجة تأينه:', o:['تقل', 'تزداد', 'لا تتغير', 'تصبح صفرًا'], a:1},
    {q:'محلول قيمة pH له 12، تركيز [OH⁻] فيه:', o:['10⁻¹² M', '10⁻² M', '12 M', '10⁻⁷ M'], a:1}],
  init:() => ({sub:'HCl', lc:-1, tool:'meter'}),
  view(st) { const S = LE.PH_SUBST[st.sub], C = 10 ** st.lc, r = LE.solutionPH(st.sub, C), p = r.pH;
    const fill = st.tool === 'universal' ? LE.universalColor(p) : 'rgba(190,220,255,.55)', lit = p < 5 ? '#e03131' : p > 8 ? '#1c7ed6' : '#9c36b5';
    const shown = st.tool === 'meter' ? p.toFixed(2) : st.tool === 'universal' ? '≈ ' + Math.round(p) : p < 7 ? 'حمضي' : p > 7 ? 'قاعدي' : 'متعادل';
    return `<div class="lx2"><div>
      ${U.lab('المحلول')}${U.sel('sub', Object.entries(LE.PH_SUBST).map(([k, v]) => [k, `${v.name} – ${v.formula}${v.K === Infinity ? ' (قوي)' : v.K ? ` (K = ${v.K})` : ''}`]), st.sub)}
      ${U.rng('lc', 'التركيز C', st.lc, -6, 0, 0.1, 'M', sci(C, 2))}
      ${U.lab('أداة القياس')}${U.seg('tool', [['meter', '📟 مقياس pH'], ['universal', '🌈 الكاشف العام'], ['litmus', '📄 تباع الشمس']], st.tool)}
      ${U.btns([['dil', '💧 خفّف ×10'], ['rec', '📝 سجّل القراءة', 'btn-teal']])}
      ${st.tool === 'meter' ? U.disp([['[H⁺]', sci(r.H), 'M'], ['[OH⁻]', sci(r.OH), 'M'], ['pOH', (14 - p).toFixed(2)], ['درجة التأين α', S.kind === 'neutral' ? '—' : (r.alpha * 100).toFixed(S.K === Infinity ? 0 : 2) + '%']]) : '<p class="meta">التراكيز الدقيقة تظهر مع مقياس pH فقط.</p>'}</div>
      <div class="lbench"><svg viewBox="0 0 320 230">${beaker(70, 60, 150, 150, fill, .62)}
        ${st.tool === 'meter' ? `<rect x="196" y="8" width="112" height="64" rx="10" fill="#102a1f"/><text x="252" y="50" fill="#7CFFB2" font-size="26" text-anchor="middle" font-family="monospace">${p.toFixed(2)}</text><text x="252" y="22" fill="#7CFFB2" font-size="9" text-anchor="middle" opacity=".7">pH METER</text><path d="M196 52C170 52 160 60 150 70" stroke="var(--muted)" stroke-width="2" fill="none"/><rect x="141" y="66" width="12" height="110" rx="5" fill="#ced4da" stroke="var(--ink)"/><circle cx="147" cy="178" r="7" fill="#adb5bd" stroke="var(--ink)"/>` : ''}
        ${st.tool === 'litmus' ? `<rect x="230" y="40" width="22" height="120" rx="3" fill="#ffc9c9" stroke="#999"/><rect x="230" y="110" width="22" height="50" fill="${p > 8 ? '#1c7ed6' : '#e03131'}" opacity=".85"/><rect x="262" y="40" width="22" height="120" rx="3" fill="#a5d8ff" stroke="#999"/><rect x="262" y="110" width="22" height="50" fill="${p < 5 ? '#e03131' : '#1c7ed6'}" opacity=".85"/><text x="257" y="178" text-anchor="middle" font-size="10" fill="var(--muted)">أحمر · أزرق</text>` : ''}
        ${st.tool === 'universal' ? `<g>${Array.from({length:15}, (_, i) => `<rect x="${12 + i * 19.5}" y="14" width="19" height="16" fill="${LE.universalColor(i)}"/><text x="${21.5 + i * 19.5}" y="42" font-size="8" text-anchor="middle" fill="var(--muted)">${i}</text>`).join('')}</g>` : ''}
        <text x="145" y="225" text-anchor="middle" font-size="12" fill="var(--muted)">${S.formula} · ${sci(C, 1)} M</text></svg>
        <div class="lread lbig">pH = <b>${shown}</b> ${st.tool === 'litmus' ? `<span class="meta">(الورق ${lit === '#e03131' ? 'أحمر' : lit === '#1c7ed6' ? 'أزرق' : 'بنفسجي'})</span>` : ''}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root, done, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const S = LE.PH_SUBST[st.sub];
    const curve = []; for (let l = -6; l <= 0.001; l += 0.1) curve.push([l, LE.solutionPH(st.sub, 10 ** l).pH]);
    const pts = (rec || []).filter(r => r['المحلول'] === S.formula && r['الأداة'] === 'مقياس pH').map(r => [+r['log C'], +r['pH']]);
    plot(cv, [{pts:curve, color:'#c9a227', w:1.5, dash:true}, {pts, color:'#0f9b8e', dots:true, line:false}, {pts:[[st.lc, LE.solutionPH(st.sub, 10 ** st.lc).pH]], color:'#e03131', dots:true, line:false}], {x:[-6, 0], y:[0, 14], xl:'log C', yl:'pH'}); },
  act(st, a, ctx) {
    setK(st, a, ['sub', 'tool']);
    if (a.act === 'dil') { if (st.lc <= -6) return ctx.warn('وصلت إلى أقل تركيز في المحاكاة (10⁻⁶ M).'); st.lc = Math.round((st.lc - 1) * 10) / 10; }
    if (a.act === 'rec') { const S = LE.PH_SUBST[st.sub], C = 10 ** st.lc, r = LE.solutionPH(st.sub, C), tool = {meter:'مقياس pH', universal:'الكاشف العام', litmus:'تباع الشمس'}[st.tool];
      ctx.record({'المحلول':S.formula, 'C (M)':sci(C, 2), 'log C':st.lc.toFixed(1), 'الأداة':tool, 'pH':st.tool === 'meter' ? r.pH.toFixed(2) : st.tool === 'universal' ? '≈' + Math.round(r.pH) : (r.pH < 7 ? 'حمضي' : r.pH > 7 ? 'قاعدي' : 'متعادل'), 'pOH':st.tool === 'meter' ? (14 - r.pH).toFixed(2) : '—', 'α %':st.tool === 'meter' && S.kind !== 'neutral' ? (r.alpha * 100).toFixed(2) : '—'});
      const same = ctx.rows().filter(x => x['المحلول'] === S.formula && x['الأداة'] === 'مقياس pH');
      if (same.length >= 2) { const [p1, p2] = same.slice(-2), dl = +p2['log C'] - +p1['log C'], dp = +p2.pH - +p1.pH;
        if (Math.abs(dl) >= 0.5) ctx.ok(`تغيّر log C بمقدار ${dl.toFixed(1)} فتغيّر pH بمقدار ${dp.toFixed(2)} ⇒ الميل ≈ ${(dp / dl).toFixed(2)} ${S.K === Infinity ? '(الحمض/القاعدة القوية: ميل ≈ ±1)' : '(الضعيف: ميل ≈ ±0.5)'}.`); }
      else if (st.tool !== 'meter') ctx.ok('استخدم مقياس pH لتحصل على قيمة دقيقة ترسمها في المنحنى.'); }
  },
  explain:st => { const S = LE.PH_SUBST[st.sub], C = 10 ** st.lc, r = LE.solutionPH(st.sub, C);
    if (S.kind === 'neutral') return 'NaCl ملح لحمض قوي وقاعدة قوية فلا تتميأ أيوناته، ويبقى pH = 7 عند 25°C مهما خففناه.';
    return `${S.formula} ${S.K === Infinity ? 'قوي يتأين كليًا' : `ضعيف (K = ${S.K}) يتأين جزئيًا بنسبة ${(r.alpha * 100).toFixed(2)}%`}. عند C = ${sci(C)} M: [${S.kind === 'acid' ? 'H⁺' : 'OH⁻'}] = ${sci(S.kind === 'acid' ? r.H : r.OH)} M ⇒ pH = ${r.pH.toFixed(2)}. المحاكاة تحل توازن الشحنات بدقة، لذلك عند التراكيز الصغيرة جدًا يقترب pH من 7 ولا يتجاوزه (تأين الماء نفسه).`; },
  equations:['pH = −log[H⁺]', 'pOH = −log[OH⁻]', 'pH + pOH = 14', '[H⁺] ≈ √(Ka·C)']});

/* 10) سرعة التفاعل */
const RATE_SPEED = 8;
const rateDraw = (st, root) => { const cv = root.querySelector('[data-plot]'); if (!cv) return; const Vmax = LE.o2Volume(st.C0, 25, st.T, st.cat, 1e9);
  const s = (st.runs || []).map((r, i) => ({pts:r.pts, color:['#adb5bd', '#c9a227', '#9c36b5'][i % 3], w:1.5, dash:true}));
  plot(cv, [...s, {pts:st.curve, color:'#0f9b8e', w:2.5}], {x:[0, 240], y:[0, Math.max(20, Vmax * 1.1, ...(st.runs || []).flatMap(r => r.pts.map(p => p[1] * 1.05)))], xl:'t (s)', yl:'V(O₂) mL'}); };
exp({id:'rate', subject:'chem', grade:'12', unit:'سرعة التفاعل الكيميائي', lesson:'العوامل المؤثرة في سرعة التفاعل', title:'سرعة التفاعل: تفكك فوق أكسيد الهيدروجين', icon:'⏱️', minRec:3,
  objectives:['قياس سرعة التفاعل من حجم الغاز الناتج مع الزمن.', 'دراسة أثر التركيز ودرجة الحرارة والحفاز ومساحة السطح.', 'تفسير النتائج بنظرية التصادم وطاقة التنشيط.'],
  concepts:['سرعة التفاعل', 'نظرية التصادم', 'طاقة التنشيط Ea', 'الحفاز', 'زمن نصف العمر'],
  safety:['H₂O₂ المركز مؤكسد ويهيّج الجلد: النظارة والقفازات.', 'لا تُحكم إغلاق الدورق دون مخرج للغاز.', 'التسخين يكون بحمام مائي وليس بلهب مباشر.'],
  tools:[['الدورق المخروطي', 'فيه 25 mL من H₂O₂.'], ['المحقن الغازي', 'يجمع O₂ ويقيس حجمه حتى 150 mL.'], ['ساعة الإيقاف', 'الزمن في المحاكاة مُسرّع ×8.'], ['الحمام المائي', 'يضبط درجة الحرارة من 10 إلى 60°C.']],
  hints:['غيّر عاملًا واحدًا فقط في كل تجربة وثبّت الباقي.', 'السرعة الابتدائية = ميل منحنى الحجم مع الزمن عند البداية.', 'ارفع الحرارة 10°C وقارن: تتضاعف السرعة تقريبًا.'],
  questions:[{q:'رفع درجة الحرارة 10°C يضاعف السرعة تقريبًا لأن:', o:['طاقة التنشيط تقل', 'عدد التصادمات ذات الطاقة ≥ Ea يزيد كثيرًا', 'كمية الناتج النهائية تزيد', 'قيمة ΔH تتغير'], a:1},
    {q:'مسحوق MnO₂ أسرع أثرًا من قطعه الكبيرة لأن:', o:['كتلته أكبر', 'يغيّر نواتج التفاعل', 'مساحة سطحه المعرضة للتفاعل أكبر', 'يرفع درجة الحرارة'], a:2},
    {q:'مضاعفة تركيز H₂O₂ (تفاعل رتبة أولى) تؤدي إلى:', o:['مضاعفة السرعة الابتدائية وحجم الغاز النهائي', 'مضاعفة ثابت السرعة k', 'نقص زمن نصف العمر للنصف', 'لا تأثير'], a:0}],
  init:() => ({C0:0.2, T:25, cat:'powder', t:0, run:false, curve:[[0, 0]], runs:[]}),
  view(st) { const V = LE.o2Volume(st.C0, 25, st.T, st.cat, st.t), k = LE.rateK(st.T, st.cat), rate = k * (LE.o2Volume(st.C0, 25, st.T, st.cat, 1e9) - V), pl = Math.min(1, V / 150);
    return `<div class="lx2"><div>
      ${U.rng('C0', '[H₂O₂] الابتدائي', st.C0, 0.05, 0.4, 0.05, 'M')}
      ${U.rng('T', 'درجة الحرارة', st.T, 10, 60, 5, '°C')}
      ${U.lab('الحفاز (ثاني أكسيد المنجنيز)')}${U.seg('cat', Object.entries(LE.CATALYSTS).map(([kk, v]) => [kk, v.name]), st.cat)}
      ${U.btns([['go', st.run ? '⏸ إيقاف مؤقت' : st.t > 0 ? '▶ استئناف' : '▶ أضف الحفاز وابدأ', 'btn-teal', st.t >= 240], ['rec', '📝 سجّل النتيجة', 'btn-gold', st.t < 30], ['new', '↺ تشغيل جديد']])}
      ${U.disp([['الزمن', st.t.toFixed(0), 's', '', 't'], ['حجم O₂', V.toFixed(1), 'mL', 'hi', 'v'], ['السرعة الآن', rate.toFixed(2), 'mL/s', '', 'r'], ['k', sci(k, 2), 's⁻¹'], ['t½', st.cat === 'none' ? '> 9 h' : LE.halfLife(st.T, st.cat).toFixed(1), 's']])}</div>
      <div class="lbench"><svg viewBox="0 0 320 210"><path d="M60 70h30v40l38 70a10 10 0 0 1-9 14H22a10 10 0 0 1-9-14l38-70z" transform="translate(10 0)" fill="none" stroke="var(--ink)" stroke-width="2"/>
        <path d="M33 150h94l15 28a10 10 0 0 1-9 14H27a10 10 0 0 1-9-14z" fill="rgba(200,225,255,.6)"/>${st.cat !== 'none' && st.t > 0 ? `<g fill="#343a40">${(st.cat === 'powder' ? [40, 55, 70, 85, 100, 115, 62, 92] : [60, 95]).map((x, i) => `<circle cx="${x + 5}" cy="${186 - (i % 2) * 3}" r="${st.cat === 'powder' ? 2 : 6}"/>`).join('')}</g>` : ''}
        <g class="${st.run && st.cat !== 'none' ? 'lbubbles on' : 'lbubbles'}">${[50, 70, 90, 110, 80, 60].map((x, i) => `<circle cx="${x}" cy="180" r="${2 + i % 3}" style="animation-delay:${i * .25}s"/>`).join('')}</g>
        <path d="M85 70V40h120" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="200" y="28" width="110" height="24" rx="4" fill="rgba(255,255,255,.35)" stroke="var(--ink)" stroke-width="1.5"/>
        <rect x="${202 + pl * 100}" y="30" width="6" height="20" fill="var(--ink)" data-l="pl"/><line x1="${208 + pl * 100}" y1="40" x2="316" y2="40" stroke="var(--ink)" stroke-width="2"/>
        ${[0, 50, 100, 150].map(v => `<text x="${202 + v / 150 * 100}" y="66" font-size="8" fill="var(--muted)" text-anchor="middle">${v}</text>`).join('')}<text x="255" y="80" font-size="9" fill="var(--muted)" text-anchor="middle">المحقن الغازي (mL)</text>
        <text x="80" y="208" font-size="11" text-anchor="middle" fill="var(--muted)">${st.T}°C</text></svg></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let acc = 0;
    loop(root, dt => { if (!st.run) return; const t0 = st.t; st.t = Math.min(240, st.t + dt * RATE_SPEED); acc += dt; if (t0 < 30 && st.t >= 30) ctx.refresh();
      const V = LE.o2Volume(st.C0, 25, st.T, st.cat, st.t), k = LE.rateK(st.T, st.cat), pl = Math.min(1, V / 150);
      live(root, 't', st.t.toFixed(0)); live(root, 'v', V.toFixed(1)); live(root, 'r', (k * (LE.o2Volume(st.C0, 25, st.T, st.cat, 1e9) - V)).toFixed(2));
      const p = root.querySelector('[data-l="pl"]'); if (p) { p.setAttribute('x', 202 + pl * 100); p.nextElementSibling?.setAttribute('x1', 208 + pl * 100); }
      if (acc > 0.25) { acc = 0; const last = st.curve[st.curve.length - 1]; if (st.t - last[0] >= 2) st.curve.push([+st.t.toFixed(1), +V.toFixed(2)]); rateDraw(st, root); }
      if (st.t >= 240) { st.run = false; st.curve.push([240, +V.toFixed(2)]); ctx.ok('انتهى زمن القياس (240 s). سجّل النتيجة ثم غيّر عاملًا واحدًا وأعد التجربة.'); ctx.refresh(); } }); },
  draw:(st, root) => rateDraw(st, root),
  act(st, a, ctx) {
    if (setK(st, a, ['cat'])) { st.t = 0; st.run = false; st.curve = [[0, 0]]; }
    if (a.act === 'go') st.run = !st.run && st.t < 240;
    if (a.act === 'new') { st.t = 0; st.run = false; st.curve = [[0, 0]]; }
    if (a.act === 'rec') { const v30 = LE.o2Volume(st.C0, 25, st.T, st.cat, 30), r0 = LE.initialRate(st.C0, 25, st.T, st.cat), c = LE.CATALYSTS[st.cat];
      ctx.record({'[H₂O₂] (M)':st.C0, 'T (°C)':st.T, 'الحفاز':c.name, 'V(O₂) بعد 30 s (mL)':v30.toFixed(1), 'السرعة الابتدائية (mL/s)':r0.toFixed(3), 't½ (s)':st.cat === 'none' ? '—' : LE.halfLife(st.T, st.cat).toFixed(1)});
      st.runs = [...(st.runs || []), {pts:st.curve.filter((_, i) => i % 2 === 0)}].slice(-3);
      const rows = ctx.rows(); if (rows.length >= 2) { const [p, q] = rows.slice(-2), diff = Object.keys(p).filter(kk => ['[H₂O₂] (M)', 'T (°C)', 'الحفاز'].includes(kk) && String(p[kk]) !== String(q[kk]));
        if (diff.length > 1) ctx.warn('غيّرت أكثر من عامل بين التجربتين؛ لا يمكن معرفة سبب تغير السرعة. غيّر عاملًا واحدًا فقط.');
        else if (diff.length === 1 && +p['السرعة الابتدائية (mL/s)'] > 0) ctx.ok(`بتغيير «${diff[0]}» صارت السرعة الابتدائية ×${(+q['السرعة الابتدائية (mL/s)'] / +p['السرعة الابتدائية (mL/s)']).toFixed(2)} مقارنة بالتجربة السابقة.`); } }
  },
  explain:st => { const c = LE.CATALYSTS[st.cat]; return `التفاعل 2H₂O₂ → 2H₂O + O₂ من الرتبة الأولى: [H₂O₂] = C₀·e^(−kt). ثابت السرعة يُحسب بمعادلة أرينيوس k = A·e^(−Ea/RT) حيث Ea = ${c.Ea / 1000} kJ/mol ${st.cat === 'none' ? 'بدون حفاز، لذلك التفاعل بطيء جدًا عند درجة حرارة الغرفة' : 'مع حفاز MnO₂ الذي يوفر مسارًا بطاقة تنشيط أقل'}. رفع الحرارة يزيد نسبة الجزيئات ذات الطاقة ≥ Ea، والمسحوق يزيد عدد مواقع التصادم على السطح. حجم O₂ النهائي يعتمد على كمية H₂O₂ فقط (n/2 × الحجم المولي).`; },
  equations:['2H₂O₂(aq) → 2H₂O(l) + O₂(g)', 'السرعة = k[H₂O₂]', 'k = A·e^(−Ea/RT)', 't½ = 0.693 ÷ k']});

/* 11) الاتزان الكيميائي ومبدأ لوشاتيليه */
const eqColor = c => Math.min(.95, 0.06 + c * 16);
const eqDots = (n, seed, x0, w, y0, h) => { let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; return Array.from({length:n}, () => [x0 + r() * w, y0 + r() * h]); };
exp({id:'equil', subject:'chem', grade:'12', unit:'الاتزان الكيميائي', lesson:'مبدأ لوشاتيليه', title:'الاتزان الكيميائي ومبدأ لوشاتيليه: N₂O₄ ⇌ 2NO₂', icon:'⚖️', minRec:3,
  objectives:['حساب ثابت الاتزان Kc والحاصل Q.', 'التنبؤ باتجاه إزاحة الاتزان عند تغيير الحجم أو الحرارة أو التركيز.', 'الربط بين لون الخليط وتركيز NO₂.'],
  concepts:['الاتزان الديناميكي', 'ثابت الاتزان Kc', 'حاصل التفاعل Q', 'مبدأ لوشاتيليه', 'التفاعل الماص للحرارة'],
  safety:['NO₂ غاز سام: التجارب الحقيقية تُجرى في أنبوب محكم داخل خزانة غازات.'],
  tools:[['المحقن المحكم', 'يحتوي خليط N₂O₄ (عديم اللون) و NO₂ (بني محمر). غيّر حجمه بالمنزلق.'], ['الحمام الحراري', 'من 0 إلى 100°C.'], ['أزرار الإضافة والسحب', 'تضيف أو تسحب كمية من أحد الغازين.']],
  hints:['قارن Q بـ K: إذا Q < K يتقدم التفاعل للأمام (نحو NO₂).', 'تقليل الحجم يزيد الضغط ⇒ يزاح الاتزان نحو الجهة ذات عدد مولات الغاز الأقل.', 'ΔH موجبة للتفاعل الأمامي ⇒ التسخين يزيد K.'],
  questions:[{q:'عند تقليل حجم الإناء يزاح اتزان N₂O₄ ⇌ 2NO₂ نحو:', o:['NO₂', 'N₂O₄ (مولات غاز أقل)', 'لا يتأثر', 'يتوقف التفاعل'], a:1},
    {q:'التفاعل الأمامي ماص للحرارة، لذلك رفع درجة الحرارة:', o:['يقلل Kc ويفتح اللون', 'لا يغير Kc', 'يزيد Kc ويزيد اللون البني', 'يحول كل NO₂ إلى N₂O₄'], a:2},
    {q:'إذا كان Q > K فإن التفاعل:', o:['يتقدم في الاتجاه الأمامي', 'في حالة اتزان', 'لا يحدث', 'يتقدم في الاتجاه العكسي'], a:3}],
  init() { const r = LE.eqSolve(0.03, 0.5, 25); return {N:0.03, V:500, T:25, nNO2:r.nNO2, nN2O4:r.nN2O4, Q:null, dir:'', hist:[[0, r.cNO2, r.cN2O4]], ev:0}; },
  view(st) { const VL = st.V / 1000, K = LE.eqK(st.T), cN = st.nNO2 / VL, cA = st.nN2O4 / VL, P = (st.nNO2 + st.nN2O4) * 0.082057 * (st.T + 273.15) / VL, len = 40 + st.V / 1000 * 200;
    const dots = eqDots(Math.round(st.nNO2 * 1000), 7, 34, len - 18, 64, 52), pairs = eqDots(Math.round(st.nN2O4 * 1000), 13, 34, len - 26, 66, 48);
    return `<div class="lx2"><div>
      ${U.rng('V', 'حجم المحقن', st.V, 100, 1000, 10, 'mL')}
      ${U.rng('T', 'درجة الحرارة', st.T, 0, 100, 1, '°C')}
      ${U.lab('تغيير التركيز')}<div class="seg"><button type="button" data-act="addNO2">+ NO₂</button><button type="button" data-act="remNO2">− NO₂ (سحب النصف)</button><button type="button" data-act="addN2O4">+ N₂O₄</button></div>
      ${U.btns([['rec', '📝 سجّل حالة الاتزان', 'btn-teal'], ['reset', '↺ إعادة الخليط']])}
      ${U.disp([['Kc', sci(K, 2)], ['[NO₂]', cN.toFixed(4), 'M', 'hi'], ['[N₂O₄]', cA.toFixed(4), 'M'], ['الضغط الكلي', P.toFixed(2), 'atm']])}
      ${st.Q != null ? `<div class="lread">بعد التغيير مباشرة: <bdi dir="ltr">Q = ${sci(st.Q, 2)}</bdi> ${st.Q < K * 0.999 ? '&lt;' : st.Q > K * 1.001 ? '&gt;' : '='} K ⇒ <b>${st.dir}</b></div>` : ''}</div>
      <div class="lbench"><svg viewBox="0 0 320 180"><rect x="30" y="60" width="${len}" height="60" rx="6" fill="rgb(150,60,20)" fill-opacity="${eqColor(cN)}" stroke="var(--ink)" stroke-width="2" style="transition:fill-opacity .9s,width .3s"/>
        <rect x="${30 + len}" y="56" width="8" height="68" fill="var(--ink)"/><rect x="${38 + len}" y="86" width="${280 - len}" height="8" fill="var(--muted)"/><rect x="${310}" y="70" width="6" height="40" rx="2" fill="var(--muted)"/>
        <g>${dots.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#a33a12"/>`).join('')}${pairs.map(([x, y]) => `<g fill="#e9ecef" stroke="#868e96" stroke-width=".8"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3"/><circle cx="${(x + 6).toFixed(1)}" cy="${y.toFixed(1)}" r="3"/></g>`).join('')}</g>
        <text x="30" y="40" font-size="11" fill="var(--muted)">● NO₂ (بني)  ●● N₂O₄ (عديم اللون)</text><text x="30" y="150" font-size="11" fill="var(--muted)">${st.T}°C · ${st.V} mL</text></svg>
        <div class="lread"><bdi dir="ltr">N₂O₄(g) ⇌ 2NO₂(g)   ΔH = +57.2 kJ</bdi><br><bdi dir="ltr">Kc = [NO₂]² ÷ [N₂O₄] = ${cN.toFixed(4)}² ÷ ${cA.toFixed(4)} = ${sci(cN * cN / cA, 2)}</bdi></div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const h = st.hist || [];
    plot(cv, [{pts:h.map(p => [p[0], p[1]]), color:'#a33a12', dots:true}, {pts:h.map(p => [p[0], p[2]]), color:'#3b5bdb', dots:true}], {x:[Math.max(0, (h[h.length - 1]?.[0] || 0) - 12), Math.max(4, (h[h.length - 1]?.[0] || 0) + .5)], xl:'التغييرات →', yl:'[ ] M — بني: NO₂ · أزرق: N₂O₄'}); },
  act(st, a, ctx) {
    const VL0 = st.V / 1000; let nN = st.nNO2, nA = st.nN2O4, changed = false;
    if (a.k === 'V') { st.V = +a.v; changed = true; }
    if (a.k === 'T') { st.T = +a.v; changed = true; }
    if (a.act === 'addNO2') { nN += 0.004; changed = true; }
    if (a.act === 'remNO2') { nN /= 2; changed = true; }
    if (a.act === 'addN2O4') { nA += 0.004; changed = true; }
    if (a.act === 'reset') { Object.assign(st, this.init()); return; }
    if (changed) { const VL = st.V / 1000, K = LE.eqK(st.T); st.N = nA + nN / 2; const Q = LE.eqQ(nN, nA, VL); st.Q = Q;
      st.dir = Q < K * 0.999 ? 'يتجه التفاعل للأمام (يتكوّن NO₂ ويغمق اللون)' : Q > K * 1.001 ? 'يتجه التفاعل للخلف (يتكوّن N₂O₄ ويفتح اللون)' : 'النظام في حالة اتزان';
      st.ev = (st.ev || 0) + 1; st.hist = [...(st.hist || []), [st.ev - 0.4, nN / VL, nA / VL]];
      const r = LE.eqSolve(st.N, VL, st.T); st.nNO2 = r.nNO2; st.nN2O4 = r.nN2O4; st.hist.push([st.ev, r.cNO2, r.cN2O4]); st.hist = st.hist.slice(-40);
      void VL0; }
    if (a.act === 'rec') { const VL = st.V / 1000, K = LE.eqK(st.T), cN = st.nNO2 / VL, cA = st.nN2O4 / VL;
      ctx.record({'T (°C)':st.T, 'V (mL)':st.V, '[NO₂] (M)':cN.toFixed(4), '[N₂O₄] (M)':cA.toFixed(4), 'Kc المحسوب':(cN * cN / cA).toExponential(3), 'Kc عند T':K.toExponential(3), 'آخر Q':st.Q != null ? st.Q.toExponential(2) : '—', 'الاتجاه':st.dir || '—'});
      const rows = ctx.rows(); if (rows.length >= 2) { const [p, q] = rows.slice(-2); if (+p['T (°C)'] === +q['T (°C)'] && Math.abs(+p['Kc المحسوب'] / +q['Kc المحسوب'] - 1) < 0.01) ctx.ok('لاحظ: تغيّرت التراكيز لكن Kc بقي ثابتًا لأن درجة الحرارة لم تتغير.'); else if (+p['T (°C)'] !== +q['T (°C)']) ctx.ok(`تغيّرت الحرارة من ${p['T (°C)']} إلى ${q['T (°C)']}°C فتغيّر Kc – الحرارة وحدها تغيّر قيمة ثابت الاتزان.`); } }
  },
  explain:st => { const K = LE.eqK(st.T); return `عند ${st.T}°C قيمة Kc = ${sci(K, 3)} (محسوبة بمعادلة فانت هوف من Kc(25°C) = 4.6×10⁻³ و ΔH = +57.2 kJ). عند أي تغيير نحسب Q بالتراكيز الجديدة ثم يتحرك النظام حتى يعود Q = K. تقليل الحجم يرفع التراكيز كلها لكن Q يزيد لأن [NO₂] مربع، فيزاح الاتزان نحو N₂O₄. ومع ذلك يبقى اللون أغمق من قبل الضغط لأن [NO₂] النهائي أكبر – وهذا ما نلاحظه عمليًا.`; },
  equations:['Kc = [NO₂]² ÷ [N₂O₄]', 'Q < K ⇒ للأمام · Q > K ⇒ للخلف', 'ln(K₂/K₁) = −(ΔH/R)(1/T₂ − 1/T₁)']});

/* 12 و 13) الكالوريمتري وقانون هس – مصنع مشترك */
const CUPS = {foam:{name:'كأس فلين معزول', Ccal:10, loss:0.002, tau:6}, glass:{name:'كأس زجاجي', Ccal:60, loss:0.012, tau:9}};
const CAL_SPEED = 6, CAL_END = 150;
const calSetup = (st, hess) => { const R = LE.THERMO[st.rx];
  if (hess) { if (st.rx === 'neut') return {n:0.05, m:100, R, note:'50 mL HCl 1.0 M + 50 mL NaOH 1.0 M'}; return {n:2 / 40, m:102, R, note:st.rx === 'naoh_s' ? '2.00 g NaOH + 100 mL ماء' : '2.00 g NaOH + 100 mL HCl 0.5 M'}; }
  if (st.rx === 'neut') return {n:st.conc * st.vol / 1000, m:2 * st.vol, R, note:`${st.vol} mL HCl ${st.conc} M + ${st.vol} mL NaOH ${st.conc} M`};
  return {n:st.mass / R.Ms, m:st.water + st.mass, R, note:`${st.mass.toFixed(2)} g + ${st.water} mL ماء`}; };
const calT = (st, hess, t) => { const s = calSetup(st, hess), c = CUPS[st.cup], dT = LE.calorimeterDT(s.R.dH, s.n, s.m, c.Ccal); return LE.tempAt(t, st.Ti, dT, c.tau, c.loss); };
const calDraw = (st, root, hess) => { const cv = root.querySelector('[data-plot]'); if (!cv) return; const ys = st.curve.map(p => p[1]);
  plot(cv, [{pts:[[0, st.Ti], [CAL_END, st.Ti]], color:'#adb5bd', w:1, dash:true}, {pts:st.curve, color:'#e8590c', w:2.5}], {x:[0, CAL_END], y:[Math.min(st.Ti - 2, ...ys) - 0.5, Math.max(st.Ti + 2, ...ys) + 0.5], xl:'t (s)', yl:'T (°C)'}); };
function calExp(hess) {
  const RX = hess ? ['naoh_s', 'neut', 'naoh_hcl'] : ['neut', 'naoh_s', 'nh4no3', 'cacl2'];
  return {
    init:() => ({rx:RX[0], mass:4.0, water:100, conc:1.0, vol:50, cup:'foam', Ti:22.0, t:0, run:false, curve:[[0, 22]], Tmax:null}),
    view(st) { const s = calSetup(st, hess), T = calT(st, hess, st.t), h = Math.max(0, Math.min(1, (T - 0) / 50));
      return `<div class="lx2"><div>
        ${U.lab(hess ? 'التفاعل (المسارات الثلاثة لقانون هس)' : 'التفاعل')}${U.sel('rx', RX.map(k => [k, (hess ? `(${RX.indexOf(k) + 1}) ` : '') + LE.THERMO[k].name]), st.rx, st.t > 0)}
        <div class="leqline"><bdi dir="ltr">${s.R.eq}</bdi></div>
        ${hess ? `<p class="meta">الكميات ثابتة: ${s.note}</p>` : st.rx === 'neut' ? U.rng('conc', 'تركيز الحمض والقاعدة', st.conc, 0.5, 2, 0.25, 'M') + U.rng('vol', 'حجم كل محلول', st.vol, 25, 100, 5, 'mL') : U.rng('mass', 'كتلة المادة الصلبة', st.mass, 0.5, 10, 0.25, 'g', st.mass.toFixed(2)) + U.rng('water', 'حجم الماء', st.water, 50, 200, 10, 'mL')}
        ${U.lab('المسعر')}${U.seg('cup', Object.entries(CUPS).map(([k, v]) => [k, v.name]), st.cup)}
        ${U.btns([['go', st.run ? '⏸ إيقاف' : st.t > 0 ? '▶ استئناف' : '▶ أضف وحرّك', 'btn-teal', st.t >= CAL_END], ['rec', '📝 سجّل النتيجة', 'btn-gold', st.t < 40], ['new', '↺ إعادة']])}
        ${U.disp([['الزمن', st.t.toFixed(0), 's', '', 't'], ['T الآن', T.toFixed(1), '°C', 'hi', 'T'], ['Tᵢ', st.Ti.toFixed(1), '°C'], ['T القصوى/الدنيا', st.Tmax != null ? st.Tmax.toFixed(1) : '—', '°C', '', 'tm'], ['n', s.n.toFixed(4), 'mol'], ['m المحلول', s.m.toFixed(0), 'g']])}</div>
        <div class="lbench"><svg viewBox="0 0 320 230">${st.cup === 'foam' ? '<path d="M60 70l14 140h112l14-140z" fill="#f8f9fa" stroke="var(--line2)" stroke-width="10" stroke-linejoin="round"/>' : ''}
          ${beaker(70, 70, 120, 140, st.rx === 'cacl2' || st.rx === 'nh4no3' || st.rx === 'naoh_s' ? 'rgba(220,235,255,.7)' : 'rgba(200,225,255,.7)', .65)}
          <rect x="226" y="20" width="16" height="190" rx="8" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><circle cx="234" cy="206" r="11" fill="#e03131"/>
          <rect x="230" y="${196 - h * 170}" width="8" height="${h * 170 + 6}" fill="#e03131" data-l="hg" style="transition:y .2s,height .2s"/>
          ${[0, 10, 20, 30, 40, 50].map(v => `<line x1="242" x2="250" y1="${196 - v / 50 * 170}" y2="${196 - v / 50 * 170}" stroke="var(--ink)"/><text x="254" y="${200 - v / 50 * 170}" font-size="9" fill="var(--muted)">${v}</text>`).join('')}
          <line x1="150" y1="40" x2="150" y2="190" stroke="#868e96" stroke-width="3"/><ellipse cx="150" cy="${st.run ? 186 : 190}" rx="16" ry="4" fill="none" stroke="#868e96" stroke-width="3"/>
          <text x="130" y="225" text-anchor="middle" font-size="11" fill="var(--muted)">${CUPS[st.cup].name}</text></svg>
          <div class="lread lbig">🌡 <b data-l="T2">${T.toFixed(1)}</b> °C</div></div></div>
        <div class="lgraph"><canvas data-plot></canvas></div>`; },
    mount(st, root, ctx) { let acc = 0;
      loop(root, dt => { if (!st.run) return; const t0 = st.t; st.t = Math.min(CAL_END, st.t + dt * CAL_SPEED); acc += dt; if (t0 < 40 && st.t >= 40) ctx.refresh(); const T = calT(st, hess, st.t), up = LE.THERMO[st.rx].dH < 0;
        st.Tmax = st.Tmax == null ? T : up ? Math.max(st.Tmax, T) : Math.min(st.Tmax, T);
        live(root, 't', st.t.toFixed(0)); live(root, 'T', T.toFixed(1)); live(root, 'T2', T.toFixed(1)); live(root, 'tm', st.Tmax.toFixed(1));
        const hg = root.querySelector('[data-l="hg"]'), h = Math.max(0, Math.min(1, T / 50)); if (hg) { hg.setAttribute('y', 196 - h * 170); hg.setAttribute('height', h * 170 + 6); }
        if (acc > 0.25) { acc = 0; if (st.t - st.curve[st.curve.length - 1][0] >= 2) st.curve.push([+st.t.toFixed(1), +T.toFixed(2)]); calDraw(st, root, hess); }
        if (st.t >= CAL_END) { st.run = false; ctx.ok('انتهى القياس. سجّل النتيجة واحسب ΔH.'); ctx.refresh(); } }); },
    draw:(st, root) => calDraw(st, root, hess),
    act(st, a, ctx) {
      if (setK(st, a, ['rx', 'cup'])) { st.t = 0; st.run = false; st.curve = [[0, st.Ti]]; st.Tmax = null; }
      if (a.act === 'go') { st.run = !st.run && st.t < CAL_END; }
      if (a.act === 'new') { st.t = 0; st.run = false; st.Ti = +(21 + Math.random() * 3).toFixed(1); st.curve = [[0, st.Ti]]; st.Tmax = null; }
      if (a.act === 'rec') { st.run = false; const s = calSetup(st, hess), dT = st.Tmax - st.Ti, q = s.m * LE.C_WATER * dT, dH = -q / s.n / 1000;
        ctx.record({'التفاعل':(hess ? `(${RX.indexOf(st.rx) + 1}) ` : '') + s.R.name, 'الكميات':s.note, 'المسعر':CUPS[st.cup].name, 'n (mol)':s.n.toFixed(4), 'm (g)':s.m.toFixed(0), 'Tᵢ (°C)':st.Ti.toFixed(1), 'T النهائية (°C)':st.Tmax.toFixed(1), 'ΔT (°C)':dT.toFixed(2), 'q (J)':q.toFixed(0), 'ΔH المقيس (kJ/mol)':dH.toFixed(1), 'ΔH المرجعي':s.R.dH});
        const err = (dH - s.R.dH) / Math.abs(s.R.dH) * 100;
        Math.abs(err) > 8 ? ctx.warn(`الفرق عن القيمة المرجعية ${err.toFixed(0)}٪. ${st.cup === 'glass' ? 'الكأس الزجاجي يمتص حرارة ويفقدها – جرّب كأس الفلين.' : 'راجع q = m·c·ΔT ثم ΔH = −q ÷ n.'}`) : ctx.ok(`نتيجة جيدة: ΔH = ${dH.toFixed(1)} kJ/mol (المرجعي ${s.R.dH}).`);
        if (hess) { const get = k => { const r = [...ctx.rows()].reverse().find(x => x['التفاعل'].startsWith(`(${RX.indexOf(k) + 1})`)); return r ? +r['ΔH المقيس (kJ/mol)'] : null; };
          const h1 = get('naoh_s'), h2 = get('neut'), h3 = get('naoh_hcl');
          if (h1 != null && h2 != null && h3 != null) ctx.ok(`قانون هس: ΔH₁ + ΔH₂ = ${h1.toFixed(1)} + (${h2.toFixed(1)}) = ${(h1 + h2).toFixed(1)} kJ/mol، و ΔH₃ المقيس = ${h3.toFixed(1)} kJ/mol (الفرق ${Math.abs(h1 + h2 - h3).toFixed(1)}).`);
          else ctx.ok(`أنجزت ${[h1, h2, h3].filter(x => x != null).length} من 3 مسارات. أكمل الباقي لتتحقق من قانون هس.`); } }
    }};
}
exp({id:'calor', subject:'chem', grade:'11', unit:'الكيمياء الحرارية', lesson:'التفاعلات الطاردة والماصة للحرارة', title:'التفاعلات الطاردة والماصة للحرارة (المسعر)', icon:'🌡️', minRec:2,
  objectives:['قياس التغير في درجة الحرارة باستخدام المسعر.', 'حساب كمية الحرارة q وحرارة التفاعل ΔH.', 'التمييز بين التفاعل الطارد والماص للحرارة.'],
  concepts:['المسعر', 'الحرارة النوعية c', 'q = mcΔT', 'ΔH الطارد (−) والماص (+)'],
  safety:['NaOH الصلب كاوٍ ويسخن عند الذوبان: لا تلمسه.', 'حرّك بالمقلب لا بالترمومتر.', 'أضف المادة الصلبة تدريجيًا.'],
  tools:[['المسعر', 'كأس فلين معزول (أدق) أو كأس زجاجي (يفقد حرارة).'], ['الترمومتر', 'يقيس لأقرب 0.1°C.'], ['المقلب', 'يوزع الحرارة بانتظام.'], ['الميزان والمخبار', 'لقياس الكتلة والحجم.']],
  hints:['كتلة المحلول ≈ حجمه بالـ mL (الكثافة ≈ 1 g/mL).', 'q = m × 4.18 × ΔT، ثم ΔH = −q ÷ n (بالـ kJ/mol).', 'إذا انخفضت الحرارة فالتفاعل ماص و ΔH موجبة.'],
  questions:[{q:'ذوبان NH₄NO₃ في الماء تنخفض معه درجة الحرارة، لذلك ΔH:', o:['سالبة (طارد)', 'موجبة (ماص)', 'صفر', 'لا يمكن تحديدها'], a:1},
    {q:'إذا ارتفعت حرارة 100 g ماء بمقدار 5°C فإن q تساوي:', o:['418 J', '2090 J', '20.9 J', '500 J'], a:1},
    {q:'في التفاعل الطارد للحرارة يكون المحتوى الحراري للنواتج:', o:['أكبر من المتفاعلات', 'أقل من المتفاعلات', 'مساويًا لها', 'صفرًا'], a:1}],
  ...calExp(false),
  explain:st => { const s = calSetup(st, false), c = CUPS[st.cup]; return `${s.R.eq}: ΔH = ${s.R.dH} kJ/mol (${s.R.dH < 0 ? 'طارد: تنتقل الحرارة من النظام إلى المحلول فترتفع درجته' : 'ماص: يمتص النظام الحرارة من المحلول فتنخفض درجته'}). المحاكاة تحسب ΔT = −ΔH·n ÷ (m·c + C_المسعر) ثم تضيف فقدًا بطيئًا للحرارة إلى الوسط (قانون نيوتن للتبريد). ${c.name} سعته الحرارية ≈ ${c.Ccal} J/°C، لذلك ${st.cup === 'glass' ? 'تكون القيمة المقيسة أقل من الحقيقية.' : 'يكون الخطأ صغيرًا.'}`; },
  equations:['q = m · c · ΔT', 'ΔH = −q ÷ n', 'c(الماء) = 4.18 J/g·°C']});

exp({id:'hess', subject:'chem', grade:'11', unit:'الكيمياء الحرارية', lesson:'قانون هس', title:'التحقق من قانون هس عمليًا', icon:'🔁', minRec:3,
  objectives:['قياس ΔH لثلاثة تفاعلات مترابطة.', 'التحقق من أن ΔH₃ = ΔH₁ + ΔH₂.', 'تفسير الفرق بين القيم المقيسة والمرجعية.'],
  concepts:['قانون هس', 'دالة الحالة', 'حرارة الذوبان', 'حرارة التعادل'],
  safety:['NaOH كاوٍ و HCl مهيّج: النظارة والقفازات إلزامية.', 'لا تُضف الماء إلى NaOH الصلب دفعة واحدة.'],
  tools:[['المسعر', 'استخدم كأس الفلين للحصول على أدق نتيجة.'], ['الترمومتر', 'يقيس لأقرب 0.1°C.'], ['الميزان', '2.00 g من NaOH لكل تجربة صلبة.']],
  hints:['التفاعل (3) = التفاعل (1) + التفاعل (2) كيميائيًا.', 'في كل تجربة n = 0.0500 mol.', 'استخدم المسعر نفسه في التجارب الثلاث ليكون الخطأ متقاربًا.'],
  questions:[{q:'ينص قانون هس على أن ΔH للتفاعل:', o:['يعتمد على المسار', 'لا يعتمد على المسار بل على الحالتين الابتدائية والنهائية', 'يعتمد على سرعة التفاعل', 'يساوي صفرًا دائمًا'], a:1},
    {q:'إذا كان ΔH₁ = −44.5 و ΔH₂ = −57.1 kJ/mol فإن ΔH₃ =', o:['−12.6 kJ/mol', '−101.6 kJ/mol', '+101.6 kJ/mol', '−57.1 kJ/mol'], a:1},
    {q:'استخدام كأس الفلين بدل الزجاجي يحسّن النتائج لأن:', o:['الفلين يتفاعل مع المحلول', 'يزيد كتلة المحلول', 'الفلين عازل وسعته الحرارية صغيرة', 'يرفع درجة الغليان'], a:2}],
  ...calExp(true),
  explain:() => 'المسار المباشر: NaOH(s) + HCl(aq) (التفاعل 3). المسار غير المباشر: إذابة NaOH(s) أولًا (1) ثم تعادل المحلول مع HCl (2). جمع المعادلتين (1) و (2) يعطي المعادلة (3)، ولأن المحتوى الحراري دالة حالة يكون ΔH₃ = ΔH₁ + ΔH₂ = −44.5 + (−57.1) = −101.6 kJ/mol. الفروق في قياساتك سببها فقد الحرارة والسعة الحرارية للمسعر.',
  equations:['(1) NaOH(s) → NaOH(aq)  ΔH₁', '(2) NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O  ΔH₂', '(3) NaOH(s) + HCl(aq) → NaCl(aq) + H₂O  ΔH₃ = ΔH₁ + ΔH₂']});

/* 14) التحليل الكهربائي وخلية داون */
const ELY_SPEED = 60;
const elyProducts = st => { const C = LE.ELYSIS[st.cell], T = 25, out = {};
  for (const [side, P] of [['cat', C.prodC], ['an', C.prodA]]) out[side] = P.gas ? {gas:true, f:P.f, v:LE.gasVolume(st.I, st.t, P.z, T)} : {gas:false, f:P.f, m:LE.faradayMass(st.I, st.t, P.M, P.z), loss:!!P.loss};
  return out; };
const elyDraw = (st, root, rec) => { const cv = root.querySelector('[data-plot]'); if (!cv) return; const C = LE.ELYSIS[st.cell], solid = !C.prodC.gas;
  const pts = (rec || []).filter(r => r['الخلية'] === C.name).map(r => [+r['Q (C)'], +(solid ? r['كتلة المهبط المكتسبة (g)'] : r['حجم غاز المهبط (mL)'])]).filter(p => p.every(Number.isFinite)), k = labFitO(pts), mx = Math.max(1000, ...pts.map(p => p[0]));
  plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [mx, k * mx]], color:'#c9a227', w:1.5, dash:true}] : [])], {x:[0, mx * 1.05], y:[0, Math.max(solid ? 0.5 : 50, ...pts.map(p => p[1] * 1.15))], xl:'Q (C)', yl:solid ? `m(${C.prodC.f}) g` : `V(${C.prodC.f}) mL`}); };
exp({id:'elys', subject:'chem', grade:'12', unit:'الكيمياء الكهربائية', lesson:'التحليل الكهربائي وقوانين فاراداي', title:'التحليل الكهربائي وخلية داون (قوانين فاراداي)', icon:'🔋', minRec:3,
  objectives:['التمييز بين التفاعلات عند المصعد والمهبط.', 'حساب كتلة المادة أو حجم الغاز الناتج بقانون فاراداي.', 'تفسير تحضير الصوديوم صناعيًا بخلية داون.'],
  concepts:['المهبط (اختزال)', 'المصعد (أكسدة)', 'كمية الكهرباء Q = I·t', 'ثابت فاراداي F', 'خلية داون'],
  safety:['غاز الكلور سام: تجمعه يكون في خزانة غازات.', 'خلية داون صناعية عند 600°C ولا تُجرى في المدرسة.', 'افصل مصدر التيار قبل لمس الأقطاب.'],
  tools:[['مصدر تيار مستمر وأميتر', 'يضبط التيار من 0.2 إلى 5 A.'], ['ساعة الإيقاف', 'الزمن مُسرّع: كل ثانية حقيقية = دقيقة.'], ['ميزان حساس', 'يزن المهبط لأقرب 0.01 g.'], ['أنابيب جمع الغاز', 'تقيس حجم الغاز عند 25°C و 1 atm.']],
  hints:['Q = I × t (بالثواني) ثم n(e⁻) = Q ÷ 96485.', 'Cu²⁺ يحتاج 2 مول إلكترونات لكل مول نحاس، و Na⁺ يحتاج 1.', 'ارسم الكتلة مقابل Q: الميل = M ÷ (n·F).'],
  questions:[{q:'في التحليل الكهربائي يحدث الاختزال عند:', o:['المصعد (الموجب)', 'المهبط (السالب)', 'كلا القطبين', 'القنطرة الملحية'], a:1},
    {q:'لا يُحضّر الصوديوم بتحليل محلول NaCl المائي لأن:', o:['الماء يُختزل عند المهبط بدلًا من Na⁺ فينطلق H₂', 'Cl⁻ لا يتأكسد', 'المحلول لا يوصل الكهرباء', 'الصوديوم لا يتكون أبدًا'], a:0},
    {q:'كتلة النحاس المترسبة بتيار 2 A لمدة 965 s تقريبًا (Cu = 63.5):', o:['0.32 g', '0.64 g', '1.27 g', '0.16 g'], a:1},
    {q:'تُضاف CaCl₂ في خلية داون من أجل:', o:['زيادة كتلة الصوديوم', 'منع تكون الكلور', 'خفض درجة انصهار NaCl لتوفير الطاقة', 'جعل الخلية مائية'], a:2}],
  init:() => ({cell:'cu_plate', I:1.0, tm:20, t:0, run:false, m0:20}),
  view(st) { const C = LE.ELYSIS[st.cell], P = elyProducts(st), Q = st.I * st.t, ne = Q / LE.F, molten = st.cell === 'downs', bal = st.m0 + (P.cat.gas ? 0 : P.cat.m);
    const pr = x => x.gas ? `${x.v.toFixed(1)} mL ${x.f}` : `${x.loss ? '−' : '+'}${x.m.toFixed(3)} g ${x.f}`, thick = P.cat.gas ? 0 : Math.min(6, P.cat.m * 2);
    return `<div class="lx2"><div>
      ${U.lab('الخلية')}${U.sel('cell', Object.entries(LE.ELYSIS).map(([k, v]) => [k, v.name]), st.cell, st.run)}
      ${U.rng('I', 'شدة التيار', st.I, 0.2, 5, 0.1, 'A', st.I.toFixed(1))}
      ${U.rng('tm', 'زمن التحليل', st.tm, 1, 60, 1, 'min')}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : st.t > 0 && st.t < st.tm * 60 ? '▶ استئناف' : '⚡ شغّل التيار', 'btn-teal', st.t >= st.tm * 60], ['rec', '📝 سجّل النتيجة', 'btn-gold', st.t === 0 || st.run], ['new', '↺ أقطاب جديدة']])}
      ${U.disp([['الزمن', mmss(st.t), '', '', 't'], ['Q = I·t', Q.toFixed(0), 'C', '', 'q'], ['n(e⁻)', ne.toFixed(5), 'mol', '', 'ne'], ['المهبط (−)', pr(P.cat), '', 'hi', 'pc'], ['المصعد (+)', pr(P.an), '', '', 'pa'], ...(P.cat.gas ? [] : [['قراءة الميزان', bal.toFixed(2), 'g', '', 'bal']])])}
      <div class="leqline">المهبط: <bdi dir="ltr">${C.cat}</bdi><br>المصعد: <bdi dir="ltr">${C.an}</bdi></div></div>
      <div class="lbench"><svg viewBox="0 0 320 230">
        <rect x="120" y="6" width="80" height="26" rx="5" fill="#212529"/><text x="160" y="24" text-anchor="middle" fill="#ffd43b" font-family="monospace" font-size="13">${st.I.toFixed(1)} A</text>
        <path d="M120 19H90V70M200 19h30v51" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="78" y="44" font-size="14" fill="#1c7ed6" font-weight="700">−</text><text x="236" y="44" font-size="14" fill="#e03131" font-weight="700">+</text>
        ${molten ? `<path d="M40 80h240v120a14 14 0 0 1-14 14H54a14 14 0 0 1-14-14z" fill="#495057"/><rect x="48" y="96" width="224" height="110" rx="8" fill="${C.col}"/><rect x="48" y="96" width="224" height="110" rx="8" fill="url(#lheat)" opacity=".5"/><text x="160" y="226" text-anchor="middle" font-size="10" fill="var(--muted)">NaCl + CaCl₂ مصهور · 600°C</text>`
        : beaker(40, 70, 240, 140, C.col, .8)}
        <defs><linearGradient id="lheat" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6b00"/><stop offset="1" stop-color="#ffd8a8" stop-opacity="0"/></linearGradient></defs>
        <rect x="${84 - thick / 2}" y="70" width="${12 + thick}" height="120" rx="2" fill="${st.cell === 'cu_plate' ? '#c97b4a' : molten ? '#adb5bd' : '#343a40'}" stroke="${P.cat.gas ? 'none' : '#b5651d'}" stroke-width="${thick ? 2 : 0}"/>
        <rect x="${224 + (P.an.loss ? Math.min(4, P.an.m * 1.5) : 0) / 2}" y="70" width="${12 - (P.an.loss ? Math.min(4, P.an.m * 1.5) : 0)}" height="120" rx="2" fill="${st.cell === 'cu_plate' ? '#c97b4a' : '#343a40'}"/>
        ${molten && st.t > 0 ? `<ellipse cx="90" cy="100" rx="${Math.min(30, 6 + P.cat.m * 4)}" ry="4" fill="#e9ecef" stroke="#adb5bd"/><text x="90" y="92" text-anchor="middle" font-size="9" fill="var(--ink)">Na(l)</text>` : ''}
        <g class="${st.run && P.cat.gas ? 'lbubbles on' : 'lbubbles'}">${[0, 1, 2, 3].map(i => `<circle cx="${88 + (i % 2) * 6}" cy="180" r="2.5" style="animation-delay:${i * .3}s"/>`).join('')}</g>
        <g class="${st.run && P.an.gas ? 'lbubbles on' : 'lbubbles'}" ${P.an.f === 'Cl₂' ? 'style="fill:#b2f2bb"' : ''}>${[0, 1, 2, 3].map(i => `<circle cx="${228 + (i % 2) * 6}" cy="180" r="2.5" style="animation-delay:${i * .3 + .15}s"/>`).join('')}</g>
        <text x="90" y="64" text-anchor="middle" font-size="10" fill="var(--muted)">مهبط</text><text x="230" y="64" text-anchor="middle" font-size="10" fill="var(--muted)">مصعد</text></svg></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let acc = 0;
    loop(root, dt => { if (!st.run) return; st.t = Math.min(st.tm * 60, st.t + dt * ELY_SPEED); acc += dt;
      if (acc > 0.2) { acc = 0; const P = elyProducts(st), Q = st.I * st.t, pr = x => x.gas ? `${x.v.toFixed(1)} mL ${x.f}` : `${x.loss ? '−' : '+'}${x.m.toFixed(3)} g ${x.f}`;
        live(root, 't', mmss(st.t)); live(root, 'q', Q.toFixed(0)); live(root, 'ne', (Q / LE.F).toFixed(5)); live(root, 'pc', pr(P.cat)); live(root, 'pa', pr(P.an)); if (!P.cat.gas) live(root, 'bal', (st.m0 + P.cat.m).toFixed(2)); }
      if (st.t >= st.tm * 60) { st.run = false; ctx.ok('انتهى زمن التحليل. افصل التيار وسجّل النتائج.'); ctx.refresh(); } }); },
  draw:(st, root, d, rec) => elyDraw(st, root, rec),
  act(st, a, ctx) {
    if (setK(st, a, ['cell'])) { if (a.k === 'cell') { st.t = 0; st.run = false; } if (a.k === 'tm' && st.t > st.tm * 60) st.t = st.tm * 60; }
    if (a.act === 'go') { if (st.t >= st.tm * 60) return; st.run = !st.run; }
    if (a.act === 'new') { st.t = 0; st.run = false; }
    if (a.act === 'rec') { const C = LE.ELYSIS[st.cell], P = elyProducts(st), Q = st.I * st.t, balM = P.cat.gas ? null : Math.round(P.cat.m * 100) / 100;
      const Fexp = P.cat.gas ? Q / (C.prodC.z * P.cat.v / LE.molarGasVolume(25)) : balM > 0 ? Q * C.prodC.M / (C.prodC.z * balM) : NaN;
      ctx.record({'الخلية':C.name, 'I (A)':st.I.toFixed(1), 't (s)':st.t.toFixed(0), 'Q (C)':Q.toFixed(0), 'n(e⁻) (mol)':(Q / LE.F).toFixed(5), 'كتلة المهبط المكتسبة (g)':P.cat.gas ? '—' : balM.toFixed(2), 'حجم غاز المهبط (mL)':P.cat.gas ? P.cat.v.toFixed(1) : '—', 'ناتج المصعد':P.an.gas ? `${P.an.v.toFixed(1)} mL ${P.an.f}` : `−${P.an.m.toFixed(2)} g ${P.an.f}`, 'F المحسوب (C/mol)':Number.isFinite(Fexp) ? Fexp.toFixed(0) : '—'});
      if (!P.cat.gas && balM < 0.1) ctx.warn('الكتلة المترسبة صغيرة جدًا بالنسبة لدقة الميزان (0.01 g) فيكبر الخطأ. زد التيار أو الزمن.');
      else if (Number.isFinite(Fexp)) ctx.ok(`F المحسوب = ${Fexp.toFixed(0)} C/mol (المقبول 96485). الفرق ${(Math.abs(Fexp - LE.F) / LE.F * 100).toFixed(1)}٪ سببه دقة القياس.`);
      st.t = 0; }
  },
  explain:st => { const C = LE.ELYSIS[st.cell]; const base = `المهبط متصل بالقطب السالب فيحدث عنده الاختزال (${C.cat})، والمصعد بالموجب فتحدث عنده الأكسدة (${C.an}). كمية المادة تتناسب طرديًا مع كمية الكهرباء Q = I·t (قانون فاراداي الأول) وعكسيًا مع عدد الإلكترونات اللازمة لكل مول.`;
    return st.cell === 'downs' ? base + ' في خلية داون يُحلل NaCl المصهور (لا يوجد ماء) فيُختزل Na⁺ إلى صوديوم سائل يطفو ويُجمع، ويُضاف CaCl₂ لخفض درجة الانصهار من 801°C إلى نحو 600°C، ويفصل حاجز من الحديد بين الصوديوم والكلور لمنع تفاعلهما.'
      : st.cell === 'nacl_aq' ? base + ' في المحلول المائي يُختزل الماء (أسهل من Na⁺) فينطلق H₂ ويتكون OH⁻، لذلك لا نحصل على الصوديوم.' : st.cell === 'cu_plate' ? base + ' مع أقطاب النحاس يذوب المصعد بقدر ما يترسب على المهبط، فيبقى تركيز Cu²⁺ ثابتًا – وهذا أساس الطلاء والتنقية الكهربائية.' : base; },
  equations:['Q = I × t', 'n(e⁻) = Q ÷ F  (F = 96485 C/mol)', 'm = (Q × M) ÷ (n × F)']});

/* 15) الخواص الجامعة: الغليان والتجمد وضغط البخار */
const colCurve = (st, t) => { const r = LE.colligative(st.sol, st.mass, st.water);
  if (st.mode === 'boil') { const Tb = r.Tb, t1 = (Tb - 25) / 1.2; return t < t1 ? 25 + 1.2 * t : Tb + Math.min(0.05 * (t - t1) * r.dTb / Math.max(r.dTb, .01) * 0.3, 0.3 * r.dTb); }
  const Tf = r.Tf, t1 = (20 - Tf) / 0.8, sc = 1.6; if (t < t1) return 20 - 0.8 * t; if (t < t1 + 2) return Tf - sc * (t - t1) / 2; if (t < t1 + 5) return Tf - sc + sc * (t - t1 - 2) / 3; return Tf - Math.min(0.04 * (t - t1 - 5), 0.4 * r.dTf + 0.1); };
const COL_END = st => st.mode === 'boil' ? (LE.colligative(st.sol, st.mass, st.water).Tb - 25) / 1.2 + 40 : (20 - LE.colligative(st.sol, st.mass, st.water).Tf) / 0.8 + 40;
exp({id:'colli', subject:'chem', grade:'12', unit:'المحاليل', lesson:'الخواص الجامعة للمحاليل', title:'الخواص الجامعة: الارتفاع في درجة الغليان والانخفاض في درجة التجمد', icon:'❄️', minRec:3,
  objectives:['حساب المولالية m للمحلول.', 'قياس الارتفاع في درجة الغليان والانخفاض في درجة التجمد.', 'تفسير أثر عدد الجسيمات (عامل فانت هوف i) وانخفاض ضغط البخار.'],
  concepts:['المولالية', 'عامل فانت هوف i', 'ΔTb = i·Kb·m', 'ΔTf = i·Kf·m', 'قانون راؤول'],
  safety:['التسخين بحمام مائي أو لهب هادئ مع حجر غليان.', 'خليط الثلج والملح قد يصل إلى −20°C: لا تلمسه طويلًا.'],
  tools:[['أنبوب الاختبار والترمومتر الدقيق', 'يقيس لأقرب 0.01°C.'], ['الحمام المائي / خليط التبريد', 'للتسخين حتى الغليان أو التبريد حتى التجمد.'], ['الميزان', 'لوزن المذاب والماء (المولالية تعتمد على كتلة المذيب).']],
  hints:['m = عدد مولات المذاب ÷ كتلة الماء بالكيلوجرام.', 'NaCl يعطي جسيمين (i = 2) و CaCl₂ ثلاثة (i = 3).', 'درجة التجمد تُقرأ من الجزء المستوي بعد التبريد الفائق.'],
  questions:[{q:'أي المحاليل التالية (كلها 0.1 m) له أعلى درجة غليان؟', o:['الجلوكوز', 'اليوريا', 'NaCl', 'CaCl₂'], a:3},
    {q:'الخواص الجامعة تعتمد على:', o:['نوع المذاب فقط', 'عدد جسيمات المذاب لا نوعها', 'لون المحلول', 'حجم الإناء'], a:1},
    {q:'يُرش الملح على الطرق المتجمدة لأنه:', o:['يرفع درجة التجمد', 'يزيد ضغط البخار', 'يخفض درجة تجمد الماء', 'يتفاعل مع الجليد كيميائيًا'], a:2}],
  init:() => ({sol:'NaCl', mass:5.84, water:100, mode:'boil', t:0, run:false, curve:[]}),
  view(st) { const S = LE.COLL_SOLUTES[st.sol], r = LE.colligative(st.sol, st.mass, st.water), T = colCurve(st, st.t), end = COL_END(st);
    return `<div class="lx2"><div>
      ${U.lab('المذاب')}${U.sel('sol', Object.entries(LE.COLL_SOLUTES).map(([k, v]) => [k, `${v.name} ${v.formula} (i = ${v.i})`]), st.sol, st.run)}
      ${U.rng('mass', 'كتلة المذاب', st.mass, 0, 30, 0.1, 'g', st.mass.toFixed(2))}
      ${U.rng('water', 'كتلة الماء', st.water, 50, 500, 10, 'g')}
      ${U.lab('التجربة')}${U.seg('mode', [['boil', '🔥 درجة الغليان'], ['freeze', '🧊 درجة التجمد']], st.mode)}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : st.t > 0 ? '▶ استئناف' : st.mode === 'boil' ? '🔥 ابدأ التسخين' : '🧊 ابدأ التبريد', 'btn-teal', st.t >= end], ['rec', '📝 سجّل النتيجة', 'btn-gold', st.t < end - 25], ['new', '↺ إعادة']])}
      ${U.disp([['m (مولالية)', r.m.toFixed(3), 'mol/kg'], ['T الآن', T.toFixed(2), '°C', 'hi', 'T'], ['ضغط بخار الماء (25°C)', r.P.toFixed(2), 'mmHg'], ['الانخفاض في ضغط البخار', r.dP.toFixed(3), 'mmHg']])}</div>
      <div class="lbench"><svg viewBox="0 0 320 220"><rect x="20" y="150" width="280" height="60" rx="10" fill="${st.mode === 'boil' ? 'rgba(255,146,43,.25)' : 'rgba(165,216,255,.5)'}"/>
        ${st.mode === 'boil' ? `<path d="M140 210c-10-16 6-22 0-40 14 12 20 24 10 40z" fill="#ff922b" opacity="${st.run ? .9 : .25}"/>` : `<g fill="#e7f5ff" stroke="#a5d8ff">${[40, 80, 220, 260].map(x => `<rect x="${x}" y="165" width="22" height="18" rx="4"/>`).join('')}</g>`}
        <rect x="120" y="40" width="40" height="150" rx="18" fill="rgba(220,235,255,.6)" stroke="var(--ink)" stroke-width="2"/><rect x="122" y="110" width="36" height="78" rx="16" fill="${st.mode === 'freeze' && st.t > end - 40 ? '#e7f5ff' : 'rgba(170,210,255,.7)'}"/>
        <g class="${st.run && st.mode === 'boil' && T >= r.Tb - .01 ? 'lbubbles on' : 'lbubbles'}">${[130, 140, 150].map((x, i) => `<circle cx="${x}" cy="180" r="2.5" style="animation-delay:${i * .3}s"/>`).join('')}</g>
        <rect x="138" y="10" width="6" height="150" rx="3" fill="#fff" stroke="var(--ink)"/><rect x="186" y="16" width="120" height="44" rx="8" fill="#102a1f"/><text x="246" y="46" fill="#7CFFB2" font-size="20" text-anchor="middle" font-family="monospace" data-l="T2">${T.toFixed(2)}</text></svg>
        <div class="lread"><bdi dir="ltr">ΔTb = i·Kb·m = ${S.i} × 0.512 × ${r.m.toFixed(3)} = ${r.dTb.toFixed(3)} °C</bdi><br><bdi dir="ltr">ΔTf = i·Kf·m = ${S.i} × 1.86 × ${r.m.toFixed(3)} = ${r.dTf.toFixed(3)} °C</bdi><br><span class="meta">احسب أولًا ثم تحقق بالقياس.</span></div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let acc = 0;
    loop(root, dt => { if (!st.run) return; const end = COL_END(st), t0 = st.t; st.t = Math.min(end, st.t + dt * 6); if (t0 < end - 25 && st.t >= end - 25) ctx.refresh(); acc += dt; const T = colCurve(st, st.t);
      live(root, 'T', T.toFixed(2)); live(root, 'T2', T.toFixed(2));
      if (acc > 0.2) { acc = 0; if (!st.curve.length || st.t - st.curve[st.curve.length - 1][0] >= 1.5) st.curve.push([+st.t.toFixed(1), +T.toFixed(3)]); this.draw(st, root); }
      if (st.t >= end) { st.run = false; ctx.ok('انتهى القياس: اقرأ درجة الجزء المستوي من المنحنى ثم سجّل.'); ctx.refresh(); } }); },
  draw(st, root) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const ref = st.mode === 'boil' ? 100 : 0, end = COL_END(st), ys = st.curve.map(p => p[1]);
    plot(cv, [{pts:[[0, ref], [end, ref]], color:'#adb5bd', w:1, dash:true}, {pts:st.curve, color:st.mode === 'boil' ? '#e8590c' : '#1c7ed6', w:2.5}], {x:[0, end], y:st.mode === 'boil' ? [20, Math.max(103, ...ys) + .5] : [Math.min(-3, ...ys) - .5, 21], xl:'t (s)', yl:'T (°C) — المتقطع: الماء النقي'}); },
  act(st, a, ctx) {
    if (setK(st, a, ['sol', 'mode'])) { st.t = 0; st.run = false; st.curve = []; }
    if (a.act === 'go') { if (st.t >= COL_END(st)) return; st.run = !st.run; }
    if (a.act === 'new') { st.t = 0; st.run = false; st.curve = []; }
    if (a.act === 'rec') { st.run = false; const S = LE.COLL_SOLUTES[st.sol], r = LE.colligative(st.sol, st.mass, st.water), Tm = st.mode === 'boil' ? r.Tb : r.Tf, dT = Math.abs(Tm - (st.mode === 'boil' ? 100 : 0));
      ctx.record({'التجربة':st.mode === 'boil' ? 'غليان' : 'تجمد', 'المذاب':S.formula, 'i':S.i, 'كتلة المذاب (g)':st.mass.toFixed(2), 'كتلة الماء (g)':st.water, 'm (mol/kg)':r.m.toFixed(3), 'T المقيسة (°C)':Tm.toFixed(2), 'ΔT المقيس (°C)':dT.toFixed(3), 'i·K·m (°C)':(st.mode === 'boil' ? r.dTb : r.dTf).toFixed(3)});
      const rows = ctx.rows().filter(x => x['التجربة'] === (st.mode === 'boil' ? 'غليان' : 'تجمد')); if (rows.length >= 2) { const [p, q] = rows.slice(-2); if (+p['m (mol/kg)'] > 0 && +q['m (mol/kg)'] > 0) ctx.ok(`نسبة ΔT بين آخر قياسين = ${(+q['ΔT المقيس (°C)'] / +p['ΔT المقيس (°C)']).toFixed(2)}، ونسبة (i·m) = ${(q.i * q['m (mol/kg)'] / (p.i * p['m (mol/kg)'])).toFixed(2)} ⇒ ΔT يتناسب مع عدد الجسيمات.`); } }
  },
  explain:st => { const S = LE.COLL_SOLUTES[st.sol], r = LE.colligative(st.sol, st.mass, st.water); return `${st.mass.toFixed(2)} g من ${S.formula} = ${r.n.toFixed(4)} mol في ${st.water} g ماء ⇒ m = ${r.m.toFixed(3)} mol/kg. جسيمات المذاب تقلل جزيئات الماء على السطح فينخفض ضغط البخار (قانون راؤول: من 23.76 إلى ${r.P.toFixed(2)} mmHg)، فيحتاج المحلول حرارة أعلى ليغلي (+${r.dTb.toFixed(3)}°C) ويتجمد عند حرارة أقل (−${r.dTf.toFixed(3)}°C). النموذج يفترض محلولًا مثاليًا وتفككًا تامًا للأملاح؛ عمليًا يكون i الحقيقي أقل قليلًا.`; },
  equations:['m = n(المذاب) ÷ kg(المذيب)', 'ΔTb = i · Kb · m   (Kb = 0.512)', 'ΔTf = i · Kf · m   (Kf = 1.86)', 'P = χ(المذيب) · P°']});

/* 16) الأشكال الفراغية والتهجين (نماذج ثلاثية الأبعاد) */
const SHAPES = [...new Set(Object.values(LE.MOLECULES).map(m => m.shape))], HYBS = ['sp', 'sp²', 'sp³', 'sp³d', 'sp³d²'];
const molRender = (cv, st, ink) => { const M = LE.MOLECULES[st.mol]; if (!M) return; const {c, W, H, k} = cvFit(cv), sc = Math.min(W, H) * 0.36, cx = W / 2, cy = H / 2;
  const R = v => LE.rot(LE.rot(v, 'x', st.ax), 'y', st.ay), P = v => { const p = 1 / (1 - v[2] * 0.18); return [cx + v[0] * sc * p, cy - v[1] * sc * p, v[2]]; };
  const [colC, rC] = LE.ATOM_STYLE[M.center], [colL, rL] = LE.ATOM_STYLE[M.lig], items = [];
  M.bonds.forEach((b, i) => { const v = R(b); items.push({z:v[2] / 2, f:() => { const a = P([0, 0, 0]), e = P(v); c.strokeStyle = '#868e96'; c.lineCap = 'round';
    if (M.order === 2) { const nx = -(e[1] - a[1]), ny = e[0] - a[0], L = Math.hypot(nx, ny) || 1; c.lineWidth = 4 * k; [-1, 1].forEach(s => { c.beginPath(); c.moveTo(a[0] + s * nx / L * 4 * k, a[1] + s * ny / L * 4 * k); c.lineTo(e[0] + s * nx / L * 4 * k, e[1] + s * ny / L * 4 * k); c.stroke(); }); }
    else { c.lineWidth = 7 * k; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke(); } }});
    items.push({z:v[2], f:() => { const p = P(v), r = rL * sc * 0.55 / (1 - v[2] * 0.18), g = c.createRadialGradient(p[0] - r * .35, p[1] - r * .35, r * .1, p[0], p[1], r); g.addColorStop(0, '#fff'); g.addColorStop(.35, colL); g.addColorStop(1, '#00000088');
      c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill(); c.fillStyle = colL === '#f1f3f5' ? '#333' : '#fff'; c.font = `700 ${11 * k}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(M.lig, p[0], p[1] + 4 * k); }}); });
  if (st.lp) M.lp.forEach(l => { const v = R(l); items.push({z:v[2] * 0.8, f:() => { const e = P(v.map(x => x * 0.75)), a = P([0, 0, 0]); c.save(); c.translate((a[0] + e[0]) / 2, (a[1] + e[1]) / 2); c.rotate(Math.atan2(e[1] - a[1], e[0] - a[0]));
    c.fillStyle = 'rgba(156,54,181,.28)'; c.strokeStyle = 'rgba(156,54,181,.6)'; c.lineWidth = k; c.beginPath(); c.ellipse(0, 0, sc * .42, sc * .2, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#9c36b5'; [-4, 4].forEach(d => { c.beginPath(); c.arc(sc * .15, d * k, 2.5 * k, 0, 7); c.fill(); }); c.restore(); }}); });
  items.push({z:0, f:() => { const r = rC * sc * 0.6, g = c.createRadialGradient(cx - r * .35, cy - r * .35, r * .1, cx, cy, r); g.addColorStop(0, '#fff'); g.addColorStop(.35, colC); g.addColorStop(1, '#00000088'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.font = `700 ${12 * k}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(M.center, cx, cy + 4 * k); }});
  items.sort((a, b) => a.z - b.z).forEach(o => o.f());
  if (st.checked) { const a = P(R(M.bonds[0]).map(x => x * .45)), b = P(R(M.bonds[1]).map(x => x * .45)); c.strokeStyle = '#e8590c'; c.lineWidth = 2 * k; c.setLineDash([4 * k, 3 * k]); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(cx, cy, b[0], b[1]); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#e8590c'; c.font = `700 ${12 * k}px Cairo, sans-serif`; c.fillText(LE.angleBetween(M.bonds[0], M.bonds[1]).toFixed(1) + '°', (a[0] + b[0]) / 2 + 12 * k, (a[1] + b[1]) / 2); }
  c.fillStyle = ink; c.font = `${11 * k}px Cairo, sans-serif`; c.textAlign = 'left'; c.fillText('↻ اسحب للتدوير', 10 * k, H - 10 * k); };
exp({id:'vsepr', subject:'chem', grade:'11', unit:'الروابط الكيميائية', lesson:'نظرية VSEPR والتهجين', title:'الأشكال الفراغية للجزيئات والتهجين (نماذج ثلاثية الأبعاد)', icon:'🧬', minRec:4,
  objectives:['تحديد عدد مجالات الإلكترونات حول الذرة المركزية.', 'التنبؤ بالشكل الفراغي وزاوية الرابطة بنظرية VSEPR.', 'تحديد نوع التهجين وقطبية الجزيء.'],
  concepts:['أزواج الإلكترونات الرابطة وغير الرابطة', 'نظرية تنافر أزواج الإلكترونات', 'التهجين sp, sp², sp³, sp³d, sp³d²', 'القطبية'],
  safety:['تجربة نمذجة آمنة – لا مواد كيميائية.'],
  tools:[['النموذج ثلاثي الأبعاد', 'اسحب الجزيء بإصبعك أو بالفأرة لتدويره في كل الاتجاهات.'], ['إظهار الأزواج الحرة', 'تظهر بلون بنفسجي حول الذرة المركزية.'], ['أداة قياس الزاوية', 'تظهر بعد التحقق من إجابتك.']],
  hints:['اجمع: عدد الذرات المرتبطة + عدد الأزواج الحرة = عدد المجالات.', '2 مجال ⇒ sp، 3 ⇒ sp²، 4 ⇒ sp³، 5 ⇒ sp³d، 6 ⇒ sp³d².', 'الأزواج الحرة تتنافر أكثر من الرابطة فتضيّق الزوايا (107° في NH₃، 104.5° في H₂O).'],
  questions:[{q:'تهجين ذرة الكربون في CH₄:', o:['sp', 'sp²', 'sp³', 'sp³d'], a:2},
    {q:'زاوية H–O–H في الماء أقل من 109.5° بسبب:', o:['صغر ذرة الهيدروجين', 'تنافر زوجي الإلكترونات غير الرابطة الأكبر', 'وجود رابطة ثنائية', 'التهجين sp²'], a:1},
    {q:'جزيء BF₃:', o:['قطبي لأن روابطه قطبية', 'قطبي لوجود زوج حر', 'غير قطبي لأن شكله متماثل فتلغي العزوم بعضها', 'لا يمكن تحديد قطبيته'], a:2}],
  init:() => ({mol:'CH4', lp:true, auto:true, ax:0.45, ay:0.6, gShape:'', gHyb:'', checked:false}),
  view(st) { const M = LE.MOLECULES[st.mol];
    return `<div class="lx2"><div>
      ${U.lab('الجزيء')}${U.seg('mol', Object.entries(LE.MOLECULES).map(([k, v]) => [k, v.f]), st.mol)}
      ${U.lab('العرض')}<div class="seg"><button type="button" data-act="lp" class="${st.lp ? 'on' : ''}">الأزواج الحرة</button><button type="button" data-act="auto" class="${st.auto ? 'on' : ''}">دوران تلقائي</button></div>
      ${U.lab('توقّعك قبل التحقق')}${U.sel('gShape', [['', '— اختر الشكل الفراغي —'], ...SHAPES.map(s => [s, s])], st.gShape, st.checked)}
      <div style="margin-top:8px">${U.seg('gHyb', HYBS.map(h => [h, h]), st.gHyb)}</div>
      ${U.btns([['check', '✔ تحقّق وسجّل', 'btn-teal', !st.gShape || !st.gHyb || st.checked]])}
      ${st.checked ? U.disp([['الشكل', M.shape, '', st.gShape === M.shape ? 'okc' : 'noc'], ['التهجين', M.hyb, '', st.gHyb === M.hyb ? 'okc' : 'noc'], ['مجالات الإلكترونات', M.dom], ['الأزواج الحرة', M.lp.length], ['زاوية الرابطة', typeof M.angle === 'number' ? M.angle + '°' : M.angle], ['القطبية', M.polar ? 'قطبي' : 'غير قطبي']]) : '<p class="meta">اختر الشكل والتهجين ثم اضغط «تحقّق» لتظهر الزاوية والبيانات.</p>'}</div>
      <div class="lbench"><canvas class="lcv" data-anim></canvas><div class="lread lbig"><bdi dir="ltr">${M.f}</bdi> · ${M.lig === 'H' ? 'الذرة المركزية' : 'ذرة مركزية'} ${M.center} مع ${M.bonds.length} ${M.lig}${st.lp && M.lp.length ? ` و ${M.lp.length} زوج حر` : ''}</div></div></div>`; },
  mount(st, root, ctx) { const ink = css('--muted') || '#667'; let drag = null;
    loop(root, dt => { const cv = root.querySelector('[data-anim]'); if (!cv) return; if (st.auto && !drag) st.ay += dt * 0.6; molRender(cv, st, ink); });
    root.addEventListener('pointerdown', e => { const cv = e.target.closest('[data-anim]'); if (!cv) return; drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
    root.addEventListener('pointermove', e => { if (!drag) return; st.ay += (e.clientX - drag[0]) * 0.012; st.ax += (e.clientY - drag[1]) * 0.012; drag = [e.clientX, e.clientY]; });
    root.addEventListener('pointerup', () => { if (drag) { drag = null; ctx.save(); } }); },
  act(st, a, ctx) {
    if (a.k === 'mol') { st.mol = a.v; st.checked = false; st.gShape = ''; st.gHyb = ''; return; }
    if (a.k === 'gShape' || a.k === 'gHyb') { st[a.k] = a.v; return; }
    if (a.act === 'lp') st.lp = !st.lp; if (a.act === 'auto') st.auto = !st.auto;
    if (a.act === 'check') { const M = LE.MOLECULES[st.mol], okS = st.gShape === M.shape, okH = st.gHyb === M.hyb; st.checked = true;
      ctx.record({'الجزيء':M.f, 'المجالات':M.dom, 'أزواج حرة':M.lp.length, 'الشكل المتوقع':st.gShape, 'الشكل الصحيح':M.shape, 'التهجين المتوقع':st.gHyb, 'التهجين الصحيح':M.hyb, 'الزاوية':typeof M.angle === 'number' ? M.angle + '°' : M.angle, 'النتيجة':okS && okH ? '✔' : okS || okH ? '½' : '✘'});
      okS && okH ? ctx.ok(`إجابة صحيحة! ${M.f}: ${M.shape}، تهجين ${M.hyb}.`) : ctx.warn(`راجع: ${M.f} له ${M.dom} مجالات (${M.bonds.length} روابط + ${M.lp.length} أزواج حرة) ⇒ ${M.hyb}، والشكل ${M.shape}.`); }
  },
  explain:st => { const M = LE.MOLECULES[st.mol]; return `حول ${M.center} في ${M.f} يوجد ${M.dom} مجالات إلكترونية (${M.bonds.length} رابطة${M.order === 2 ? ' ثنائية تُعد مجالًا واحدًا' : ''} و ${M.lp.length} زوج حر)، فتترتب لتكون أبعد ما يمكن عن بعضها ⇒ تهجين ${M.hyb}. ${M.lp.length ? 'الأزواج الحرة لا تُرى في الشكل لكنها تدفع الروابط فتضيق الزاوية إلى ' + M.angle + '°.' : 'لا توجد أزواج حرة فالشكل منتظم بزاوية ' + (typeof M.angle === 'number' ? M.angle + '°' : M.angle) + '.'} الجزيء ${M.polar ? 'قطبي لأن محصلة عزوم الروابط لا تساوي صفرًا' : 'غير قطبي لأن الشكل متماثل فتلغي عزوم الروابط بعضها'}.`; },
  equations:['عدد المجالات = الذرات المرتبطة + الأزواج الحرة', '2 ⇒ sp (180°) · 3 ⇒ sp² (120°) · 4 ⇒ sp³ (109.5°)', '5 ⇒ sp³d (90°, 120°) · 6 ⇒ sp³d² (90°)']});

/* =====================================================================
   الفيزياء
   ===================================================================== */

/* 17) قوانين نيوتن والاحتكاك على مستوى مائل */
const INC_D = 0.5;
exp({id:'incline', subject:'phys', grade:'10', unit:'القوة والحركة', lesson:'قوانين نيوتن والاحتكاك', title:'قانون نيوتن الثاني والاحتكاك على مستوى مائل', icon:'📐', minRec:3,
  objectives:['رسم مخطط القوى المؤثرة في جسم على مستوى مائل.', 'التمييز بين الاحتكاك السكوني والحركي.', 'التحقق من F_net = m·a.'],
  concepts:['الوزن ومركّبتاه', 'القوة العمودية N', 'معامل الاحتكاك السكوني والحركي', 'القوة المحصلة', 'زاوية الانزلاق'],
  safety:['ثبّت المستوى المائل جيدًا وضع حاجزًا في نهايته.'],
  tools:[['المستوى المائل', 'زاويته من 0° إلى 60°.'], ['الأسطح', 'خشب، مطاط، فولاذ، جليد، أو عديم الاحتكاك.'], ['بوابتان ضوئيتان', 'تقيسان زمن قطع 0.50 m لحساب التسارع a = 2d ÷ t².'], ['ميزان نابض', 'يسحب الجسم بقوة F موازية للمستوى نحو الأعلى.']],
  hints:['W∥ = mg·sinθ و N = mg·cosθ.', 'يبقى الجسم ساكنًا ما دامت القوة الدافعة ≤ μs·N.', 'زاوية بدء الانزلاق: tanθ = μs.'],
  questions:[{q:'جسم ساكن على مستوى مائل بدون قوة خارجية، قوة الاحتكاك عليه تساوي:', o:['mg·cosθ', 'mg·sinθ', 'μ·mg', 'صفرًا'], a:1},
    {q:'يبدأ الجسم بالانزلاق تلقائيًا عندما:', o:['tanθ > μs', 'sinθ > μs', 'θ > 45° دائمًا', 'تكون الكتلة كبيرة'], a:0},
    {q:'على سطح عديم الاحتكاك، مضاعفة الكتلة تجعل التسارع:', o:['يتضاعف', 'يقل للنصف', 'لا يتغير (g·sinθ)', 'صفرًا'], a:2}],
  init:() => ({m:2, ang:20, surf:'wood', F:0, x:0, v:0, t:0, run:false, tg:null}),
  view(st) { const r = LE.inclineForces(st.m, st.ang, st.surf, st.F), a = st.ang * Math.PI / 180, S = LE.SURFACES[st.surf];
    const L = 250, ox = 30, oy = 190, top = [ox + L * Math.cos(a), oy - L * Math.sin(a)], s = L / 2 + st.x * 100, bx = ox + s * Math.cos(a), by = oy - s * Math.sin(a), ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a);
    const fmax = Math.max(r.W, st.F, 1), K = 55 / fmax, cx = bx + nx * 14, cy = by + ny * 14;
    const arrow = (x, y, dx, dy, col, lab) => Math.hypot(dx, dy) < 2 ? '' : `<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" stroke="${col}" stroke-width="2.5" marker-end="url(#ah${col.slice(1)})"/><text x="${x + dx * 1.12}" y="${y + dy * 1.12 + 4}" font-size="10" fill="${col}" text-anchor="middle" font-weight="700">${lab}</text>`;
    const cols = ['#495057', '#1c7ed6', '#e8590c', '#2b8a3e', '#c2255c'];
    return `<div class="lx2"><div>
      ${U.rng('ang', 'زاوية الميل θ', st.ang, 0, 60, 1, '°')}
      ${U.rng('m', 'الكتلة m', st.m, 0.5, 5, 0.5, 'kg')}
      ${U.rng('F', 'قوة السحب لأعلى F', st.F, 0, 60, 1, 'N')}
      ${U.lab('السطح')}${U.sel('surf', Object.entries(LE.SURFACES).map(([k, v]) => [k, `${v.name} (μs ${v.mus} · μk ${v.muk})`]), st.surf)}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : '▶ أطلق الجسم', 'btn-teal'], ['rec', '📝 سجّل', 'btn-gold', st.run || (r.moves && st.tg == null)], ['reset', '↺ أعِد الجسم']])}
      ${U.disp([['W = mg', r.W.toFixed(1), 'N'], ['N = mg cosθ', r.N.toFixed(1), 'N'], ['W∥ = mg sinθ', r.Wpar.toFixed(1), 'N'], ['الاحتكاك f', Math.abs(r.fr).toFixed(1), 'N'], ['F المحصلة', r.net.toFixed(2), 'N', 'hi'], ['a النظري', r.acc.toFixed(2), 'm/s²', 'hi'], ['الحالة', !r.moves ? 'ساكن' : r.dir > 0 ? 'يتحرك لأعلى' : 'ينزلق لأسفل'], ['زاوية الانزلاق', LE.criticalAngle(st.surf).toFixed(1), '°']])}</div>
      <div class="lbench"><svg viewBox="0 0 320 220"><defs>${cols.map(c => `<marker id="ah${c.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('')}</defs>
        <path d="M${ox} ${oy}L${top[0]} ${top[1]}L${top[0]} ${oy}z" fill="${st.surf === 'ice' ? '#e7f5ff' : st.surf === 'rubber' ? '#495057' : st.surf === 'steel' ? '#ced4da' : st.surf === 'none' ? '#f1f3f5' : '#e6c99a'}" stroke="var(--ink)" stroke-width="1.5"/>
        <path d="M${ox + 30} ${oy}A30 30 0 0 0 ${ox + 30 * Math.cos(a)} ${oy - 30 * Math.sin(a)}" fill="none" stroke="var(--muted)"/><text x="${ox + 38}" y="${oy - 6}" font-size="10" fill="var(--muted)">${st.ang}°</text>
        ${[-INC_D, INC_D].map(d => { const g = L / 2 + d * 100; return `<line x1="${ox + g * ux}" y1="${oy + g * uy}" x2="${ox + g * ux + nx * 34}" y2="${oy + g * uy + ny * 34}" stroke="#f03e3e" stroke-width="2" stroke-dasharray="3 2"/>`; }).join('')}
        <g transform="translate(${bx} ${by}) rotate(${-st.ang})"><rect x="-16" y="-24" width="32" height="24" rx="3" fill="#4dabf7" stroke="var(--ink)" stroke-width="1.5"/><text x="0" y="-8" font-size="10" text-anchor="middle" fill="#fff">${st.m} kg</text></g>
        ${arrow(cx, cy, 0, r.W * K, cols[0], 'W')}${arrow(cx, cy, nx * r.N * K, ny * r.N * K, cols[1], 'N')}${arrow(cx, cy, ux * r.fr * K, uy * r.fr * K, cols[2], 'f')}${arrow(cx, cy, ux * st.F * K, uy * st.F * K, cols[3], 'F')}${arrow(cx, cy, -ux * r.Wpar * K, -uy * r.Wpar * K, cols[4], 'W∥')}</svg>
        <div class="lread">${st.tg != null ? `زمن قطع ${INC_D} m بين البوابتين: <b>${st.tg.toFixed(3)} s</b> ⇒ <bdi dir="ltr">a = 2d ÷ t² = ${(2 * INC_D / st.tg ** 2).toFixed(2)} m/s²</bdi>` : 'أطلق الجسم ليقيس زمن مروره بين البوابتين الضوئيتين.'}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { loop(root, dt => { if (!st.run) return; const r = LE.inclineForces(st.m, st.ang, st.surf, st.F); if (!r.moves) { st.run = false; ctx.warn('الجسم لا يتحرك: القوة الدافعة أقل من أقصى احتكاك سكوني. زد الزاوية أو القوة.'); ctx.refresh(); return; }
      const n = 8; for (let i = 0; i < n; i++) { const h = dt / n; st.v += r.acc * h; st.x += st.v * h; st.t += h; if (st.tg == null && Math.abs(st.x) >= INC_D) st.tg = st.t; }
      const L = 250, a = st.ang * Math.PI / 180, s = L / 2 + st.x * 100, g = root.querySelector('svg g[transform]'); if (g) g.setAttribute('transform', `translate(${30 + s * Math.cos(a)} ${190 - s * Math.sin(a)}) rotate(${-st.ang})`);
      if (Math.abs(st.x) >= 1.2) { st.run = false; ctx.refresh(); } }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).map(r => [+r['F_net (N)'], +r['a المقيس (m/s²)']]).filter(p => p.every(Number.isFinite)), L = labFit(pts);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(0, ...xs), x1 = Math.max(5, ...xs) * 1.1;
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(L ? [{pts:[[x0, L.b + L.m * x0], [x1, L.b + L.m * x1]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[x0, x1], y:[Math.min(0, ...ys) * 1.1, Math.max(2, ...ys) * 1.1], xl:'F_net (N)', yl:'a (m/s²)'}); },
  act(st, a, ctx) {
    if (setK(st, a, ['surf'])) { st.x = 0; st.v = 0; st.t = 0; st.run = false; st.tg = null; }
    if (a.act === 'reset') { st.x = 0; st.v = 0; st.t = 0; st.run = false; st.tg = null; }
    if (a.act === 'go') { if (!st.run && Math.abs(st.x) >= 1.2) { st.x = 0; st.v = 0; st.t = 0; st.tg = null; } st.run = !st.run; }
    if (a.act === 'rec') { const r = LE.inclineForces(st.m, st.ang, st.surf, st.F), am = r.moves && st.tg ? 2 * INC_D / st.tg ** 2 * Math.sign(r.acc) : 0;
      ctx.record({'m (kg)':st.m, 'θ (°)':st.ang, 'السطح':LE.SURFACES[st.surf].name, 'F (N)':st.F, 'F_net (N)':r.net.toFixed(2), 'a النظري (m/s²)':r.acc.toFixed(2), 'a المقيس (m/s²)':am.toFixed(2), 'F_net ÷ m':(r.net / st.m).toFixed(2)});
      r.moves ? ctx.ok(`a المقيس ${am.toFixed(2)} و F_net ÷ m = ${(r.net / st.m).toFixed(2)} m/s² ⇒ يتحقق قانون نيوتن الثاني.`) : ctx.ok(`الجسم ساكن: الاحتكاك السكوني = ${Math.abs(r.fr).toFixed(1)} N يوازن القوى (أقصى قيمة له μs·N = ${(LE.SURFACES[st.surf].mus * r.N).toFixed(1)} N).`);
      st.x = 0; st.v = 0; st.t = 0; st.tg = null; }
  },
  explain:st => { const r = LE.inclineForces(st.m, st.ang, st.surf, st.F), S = LE.SURFACES[st.surf]; return `مركّبة الوزن الموازية W∥ = ${r.Wpar.toFixed(1)} N والعمودية تُوازنها N = ${r.N.toFixed(1)} N. ${r.moves ? `القوة الدافعة تفوق أقصى احتكاك سكوني (${(S.mus * r.N).toFixed(1)} N)، فيتحرك الجسم ويعمل الاحتكاك الحركي μk·N = ${(S.muk * r.N).toFixed(1)} N عكس الحركة ⇒ F_net = ${r.net.toFixed(2)} N و a = F_net ÷ m = ${r.acc.toFixed(2)} m/s².` : `القوة الدافعة لا تتجاوز μs·N = ${(S.mus * r.N).toFixed(1)} N، فيتكيّف الاحتكاك السكوني ليجعل المحصلة صفرًا ويبقى الجسم ساكنًا.`} النموذج يهمل مقاومة الهواء ويعدّ الجسم نقطيًا.`; },
  equations:['ΣF = m · a', 'W∥ = mg sinθ · N = mg cosθ', 'f_s ≤ μs N · f_k = μk N', 'tanθ_c = μs']});

/* 18) السقوط الحر */
const PLANETS = {earth:{name:'الأرض', g:9.81}, moon:{name:'القمر', g:1.62}, mars:{name:'المريخ', g:3.71}};
let FALL_CACHE = {};
const fallOf = st => { const key = `${st.h}|${st.m}|${st.drag}|${st.pl}`; if (FALL_CACHE.key !== key) FALL_CACHE = {key, r:LE.fallSim(st.h, st.m, st.drag, 0.002, PLANETS[st.pl].g)}; return FALL_CACHE.r; };
const fallAt = (r, t) => { const i = Math.min(r.pts.length - 1, Math.floor(t / 0.002)); const p = r.pts[i] || [0, 0, 0]; return t >= r.tHit ? {y:0, v:r.vHit} : {y:p[1], v:p[2]}; };
exp({id:'fall', subject:'phys', grade:'10', unit:'الحركة في خط مستقيم', lesson:'السقوط الحر والحركة المعجّلة', title:'السقوط الحر وقياس تسارع الجاذبية', icon:'🪂', minRec:3,
  objectives:['وصف حركة جسم يسقط سقوطًا حرًا بالرسوم البيانية.', 'حساب g من الارتفاع وزمن السقوط.', 'دراسة أثر الكتلة ومقاومة الهواء.'],
  concepts:['التسارع المنتظم', 'تسارع الجاذبية g', 'منحنى الموضع والسرعة مع الزمن', 'السرعة الحدية'],
  safety:['لا تُسقط أجسامًا ثقيلة من ارتفاعات حقيقية دون إخلاء المكان.'],
  tools:[['البرج المدرج', 'ارتفاع الإسقاط من 1 إلى 80 m.'], ['ساعة التوقيت الإلكترونية', 'تبدأ عند الإفلات وتتوقف عند الارتطام.'], ['التصوير الوميضي', 'يظهر موضع الكرة كل 0.1 s.']],
  hints:['h = ½ g t² ⇒ g = 2h ÷ t².', 'ارسم h مقابل t²: الميل = g ÷ 2.', 'بدون هواء تسقط الأجسام كلها بالتسارع نفسه مهما كانت كتلتها.'],
  questions:[{q:'بإهمال مقاومة الهواء، كرة 5 kg وكرة 1 kg تسقطان من الارتفاع نفسه:', o:['الثقيلة أسرع', 'تصلان معًا', 'الخفيفة أسرع', 'يعتمد على الشكل فقط'], a:1},
    {q:'زمن السقوط من ارتفاع 20 m (g = 9.8 m/s²) تقريبًا:', o:['1 s', '2 s', '4 s', '0.5 s'], a:1},
    {q:'ميل منحنى h مقابل t² في السقوط الحر يساوي:', o:['g', '2g', 'g ÷ 2', '1 ÷ g'], a:2}],
  init:() => ({h:20, m:1, drag:false, pl:'earth', t:0, run:false, done:false, gr:'y'}),
  view(st) { const r = fallOf(st), g = PLANETS[st.pl].g, s = fallAt(r, st.t), H = 190, sc = (H - 20) / st.h, by = 20 + (st.h - s.y) * sc;
    const ghosts = []; for (let t = 0.1; t < Math.min(st.t, r.tHit); t += 0.1) ghosts.push(20 + (st.h - fallAt(r, t).y) * sc);
    return `<div class="lx2"><div>
      ${U.rng('h', 'ارتفاع الإسقاط h', st.h, 1, 80, 1, 'm')}
      ${U.rng('m', 'كتلة الكرة', st.m, 0.05, 5, 0.05, 'kg', st.m.toFixed(2))}
      ${U.lab('المكان')}${U.seg('pl', Object.entries(PLANETS).map(([k, v]) => [k, `${v.name} (${v.g})`]), st.pl)}
      ${U.lab('مقاومة الهواء')}${U.seg('drag', [[0, 'مهملة (فراغ)'], [1, 'موجودة']], st.drag ? 1 : 0)}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : st.done ? '↺ أسقط مرة أخرى' : '▶ أفلت الكرة', 'btn-teal'], ['rec', '📝 سجّل', 'btn-gold', !st.done]])}
      ${U.disp([['t', Math.min(st.t, r.tHit).toFixed(3), 's', 'hi', 't'], ['y', s.y.toFixed(2), 'm', '', 'y'], ['v', s.v.toFixed(2), 'm/s', '', 'v'], ['t النظري √(2h/g)', LE.freeFallTime(st.h, g).toFixed(3), 's'], ...(st.drag ? [['السرعة الحدية', r.vTerm.toFixed(1), 'm/s']] : [])])}</div>
      <div class="lbench"><svg viewBox="0 0 320 ${H + 20}" data-fall><rect x="40" y="10" width="14" height="${H}" fill="#ced4da"/><line x1="20" y1="${H + 10}" x2="300" y2="${H + 10}" stroke="var(--ink)" stroke-width="2"/>
        ${[0, .25, .5, .75, 1].map(f => `<line x1="54" x2="62" y1="${20 + f * (H - 20)}" y2="${20 + f * (H - 20)}" stroke="var(--ink)"/><text x="66" y="${24 + f * (H - 20)}" font-size="9" fill="var(--muted)">${(st.h * (1 - f)).toFixed(0)} m</text>`).join('')}
        <g opacity=".25">${ghosts.map(y => `<circle cx="160" cy="${y.toFixed(1)}" r="7" fill="#e8590c"/>`).join('')}</g>
        <circle cx="160" cy="${by.toFixed(1)}" r="${6 + Math.cbrt(st.m) * 3}" fill="#e8590c" stroke="var(--ink)" data-ball/><text x="300" y="20" font-size="10" text-anchor="end" fill="var(--muted)">${PLANETS[st.pl].name} · g = ${g}</text></svg></div></div>
      <div style="margin-top:10px">${U.seg('gr', [['y', 'الموضع y–t'], ['v', 'السرعة v–t'], ['fit', 'h مقابل t² (قياساتك)']], st.gr)}</div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let acc = 0; loop(root, dt => { if (!st.run) return; const r = fallOf(st); st.t += dt; acc += dt; const s = fallAt(r, st.t), H = 190, sc = (H - 20) / st.h;
      const b = root.querySelector('[data-ball]'); if (b) b.setAttribute('cy', (20 + (st.h - s.y) * sc).toFixed(1));
      live(root, 't', Math.min(st.t, r.tHit).toFixed(3)); live(root, 'y', s.y.toFixed(2)); live(root, 'v', s.v.toFixed(2)); if (acc > .1) { acc = 0; this.draw(st, root); }
      if (st.t >= r.tHit) { st.t = r.tHit; st.run = false; st.done = true; ctx.ok(`ارتطمت الكرة بعد ${r.tHit.toFixed(3)} s بسرعة ${r.vHit.toFixed(2)} m/s.`); ctx.refresh(); } }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const r = fallOf(st);
    if (st.gr === 'fit') { const pts = (rec || []).filter(x => x['الكوكب'] === PLANETS[st.pl].name && x['مقاومة الهواء'] === 'لا').map(x => [+x['t² (s²)'], +x['h (m)']]), k = labFitO(pts), mx = Math.max(1, ...pts.map(p => p[0]));
      return plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [mx, k * mx]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, mx * 1.1], y:[0, Math.max(5, ...pts.map(p => p[1] * 1.1))], xl:'t² (s²)', yl:`h (m)${k ? ` — الميل ${k.toFixed(2)} ⇒ g ≈ ${(2 * k).toFixed(2)}` : ''}`}); }
    const tt = Math.min(st.t, r.tHit), pts = r.pts.filter((p, i) => i % 10 === 0 && p[0] <= tt).map(p => [p[0], st.gr === 'y' ? p[1] : p[2]]);
    plot(cv, [{pts, color:'#e8590c', w:2.5}], {x:[0, r.tHit * 1.05], y:[0, st.gr === 'y' ? st.h : Math.max(1, r.vHit) * 1.1], xl:'t (s)', yl:st.gr === 'y' ? 'y (m)' : 'v (m/s)'}); },
  act(st, a, ctx) {
    if (a.k === 'gr') { st.gr = a.v; return; }
    if (a.k === 'drag') { st.drag = a.v === '1'; st.t = 0; st.done = false; st.run = false; return; }
    if (setK(st, a, ['pl'])) { st.t = 0; st.done = false; st.run = false; }
    if (a.act === 'go') { if (st.done) { st.t = 0; st.done = false; } st.run = !st.run; }
    if (a.act === 'rec') { const r = fallOf(st), t = r.tHit;
      ctx.record({'h (m)':st.h, 'm (kg)':st.m.toFixed(2), 'مقاومة الهواء':st.drag ? 'نعم' : 'لا', 'الكوكب':PLANETS[st.pl].name, 't (s)':t.toFixed(3), 't² (s²)':(t * t).toFixed(3), 'g = 2h/t²':(2 * st.h / t / t).toFixed(2), 'v الارتطام (m/s)':r.vHit.toFixed(2)});
      st.drag ? ctx.warn(`مع مقاومة الهواء: g المحسوبة ${(2 * st.h / t / t).toFixed(2)} أقل من ${PLANETS[st.pl].g} لأن الهواء يبطئ الكرة (خاصة الخفيفة).`) : ctx.ok(`g = 2h ÷ t² = ${(2 * st.h / t / t).toFixed(2)} m/s². سجّل ارتفاعات أخرى وافتح الرسم «h مقابل t²».`); }
  },
  explain:st => { const g = PLANETS[st.pl].g, r = fallOf(st); return `بدون هواء التسارع ثابت = g = ${g} m/s² لكل الأجسام، فالموضع y = h − ½gt² (منحنى قطع مكافئ) والسرعة v = gt (خط مستقيم). زمن السقوط √(2h/g) = ${LE.freeFallTime(st.h, g).toFixed(3)} s لا يعتمد على الكتلة. ${st.drag ? `مع الهواء نحل المعادلة m·dv/dt = mg − ½ρC_dAv² عدديًا، فتقترب السرعة من الحدية ${r.vTerm.toFixed(1)} m/s ويطول الزمن، والكرة الأخف تتأثر أكثر.` : ''}`; },
  equations:['y = h − ½ g t²', 'v = g t', 'g = 2h ÷ t²', 'v² = 2 g h']});

/* 19) حفظ الزخم والتصادمات */
const CL = 0.3, X1 = 0.5, X2 = 2.5;
const collState = (st, t) => { const r = LE.collide(st.m1, st.v1, st.m2, st.v2, st.e), rel = st.v1 - st.v2, tc = rel > 0 ? (X2 - X1 - CL) / rel : Infinity;
  if (t < tc) return {x1:X1 + st.v1 * t, x2:X2 + st.v2 * t, after:false, tc, r};
  return {x1:X1 + st.v1 * tc + r.u1 * (t - tc), x2:X2 + st.v2 * tc + r.u2 * (t - tc), after:true, tc, r}; };
exp({id:'coll', subject:'phys', grade:'11', unit:'الزخم', lesson:'حفظ الزخم والتصادمات', title:'حفظ الزخم الخطي والتصادمات', icon:'🚃', minRec:3,
  objectives:['حساب الزخم قبل التصادم وبعده.', 'التحقق من قانون حفظ الزخم.', 'التمييز بين التصادم المرن وغير المرن من الطاقة الحركية.'],
  concepts:['الزخم p = mv', 'حفظ الزخم', 'التصادم المرن', 'التصادم عديم المرونة', 'معامل الارتداد e'],
  safety:['ضع مصدّات في نهايتي المسار الهوائي.'],
  tools:[['المسار الهوائي', 'يلغي الاحتكاك تقريبًا – طوله 4 m.'], ['عربتان', 'كتلة كل منهما من 0.5 إلى 5 kg.'], ['نابض أو مشبك', 'يتحكم في معامل الارتداد e من 0 (التصاق) إلى 1 (مرن).']],
  hints:['الزخم كمية متجهة: السرعة لليسار سالبة.', 'p قبل = p بعد في كل التصادمات (لا قوى خارجية).', 'الطاقة الحركية تُحفظ فقط في التصادم المرن (e = 1).'],
  questions:[{q:'في جميع التصادمات (بدون قوى خارجية) تبقى محفوظة:', o:['الطاقة الحركية', 'السرعة', 'كمية الحركة (الزخم)', 'التسارع'], a:2},
    {q:'في التصادم عديم المرونة تمامًا:', o:['يلتصق الجسمان ويتحركان معًا', 'ترتد الأجسام بالسرعة نفسها', 'لا تُفقد طاقة', 'ينعدم الزخم'], a:0},
    {q:'عربتان متساويتان، الأولى بسرعة 2 m/s تصدم الساكنة تصادمًا مرنًا، بعد التصادم:', o:['تتحركان معًا بـ 1 m/s', 'تتوقف الأولى وتتحرك الثانية بـ 2 m/s', 'ترتد الأولى بـ 2 m/s', 'تتوقفان'], a:1}],
  init:() => ({m1:1, v1:2, m2:1, v2:0, e:1, t:0, run:false, done:false}),
  view(st) { const s = collState(st, st.t), r = s.r, sc = 280 / 4, cart = (x, m, col, lab) => `<g data-cart="${lab}" transform="translate(${20 + x * sc} 0)"><rect x="0" y="${118 - 12 - m * 4}" width="${CL * sc}" height="${12 + m * 4}" rx="4" fill="${col}" stroke="var(--ink)"/><circle cx="6" cy="120" r="4" fill="var(--ink)"/><circle cx="${CL * sc - 6}" cy="120" r="4" fill="var(--ink)"/><text x="${CL * sc / 2}" y="${112 - m * 2}" font-size="10" fill="#fff" text-anchor="middle">${m}kg</text></g>`;
    const bar = (y, p, col) => `<rect x="${p >= 0 ? 160 : 160 + Math.max(-140, p * 12)}" y="${y}" width="${Math.min(140, Math.abs(p) * 12)}" height="9" fill="${col}" rx="2"/>`;
    return `<div class="lx2"><div>
      <div class="lpair"><div>${U.rng('m1', 'm₁', st.m1, 0.5, 5, 0.5, 'kg')}${U.rng('v1', 'v₁', st.v1, -3, 5, 0.5, 'm/s')}</div><div>${U.rng('m2', 'm₂', st.m2, 0.5, 5, 0.5, 'kg')}${U.rng('v2', 'v₂', st.v2, -3, 3, 0.5, 'm/s')}</div></div>
      ${U.rng('e', 'معامل الارتداد e', st.e, 0, 1, 0.05, '', st.e === 1 ? '1 (مرن)' : st.e === 0 ? '0 (التصاق)' : st.e.toFixed(2))}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : st.done ? '↺ أعد' : '▶ ابدأ', 'btn-teal'], ['rec', '📝 سجّل', 'btn-gold', !st.done]])}
      ${U.disp([['p قبل', r.p.toFixed(2), 'kg·m/s'], ['p بعد', s.after ? r.p2.toFixed(2) : '؟', 'kg·m/s', 'hi'], ['KE قبل', r.KE.toFixed(2), 'J'], ['KE بعد', s.after ? r.KE2.toFixed(2) : '؟', 'J'], ['v₁′', s.after ? r.u1.toFixed(2) : '؟', 'm/s'], ['v₂′', s.after ? r.u2.toFixed(2) : '؟', 'm/s']])}</div>
      <div class="lbench"><svg viewBox="0 0 320 206"><rect x="16" y="124" width="288" height="8" rx="3" fill="#adb5bd"/>${[0, 1, 2, 3, 4].map(m => `<text x="${20 + m * sc}" y="146" font-size="9" fill="var(--muted)" text-anchor="middle">${m} m</text>`).join('')}
        ${cart(s.x1, st.m1, '#1c7ed6', 1)}${cart(s.x2, st.m2, '#e8590c', 2)}
        <line x1="160" y1="152" x2="160" y2="200" stroke="var(--ink)"/><text x="4" y="166" font-size="9" fill="var(--muted)">p قبل</text>${bar(156, st.m1 * st.v1, '#1c7ed6')}${bar(168, st.m2 * st.v2, '#e8590c')}
        ${s.after ? `<text x="4" y="192" font-size="9" fill="var(--muted)">p بعد</text>${bar(181, st.m1 * r.u1, '#1c7ed6')}${bar(192, st.m2 * r.u2, '#e8590c')}` : ''}</svg>
        <div class="lread">${st.v1 <= st.v2 ? '⚠ العربة الأولى لن تلحق بالثانية (v₁ ≤ v₂).' : s.after ? `<bdi dir="ltr">${st.m1}×${st.v1} + ${st.m2}×${st.v2} = ${r.p.toFixed(2)} → ${st.m1}×${r.u1.toFixed(2)} + ${st.m2}×${r.u2.toFixed(2)} = ${r.p2.toFixed(2)}</bdi>` : 'ابدأ وراقب لحظة التصادم.'}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { const sc = 280 / 4; loop(root, dt => { if (!st.run) return; st.t += dt; const s = collState(st, st.t), was = root.querySelector('[data-cart="1"]');
      if (was) was.setAttribute('transform', `translate(${20 + s.x1 * sc} 0)`); root.querySelector('[data-cart="2"]')?.setAttribute('transform', `translate(${20 + s.x2 * sc} 0)`);
      if (s.after && !st._shown) { st._shown = true; ctx.refresh(); }
      if (Math.min(s.x1, s.x2) < -0.05 || Math.max(s.x1, s.x2) + CL > 4.05 || st.t > 8) { st.run = false; st.done = s.after; delete st._shown; if (!s.after) ctx.warn('لم يحدث تصادم. اجعل v₁ أكبر من v₂.'); ctx.refresh(); } }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).map(r => [+r['p قبل'], +r['p بعد']]), mx = Math.max(2, ...pts.flat().map(Math.abs));
    plot(cv, [{pts:[[-mx, -mx], [mx, mx]], color:'#c9a227', dash:true, w:1.5}, {pts, color:'#0f9b8e', dots:true, line:false}], {x:[-mx, mx], y:[-mx, mx], xl:'p قبل (kg·m/s)', yl:'p بعد (kg·m/s)'}); },
  act(st, a, ctx) {
    if (setK(st, a)) { st.t = 0; st.run = false; st.done = false; }
    if (a.act === 'go') { if (st.done || st.t > 0 && !st.run && collState(st, st.t).after) { st.t = 0; st.done = false; } if (st.v1 <= st.v2) return ctx.warn('لن يحدث تصادم: يجب أن تكون v₁ أكبر من v₂.'); st.run = !st.run; }
    if (a.act === 'rec') { const r = LE.collide(st.m1, st.v1, st.m2, st.v2, st.e), type = st.e === 1 ? 'مرن' : st.e === 0 ? 'عديم المرونة تمامًا' : 'غير مرن';
      ctx.record({'m₁':st.m1, 'v₁':st.v1, 'm₂':st.m2, 'v₂':st.v2, 'e':st.e, 'v₁′':r.u1.toFixed(2), 'v₂′':r.u2.toFixed(2), 'p قبل':r.p.toFixed(2), 'p بعد':r.p2.toFixed(2), 'KE قبل (J)':r.KE.toFixed(2), 'KE بعد (J)':r.KE2.toFixed(2), 'النوع':type});
      ctx.ok(`الزخم محفوظ (${r.p.toFixed(2)} = ${r.p2.toFixed(2)}). ${r.lost > 1e-6 ? `فُقد ${r.lost.toFixed(2)} J من الطاقة الحركية (${(r.lost / r.KE * 100).toFixed(0)}٪) – تحولت إلى حرارة وصوت وتشوّه.` : 'والطاقة الحركية محفوظة أيضًا: تصادم مرن.'}`); }
  },
  explain:st => { const r = LE.collide(st.m1, st.v1, st.m2, st.v2, st.e); return `لا توجد قوة خارجية محصلة على النظام، فالدفع الذي تؤثر به كل عربة في الأخرى متساوٍ ومتعاكس (نيوتن الثالث) ⇒ p الكلي ثابت = ${r.p.toFixed(2)} kg·m/s. السرعات بعد التصادم من حفظ الزخم ومعادلة الارتداد v₂′ − v₁′ = e(v₁ − v₂): v₁′ = ${r.u1.toFixed(2)} و v₂′ = ${r.u2.toFixed(2)} m/s. الطاقة الحركية ${r.lost > 1e-6 ? `نقصت ${r.lost.toFixed(2)} J` : 'محفوظة'}.`; },
  equations:['p = m v', 'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′', 'e = (v₂′ − v₁′) ÷ (v₁ − v₂)', 'KE = ½ m v²']});

/* 20) انعكاس الضوء وانكساره */
exp({id:'refr', subject:'phys', grade:'12', unit:'البصريات', lesson:'انعكاس الضوء وانكساره', title:'انعكاس الضوء وانكساره والانعكاس الكلي الداخلي', icon:'🌈', minRec:4,
  objectives:['التحقق من قانون الانعكاس.', 'تطبيق قانون سنل لحساب زاوية الانكسار ومعامل الانكسار.', 'إيجاد الزاوية الحرجة وشرط الانعكاس الكلي الداخلي.'],
  concepts:['العمود المقام', 'زاوية السقوط والانكسار', 'معامل الانكسار n', 'قانون سنل', 'الزاوية الحرجة'],
  safety:['لا توجّه شعاع الليزر إلى العين أبدًا.'],
  tools:[['مصدر ضوء (ليزر)', 'اسحب الشعاع الساقط بإصبعك أو استخدم المنزلق.'], ['المنقلة', 'تقيس الزوايا من العمود المقام.'], ['الأوساط', 'هواء، ماء، زيت، زجاج، ألماس.']],
  hints:['الزوايا تقاس من العمود المقام وليس من السطح.', 'n₁ sinθ₁ = n₂ sinθ₂.', 'الانعكاس الكلي يحدث فقط من الوسط الأكبر n إلى الأصغر، عند θ₁ > θc حيث sinθc = n₂ ÷ n₁.'],
  questions:[{q:'عند انتقال الضوء من الهواء إلى الزجاج فإنه:', o:['ينكسر مبتعدًا عن العمود', 'لا ينكسر', 'ينكسر مقتربًا من العمود', 'ينعكس كليًا'], a:2},
    {q:'يحدث الانعكاس الكلي الداخلي عندما ينتقل الضوء:', o:['من الهواء إلى الماء', 'من وسط أكبر معامل انكسار إلى أقل بزاوية أكبر من الحرجة', 'عند أي زاوية', 'من وسط أقل إلى أكبر'], a:1},
    {q:'الزاوية الحرجة للزجاج (n = 1.5) مع الهواء تقريبًا:', o:['30°', '42°', '48.6°', '60°'], a:1}],
  init:() => ({m1:'air', m2:'glass', th:40}),
  view(st) { const n1 = LE.MEDIA[st.m1].n, n2 = LE.MEDIA[st.m2].n, r = LE.snell(n1, n2, st.th), rad = d => d * Math.PI / 180, L = 90;
    const inc = [-L * Math.sin(rad(st.th)), -L * Math.cos(rad(st.th))], refl = [L * Math.sin(rad(st.th)), -L * Math.cos(rad(st.th))], refr = r.tir ? null : [L * Math.sin(rad(r.th2)), L * Math.cos(rad(r.th2))];
    const Rf = r.tir ? 1 : ((n1 - n2) / (n1 + n2)) ** 2 + (st.th > 60 ? (st.th - 60) / 60 : 0), tint = n => `rgba(80,160,255,${Math.min(.5, (n - 1) * .35)})`;
    const arc = (a0, a1, R, up, col) => { const p = a => [R * Math.sin(rad(a)) * (a0 < 0 || a1 < 0 ? 1 : 1), (up ? -1 : 1) * R * Math.cos(rad(a))]; const s = p(a0), e = p(a1); return `<path d="M${s[0]} ${s[1]}A${R} ${R} 0 0 ${up ? (a1 > a0 ? 1 : 0) : (a1 > a0 ? 0 : 1)} ${e[0]} ${e[1]}" fill="none" stroke="${col}" stroke-width="1.2"/>`; };
    return `<div class="lx2"><div>
      ${U.lab('الوسط الأول (الساقط منه)')}${U.seg('m1', Object.entries(LE.MEDIA).map(([k, v]) => [k, `${v.name} ${v.n}`]), st.m1)}
      ${U.lab('الوسط الثاني')}${U.seg('m2', Object.entries(LE.MEDIA).map(([k, v]) => [k, `${v.name} ${v.n}`]), st.m2)}
      ${U.rng('th', 'زاوية السقوط θ₁', st.th, 0, 89, 1, '°')}
      ${U.btns([['rec', '📝 سجّل القياس', 'btn-teal'], ['swap', '⇅ اعكس الوسطين']])}
      ${U.disp([['θ₁', st.th, '°'], ['θ الانعكاس', st.th, '°'], ['θ₂', r.tir ? 'انعكاس كلي' : r.th2.toFixed(1), r.tir ? '' : '°', 'hi'], ['الزاوية الحرجة', r.crit ? r.crit.toFixed(1) : 'لا توجد', r.crit ? '°' : ''], ['v في الوسط 2', (3e8 / n2 / 1e8).toFixed(2), '×10⁸ m/s']])}</div>
      <div class="lbench"><svg viewBox="-110 -105 220 210" data-ray style="touch-action:none;cursor:crosshair"><rect x="-110" y="-105" width="220" height="105" fill="${tint(n1)}"/><rect x="-110" y="0" width="220" height="105" fill="${tint(n2)}"/>
        <line x1="-110" y1="0" x2="110" y2="0" stroke="var(--ink)" stroke-width="1"/><line x1="0" y1="-100" x2="0" y2="100" stroke="var(--muted)" stroke-dasharray="4 3"/>
        <text x="-104" y="-92" font-size="8" fill="var(--ink)">${LE.MEDIA[st.m1].name} n=${n1}</text><text x="-104" y="98" font-size="8" fill="var(--ink)">${LE.MEDIA[st.m2].name} n=${n2}</text>
        <line x1="${inc[0]}" y1="${inc[1]}" x2="0" y2="0" stroke="#f03e3e" stroke-width="2.5"/><circle cx="${inc[0]}" cy="${inc[1]}" r="6" fill="#f03e3e" opacity=".8"/>
        <line x1="0" y1="0" x2="${refl[0]}" y2="${refl[1]}" stroke="#f03e3e" stroke-width="2" opacity="${Math.max(.15, Math.min(1, Rf * 3))}"/>
        ${refr ? `<line x1="0" y1="0" x2="${refr[0]}" y2="${refr[1]}" stroke="#f03e3e" stroke-width="2.5"/>${arc(0, r.th2, 24, false, '#1c7ed6')}<text x="${30 * Math.sin(rad(r.th2 / 2)) + 4}" y="${34 * Math.cos(rad(r.th2 / 2)) + 4}" font-size="8" fill="#1c7ed6">θ₂</text>` : '<text x="20" y="40" font-size="10" fill="#e03131">انعكاس كلي داخلي</text>'}
        ${arc(0, -st.th, 30, true, '#e8590c')}<text x="${-36 * Math.sin(rad(st.th / 2)) - 10}" y="${-36 * Math.cos(rad(st.th / 2))}" font-size="8" fill="#e8590c">θ₁</text></svg>
        <div class="lread"><bdi dir="ltr">n₁ sinθ₁ = ${n1} × sin${st.th}° = ${(n1 * Math.sin(rad(st.th))).toFixed(3)}</bdi><br>${r.tir ? `<bdi dir="ltr">${(n1 * Math.sin(rad(st.th)) / n2).toFixed(3)} > 1</bdi> ⇒ لا يوجد شعاع منكسر` : `<bdi dir="ltr">sinθ₂ = ${(n1 * Math.sin(rad(st.th)) / n2).toFixed(3)} ⇒ θ₂ = ${r.th2.toFixed(1)}°</bdi>`}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let drag = false; const ang = e => { const sv = root.querySelector('[data-ray]'); if (!sv) return; const pt = sv.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(sv.getScreenCTM().inverse());
      if (p.y >= -2) return; st.th = Math.max(0, Math.min(89, Math.round(Math.atan2(Math.abs(p.x), -p.y) * 180 / Math.PI))); ctx.refresh(); };
    root.addEventListener('pointerdown', e => { if (!e.target.closest('[data-ray]')) return; drag = true; e.target.closest('[data-ray]').setPointerCapture(e.pointerId); ang(e); });
    root.addEventListener('pointermove', e => drag && ang(e)); root.addEventListener('pointerup', () => { if (drag) { drag = false; ctx.save(); } }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pair = `${LE.MEDIA[st.m1].name} → ${LE.MEDIA[st.m2].name}`;
    const pts = (rec || []).filter(r => r['الوسطان'] === pair && r['θ₂ (°)'] !== '—').map(r => [+r['sinθ₂'], +r['sinθ₁']]), k = labFitO(pts);
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [1, k]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, 1], y:[0, Math.max(1, k || 0)], xl:'sinθ₂', yl:`sinθ₁${k ? ` — الميل = n₂/n₁ ≈ ${k.toFixed(3)}` : ''}`}); },
  act(st, a, ctx) {
    setK(st, a, ['m1', 'm2']);
    if (a.act === 'swap') [st.m1, st.m2] = [st.m2, st.m1];
    if (a.act === 'rec') { const n1 = LE.MEDIA[st.m1].n, n2 = LE.MEDIA[st.m2].n, r = LE.snell(n1, n2, st.th), s1 = Math.sin(st.th * Math.PI / 180);
      if (st.m1 === st.m2) return ctx.warn('الوسطان متماثلان: لا يحدث انكسار. اختر وسطين مختلفين.');
      ctx.record({'الوسطان':`${LE.MEDIA[st.m1].name} → ${LE.MEDIA[st.m2].name}`, 'θ₁ (°)':st.th, 'θ الانعكاس (°)':st.th, 'θ₂ (°)':r.tir ? '—' : r.th2.toFixed(1), 'sinθ₁':s1.toFixed(3), 'sinθ₂':r.tir ? '—' : Math.sin(r.th2 * Math.PI / 180).toFixed(3), 'sinθ₁ ÷ sinθ₂':r.tir ? 'انعكاس كلي' : (s1 / Math.sin(r.th2 * Math.PI / 180) || 0).toFixed(3)});
      r.tir ? ctx.ok(`انعكاس كلي داخلي لأن θ₁ = ${st.th}° أكبر من الزاوية الحرجة ${r.crit.toFixed(1)}°.`) : st.th > 0 && ctx.ok(`النسبة sinθ₁ ÷ sinθ₂ = ${(s1 / Math.sin(r.th2 * Math.PI / 180)).toFixed(3)} = n₂ ÷ n₁ = ${(n2 / n1).toFixed(3)} ⇒ قانون سنل.`); }
  },
  explain:st => { const n1 = LE.MEDIA[st.m1].n, n2 = LE.MEDIA[st.m2].n, r = LE.snell(n1, n2, st.th); return `زاوية الانعكاس تساوي زاوية السقوط دائمًا. عند الانتقال إلى وسط ${n2 > n1 ? 'أكبر' : n2 < n1 ? 'أصغر' : 'مساوٍ في'} معامل الانكسار تقل سرعة الضوء ${n2 > n1 ? '' : 'أو تزيد '}فينكسر ${n2 > n1 ? 'مقتربًا من' : n2 < n1 ? 'مبتعدًا عن' : 'دون أن ينحرف عن'} العمود (n₁ sinθ₁ = n₂ sinθ₂). ${r.crit ? `الزاوية الحرجة θc = sin⁻¹(${n2}/${n1}) = ${r.crit.toFixed(1)}°؛ فوقها ينعكس الضوء كله – وهذا مبدأ الألياف البصرية وبريق الألماس.` : 'لا توجد زاوية حرجة لأن الضوء ينتقل إلى وسط أكبر معامل انكسار.'}`; },
  equations:['θ(الانعكاس) = θ(السقوط)', 'n₁ sinθ₁ = n₂ sinθ₂', 'n = c ÷ v', 'sinθc = n₂ ÷ n₁']});

/* 21) الموجات الموقوفة على وتر */
exp({id:'wave', subject:'phys', grade:'11', unit:'الموجات', lesson:'الموجات الموقوفة على وتر', title:'الموجات الموقوفة على وتر (تجربة ميلد)', icon:'〰️', minRec:3,
  objectives:['تكوين موجات موقوفة وتحديد العقد والبطون.', 'حساب الطول الموجي وسرعة الموجة.', 'دراسة أثر الشد والكتلة لوحدة الطول في سرعة الموجة.'],
  concepts:['العقدة والبطن', 'الرنين', 'التوافقيات', 'v = f λ', 'v = √(T/μ)'],
  safety:['لا تقترب من الوتر المهتز بعينيك، وثبّت الأثقال جيدًا.'],
  tools:[['هزاز كهربائي', 'تردده من 5 إلى 400 Hz.'], ['وتر وبكرة وأثقال', 'الثقل المعلق يحدد قوة الشد T.'], ['مسطرة مترية', 'طول الوتر المهتز L.']],
  hints:['الرنين يحدث عندما L = n λ/2 ⇒ fₙ = n v ÷ 2L.', 'ابحث عن التردد الأساسي f₁ ثم ضاعفه.', 'ضاعف الشد أربع مرات تتضاعف سرعة الموجة.'],
  questions:[{q:'سرعة الموجة على الوتر تزداد عند:', o:['زيادة الكتلة لوحدة الطول', 'زيادة الشد', 'زيادة التردد', 'نقص الشد'], a:1},
    {q:'المسافة بين عقدتين متتاليتين تساوي:', o:['λ', '2λ', 'λ/2', 'λ/4'], a:2},
    {q:'إذا كان التردد الأساسي 50 Hz فإن التوافقية الثالثة:', o:['100 Hz', '150 Hz', '53 Hz', '16.7 Hz'], a:1}],
  init:() => ({Tn:50, mu:5, L:1.0, f:40}),
  view(st) { const v = LE.waveSpeed(st.Tn, st.mu / 1000), r = LE.stringResponse(st.f, st.Tn, st.mu / 1000, st.L);
    return `<div class="lx2"><div>
      ${U.rng('f', 'تردد الهزاز f', st.f, 5, 400, 0.5, 'Hz', st.f.toFixed(1))}
      ${U.rng('Tn', 'قوة الشد T (الثقل المعلق)', st.Tn, 5, 200, 5, 'N')}
      ${U.rng('mu', 'الكتلة لوحدة الطول μ', st.mu, 1, 20, 0.5, 'g/m', st.mu.toFixed(1))}
      ${U.rng('L', 'طول الوتر L', st.L, 0.5, 2, 0.05, 'm', st.L.toFixed(2))}
      ${U.btns([['rec', '📝 سجّل', 'btn-teal'], ['tune', '🎯 اقفز للتوافقية التالية']])}
      ${U.disp([['v = √(T/μ)', v.toFixed(1), 'm/s'], ['λ = v/f', r.lambda.toFixed(3), 'm'], ['f₁', r.f1.toFixed(1), 'Hz'], ['أقرب توافقية n', r.n], ['السعة', (r.amp * 100).toFixed(0), '%', r.amp > 0.7 ? 'okc hi' : 'hi']])}</div>
      <div class="lbench"><canvas class="lcv wide" data-anim></canvas><div class="lread">${r.amp > 0.7 ? `✔ رنين! عدد البطون ${r.n} و λ = 2L/n = ${(2 * st.L / r.n).toFixed(3)} m` : 'غيّر التردد ببطء حتى تكبر السعة (رنين).'}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root) { const ink = css('--ink') || '#123'; loop(root, (dt, now) => { const cv = root.querySelector('[data-anim]'); if (!cv) return; const {c, W, H, k} = cvFit(cv), r = LE.stringResponse(st.f, st.Tn, st.mu / 1000, st.L);
      const x0 = 40 * k, x1 = W - 40 * k, y0 = H / 2, A = H * 0.32 * r.amp, ph = Math.cos(now / 1000 * 2 * Math.PI * 1.6), n = r.f1 ? st.f / r.f1 : 1;
      c.fillStyle = '#868e96'; c.fillRect(x0 - 26 * k, y0 - 18 * k, 26 * k, 36 * k); c.beginPath(); c.arc(x1 + 8 * k, y0, 10 * k, 0, 7); c.fill();
      c.fillRect(x1 + 14 * k, y0, 3 * k, H * .3); c.fillRect(x1 + 6 * k, y0 + H * .3, 18 * k, 14 * k);
      c.strokeStyle = 'rgba(128,128,128,.35)'; c.setLineDash([3 * k, 3 * k]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.stroke(); c.setLineDash([]);
      [1, -1].forEach(s => { if (r.amp < 0.3) return; c.strokeStyle = 'rgba(15,155,142,.18)'; c.lineWidth = k; c.beginPath(); for (let i = 0; i <= 200; i++) { const x = i / 200; c[i ? 'lineTo' : 'moveTo'](x0 + x * (x1 - x0), y0 + s * A * Math.sin(n * Math.PI * x)); } c.stroke(); });
      c.strokeStyle = '#0f9b8e'; c.lineWidth = 3 * k; c.beginPath(); for (let i = 0; i <= 300; i++) { const x = i / 300; c[i ? 'lineTo' : 'moveTo'](x0 + x * (x1 - x0), y0 + A * ph * Math.sin(n * Math.PI * x) + (r.amp < .3 ? Math.sin(x * 40 + now / 60) * 1.2 * k : 0)); } c.stroke();
      if (r.amp > 0.7) { c.fillStyle = '#e03131'; for (let j = 0; j <= r.n; j++) { c.beginPath(); c.arc(x0 + j / r.n * (x1 - x0), y0, 4 * k, 0, 7); c.fill(); } c.fillStyle = ink; c.font = `${11 * k}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(`${r.n + 1} عقد · ${r.n} بطون`, W / 2, H - 8 * k); }
      c.fillStyle = '#868e96'; c.font = `${10 * k}px Cairo, sans-serif`; c.textAlign = 'right'; c.fillText(`T = ${st.Tn} N`, W - 6 * k, H - 8 * k); }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).filter(r => r['رنين'] === '✔' && +r['T (N)'] === st.Tn && +r['μ (g/m)'] === st.mu && +r['L (m)'] === st.L).map(r => [+r['n'], +r['f (Hz)']]), k = labFitO(pts);
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [8, 8 * k]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, 8], y:[0, Math.max(100, ...pts.map(p => p[1] * 1.2))], xl:'n', yl:`f (Hz)${k ? ` — الميل = v/2L ⇒ v ≈ ${(k * 2 * st.L).toFixed(1)} m/s` : ''}`}); },
  act(st, a, ctx) {
    setK(st, a);
    if (a.act === 'tune') { const r = LE.stringResponse(st.f, st.Tn, st.mu / 1000, st.L), next = Math.min(400, LE.harmonic(r.amp > 0.7 ? r.n + 1 : Math.max(1, r.n), st.Tn, st.mu / 1000, st.L)); st.f = Math.round(next * 2) / 2; }
    if (a.act === 'rec') { const r = LE.stringResponse(st.f, st.Tn, st.mu / 1000, st.L), v = LE.waveSpeed(st.Tn, st.mu / 1000), res = r.amp > 0.7;
      ctx.record({'T (N)':st.Tn, 'μ (g/m)':st.mu, 'L (m)':st.L, 'f (Hz)':st.f, 'n':res ? r.n : '—', 'λ = 2L/n (m)':res ? (2 * st.L / r.n).toFixed(3) : '—', 'v = fλ (m/s)':res ? (st.f * 2 * st.L / r.n).toFixed(1) : '—', 'v = √(T/μ)':v.toFixed(1), 'رنين':res ? '✔' : '✘'});
      res ? ctx.ok(`v = fλ = ${st.f} × ${(2 * st.L / r.n).toFixed(3)} = ${(st.f * 2 * st.L / r.n).toFixed(1)} m/s، و √(T/μ) = ${v.toFixed(1)} m/s.`) : ctx.warn('لست عند الرنين (السعة صغيرة). غيّر التردد أو استخدم زر «اقفز للتوافقية».'); }
  },
  explain:st => { const v = LE.waveSpeed(st.Tn, st.mu / 1000); return `الموجة الصادرة من الهزاز تنعكس عند البكرة فتتداخل مع الموجة الساقطة. عندما يكون طول الوتر عددًا صحيحًا من أنصاف الأطوال الموجية (L = nλ/2) يحدث رنين وتتكون موجة موقوفة بعقد ثابتة. السرعة تعتمد على الوتر فقط: v = √(T/μ) = √(${st.Tn} ÷ ${(st.mu / 1000).toFixed(4)}) = ${v.toFixed(1)} m/s، لذلك fₙ = n × ${(v / 2 / st.L).toFixed(1)} Hz. النموذج يعطي سعة رنين بمعامل جودة محدود بدل سعة لا نهائية.`; },
  equations:['v = √(T ÷ μ)', 'v = f λ', 'L = n λ ÷ 2', 'fₙ = n v ÷ 2L']});

/* 22) الحث الكهرومغناطيسي */
const IND_A = 0.02, IND_Z = 0.15;
const indPeak = st => { let mx = 0; for (let z = -0.06; z <= 0.06; z += 0.0005) mx = Math.max(mx, Math.abs(LE.inducedEMF(st.N, st.md, IND_A, z, st.v))); return mx; };
exp({id:'induct', subject:'phys', grade:'12', unit:'الكهرومغناطيسية', lesson:'الحث الكهرومغناطيسي وقانون فاراداي ولنز', title:'الحث الكهرومغناطيسي: مغناطيس يعبر ملفًا', icon:'🧲', minRec:3,
  objectives:['توليد قوة دافعة كهربائية حثية بحركة مغناطيس.', 'دراسة أثر السرعة وعدد اللفات وشدة المغناطيس.', 'تفسير اتجاه التيار الحثي بقانون لنز.'],
  concepts:['التدفق المغناطيسي Φ', 'قانون فاراداي', 'قانون لنز', 'القوة الدافعة الحثية ε'],
  safety:['المغانط القوية تجذب الأدوات المعدنية بعنف وتتلف البطاقات المغناطيسية.'],
  tools:[['ملف لولبي', 'نصف قطره 2 cm وعدد لفاته من 50 إلى 1000.'], ['مغناطيس قضيبي', 'يعبر الملف بسرعة ثابتة.'], ['جلفانومتر صفري المنتصف', 'تنحرف إبرته يمينًا أو يسارًا حسب اتجاه التيار.'], ['راسم الإشارة', 'يرسم ε مع الزمن (الحركة معروضة ببطء ×0.25).']],
  hints:['ε = −N dΦ/dt: لا يتولد شيء إذا لم يتغير التدفق.', 'ضاعف السرعة: تتضاعف القمة ويقل زمن النبضة للنصف.', 'عند خروج المغناطيس ينعكس اتجاه التيار (لنز).'],
  questions:[{q:'تزداد القوة الدافعة الحثية عند:', o:['إبطاء المغناطيس', 'زيادة سرعة المغناطيس أو عدد اللفات', 'تثبيت المغناطيس داخل الملف', 'إنقاص عدد اللفات'], a:1},
    {q:'عندما يكون المغناطيس ساكنًا داخل الملف فإن ε:', o:['أكبر ما يمكن', 'سالبة دائمًا', 'تساوي صفرًا', 'تساوي N'], a:2},
    {q:'ينعكس اتجاه التيار الحثي عندما:', o:['يدخل المغناطيس ثم يخرج من الملف', 'تزيد اللفات', 'يزيد التيار', 'لا ينعكس أبدًا'], a:0}],
  init:() => ({N:200, v:0.5, md:2, pole:'N', run:false, z:-IND_Z, trace:[], peak:0, done:false, gr:'trace'}),
  view(st) { const sgn = st.pole === 'N' ? 1 : -1, emf = sgn * LE.inducedEMF(st.N, st.md, IND_A, st.z, st.v) * (st.run ? 1 : 0), phi = sgn * LE.dipoleFlux(st.md, IND_A, st.z), pk = indPeak(st);
    return `<div class="lx2"><div>
      ${U.rng('N', 'عدد لفات الملف N', st.N, 50, 1000, 50, 'لفة')}
      ${U.rng('v', 'سرعة المغناطيس v', st.v, 0.1, 2, 0.1, 'm/s', st.v.toFixed(1))}
      ${U.rng('md', 'شدة المغناطيس (العزم)', st.md, 0.5, 5, 0.5, 'A·m²')}
      ${U.lab('القطب الذي يدخل أولًا')}${U.seg('pole', [['N', 'الشمالي N'], ['S', 'الجنوبي S']], st.pole)}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : '▶ حرّك المغناطيس عبر الملف', 'btn-teal'], ['rec', '📝 سجّل', 'btn-gold', !st.done || st.run]])}
      ${U.disp([['Φ (لفة واحدة)', (phi * 1e6).toFixed(2), 'μWb', '', 'phi'], ['ε الآن', (emf * 1000).toFixed(1), 'mV', 'hi', 'emf'], ['ε القصوى (نظريًا)', (pk * 1000).toFixed(1), 'mV']])}</div>
      <div class="lbench"><canvas class="lcv wide" data-anim></canvas></div></div>
      <div style="margin-top:10px">${U.seg('gr', [['trace', 'ε مع الزمن'], ['peaks', 'ε القصوى مقابل v (قياساتك)']], st.gr)}</div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { const ink = css('--ink') || '#123'; let acc = 0;
    loop(root, dt => { const cv = root.querySelector('[data-anim]'); if (!cv) return; const sgn = st.pole === 'N' ? 1 : -1, pk = indPeak(st);
      if (st.run) { const h = dt * 0.25; st.z += st.v * h; acc += h; const e = sgn * LE.inducedEMF(st.N, st.md, IND_A, st.z, st.v); st.peak = Math.max(st.peak, Math.abs(e));
        if (acc >= 0.004 / Math.max(st.v, 0.1) * 0.5) { acc = 0; st.trace.push([+((st.z + IND_Z) / st.v).toFixed(4), +(e * 1000).toFixed(2)]); if (st.trace.length > 600) st.trace.shift(); }
        live(root, 'emf', (e * 1000).toFixed(1)); live(root, 'phi', (sgn * LE.dipoleFlux(st.md, IND_A, st.z) * 1e6).toFixed(2)); this.draw(st, root);
        if (st.z >= IND_Z) { st.run = false; st.done = true; ctx.ok(`عبر المغناطيس الملف. القمة المقيسة ${(st.peak * 1000).toFixed(1)} mV – لاحظ النبضتين المتعاكستين.`); ctx.refresh(); } }
      const {c, W, H, k} = cvFit(cv), sc = (W - 60 * k) / (2 * IND_Z), cx = W / 2, cy = H * 0.42, X = z => cx + z * sc, e = st.run ? sgn * LE.inducedEMF(st.N, st.md, IND_A, st.z, st.v) : 0;
      const turns = Math.max(4, Math.min(24, Math.round(st.N / 40))), cw = 0.06 * sc, ch = 70 * k;
      c.strokeStyle = '#b5651d'; c.lineWidth = 2.5 * k; for (let i = 0; i < turns; i++) { const x = cx - cw / 2 + i / (turns - 1) * cw; c.beginPath(); c.ellipse(x, cy, 6 * k, ch / 2, 0, Math.PI / 2, Math.PI * 1.5); c.stroke(); }
      const mw = 0.08 * sc, mx = X(st.z); c.fillStyle = st.pole === 'N' ? '#e03131' : '#1c7ed6'; c.fillRect(mx, cy - 12 * k, mw / 2, 24 * k); c.fillStyle = st.pole === 'N' ? '#1c7ed6' : '#e03131'; c.fillRect(mx - mw / 2, cy - 12 * k, mw / 2, 24 * k);
      c.fillStyle = '#fff'; c.font = `700 ${12 * k}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(st.pole, mx + mw / 4, cy + 4 * k); c.fillText(st.pole === 'N' ? 'S' : 'N', mx - mw / 4, cy + 4 * k);
      for (let i = 0; i < turns; i++) { const x = cx - cw / 2 + i / (turns - 1) * cw; c.strokeStyle = '#d9480f'; c.beginPath(); c.ellipse(x, cy, 6 * k, ch / 2, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); }
      const gx = cx, gy = H - 34 * k, R = 30 * k, scale = Math.max(pk, 1e-6), ang = Math.max(-1, Math.min(1, e / scale)) * 1.1;
      c.strokeStyle = ink; c.lineWidth = 1.5 * k; c.beginPath(); c.arc(gx, gy, R, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.fillStyle = '#868e96'; c.fillText('0', gx, gy - R - 4 * k);
      c.strokeStyle = '#e03131'; c.lineWidth = 2.5 * k; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + R * Math.sin(ang), gy - R * Math.cos(ang)); c.stroke(); c.fillStyle = ink; c.beginPath(); c.arc(gx, gy, 3 * k, 0, 7); c.fill();
      c.strokeStyle = '#868e96'; c.lineWidth = 1.5 * k; c.beginPath(); c.moveTo(cx - cw / 2, cy + ch / 2); c.lineTo(gx - R, gy); c.moveTo(cx + cw / 2, cy + ch / 2); c.lineTo(gx + R, gy); c.stroke(); }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return;
    if (st.gr === 'peaks') { const pts = (rec || []).filter(r => +r['N'] === st.N && +r['العزم (A·m²)'] === st.md).map(r => [+r['v (m/s)'], +r['ε القصوى (mV)']]), k = labFitO(pts);
      return plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [2, 2 * k]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, 2.1], y:[0, Math.max(50, ...pts.map(p => p[1] * 1.2))], xl:'v (m/s)', yl:'ε القصوى (mV)'}); }
    const T = 2 * IND_Z / st.v, pk = indPeak(st) * 1000; plot(cv, [{pts:[[0, 0], [T, 0]], color:'#adb5bd', w:1}, {pts:st.trace, color:'#7048e8', w:2.5}], {x:[0, T], y:[-pk * 1.2 || -1, pk * 1.2 || 1], xl:'t (s)', yl:'ε (mV)'}); },
  act(st, a, ctx) {
    if (a.k === 'gr') { st.gr = a.v; return; }
    if (setK(st, a, ['pole'])) { st.run = false; st.z = -IND_Z; st.trace = []; st.peak = 0; st.done = false; }
    if (a.act === 'go') { if (st.z >= IND_Z || st.done) { st.z = -IND_Z; st.trace = []; st.peak = 0; st.done = false; } st.run = !st.run; }
    if (a.act === 'rec') { const first = st.trace.find(p => Math.abs(p[1]) > st.peak * 500);
      ctx.record({'N':st.N, 'v (m/s)':st.v, 'العزم (A·m²)':st.md, 'القطب الداخل':st.pole, 'ε القصوى (mV)':(st.peak * 1000).toFixed(1), 'إشارة النبضة الأولى':first ? (first[1] > 0 ? '+' : '−') : '—', 'زمن العبور (s)':(2 * IND_Z / st.v).toFixed(2)});
      const rows = ctx.rows(); if (rows.length >= 2) { const [p, q] = rows.slice(-2); for (const kk of ['N', 'v (m/s)', 'العزم (A·m²)']) if (+p[kk] !== +q[kk] && ['N', 'v (m/s)', 'العزم (A·m²)'].filter(x => +p[x] !== +q[x]).length === 1) ctx.ok(`عند تغيير ${kk} بنسبة ×${(+q[kk] / +p[kk]).toFixed(2)} تغيرت ε القصوى بنسبة ×${(+q['ε القصوى (mV)'] / +p['ε القصوى (mV)']).toFixed(2)} ⇒ علاقة طردية.`); } }
  },
  explain:st => `عند اقتراب المغناطيس يزداد التدفق خلال الملف فتتولد ε = −N·dΦ/dt، ويكون التيار الحثي في اتجاه يولّد مجالًا يعاكس الاقتراب (لنز). في المنتصف يكون التدفق أعظم لكنه لا يتغير لحظيًا فتكون ε = صفرًا، ثم عند الابتعاد يقل التدفق فينعكس اتجاه التيار. القمة تتناسب طرديًا مع N (${st.N}) والسرعة (${st.v} m/s) وشدة المغناطيس. نمذجنا المغناطيس كثنائي قطب على محور الملف: Φ = μ₀m·a² ÷ 2(a² + z²)^{3/2}.`,
  equations:['ε = −N · dΦ/dt', 'Φ = B · A · cosθ', 'ε ∝ N · v']});

})();
