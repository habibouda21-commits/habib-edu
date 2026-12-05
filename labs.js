'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB EDU – Virtual Science Labs · المختبرات الافتراضية
   الحسابات كلها من LabEngine (labengine.js) – هذا الملف للواجهة فقط.
   ========================================================= */
const LE = LabEngine;
Object.assign(I, {flask:sv('<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7.5 15h9"/>')});

/* ---------- البيانات ---------- */
Object.assign(MAP, {
  lab_assignments:{local:'labAssign', from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, expId:r.exp_id, due:r.due || '', points:+r.points || 10, note:r.note || '', at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId, exp_id:x.expId, due:x.due || null, points:x.points, note:x.note || '', created_at:new Date(x.at).toISOString()})},
  lab_runs:{local:'labRuns', from:r => ({id:r.id, studentId:r.student_id, teacherId:r.teacher_id, assignmentId:r.assignment_id || null, expId:r.exp_id, data:r.data || {}, score:+r.score || 0, maxScore:+r.max_score || 10, teacherScore:r.teacher_score == null ? null : +r.teacher_score, hints:r.hints || 0, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, student_id:x.studentId, teacher_id:x.teacherId, assignment_id:x.assignmentId || null, exp_id:x.expId, data:x.data, score:x.score, max_score:x.maxScore, teacher_score:x.teacherScore, hints:x.hints || 0, created_at:new Date(x.at).toISOString()})},
});
PUSH_ORDER.push('lab_assignments', 'lab_runs');
const _loadL = loadDB; loadDB = async function () { await _loadL.apply(this, arguments); DB.labAssign ||= []; DB.labRuns ||= []; };
const _pullL = Cloud.pull;
Cloud.pull = async function () { await _pullL.apply(this, arguments);
  if (!Cloud.uid) { DB.labAssign ||= []; DB.labRuns ||= []; return; }
  for (const t of ['lab_assignments', 'lab_runs']) { const L = MAP[t].local, {data, error} = await Cloud.sb.from(t).select('*').limit(10000);
    DB[L] = error ? [] : data.map(MAP[t].from); Cloud.snap[t] = new Map(DB[L].map(x => [String(x.id), JSON.stringify(MAP[t].to(x))])); } };

/* ---------- أدوات رسم ---------- */
const fx = (x, d = 2) => Number.isFinite(x) ? (+x).toFixed(d) : '—';
function plot(cv, series, o = {}) {   // series: [{pts:[[x,y]], color, line, dots}]
  const c = cv.getContext('2d'), W = cv.width = cv.clientWidth * devicePixelRatio, H = cv.height = cv.clientHeight * devicePixelRatio, k = devicePixelRatio;
  const all = series.flatMap(s => s.pts); c.clearRect(0, 0, W, H);
  let [x0, x1] = o.x || [Math.min(0, ...all.map(p => p[0])), Math.max(1e-9, ...all.map(p => p[0]))], [y0, y1] = o.y || [Math.min(0, ...all.map(p => p[1])), Math.max(1e-9, ...all.map(p => p[1]))];
  if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
  const L = 46 * k, B = 30 * k, X = x => L + (x - x0) / (x1 - x0) * (W - L - 10 * k), Y = y => H - B - (y - y0) / (y1 - y0) * (H - B - 10 * k);
  const css = getComputedStyle(document.body), ink = css.getPropertyValue('--muted') || '#667';
  c.direction = 'ltr'; c.textAlign = 'left'; c.strokeStyle = 'rgba(128,128,128,.25)'; c.fillStyle = ink; c.font = `${11 * k}px Cairo, sans-serif`; c.lineWidth = k;
  for (let i = 0; i <= 5; i++) { const xv = x0 + (x1 - x0) * i / 5, yv = y0 + (y1 - y0) * i / 5;
    c.beginPath(); c.moveTo(X(xv), Y(y0)); c.lineTo(X(xv), Y(y1)); c.stroke(); c.fillText(+xv.toPrecision(3), X(xv) - 8 * k, H - 12 * k);
    c.beginPath(); c.moveTo(X(x0), Y(yv)); c.lineTo(X(x1), Y(yv)); c.stroke(); c.fillText(+yv.toPrecision(3), 4 * k, Y(yv) + 4 * k); }
  if (o.xl) c.fillText(o.xl, W - c.measureText(o.xl).width - 6 * k, H - 1 * k); if (o.yl) c.fillText(o.yl, L + 4 * k, 12 * k);
  for (const s of series) { c.strokeStyle = c.fillStyle = s.color || '#0f9b8e'; c.lineWidth = (s.w || 2) * k;
    if (s.line !== false && s.pts.length > 1) { c.beginPath(); s.pts.forEach((p, i) => i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1]))); c.setLineDash(s.dash ? [6 * k, 4 * k] : []); c.stroke(); c.setLineDash([]); }
    if (s.dots) s.pts.forEach(p => { c.beginPath(); c.arc(X(p[0]), Y(p[1]), 4 * k, 0, 7); c.fill(); }); }
}
const labFit = pts => { const n = pts.length; if (n < 2) return null; const sx = pts.reduce((a, p) => a + p[0], 0), sy = pts.reduce((a, p) => a + p[1], 0), sxx = pts.reduce((a, p) => a + p[0] * p[0], 0), sxy = pts.reduce((a, p) => a + p[0] * p[1], 0);
  const m = (n * sxy - sx * sy) / (n * sxx - sx * sx); return {m, b:(sy - m * sx) / n}; };
const labFitO = pts => pts.length ? pts.reduce((a, p) => a + p[0] * p[1], 0) / pts.reduce((a, p) => a + p[0] * p[0], 0) : null;

/* ---------- سجل التجارب (قابل للتوسعة بالمناهج: country/grade/unit/lesson) ---------- */
const SAFE_VIRTUAL = 'هذه محاكاة تعليمية افتراضية وليست تعليمات للتنفيذ في المنزل. أي تجربة حقيقية تُجرى في مختبر المدرسة تحت إشراف المعلم وبأدوات الوقاية.';
const EXPS = [];
const exp = o => EXPS.push({country:'KW', ...o});

/* 1) تحضير محلول قياسي */
exp({id:'prep', subject:'chem', grade:'10', unit:'المحاليل', lesson:'التركيز المولاري وتحضير المحاليل', title:'تحضير محلول قياسي وحساب المولارية', icon:'⚗️', minRec:2,
  objectives:['حساب كتلة المذاب اللازمة لتحضير محلول بتركيز معلوم.', 'تطبيق العلاقة M = n / V.', 'تقدير نسبة الخطأ بين التركيز المطلوب والفعلي.'],
  concepts:['المول', 'الكتلة المولية', 'التركيز المولاري', 'الدورق الحجمي'],
  safety:['ارتدِ النظارة والقفازات، فبعض المواد كاوية أو مهيجة.', 'لا تلمس المواد الصلبة بيدك؛ استخدم الملعقة.', 'أكمل الحجم حتى علامة الدورق الحجمي ونظرك في مستوى العلامة.'],
  tools:[['الميزان الحساس', 'يقيس الكتلة لأقرب 0.01 g. صفّره قبل الوزن.'], ['الدورق الحجمي', 'يعطي حجمًا دقيقًا عند العلامة (100 أو 250 أو 500 mL).'], ['الكأس والقمع', 'للإذابة ثم النقل إلى الدورق.']],
  hints:['ابدأ بحساب عدد المولات: n = M × V (الحجم باللتر).', 'حوّل المولات إلى كتلة: m = n × الكتلة المولية.', 'مثال: 0.1 M من NaCl في 250 mL ⇒ n = 0.025 mol ⇒ m ≈ 1.46 g.'],
  questions:[{q:'كم جرامًا من NaOH (M = 40 g/mol) يلزم لتحضير 500 mL من محلول 0.2 M؟', o:['2.0 g', '4.0 g', '8.0 g', '0.4 g'], a:1},
    {q:'إذا زادت الكتلة الموزونة عن المطلوب فإن التركيز الفعلي:', o:['يقل', 'لا يتغير', 'يزيد', 'يصبح صفرًا'], a:2},
    {q:'لماذا نستخدم الدورق الحجمي بدل الكأس؟', o:['لأنه أرخص', 'لأن حجمه دقيق عند العلامة', 'لأنه يذيب أسرع', 'لأنه يتحمل الحرارة'], a:1}],
  init:() => ({solute:'NaCl', target:0.1, V:250, mass:0, done:false}),
  view(st) { const S = LE.SOLUTES[st.solute], col = {CuSO4:'40,110,220', KMnO4:'130,30,140'}[st.solute] || '200,220,255', Mreal = st.done ? LE.molarity(LE.moles(st.mass, S.M), st.V / 1000) : 0;
    return `<div class="lx2"><div><label class="fl">المادة المذابة</label><select class="inp" data-k="solute">${Object.entries(LE.SOLUTES).map(([k, v]) => `<option value="${k}" ${k === st.solute ? 'selected' : ''}>${v.name} – ${v.formula} (${v.M} g/mol)</option>`).join('')}</select>
      <div class="lwarn">⚠ ${S.hazard}</div>
      <label class="fl">التركيز المطلوب (M)</label><input class="inp" type="number" step="0.01" min="0.01" max="2" data-k="target" value="${st.target}">
      <label class="fl">الدورق الحجمي</label><div class="seg">${[100, 250, 500].map(v => `<button data-v="V:${v}" class="${st.V === v ? 'on' : ''}">${v} mL</button>`).join('')}</div>
      <label class="fl">الوزن على الميزان</label><div class="seg">${[-1, -0.1, -0.01, 0.01, 0.1, 1].map(d => `<button data-add="${d}">${d > 0 ? '+' : ''}${d} g</button>`).join('')}</div>
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal btn-sm" data-act="dissolve" ${st.mass <= 0 ? 'disabled' : ''}>إذابة وإكمال حتى العلامة</button><button class="btn btn-line btn-sm" data-act="reset">إعادة</button></div></div>
      <div class="lbench"><svg viewBox="0 0 320 230"><rect x="20" y="150" width="130" height="50" rx="8" fill="var(--hover)" stroke="var(--line)"/><rect x="40" y="160" width="90" height="26" rx="4" fill="#102a1f"/><text x="85" y="179" fill="#7CFFB2" font-size="16" text-anchor="middle" font-family="monospace">${st.mass.toFixed(2)} g</text><rect x="35" y="138" width="100" height="10" rx="3" fill="var(--line)"/>
        ${st.mass > 0 && !st.done ? `<ellipse cx="85" cy="133" rx="${Math.min(30, 6 + st.mass * 3)}" ry="${Math.min(8, 2 + st.mass)}" fill="${st.solute === 'CuSO4' ? '#3d8bfd' : st.solute === 'KMnO4' ? '#6f1d78' : '#eee'}" stroke="#999"/>` : ''}
        <path d="M228 40h24v60l40 90a12 12 0 0 1-11 17h-82a12 12 0 0 1-11-17l40-90z" fill="${st.done ? `rgba(${col},${Math.min(.85, .12 + Mreal * (st.solute === 'NaCl' || st.solute === 'C6H12O6' ? .1 : 2))})` : 'none'}" stroke="var(--ink)" stroke-width="2"/><line x1="226" y1="62" x2="254" y2="62" stroke="var(--red)" stroke-width="2"/><text x="240" y="30" font-size="11" text-anchor="middle" fill="var(--muted)">${st.V} mL</text></svg>
      <div class="lread">${st.done ? `<bdi dir="ltr">n = ${fx(st.mass, 2)} ÷ ${S.M} = <b>${fx(LE.moles(st.mass, S.M), 4)} mol</b></bdi><br><bdi dir="ltr">M = n ÷ V = ${fx(LE.moles(st.mass, S.M), 4)} ÷ ${st.V / 1000} = <b>${fx(Mreal, 4)} M</b></bdi>` : 'زِن المادة ثم اضغط «إذابة».'}</div></div></div>`; },
  act(st, a, ctx) {
    if (a.k) { st[a.k] = a.k === 'target' ? Math.max(0.01, Math.min(2, +a.v || 0.1)) : a.v; st.done = false; }
    if (a.v && a.v.startsWith?.('V:')) { st.V = +a.v.slice(2); st.done = false; }
    if (a.add) { st.mass = Math.max(0, Math.round((st.mass + +a.add) * 100) / 100); st.done = false; }
    if (a.act === 'reset') Object.assign(st, this.init(), {solute:st.solute, target:st.target});
    if (a.act === 'dissolve') { const S = LE.SOLUTES[st.solute], need = LE.massFor(st.target, st.V / 1000, S.M), M = LE.molarity(LE.moles(st.mass, S.M), st.V / 1000), err = (M - st.target) / st.target * 100;
      st.done = true; ctx.record({'المادة':S.formula, 'الكتلة (g)':st.mass.toFixed(2), 'الحجم (mL)':st.V, 'n (mol)':LE.moles(st.mass, S.M).toFixed(4), 'M الفعلي':M.toFixed(4), 'M المطلوب':st.target, 'الخطأ %':err.toFixed(1)});
      if (Math.abs(err) > 5) ctx.warn(`التركيز الناتج ${M.toFixed(3)} M بعيد عن المطلوب (${err > 0 ? '+' : ''}${err.toFixed(1)}٪). راجع: n = M × V ثم m = n × ${S.M}.`);
      else ctx.ok(`ممتاز! الخطأ ${err.toFixed(1)}٪ فقط. الكتلة النظرية = ${need.toFixed(2)} g.`); }
  },
  explain:st => { const S = LE.SOLUTES[st.solute]; return `لتحضير ${st.V} mL من ${S.formula} بتركيز ${st.target} M: عدد المولات المطلوبة n = M × V = ${st.target} × ${st.V / 1000} = ${(st.target * st.V / 1000).toFixed(4)} mol، وهذا يعني كتلة m = n × M = ${LE.massFor(st.target, st.V / 1000, S.M).toFixed(2)} g. الدورق الحجمي يضمن أن الحجم النهائي للمحلول (وليس الماء المضاف) هو ${st.V} mL.`; },
  equations:['n = m ÷ M', 'M = n ÷ V(L)', 'm = M × V × الكتلة المولية']});

/* 2) التخفيف */
exp({id:'dil', subject:'chem', grade:'10', unit:'المحاليل', lesson:'تخفيف المحاليل', title:'تخفيف محلول: M₁V₁ = M₂V₂', icon:'🧪', minRec:2,
  objectives:['حساب حجم المحلول المركز اللازم للتخفيف.', 'إدراك أن عدد مولات المذاب ثابت أثناء التخفيف.'], concepts:['المحلول الأم', 'الماصة', 'التخفيف'],
  safety:['استخدم مضخة الماصة ولا تسحب بالفم أبدًا.', 'أضف المحلول المركز إلى الماء وليس العكس عند الأحماض المركزة.'],
  tools:[['الماصة المدرجة', 'تنقل حجمًا دقيقًا من المحلول الأم.'], ['الدورق الحجمي', 'يُكمل فيه الحجم بالماء المقطر حتى العلامة.']],
  hints:['عدد المولات قبل التخفيف = عدد المولات بعده.', 'V₁ = M₂ × V₂ ÷ M₁.', 'مثال: من 1.0 M إلى 0.1 M في 100 mL ⇒ V₁ = 10 mL.'],
  questions:[{q:'لتحضير 250 mL من 0.2 M من محلول 1.0 M نحتاج:', o:['20 mL', '50 mL', '25 mL', '200 mL'], a:1}, {q:'عند تخفيف محلول، أي كمية تبقى ثابتة؟', o:['التركيز', 'الحجم', 'عدد مولات المذاب', 'الكثافة'], a:2}, {q:'لون محلول كبريتات النحاس بعد التخفيف يصبح:', o:['أغمق', 'أفتح', 'بلا تغيير', 'أحمر'], a:1}],
  init:() => ({M1:1.0, target:0.1, V2:100, V1:0, done:false}),
  view(st) { const M2 = st.done ? LE.dilutionM2(st.M1, st.V1, st.V2) : 0, a = m => Math.min(.9, .08 + m * .8);
    return `<div class="lx2"><div><p class="meta">المحلول الأم: كبريتات النحاس CuSO₄ بتركيز <b>${st.M1} M</b></p>
      <label class="fl">التركيز المطلوب M₂ (M)</label><input class="inp" type="number" step="0.01" min="0.01" max="0.9" data-k="target" value="${st.target}">
      <label class="fl">الدورق الحجمي V₂</label><div class="seg">${[50, 100, 250].map(v => `<button data-v="V2:${v}" class="${st.V2 === v ? 'on' : ''}">${v} mL</button>`).join('')}</div>
      <label class="fl">الحجم المسحوب بالماصة V₁: <b>${st.V1.toFixed(1)} mL</b></label><input type="range" min="0" max="${st.V2}" step="0.5" value="${st.V1}" data-k="V1" class="lrange">
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal btn-sm" data-act="mix" ${st.V1 <= 0 ? 'disabled' : ''}>انقل وأكمل بالماء حتى العلامة</button><button class="btn btn-line btn-sm" data-act="reset">إعادة</button></div></div>
      <div class="lbench"><svg viewBox="0 0 320 220"><path d="M40 60h70v120a10 10 0 0 1-10 10H50a10 10 0 0 1-10-10z" fill="rgba(40,110,220,${a(st.M1)})" stroke="var(--ink)" stroke-width="2"/><text x="75" y="210" text-anchor="middle" font-size="12" fill="var(--muted)">${st.M1} M</text>
        <rect x="140" y="20" width="8" height="120" fill="rgba(40,110,220,${st.V1 ? a(st.M1) : 0})" stroke="var(--ink)"/><text x="144" y="155" text-anchor="middle" font-size="11" fill="var(--muted)">${st.V1.toFixed(1)}</text>
        <path d="M228 40h24v60l40 90a12 12 0 0 1-11 17h-82a12 12 0 0 1-11-17l40-90z" fill="${st.done ? `rgba(40,110,220,${a(M2)})` : 'none'}" stroke="var(--ink)" stroke-width="2"/><line x1="226" y1="62" x2="254" y2="62" stroke="var(--red)" stroke-width="2"/></svg>
      <div class="lread">${st.done ? `<bdi dir="ltr">M₂ = M₁V₁ ÷ V₂ = ${st.M1} × ${st.V1} ÷ ${st.V2} = <b>${fx(M2, 4)} M</b></bdi>` : 'اسحب الحجم بالماصة ثم انقله.'}</div></div></div>`; },
  act(st, a, ctx) {
    if (a.k === 'target') { st.target = Math.max(0.01, Math.min(0.9, +a.v || 0.1)); st.done = false; }
    if (a.k === 'V1') { st.V1 = +a.v; st.done = false; }
    if (a.v?.startsWith?.('V2:')) { st.V2 = +a.v.slice(3); st.V1 = Math.min(st.V1, st.V2); st.done = false; }
    if (a.act === 'reset') Object.assign(st, this.init(), {target:st.target});
    if (a.act === 'mix') { const M2 = LE.dilutionM2(st.M1, st.V1, st.V2), err = (M2 - st.target) / st.target * 100, need = LE.dilutionV1(st.M1, st.target, st.V2); st.done = true;
      ctx.record({'M₁':st.M1, 'V₁ (mL)':st.V1, 'V₂ (mL)':st.V2, 'M₂ الناتج':M2.toFixed(4), 'M₂ المطلوب':st.target, 'الخطأ %':err.toFixed(1)});
      Math.abs(err) > 5 ? ctx.warn(`الحجم الصحيح V₁ = ${st.target} × ${st.V2} ÷ ${st.M1}. حاول مرة أخرى.`) : ctx.ok(`صحيح! V₁ النظري = ${need.toFixed(1)} mL.`); }
  },
  explain:st => `عدد مولات CuSO₄ في الماصة = ${st.M1} × ${(st.V1 / 1000).toFixed(4)} = ${(st.M1 * st.V1 / 1000).toFixed(5)} mol، وهي نفسها تتوزع في ${st.V2} mL؛ لذلك يقل التركيز ويفتح اللون (شدة اللون تتناسب تقريبًا مع التركيز – قانون بير-لامبرت).`,
  equations:['M₁V₁ = M₂V₂', 'V₁ = M₂V₂ ÷ M₁']});

/* 3) المعايرة الحمضية القاعدية */
exp({id:'titr', subject:'chem', grade:'11', unit:'الأحماض والقواعد', lesson:'المعايرة', title:'معايرة حمض بقاعدة ومنحنى المعايرة', icon:'💧', minRec:1,
  objectives:['تحديد تركيز حمض مجهول بالمعايرة.', 'رسم منحنى pH وتحديد نقطة التكافؤ.', 'اختيار الدليل المناسب حسب نوع الحمض.'], concepts:['نقطة التكافؤ', 'نقطة النهاية', 'الدليل', 'الحمض الضعيف و Ka'],
  safety:['هيدروكسيد الصوديوم كاوٍ: النظارة إلزامية.', 'املأ السحاحة تحت مستوى العين وباستخدام قمع.', 'اغسل أي رذاذ على الجلد بالماء فورًا.'],
  tools:[['السحاحة', 'تضيف القاعدة بدقة 0.05 mL (قطرة).'], ['الماصة', 'تنقل 25.0 mL من الحمض إلى الدورق المخروطي.'], ['مقياس pH', 'يقرأ الرقم الهيدروجيني لحظيًا.'], ['الدليل', 'يتغير لونه في مدى pH معيّن.']],
  hints:['أضف القاعدة بسرعة في البداية ثم قطرة قطرة عندما يبدأ اللون يتغير.', 'عند التكافؤ: عدد مولات الحمض = عدد مولات القاعدة ⇒ Cₐ = C_b·V_b ÷ Vₐ.', 'للحمض الضعيف تكون نقطة التكافؤ فوق 7؛ لذلك الفينولفثالين أنسب من الميثيل البرتقالي.'],
  questions:[{q:'عند منتصف المعايرة لحمض ضعيف بقاعدة قوية يكون:', o:['pH = 7', 'pH = pKa', 'pH = 14', '[H⁺] = 0'], a:1}, {q:'أنسب دليل لمعايرة CH₃COOH مع NaOH:', o:['الميثيل البرتقالي', 'الفينولفثالين', 'لا يحتاج دليلًا', 'أزرق البروموثيمول فقط'], a:1}, {q:'إذا استهلك 25 mL من حمض 20.0 mL من NaOH 0.1 M فإن تركيز الحمض:', o:['0.125 M', '0.08 M', '0.1 M', '0.05 M'], a:1}],
  init:() => ({acid:'HCl', Ca:+(0.06 + Math.random() * 0.08).toFixed(3), Va:25, Cb:0.1, Vb:0, ind:'phenolphthalein', pts:[[0, null]], end:null}),
  view(st) { const p = LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, st.Vb), I = LE.INDICATORS[st.ind], m = LE.indicatorMix(st.ind, p), A = LE.ACIDS[st.acid];
    const col = st.ind === 'phenolphthalein' ? `rgba(232,62,140,${m * .75})` : m < .5 ? I.c1 : I.c2;
    return `<div class="lx2"><div><label class="fl">الحمض في الدورق (25.0 mL – تركيزه مجهول)</label><select class="inp" data-k="acid" ${st.Vb ? 'disabled' : ''}>${Object.entries(LE.ACIDS).map(([k, v]) => `<option value="${k}" ${k === st.acid ? 'selected' : ''}>${v.name} ${v.formula}${v.strong ? ' (قوي)' : ` (ضعيف، Ka=${v.Ka})`}</option>`).join('')}</select>
      <label class="fl">الدليل</label><select class="inp" data-k="ind" ${st.Vb ? 'disabled' : ''}>${Object.entries(LE.INDICATORS).map(([k, v]) => `<option value="${k}" ${k === st.ind ? 'selected' : ''}>${v.name} (${v.from}–${v.to})</option>`).join('')}</select>
      <p class="meta">في السحاحة: NaOH بتركيز ${st.Cb} M</p>
      <div class="seg">${[[5, '+5 mL'], [1, '+1 mL'], [0.1, '+0.1 mL'], [0.05, 'قطرة']].map(([v, l]) => `<button data-add="${v}">${l}</button>`).join('')}</div>
      <div class="cta" style="margin-top:10px"><button class="btn btn-gold btn-sm" data-act="end" ${!st.Vb ? 'disabled' : ''}>سجّل نقطة النهاية</button><button class="btn btn-line btn-sm" data-act="reset">معايرة جديدة</button></div>
      ${st.end ? `<div class="lread">قرأت نقطة النهاية عند <b>${st.end.toFixed(2)} mL</b><br><bdi dir="ltr">Cₐ = C_b × V_b ÷ Vₐ = ${st.Cb} × ${st.end.toFixed(2)} ÷ ${st.Va} = <b>${(st.Cb * st.end / st.Va).toFixed(4)} M</b></bdi></div>` : ''}</div>
      <div class="lbench"><svg viewBox="0 0 320 250"><rect x="148" y="6" width="22" height="130" fill="rgba(200,220,255,.35)" stroke="var(--ink)"/><rect x="148" y="${6 + Math.min(130, st.Vb / 50 * 130)}" width="22" height="${130 - Math.min(130, st.Vb / 50 * 130)}" fill="rgba(200,220,255,.8)"/>
        ${[0, 10, 20, 30, 40, 50].map(v => `<line x1="148" x2="156" y1="${6 + v / 50 * 130}" y2="${6 + v / 50 * 130}" stroke="var(--ink)"/><text x="176" y="${10 + v / 50 * 130}" font-size="9" fill="var(--muted)">${v}</text>`).join('')}<path d="M156 136h6v20h-6z" fill="var(--ink)"/>
        <path d="M140 165h38v20l45 50a8 8 0 0 1-6 13H99a8 8 0 0 1-6-13l47-50z" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${Math.max(96, 124 - Math.min(40, (st.Va + st.Vb) * .45))} ${Math.max(200, 236 - (st.Va + st.Vb) * .45)}H${Math.min(222, 194 + Math.min(40, (st.Va + st.Vb) * .45))}l7 8a6 6 0 0 1-5 10H99a6 6 0 0 1-5-10z" fill="rgba(170,210,255,.45)"/><path d="M${Math.max(96, 124 - Math.min(40, (st.Va + st.Vb) * .45))} ${Math.max(200, 236 - (st.Va + st.Vb) * .45)}H${Math.min(222, 194 + Math.min(40, (st.Va + st.Vb) * .45))}l7 8a6 6 0 0 1-5 10H99a6 6 0 0 1-5-10z" fill="${col}"/><rect x="230" y="160" width="80" height="44" rx="6" fill="#102a1f"/><text x="270" y="179" text-anchor="middle" fill="#7CFFB2" font-size="11">pH</text><text x="270" y="198" text-anchor="middle" fill="#7CFFB2" font-size="16" font-family="monospace">${p.toFixed(2)}</text></svg>
      <div class="lread">V(NaOH) = <b>${st.Vb.toFixed(2)} mL</b></div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root, done) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = st.pts.filter(p => p[1] != null), s = [{pts, color:'#0f9b8e', dots:true, line:true}];
    if (done) { const Veq = LE.equivalenceVolume(st.Ca, st.Va, st.Cb); s.push({pts:LE.titrationCurve(st.acid, st.Ca, st.Va, st.Cb, Math.max(Veq * 2, 10), 0.1), color:'#c9a227', line:true, w:1.5, dash:true}); }
    plot(cv, s, {x:[0, Math.max(10, ...st.pts.map(p => p[0]), done ? LE.equivalenceVolume(st.Ca, st.Va, st.Cb) * 2 : 0)], y:[0, 14], xl:'V(NaOH) mL', yl:'pH'}); },
  act(st, a, ctx) {
    if (a.k === 'acid' || a.k === 'ind') { st[a.k] = a.v; st.pts = [[0, LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, 0)]];
      if (a.k === 'ind' && a.v === 'methylOrange' && !LE.ACIDS[st.acid].strong) ctx.warn('انتبه: الميثيل البرتقالي يتغير عند pH 3.1–4.4، بينما نقطة تكافؤ الحمض الضعيف فوق 7. هل هو الدليل المناسب؟'); }
    if (a.add) { if (!st.pts[0][1]) st.pts[0] = [0, LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, 0)]; st.Vb = Math.min(50, +(st.Vb + +a.add).toFixed(2)); st.pts.push([st.Vb, LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, st.Vb)]);
      const Veq = LE.equivalenceVolume(st.Ca, st.Va, st.Cb); if (st.Vb > Veq + 1.5 && !st.over) { st.over = true; ctx.warn('تجاوزت نقطة التكافؤ بكثير (pH ارتفع بشدة). في المعايرة الحقيقية تُعاد التجربة؛ اقترب بالقطرات المرة القادمة.'); } }
    if (a.act === 'reset') Object.assign(st, this.init(), {acid:st.acid, ind:st.ind});
    if (a.act === 'end') { st.end = st.Vb; const Veq = LE.equivalenceVolume(st.Ca, st.Va, st.Cb), Cm = st.Cb * st.Vb / st.Va, err = (Cm - st.Ca) / st.Ca * 100;
      ctx.record({'الحمض':LE.ACIDS[st.acid].formula, 'الدليل':LE.INDICATORS[st.ind].name, 'V(NaOH) mL':st.Vb.toFixed(2), 'Cₐ المحسوب (M)':Cm.toFixed(4), 'Cₐ الحقيقي (M)':st.Ca.toFixed(4), 'V التكافؤ النظري':Veq.toFixed(2), 'الخطأ %':err.toFixed(1)});
      st.reveal = true; Math.abs(err) <= 2 ? ctx.ok(`نقطة نهاية دقيقة! التكافؤ النظري عند ${Veq.toFixed(2)} mL.`) : ctx.warn(`الفرق ${err.toFixed(1)}٪. التكافؤ النظري عند ${Veq.toFixed(2)} mL – قارن منحناك بالمنحنى النظري (المنقّط).`); }
  },
  explain:st => { const A = LE.ACIDS[st.acid], p = LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, st.Vb);
    return `pH الحالي ${p.toFixed(2)}. ${A.strong ? `${A.formula} حمض قوي يتأين كليًا، فقبل التكافؤ يحدد الحمض المتبقي pH، وعند التكافؤ يكون المحلول ملح متعادل (pH = 7)، ثم يحدده الـOH⁻ الزائد.` : `${A.formula} حمض ضعيف (Ka = ${A.Ka})؛ قبل التكافؤ يتكون محلول منظم من ${A.formula}/${A.anion}، وعند منتصف المعايرة pH = pKa = ${(-Math.log10(A.Ka)).toFixed(2)}، وعند التكافؤ يتحلل الأيون ${A.anion} فيكون المحلول قاعديًا (pH > 7).`} الحساب يحل معادلة توازن الشحنات بدقة بافتراض محلول مثالي عند 25°C.`; },
  equations:['nₐ = n_b ⇒ CₐVₐ = C_bV_b', 'pH = −log[H⁺]', 'Ka = [H⁺][A⁻] ÷ [HA]', 'Kw = [H⁺][OH⁻] = 1.0×10⁻¹⁴']});

/* 4) الخلية الجلفانية */
exp({id:'cell', subject:'chem', grade:'12', unit:'الكيمياء الكهربائية', lesson:'الخلايا الجلفانية وجهود الاختزال', title:'الخلية الجلفانية ومعادلة نرنست', icon:'🔋', minRec:2,
  objectives:['تحديد المصعد والمهبط من جهود الاختزال القياسية.', 'حساب E°cell وكتابة المعادلة الموزونة.', 'تفسير أثر التركيز على جهد الخلية (نرنست).'], concepts:['الأكسدة والاختزال', 'القنطرة الملحية', 'جهد الاختزال القياسي', 'ΔG = −nFE'],
  safety:['أملاح النحاس والفضة سامة إذا ابتُلعت.', 'لا تلمس الأقطاب والمحاليل بيد مكشوفة.'],
  tools:[['الأقطاب الفلزية', 'شرائح من الفلزات تُغمس في محاليل أيوناتها.'], ['القنطرة الملحية', 'تُكمل الدائرة وتحافظ على تعادل الشحنات.'], ['الفولتميتر', 'يقيس فرق الجهد بين نصفي الخلية.']],
  hints:['الفلز ذو جهد الاختزال الأقل يتأكسد (المصعد).', 'E°cell = E°(المهبط) − E°(المصعد).', 'زيادة تركيز أيونات المهبط أو تقليل أيونات المصعد تزيد الجهد (Q يصغر).'],
  questions:[{q:'في خلية دانيال (Zn|Cu) يكون المصعد:', o:['النحاس', 'الخارصين', 'القنطرة الملحية', 'الفولتميتر'], a:1}, {q:'E° لخلية Zn|Cu يساوي:', o:['0.42 V', '1.10 V', '−1.10 V', '0.34 V'], a:1}, {q:'تتحرك الإلكترونات في السلك الخارجي من:', o:['المهبط إلى المصعد', 'المصعد إلى المهبط', 'القنطرة إلى المصعد', 'لا تتحرك'], a:1}],
  init:() => ({m1:'Zn', c1:1, m2:'Cu', c2:1}),
  view(st) { const r = LE.galvanic(st.m1, st.c1, st.m2, st.c2), E = LE.ELECTRODES, opts = s => Object.entries(E).map(([k, v]) => `<option value="${k}" ${k === s ? 'selected' : ''}>${v.name} ${k} (E° = ${v.E0} V)</option>`).join('');
    const left = r ? r.anode === st.m1 : true;
    return `<div class="lx2"><div><label class="fl">نصف الخلية الأول</label><select class="inp" data-k="m1">${opts(st.m1)}</select><label class="fl">[${E[st.m1].ion}] = ${st.c1} M</label><input type="range" class="lrange" min="-3" max="0.3" step="0.1" value="${Math.log10(st.c1)}" data-k="c1">
      <label class="fl">نصف الخلية الثاني</label><select class="inp" data-k="m2">${opts(st.m2)}</select><label class="fl">[${E[st.m2].ion}] = ${st.c2} M</label><input type="range" class="lrange" min="-3" max="0.3" step="0.1" value="${Math.log10(st.c2)}" data-k="c2">
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal btn-sm" data-act="rec" ${r ? '' : 'disabled'}>سجّل القراءة</button></div></div>
      <div class="lbench"><svg viewBox="0 0 320 220"><rect x="120" y="14" width="80" height="34" rx="6" fill="#102a1f"/><text x="160" y="37" text-anchor="middle" fill="#7CFFB2" font-size="16" font-family="monospace">${r ? r.E.toFixed(3) : '0.000'} V</text>
        <path d="M60 140V30h60M260 140V30h-60" fill="none" stroke="var(--ink)" stroke-width="2"/>${r ? `<g class="eflow ${left ? 'ltr' : 'rtl'}"><circle r="4" fill="#fab005"><animateMotion dur="1.6s" repeatCount="indefinite" path="${left ? 'M60 120 V30 H260 V120' : 'M260 120 V30 H60 V120'}"/></circle><circle r="4" fill="#fab005"><animateMotion dur="1.6s" begin=".8s" repeatCount="indefinite" path="${left ? 'M60 120 V30 H260 V120' : 'M260 120 V30 H60 V120'}"/></circle></g>` : ''}
        <path d="M20 110h80v90H20zM220 110h80v90h-80z" fill="rgba(80,150,255,.18)" stroke="var(--ink)"/><rect x="54" y="95" width="12" height="90" fill="#8d99ae"/><rect x="254" y="95" width="12" height="90" fill="${st.m2 === 'Cu' ? '#c87533' : st.m2 === 'Ag' ? '#ced4da' : '#8d99ae'}"/>
        <path d="M90 125v-20h140v20" fill="none" stroke="#e9c46a" stroke-width="10"/><text x="160" y="100" text-anchor="middle" font-size="10" fill="var(--muted)">قنطرة ملحية KNO₃</text>
        <text x="60" y="214" text-anchor="middle" font-size="11" fill="var(--ink)">${st.m1} | ${E[st.m1].ion}${r ? (r.anode === st.m1 ? ' (−) مصعد' : ' (+) مهبط') : ''}</text><text x="260" y="214" text-anchor="middle" font-size="11" fill="var(--ink)">${st.m2} | ${E[st.m2].ion}${r ? (r.anode === st.m2 ? ' (−) مصعد' : ' (+) مهبط') : ''}</text></svg>
      ${r ? `<div class="lread">المصعد (أكسدة): <bdi dir="ltr">${r.anodeHalf}</bdi><br>المهبط (اختزال): <bdi dir="ltr">${r.cathodeHalf}</bdi><br>المعادلة الكلية: <b dir="ltr">${r.equation}</b><br><bdi dir="ltr">E° = ${E[r.cathode].E0} − (${E[r.anode].E0}) = <b>${r.E0.toFixed(2)} V</b> · n = ${r.n} · Q = ${r.Q}</bdi><br><bdi dir="ltr">E = E° − (0.0592/${r.n}) log Q = <b>${r.E.toFixed(3)} V</b> · ΔG = −nFE = <b>${r.dG} kJ</b></bdi></div>` : '<div class="lread">اختر فلزين مختلفين.</div>'}</div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const r = LE.galvanic(st.m1, st.c1, st.m2, st.c2); if (!r) return;
    const pts = []; for (let lq = -4; lq <= 4.01; lq += 0.25) pts.push([lq, r.E0 - 0.0592 / r.n * lq]);
    plot(cv, [{pts, color:'#c9a227', w:1.5}, {pts:[[Math.log10(r.Q), r.E]], color:'#0f9b8e', dots:true, line:false}], {x:[-4, 4], xl:'log Q', yl:'E (V)'}); },
  act(st, a, ctx) {
    if (a.k === 'm1' || a.k === 'm2') { st[a.k] = a.v; if (st.m1 === st.m2) ctx.warn('نصفا خلية من الفلز نفسه بالتركيز نفسه لا يعطيان فرق جهد (E° = 0). اختر فلزين مختلفين.'); }
    if (a.k === 'c1' || a.k === 'c2') st[a.k] = +(10 ** +a.v).toPrecision(2);
    if (a.act === 'rec') { const r = LE.galvanic(st.m1, st.c1, st.m2, st.c2); ctx.record({'الخلية':`${r.anode}|${LE.ELECTRODES[r.anode].ion}||${LE.ELECTRODES[r.cathode].ion}|${r.cathode}`, 'تركيز المصعد':r.anode === st.m1 ? st.c1 : st.c2, 'تركيز المهبط':r.cathode === st.m1 ? st.c1 : st.c2, 'E° (V)':r.E0.toFixed(2), 'E (V)':r.E.toFixed(3), 'ΔG (kJ)':r.dG}); }
  },
  explain:st => { const r = LE.galvanic(st.m1, st.c1, st.m2, st.c2); if (!r) return 'الخلية تحتاج فلزين مختلفين.'; return `${LE.ELECTRODES[r.anode].name} أقل في جهد الاختزال (${LE.ELECTRODES[r.anode].E0} V) فيتأكسد ويفقد إلكترونات تنتقل عبر السلك إلى ${LE.ELECTRODES[r.cathode].name} حيث تختزل أيوناته. Q = ${r.Q}؛ ${r.Q < 1 ? 'Q أقل من 1 لذلك الجهد أكبر من E°.' : r.Q > 1 ? 'Q أكبر من 1 لذلك الجهد أقل من E°.' : 'Q = 1 لذلك E = E°.'} ΔG سالبة ⇒ التفاعل تلقائي. الحساب عند 25°C بافتراض تركيزات مثالية.`; },
  equations:['E°cell = E°cathode − E°anode', 'E = E° − (0.0592 ÷ n) log Q', 'ΔG = −nFE']});

/* 5) قانون أوم والدوائر */
exp({id:'ohm', subject:'phys', grade:'11', unit:'الكهرباء', lesson:'قانون أوم والتوصيل على التوالي والتوازي', title:'قانون أوم والدوائر الكهربائية', icon:'💡', minRec:3,
  objectives:['التحقق من قانون أوم V = IR.', 'حساب المقاومة المكافئة على التوالي والتوازي.', 'استنتاج المقاومة من ميل منحنى V–I.'], concepts:['فرق الجهد', 'شدة التيار', 'المقاومة', 'المقاومة المكافئة'],
  safety:['لا تلمس أطراف البطارية والأسلاك العارية.', 'يوصل الأميتر على التوالي والفولتميتر على التوازي.'],
  tools:[['البطارية', 'مصدر جهد يمكن تغييره من 1.5 إلى 24 V.'], ['المقاومات', 'قيمها قابلة للتغيير من 1 إلى 100 Ω.'], ['الأميتر', 'يقيس التيار (A) – يوصل على التوالي.'], ['الفولتميتر', 'يقيس فرق الجهد (V) – يوصل على التوازي.']],
  hints:['غيّر جهد البطارية وسجّل التيار في كل مرة.', 'ارسم V مقابل I؛ الميل يساوي المقاومة المكافئة.', 'في التوازي: 1/R = 1/R₁ + 1/R₂، والمكافئة أصغر من أصغر مقاومة.'],
  questions:[{q:'مقاومتان 6 Ω و 3 Ω على التوازي، المقاومة المكافئة:', o:['9 Ω', '2 Ω', '4.5 Ω', '0.5 Ω'], a:1}, {q:'في التوصيل على التوالي يكون ثابتًا في كل المقاومات:', o:['الجهد', 'التيار', 'القدرة', 'لا شيء'], a:1}, {q:'إذا تضاعف الجهد على مقاومة ثابتة فإن التيار:', o:['يتضاعف', 'يقل للنصف', 'لا يتغير', 'يصبح أربعة أضعاف'], a:0}],
  init:() => ({V:6, mode:'series', rs:[4, 8]}),
  view(st) { const c = LE.circuit(st.V, st.rs, st.mode), dur = Math.max(0.4, Math.min(6, 2 / c.I)).toFixed(2);
    const path = st.mode === 'series' ? 'M40 60 H280 V180 H40 Z' : 'M40 60 H280 V180 H40 Z';
    return `<div class="lx2"><div><label class="fl">التوصيل</label><div class="seg"><button data-v="mode:series" class="${st.mode === 'series' ? 'on' : ''}">توالي</button><button data-v="mode:parallel" class="${st.mode === 'parallel' ? 'on' : ''}">توازي</button></div>
      <label class="fl">جهد البطارية: <b>${st.V} V</b></label><input type="range" class="lrange" min="1.5" max="24" step="0.5" value="${st.V}" data-k="V">
      ${st.rs.map((r, i) => `<label class="fl">R${i + 1} = <b>${r} Ω</b></label><input type="range" class="lrange" min="1" max="100" step="1" value="${r}" data-k="r${i}">`).join('')}
      <div class="cta" style="margin-top:8px">${st.rs.length < 3 ? '<button class="btn btn-line btn-sm" data-act="add">+ مقاومة</button>' : ''}${st.rs.length > 1 ? '<button class="btn btn-line btn-sm" data-act="rm">− مقاومة</button>' : ''}<button class="btn btn-teal btn-sm" data-act="rec">سجّل القراءة</button></div></div>
      <div class="lbench"><svg viewBox="0 0 320 240"><path d="${path}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
        <rect x="30" y="100" width="20" height="40" fill="var(--card)"/><line x1="26" y1="112" x2="54" y2="112" stroke="var(--ink)" stroke-width="3"/><line x1="32" y1="126" x2="48" y2="126" stroke="var(--ink)" stroke-width="3"/><text x="62" y="124" font-size="11" fill="var(--muted)">${st.V} V</text>
        ${st.mode === 'series' ? st.rs.map((r, i) => { const x = 90 + i * 70; return `<rect x="${x}" y="50" width="44" height="20" rx="3" fill="#ffd8a8" stroke="var(--ink)"/><text x="${x + 22}" y="64" text-anchor="middle" font-size="10">${r}Ω</text><text x="${x + 22}" y="88" text-anchor="middle" font-size="9" fill="var(--muted)">${fx(c.branches[i].V)}V</text>`; }).join('')
          : `${st.rs.map((r, i) => { const y = 70 + i * 40; return `<path d="M130 60 V${y + 10} H150 M194 ${y + 10} H214 V60" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="150" y="${y}" width="44" height="20" rx="3" fill="#ffd8a8" stroke="var(--ink)"/><text x="172" y="${y + 14}" text-anchor="middle" font-size="10">${r}Ω</text><text x="236" y="${y + 14}" font-size="9" fill="var(--muted)">${fx(c.branches[i].I)} A</text>`; }).join('')}<rect x="128" y="56" width="90" height="8" fill="var(--card)"/>`}
        <circle cx="280" cy="120" r="18" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="280" y="125" text-anchor="middle" font-size="13" font-weight="bold">A</text>
        ${[0, 1, 2, 3].map(j => `<circle r="3.5" fill="#fab005"><animateMotion dur="${dur}s" begin="${(j * dur / 4).toFixed(2)}s" repeatCount="indefinite" path="M50 60 H280 V180 H40 V60 Z"/></circle>`).join('')}</svg>
      <div class="lmeters"><div class="meter"><span>الأميتر</span><b>${fx(c.I, 3)} A</b></div><div class="meter"><span>الفولتميتر (على البطارية)</span><b>${fx(c.Vt, 2)} V</b></div><div class="meter"><span>R المكافئة</span><b>${fx(c.Req, 2)} Ω</b></div><div class="meter"><span>القدرة</span><b>${fx(c.P, 2)} W</b></div></div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root, done, runRec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (runRec || []).map(r => [+r['I (A)'], +r['V (V)']]).filter(p => p.every(Number.isFinite)), k = labFitO(pts), mx = Math.max(0.5, ...pts.map(p => p[0]));
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [mx, k * mx]], color:'#c9a227', w:1.5, dash:true}] : [])], {x:[0, mx * 1.1], y:[0, Math.max(5, ...pts.map(p => p[1])) * 1.1], xl:'I (A)', yl:'V (V)'}); },
  act(st, a, ctx) {
    if (a.k === 'V') st.V = +a.v; if (a.k?.startsWith('r')) st.rs[+a.k.slice(1)] = +a.v;
    if (a.v?.startsWith?.('mode:')) st.mode = a.v.slice(5);
    if (a.act === 'add') st.rs.push(10); if (a.act === 'rm') st.rs.pop();
    if (a.act === 'rec') { const c = LE.circuit(st.V, st.rs, st.mode); ctx.record({'التوصيل':st.mode === 'series' ? 'توالي' : 'توازي', 'المقاومات (Ω)':st.rs.join(' ، '), 'V (V)':c.Vt.toFixed(2), 'I (A)':c.I.toFixed(4), 'R المكافئة (Ω)':c.Req.toFixed(2)});
      const rows = ctx.rows(), same = rows.filter(r => r['المقاومات (Ω)'] === st.rs.join(' ، ') && r['التوصيل'] === (st.mode === 'series' ? 'توالي' : 'توازي'));
      if (same.length >= 3) { const k = labFitO(same.map(r => [+r['I (A)'], +r['V (V)']])); ctx.ok(`ميل V–I من قراءاتك = ${k.toFixed(2)} Ω، والمقاومة المكافئة المحسوبة = ${c.Req.toFixed(2)} Ω.`); } }
  },
  explain:st => { const c = LE.circuit(st.V, st.rs, st.mode); return st.mode === 'series' ? `على التوالي يمر التيار نفسه (${fx(c.I, 3)} A) في كل المقاومات ويتوزع الجهد بنسبة المقاومات، والمكافئة = ${st.rs.join(' + ')} = ${fx(c.Req)} Ω.` : `على التوازي يكون الجهد نفسه (${fx(c.Vt)} V) على كل فرع ويتوزع التيار عكسيًا مع المقاومة؛ 1/R = ${st.rs.map(r => '1/' + r).join(' + ')} ⇒ R = ${fx(c.Req)} Ω. الأسلاك والبطارية مثالية في هذا النموذج.`; },
  equations:['V = I × R', 'R(توالي) = R₁ + R₂ + …', '1/R(توازي) = 1/R₁ + 1/R₂ + …', 'P = V × I']});

/* 6) البندول البسيط */
exp({id:'pend', subject:'phys', grade:'10', unit:'الحركة الدورية', lesson:'البندول البسيط', title:'البندول البسيط وقياس تسارع الجاذبية', icon:'⏱️', minRec:3,
  objectives:['قياس الزمن الدوري للبندول بالمؤقت.', 'إثبات أن T لا يعتمد على الكتلة ويتناسب مع √L.', 'حساب g من ميل منحنى T² مقابل L.'], concepts:['الزمن الدوري', 'السعة', 'تسارع الجاذبية', 'الحركة التوافقية'],
  safety:['ثبّت الحامل جيدًا وابتعد عن مسار الثقل.'],
  tools:[['الثقل والخيط', 'اسحب الثقل بالفأرة أو اللمس لتحديد زاوية البدء.'], ['ساعة الإيقاف', 'ابدأ وأوقف يدويًا وأنت تعد 10 اهتزازات – مثل المختبر الحقيقي.'], ['المسطرة', 'تحدد طول الخيط حتى مركز الثقل.']],
  hints:['قِس زمن 10 اهتزازات ثم اقسم على 10 لتقليل خطأ رد الفعل.', 'استخدم زاوية صغيرة (أقل من 15°) لتطبيق T = 2π√(L/g).', 'غيّر L وسجّل؛ ميل T² مقابل L = 4π²/g.'],
  questions:[{q:'إذا ضاعفنا كتلة الثقل فإن الزمن الدوري:', o:['يتضاعف', 'لا يتغير', 'يقل للنصف', 'يزيد √2 مرة'], a:1}, {q:'لزيادة الزمن الدوري إلى الضعف نجعل الطول:', o:['ضعفين', 'أربعة أضعاف', 'نصفه', 'لا يتغير'], a:1}, {q:'ميل منحنى T² مقابل L يساوي:', o:['g', '2π/g', '4π²/g', 'g/4π²'], a:2}],
  init:() => ({L:1, th0:10, g:9.81, run:false, sw:null, swT:0}),
  view(st) { const T0 = LE.pendulumT0(st.L, st.g);
    return `<div class="lx2"><div><label class="fl">طول الخيط L: <b>${st.L.toFixed(2)} m</b></label><input type="range" class="lrange" min="0.2" max="2" step="0.05" value="${st.L}" data-k="L">
      <label class="fl">زاوية البدء: <b>${st.th0}°</b> <span class="meta">(أو اسحب الثقل)</span></label><input type="range" class="lrange" min="2" max="80" step="1" value="${st.th0}" data-k="th0">
      <label class="fl">الكوكب</label><div class="seg">${[[9.81, 'الأرض'], [1.62, 'القمر'], [3.71, 'المريخ']].map(([g, n]) => `<button data-v="g:${g}" class="${st.g === g ? 'on' : ''}">${n}</button>`).join('')}</div>
      <div class="cta" style="margin-top:10px"><button class="btn ${st.run ? 'btn-line' : 'btn-teal'} btn-sm" data-act="go">${st.run ? '■ إيقاف البندول' : '▶ أطلق البندول'}</button></div>
      <div class="lsw"><div class="lswd" data-sw>${(st.swT || 0).toFixed(2)} s</div><button class="btn btn-gold btn-sm" data-act="sw" ${st.run ? '' : 'disabled'}>${st.sw ? '■ أوقف' : '▶ ابدأ'} ساعة الإيقاف</button><button class="btn btn-teal btn-sm" data-act="rec" ${st.swT && !st.sw ? '' : 'disabled'}>سجّل كزمن 10 اهتزازات</button></div></div>
      <div class="lbench"><canvas class="lcv" data-anim></canvas><div class="lread">T النظري (زوايا صغيرة): <bdi dir="ltr">2π√(L/g) = <b>${T0.toFixed(3)} s</b></bdi>${st.th0 > 15 ? `<br><span class="meta">عند ${st.th0}° يكون T الفعلي أكبر قليلًا ≈ ${LE.pendulumTLarge(st.L, st.th0 * Math.PI / 180, st.g).toFixed(3)} s</span>` : ''}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { const cv = root.querySelector('[data-anim]'); if (!cv) return; const key = `${st.L}|${st.g}`; if (!PSIM || PSIM.key !== key) PSIM = {key, s:{th:st.th0 * Math.PI / 180, w:0, t:0}};
    let s = PSIM.s, last = performance.now(), drag = false, raf;
    const geo = () => { const W = cv.width = cv.clientWidth * devicePixelRatio, H = cv.height = cv.clientHeight * devicePixelRatio; return {W, H, ox:W / 2, oy:14 * devicePixelRatio, Lp:(H - 50 * devicePixelRatio) * st.L / 2}; };
    let gm = geo();
    const draw = () => { const c = cv.getContext('2d'), {W, H, ox, oy, Lp} = gm, x = ox + Lp * Math.sin(s.th), y = oy + Lp * Math.cos(s.th), k = devicePixelRatio; c.clearRect(0, 0, W, H);
      c.fillStyle = '#8d99ae'; c.fillRect(ox - 40 * k, oy - 8 * k, 80 * k, 8 * k); c.strokeStyle = 'rgba(128,128,128,.35)'; c.setLineDash([4 * k, 4 * k]); c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox, oy + Lp + 20 * k); c.stroke(); c.setLineDash([]);
      c.strokeStyle = getComputedStyle(document.body).getPropertyValue('--ink') || '#123'; c.lineWidth = 2 * k; c.beginPath(); c.moveTo(ox, oy); c.lineTo(x, y); c.stroke();
      const gr = c.createRadialGradient(x - 5 * k, y - 5 * k, 2, x, y, 16 * k); gr.addColorStop(0, '#ffe066'); gr.addColorStop(1, '#c9a227'); c.fillStyle = gr; c.beginPath(); c.arc(x, y, 14 * k, 0, 7); c.fill();
      c.fillStyle = '#888'; c.font = `${11 * k}px Cairo`; c.fillText(`θ = ${(s.th * 180 / Math.PI).toFixed(1)}°`, 8 * k, H - 8 * k); };
    const loop = now => { const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!PSIM || PSIM.key !== `${st.L}|${st.g}`) { PSIM = {key:`${st.L}|${st.g}`, s:{th:st.th0 * Math.PI / 180, w:0, t:0}}; s = PSIM.s; gm = geo(); } if (st.run && !drag) { for (let i = 0; i < 20; i++) s = LE.pendulumStep(s, dt / 20, st.L, st.g); if (PSIM) PSIM.s = s; }
      if (st.sw) { st.swT = (performance.now() - st.sw) / 1000; const e = root.querySelector('[data-sw]'); if (e) e.textContent = st.swT.toFixed(2) + ' s'; }
      draw(); if (cv.isConnected) raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const pos = e => { const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return [(p.clientX - r.left) * devicePixelRatio, (p.clientY - r.top) * devicePixelRatio]; };
    const mv = e => { if (!drag) return; e.preventDefault(); const [x, y] = pos(e); s.th = Math.max(-1.4, Math.min(1.4, Math.atan2(x - gm.ox, y - gm.oy))); s.w = 0; if (PSIM) PSIM.s = s; st.th0 = Math.round(Math.abs(s.th) * 180 / Math.PI); };
    cv.addEventListener('pointerdown', e => { drag = true; cv.setPointerCapture(e.pointerId); mv(e); }); cv.addEventListener('pointermove', mv);
    cv.addEventListener('pointerup', () => { drag = false; st.run = true; ctx.save(); ctx.refresh(); });
    window.addEventListener('resize', () => gm = geo(), {once:true}); },
  draw(st, root, done, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).map(r => [+r['L (m)'], (+r['T (s)']) ** 2]).filter(p => p.every(Number.isFinite)), k = labFitO(pts), mx = Math.max(2, ...pts.map(p => p[0]));
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [mx, k * mx]], color:'#c9a227', w:1.5, dash:true}] : [])], {x:[0, mx], y:[0, Math.max(4, ...pts.map(p => p[1])) * 1.1], xl:'L (m)', yl:'T² (s²)'}); },
  act(st, a, ctx) {
    if (a.k === 'L') { st.L = +a.v; PSIM = null; } if (a.k === 'th0') { st.th0 = +a.v; PSIM = null; } if (a.v?.startsWith?.('g:')) st.g = +a.v.slice(2);
    if (a.act === 'go') st.run = !st.run;
    if (a.act === 'sw') { if (st.sw) { st.swT = (performance.now() - st.sw) / 1000; st.sw = null; } else { st.sw = performance.now(); st.swT = 0; } }
    if (a.act === 'rec') { const T = st.swT / 10, T0 = LE.pendulumT0(st.L, st.g), err = (T - T0) / T0 * 100;
      ctx.record({'L (m)':st.L.toFixed(2), 'θ₀ (°)':st.th0, 'زمن 10 اهتزازات (s)':st.swT.toFixed(2), 'T (s)':T.toFixed(3), 'T النظري (s)':T0.toFixed(3), 'الخطأ %':err.toFixed(1)}); st.swT = 0;
      Math.abs(err) > 8 ? ctx.warn(`قياسك يختلف ${err.toFixed(0)}٪ عن النظري. هل عددت 10 اهتزازات كاملة؟ (الاهتزازة = ذهاب وعودة)`) : ctx.ok('قياس جيد! سجّل أطوالًا أخرى لترسم T² مقابل L.');
      const pts = ctx.rows().map(r => [+r['L (m)'], (+r['T (s)']) ** 2]); if (new Set(pts.map(p => p[0])).size >= 3) { const k = labFitO(pts); ctx.ok(`الميل = ${k.toFixed(3)} s²/m ⇒ g = 4π² ÷ الميل = ${(4 * Math.PI ** 2 / k).toFixed(2)} m/s² (القيمة المستخدمة ${st.g}).`); } }
  },
  explain:st => `المحاكاة تحل المعادلة θ'' = −(g/L)·sinθ عدديًا (رونج-كوتا)، فهي دقيقة حتى للزوايا الكبيرة. العلاقة T = 2π√(L/g) تقريب للزوايا الصغيرة؛ عند ${st.th0}° يكون الفرق ${((LE.pendulumTLarge(st.L, st.th0 * Math.PI / 180, st.g) / LE.pendulumT0(st.L, st.g) - 1) * 100).toFixed(1)}٪. لا توجد كتلة في القانون؛ لذلك لا يتأثر الزمن الدوري بالكتلة. قياسك بالمؤقت يتضمن خطأ رد الفعل البشري مثل المختبر الحقيقي.`,
  equations:['T = 2π √(L ÷ g)', 'T² = (4π² ÷ g) × L', 'g = 4π² ÷ الميل']});

let PSIM = null;
/* 7) المقذوفات */
exp({id:'proj', subject:'phys', grade:'11', unit:'الحركة في بعدين', lesson:'المقذوفات', title:'حركة المقذوفات وتحدي إصابة الهدف', icon:'🎯', minRec:2,
  objectives:['تحليل السرعة إلى مركبتين أفقية ورأسية.', 'حساب المدى وأقصى ارتفاع وزمن التحليق.', 'استنتاج الزاوية التي تعطي أكبر مدى.'], concepts:['المركبة الأفقية', 'المركبة الرأسية', 'المدى', 'تسارع الجاذبية'],
  safety:['المحاكاة تهمل مقاومة الهواء – في الواقع يكون المدى أقل.'],
  tools:[['القاذف', 'اسحب فوهة القاذف لتغيير الزاوية، أو استخدم المنزلقات.'], ['شريط القياس', 'يقيس المدى الأفقي.'], ['الهدف', 'يظهر على مسافة عشوائية – احسب ثم أطلق.']],
  hints:['المدى على أرض مستوية: R = v₀² sin2θ ÷ g.', 'الزاويتان المتتامتان (30° و 60°) تعطيان المدى نفسه.', 'أكبر مدى عند 45° عندما يكون الإطلاق والهبوط في المستوى نفسه.'],
  questions:[{q:'عند إهمال مقاومة الهواء تبقى ثابتة طوال الحركة:', o:['السرعة الرأسية', 'السرعة الأفقية', 'الارتفاع', 'السرعة الكلية'], a:1}, {q:'أكبر مدى (إطلاق من الأرض) عند زاوية:', o:['30°', '45°', '60°', '90°'], a:1}, {q:'عند أقصى ارتفاع تكون السرعة الرأسية:', o:['أكبر ما يمكن', 'صفرًا', 'مساوية للأفقية', 'سالبة'], a:1}],
  init:() => ({v0:15, ang:40, h0:0, target:+(12 + Math.random() * 18).toFixed(1), shot:null, hits:0}),
  view(st) { const p = LE.projectile(st.v0, st.ang, st.h0);
    return `<div class="lx2"><div><label class="fl">السرعة الابتدائية v₀: <b>${st.v0} m/s</b></label><input type="range" class="lrange" min="5" max="30" step="0.5" value="${st.v0}" data-k="v0">
      <label class="fl">زاوية الإطلاق θ: <b>${st.ang}°</b></label><input type="range" class="lrange" min="0" max="90" step="1" value="${st.ang}" data-k="ang">
      <label class="fl">ارتفاع الإطلاق h₀: <b>${st.h0} m</b></label><input type="range" class="lrange" min="0" max="20" step="1" value="${st.h0}" data-k="h0">
      <p class="meta">🎯 الهدف على بعد <b>${st.target} m</b> – احسب أولًا ثم أطلق. الإصابات: ${st.hits}</p>
      <div class="cta"><button class="btn btn-teal btn-sm" data-act="fire">🚀 إطلاق</button><button class="btn btn-line btn-sm" data-act="newt">هدف جديد</button></div></div>
      <div class="lbench"><canvas class="lcv wide" data-anim></canvas>${st.shot ? `<div class="lread">المدى المقيس ≈ <b>${st.shot.Rm.toFixed(2)} m</b> · النظري R = <b>${p.R.toFixed(2)} m</b> · أقصى ارتفاع H = ${p.H.toFixed(2)} m · زمن التحليق = ${p.T.toFixed(2)} s</div>` : ''}</div></div>`; },
  mount(st, root, ctx) { const cv = root.querySelector('[data-anim]'); if (!cv) return; const k = devicePixelRatio; let raf, t0 = null, drag = false;
    const W = cv.width = cv.clientWidth * k, H = cv.height = cv.clientHeight * k, maxX = 50, sc = (W - 30 * k) / maxX, X = x => 20 * k + x * sc, Y = y => H - 22 * k - y * sc;
    const draw = (t, trail) => { const c = cv.getContext('2d'); c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(15,155,142,.12)'; c.fillRect(0, Y(0), W, H - Y(0)); c.fillStyle = '#888'; c.font = `${10 * k}px Cairo`;
      for (let m = 0; m <= maxX; m += 5) { c.fillRect(X(m), Y(0), 1, 6 * k); c.fillText(m, X(m) - 4 * k, Y(0) + 16 * k); }
      c.fillStyle = '#e03131'; c.fillRect(X(st.target) - 10 * k, Y(0) - 6 * k, 20 * k, 6 * k); c.fillText('🎯', X(st.target) - 7 * k, Y(0) - 10 * k);
      c.fillStyle = '#8d99ae'; c.fillRect(X(0) - 6 * k, Y(st.h0), 12 * k, Y(0) - Y(st.h0)); const a = st.ang * Math.PI / 180; c.strokeStyle = '#495057'; c.lineWidth = 7 * k; c.beginPath(); c.moveTo(X(0), Y(st.h0)); c.lineTo(X(0) + 26 * k * Math.cos(a), Y(st.h0) - 26 * k * Math.sin(a)); c.stroke();
      if (trail) { const p = LE.projectile(st.v0, st.ang, st.h0); c.strokeStyle = '#c9a227'; c.lineWidth = 2 * k; c.setLineDash([5 * k, 4 * k]); c.beginPath(); for (let s = 0; s <= Math.min(t, p.T); s += p.T / 80) { const q = p.at(s); s ? c.lineTo(X(q.x), Y(q.y)) : c.moveTo(X(q.x), Y(q.y)); } c.stroke(); c.setLineDash([]);
        const q = p.at(Math.min(t, p.T)); c.fillStyle = '#0f9b8e'; c.beginPath(); c.arc(X(q.x), Y(Math.max(0, q.y)), 6 * k, 0, 7); c.fill(); } };
    draw(st.shot ? 99 : 0, !!st.shot); let flying = false;
    root._redraw = () => { if (!flying) draw(st.shot ? 99 : 0, !!st.shot); };
    root._fire = () => { cancelAnimationFrame(raf); t0 = null; flying = true; const p = LE.projectile(st.v0, st.ang, st.h0); let lastQ = {x:0, y:st.h0}, tl = 0;
      const step = now => { if (t0 == null) t0 = now; const t = (now - t0) / 1000 * 1.5; tl = t; draw(t, true);
        if (t < p.T && cv.isConnected) raf = requestAnimationFrame(step);
        else { flying = false; const Rm = p.at(p.T).x; st.shot = {Rm}; const hit = Math.abs(Rm - st.target) <= 1; if (hit) st.hits++;
          ctx.record({'v₀ (m/s)':st.v0, 'θ (°)':st.ang, 'h₀ (m)':st.h0, 'المدى (m)':Rm.toFixed(2), 'H (m)':p.H.toFixed(2), 'زمن التحليق (s)':p.T.toFixed(2), 'الهدف (m)':st.target, 'إصابة':hit ? '✔' : '✘'});
          hit ? ctx.ok('إصابة مباشرة! 🎯') : ctx.warn(`سقط على بعد ${Rm.toFixed(1)} m والهدف ${st.target} m. ${Rm < st.target ? 'زِد' : 'قلّل'} المدى – استخدم R = v₀² sin2θ ÷ g.`); ctx.refresh(); } };
      raf = requestAnimationFrame(step); };
    const ang = e => { const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e, x = (p.clientX - r.left) * k - X(0), y = Y(st.h0) - (p.clientY - r.top) * k; st.ang = Math.max(0, Math.min(90, Math.round(Math.atan2(y, x) * 180 / Math.PI))); draw(0, false); };
    cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); if ((e.clientX - r.left) * k < W * 0.3) { drag = true; cv.setPointerCapture(e.pointerId); ang(e); } });
    cv.addEventListener('pointermove', e => drag && ang(e)); cv.addEventListener('pointerup', () => { if (drag) { drag = false; ctx.save(); ctx.refresh(); } }); },
  act(st, a, ctx, root) {
    if (a.k) { st[a.k] = +a.v; st.shot = null; }
    if (a.act === 'newt') { st.target = +(10 + Math.random() * 30).toFixed(1); st.shot = null; }
    if (a.act === 'fire') { return 'fire'; }
  },
  explain:st => { const p = LE.projectile(st.v0, st.ang, st.h0); return `المركبة الأفقية vₓ = ${p.vx.toFixed(2)} m/s ثابتة لعدم وجود قوة أفقية، والرأسية v_y = ${p.vy.toFixed(2)} m/s تتناقص بمعدل g = 9.81 m/s². زمن التحليق ${p.T.toFixed(2)} s والمدى = vₓ × t = ${p.R.toFixed(2)} m. النموذج يهمل مقاومة الهواء ودوران الجسم.`; },
  equations:['vₓ = v₀ cosθ', 'v_y = v₀ sinθ − g t', 'R = v₀² sin2θ ÷ g (h₀ = 0)', 'H = h₀ + v_y² ÷ 2g']});

/* 8) العدسات وتكوين الصور */
exp({id:'lens', subject:'phys', grade:'12', unit:'البصريات', lesson:'العدسات الرقيقة وتكوين الصور', title:'العدسات وتكوين الصور', icon:'🔍', minRec:3,
  objectives:['رسم الأشعة الرئيسية لتحديد موقع الصورة.', 'تطبيق قانون العدسات والتكبير.', 'تحديد صفات الصورة (حقيقية/تقديرية، معتدلة/مقلوبة، مكبرة/مصغرة).'], concepts:['البعد البؤري', 'بعد الجسم', 'بعد الصورة', 'التكبير'],
  safety:['لا تنظر إلى الشمس عبر عدسة أبدًا.'],
  tools:[['العدسة', 'لامّة (محدبة) أو مفرّقة (مقعرة) ببعد بؤري قابل للتغيير.'], ['الجسم (السهم)', 'اسحبه أفقيًا لتغيير بعده عن العدسة.'], ['الحاجز', 'تتكون عليه الصورة الحقيقية فقط.']],
  hints:['الشعاع الموازي للمحور ينكسر مارًا بالبؤرة.', 'الشعاع المار بالمركز البصري لا ينكسر.', 'جرّب وضع الجسم داخل البعد البؤري للعدسة اللامة – ماذا يحدث؟'],
  questions:[{q:'جسم على بعد 30 cm من عدسة لامة بعدها البؤري 10 cm، بعد الصورة:', o:['15 cm', '20 cm', '7.5 cm', '30 cm'], a:0}, {q:'عندما يوضع الجسم داخل البعد البؤري لعدسة لامة تكون الصورة:', o:['حقيقية مقلوبة', 'تقديرية معتدلة مكبرة', 'لا تتكون', 'حقيقية مصغرة'], a:1}, {q:'العدسة المفرقة تكوّن دائمًا صورة:', o:['حقيقية', 'تقديرية مصغرة معتدلة', 'مكبرة مقلوبة', 'في البؤرة'], a:1}],
  init:() => ({type:'conv', f:10, dO:25, h:4}),
  view(st) { const f = st.type === 'conv' ? st.f : -st.f, r = LE.thinLens(f, st.dO);
    return `<div class="lx2"><div><label class="fl">نوع العدسة</label><div class="seg"><button data-v="type:conv" class="${st.type === 'conv' ? 'on' : ''}">لامّة (محدبة)</button><button data-v="type:div" class="${st.type === 'div' ? 'on' : ''}">مفرّقة (مقعرة)</button></div>
      <label class="fl">البعد البؤري f: <b>${f} cm</b></label><input type="range" class="lrange" min="5" max="20" step="1" value="${st.f}" data-k="f">
      <label class="fl">بعد الجسم dₒ: <b>${st.dO} cm</b> <span class="meta">(أو اسحب السهم)</span></label><input type="range" class="lrange" min="2" max="60" step="0.5" value="${st.dO}" data-k="dO">
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal btn-sm" data-act="rec">سجّل القياس</button></div>
      <div class="lread">${r.atInfinity ? 'الجسم في البؤرة: الأشعة تخرج متوازية ولا تتكون صورة (في اللانهاية).' : `<bdi dir="ltr">1/dᵢ = 1/f − 1/dₒ ⇒ dᵢ = <b>${r.di.toFixed(2)} cm</b></bdi><br><bdi dir="ltr">m = −dᵢ/dₒ = <b>${r.m.toFixed(2)}</b></bdi><br>الصورة: <b>${r.real ? 'حقيقية' : 'تقديرية'} · ${r.upright ? 'معتدلة' : 'مقلوبة'} · ${r.enlarged ? 'مكبرة' : Math.abs(Math.abs(r.m) - 1) < 1e-6 ? 'بنفس الحجم' : 'مصغرة'}</b>`}</div></div>
      <div class="lbench"><svg viewBox="-66 -30 132 60" class="lsvg" data-lens>${lensSVG(st, f, r)}</svg></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { const sv = root.querySelector('[data-lens]'); if (!sv) return; let drag = false;
    const toX = e => { const pt = sv.createSVGPoint(), p = e.touches ? e.touches[0] : e; pt.x = p.clientX; pt.y = p.clientY; return pt.matrixTransform(sv.getScreenCTM().inverse()).x; };
    sv.addEventListener('pointerdown', e => { if (e.target.closest('[data-obj]')) { drag = true; sv.setPointerCapture(e.pointerId); } });
    sv.addEventListener('pointermove', e => { if (!drag) return; st.dO = Math.max(2, Math.min(60, Math.round(-toX(e) * 2) / 2)); const f = st.type === 'conv' ? st.f : -st.f; sv.innerHTML = lensSVG(st, f, LE.thinLens(f, st.dO)); });
    sv.addEventListener('pointerup', () => { if (drag) { drag = false; ctx.save(); ctx.refresh(); } }); },
  draw(st, root, done, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).filter(r => r['النوع'] === (st.type === 'conv' ? 'لامّة' : 'مفرّقة') && +r['f (cm)'] === st.f && Number.isFinite(+r['dᵢ (cm)'])).map(r => [1 / +r['dₒ (cm)'], 1 / +r['dᵢ (cm)']]), L = labFit(pts);
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(L ? [{pts:[[0, L.b], [0.5, L.m * 0.5 + L.b]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, 0.5], y:[-0.4, 0.4], xl:'1/dₒ', yl:'1/dᵢ'}); },
  act(st, a, ctx) {
    if (a.k) st[a.k] = +a.v; if (a.v?.startsWith?.('type:')) st.type = a.v.slice(5);
    if (a.act === 'rec') { const f = st.type === 'conv' ? st.f : -st.f, r = LE.thinLens(f, st.dO); if (r.atInfinity) return ctx.warn('لا توجد صورة عند وضع الجسم في البؤرة – غيّر موضعه.');
      ctx.record({'النوع':st.type === 'conv' ? 'لامّة' : 'مفرّقة', 'f (cm)':st.f, 'dₒ (cm)':st.dO, 'dᵢ (cm)':r.di.toFixed(2), 'التكبير':r.m.toFixed(2), 'الصفات':`${r.real ? 'حقيقية' : 'تقديرية'}، ${r.upright ? 'معتدلة' : 'مقلوبة'}`});
      const pts = ctx.rows().filter(x => x['النوع'] === (st.type === 'conv' ? 'لامّة' : 'مفرّقة') && +x['f (cm)'] === st.f).map(x => [1 / +x['dₒ (cm)'], 1 / +x['dᵢ (cm)']]); const L = labFit(pts);
      if (pts.length >= 3 && L) ctx.ok(`من قراءاتك: تقاطع منحنى 1/dᵢ مع 1/dₒ = ${L.b.toFixed(4)} ⇒ f = ${(1 / L.b).toFixed(1)} cm (الميل ≈ ${L.m.toFixed(2)}).`); }
  },
  explain:st => { const f = st.type === 'conv' ? st.f : -st.f, r = LE.thinLens(f, st.dO); if (r.atInfinity) return 'الأشعة الخارجة متوازية فلا تلتقي، لذلك لا تتكون صورة.';
    return st.type === 'conv' ? (st.dO > 2 * st.f ? 'الجسم أبعد من 2f ⇒ الصورة حقيقية مقلوبة مصغرة بين f و 2f (مثل الكاميرا).' : st.dO > st.f ? 'الجسم بين f و 2f ⇒ الصورة حقيقية مقلوبة مكبرة أبعد من 2f (مثل جهاز العرض).' : 'الجسم داخل البعد البؤري ⇒ الأشعة تتفرق بعد العدسة، وامتداداتها تلتقي في جهة الجسم فتكون الصورة تقديرية معتدلة مكبرة (مثل العدسة المكبرة).')
      : 'العدسة المفرقة تفرق الأشعة دائمًا، فتكون الصورة تقديرية معتدلة مصغرة في جهة الجسم. النموذج يفترض عدسة رقيقة وأشعة قريبة من المحور.'; },
  equations:['1/f = 1/dₒ + 1/dᵢ', 'm = −dᵢ ÷ dₒ = hᵢ ÷ hₒ']});
function lensSVG(st, f, r) {
  const s = 1, ox = -st.dO * s, h = st.h, F = f * s, line = (x1, y1, x2, y2, c, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width=".5" ${d ? 'stroke-dasharray="1.5 1"' : ''}/>`;
  let o = `<line x1="-70" y1="0" x2="70" y2="0" stroke="var(--muted)" stroke-width=".3"/>`;
  o += st.type === 'conv' ? `<path d="M0 -26 Q5 0 0 26 Q-5 0 0 -26" fill="rgba(100,180,255,.35)" stroke="#1c7ed6" stroke-width=".6"/>` : `<path d="M-3 -26 L3 -26 Q0 0 3 26 L-3 26 Q0 0 -3 -26" fill="rgba(100,180,255,.35)" stroke="#1c7ed6" stroke-width=".6"/>`;
  [F, -F, 2 * F, -2 * F].forEach((x, i) => { o += `<circle cx="${x}" cy="0" r=".9" fill="var(--ink)"/><text x="${x}" y="4" font-size="3" text-anchor="middle" fill="var(--muted)">${i < 2 ? 'F' : '2F'}</text>`; });
  o += `<g data-obj style="cursor:ew-resize"><line x1="${ox}" y1="0" x2="${ox}" y2="${-h}" stroke="#2f9e44" stroke-width="1.2"/><path d="M${ox - 1.6} ${-h + 2}L${ox} ${-h}L${ox + 1.6} ${-h + 2}" fill="none" stroke="#2f9e44" stroke-width="1"/><rect x="${ox - 4}" y="${-h - 3}" width="8" height="${h + 6}" fill="transparent"/></g>`;
  const ext = 70;
  // شعاع 1: موازٍ ثم عبر البؤرة (أو امتداده للمفرقة)
  o += line(ox, -h, 0, -h, '#e8590c');
  const slope1 = h / F; o += line(0, -h, ext, -h + slope1 * ext, '#e8590c');
  if (r.real === false && !r.atInfinity) o += line(0, -h, -ext, -h - slope1 * ext, '#e8590c', true);
  // شعاع 2: عبر المركز البصري
  const slope2 = -h / ox; o += line(ox, -h, ext, -h + slope2 * (ext - ox), '#7048e8');
  if (r.real === false && !r.atInfinity) o += line(ox, -h, -ext, -h + slope2 * (-ext - ox), '#7048e8', true);
  if (!r.atInfinity && Math.abs(r.di) < 140) { const xi = r.di, hi = -h * r.m * -1; o += `<line x1="${xi}" y1="0" x2="${xi}" y2="${hi}" stroke="${r.real ? '#c92a2a' : '#c92a2a'}" stroke-width="1.2" ${r.real ? '' : 'stroke-dasharray="1.5 1"'}/><circle cx="${xi}" cy="${hi}" r="1" fill="#c92a2a"/><text x="${xi}" y="${hi + (hi < 0 ? -2 : 5)}" font-size="3.2" text-anchor="middle" fill="#c92a2a">صورة</text>`; }
  return o;
}

/* ---------- المساعد العلمي الأساسي (بدون إنترنت) ---------- */
const LabAssistant = {
  name:'HABIB AI LAB ASSISTANT',
  intro:'مساعد تعليمي أساسي يعمل بدون إنترنت وبدون مفاتيح: يشرح الأدوات ويعطي تلميحات تدريجية ويكتشف الأخطاء الشائعة. يمكن ربطه بخدمة ذكاء اصطناعي لاحقًا بطريقة آمنة من الخادم.',
};

/* ---------- الصفحات ---------- */
const labStore = id => 'habibedu.lab.' + (currentUser()?.id || '') + '.' + id;
const labMe = () => DB.students.find(s => s.id === currentUser()?.studentId);
const runsOf = user => user.role === 'student' ? DB.labRuns.filter(r => r.studentId === user.studentId) : DB.labRuns.filter(r => user.role === 'admin' || r.teacherId === user.id);
const BADGES = [['first', '🧪 أول تجربة', rs => rs.length >= 1], ['five', '🔬 باحث نشيط (5 تجارب)', rs => rs.length >= 5], ['chem', '⚗️ كيميائي صغير', rs => new Set(rs.filter(r => EXPS.find(e => e.id === r.expId)?.subject === 'chem').map(r => r.expId)).size >= 3],
  ['phys', '⚛️ فيزيائي صغير', rs => new Set(rs.filter(r => EXPS.find(e => e.id === r.expId)?.subject === 'phys').map(r => r.expId)).size >= 3], ['perfect', '🏆 درجة كاملة', rs => rs.some(r => r.score >= r.maxScore)]];
NAV.teacher.push(['labs', 'المختبرات', I.flask]); NAV.admin.push(['labs', 'المختبرات', I.flask]); NAV.student.push(['labs', 'المختبرات', I.flask]);
NAV_GROUPS.teacher.find(g => g[0] === 'teach')[3].push('labs'); NAV_GROUPS.admin.find(g => g[0] === 'teach')[3].push('labs'); NAV_GROUPS.student.find(g => g[0] === 'study')[3].splice(1, 0, 'labs');

PAGES.labs = {roles:['teacher', 'admin', 'student'], render(user) {
  const tab = UI.sel.labTab || 'chem', stu = user.role === 'student', me = stu ? labMe() : null, rs = runsOf(user);
  const asg = stu ? DB.labAssign.filter(a => a.classId === me?.classId) : DB.labAssign.filter(a => user.role === 'admin' || a.teacherId === user.id);
  const card = e => { const done = stu && rs.some(r => r.expId === e.id);
    return `<a class="card lcard" href="#lab-${e.id}"><div class="lci">${e.icon}</div><div><b>${esc(e.title)}</b><div class="meta">${esc(e.lesson)}<span class="lgr">الصف ${e.grade}</span></div></div>${done ? '<span class="tag c-teal">✓</span>' : ''}</a>`; };
  const pts = rs.reduce((a, r) => a + (r.teacherScore ?? r.score), 0);
  const tabs = [['chem', '⚗️ مختبر الكيمياء'], ['phys', '⚛️ مختبر الفيزياء'], ['mine', stu ? '📒 تجاربي وإنجازاتي' : '📒 نتائج الطلاب'], ...(stu ? [] : [['teach', '🧑‍🏫 لوحة المعلم']])];
  let body = '';
  if (tab === 'chem' || tab === 'phys') { const g = UI.sel.labGrade || 'all', q = (UI.sel.labQ || '').trim(), all = EXPS.filter(e => e.subject === tab), grades = [...new Set(all.map(e => e.grade))].sort();
    const list = all.filter(e => (g === 'all' || e.grade === g) && (!q || (e.title + ' ' + e.unit + ' ' + e.lesson).includes(q))).sort((a, b) => a.grade.localeCompare(b.grade) || a.unit.localeCompare(b.unit, 'ar')), units = [...new Set(list.map(e => e.unit))];
    const soon = tab === 'chem' ? 'الخلايا الجلفانية المتقدمة وجهود الاختزال القياسية (موجودة جزئيًا ضمن تجربة الخلية الجلفانية)، التفاعلات العضوية الأساسية' : 'الشغل والطاقة، المجال الكهربائي والمغناطيسي، المحركات والمولدات، المرايا الكروية، التداخل والحيود، الصوت';
    body = `<div class="lfilter"><input class="inp" id="lq" placeholder="🔍 ابحث عن تجربة أو درس…" value="${esc(q)}">${[['all', 'كل الصفوف'], ...grades.map(x => [x, 'الصف ' + x])].map(([v, l]) => `<button class="chip ${g === v ? 'on' : ''}" data-lg="${v}">${l}</button>`).join('')}<span class="meta">${list.length} من ${nn(all.length,'تجربة',1)}</span></div>
      ${units.map(u => `<h4 class="lunit">${esc(u)}</h4><div class="grid g2">${list.filter(e => e.unit === u).map(card).join('')}</div>`).join('') || '<p class="empty">لا توجد تجارب مطابقة.</p>'}
      <p class="meta" style="margin-top:14px">🛠 قيد التطوير (غير متاحة بعد): ${soon}.</p>`; }
  else if (tab === 'mine' && stu) body = `<div class="grid g3" style="margin-bottom:14px">${statCard(I.flask, 'c-teal', rs.length, 'تجارب منجزة')}${statCard(I.grade, 'c-gold', fx(pts, 1), 'مجموع النقاط')}${statCard(I.check, 'c-navy', BADGES.filter(b => b[2](rs)).length + ' / ' + BADGES.length, 'الشارات')}</div>
    <div class="card"><h3>الشارات</h3><div class="lbadges">${BADGES.map(b => `<span class="lbadge ${b[2](rs) ? 'on' : ''}">${b[1]}</span>`).join('')}</div></div>
    <div class="card" style="margin-top:14px"><h3>تجاربي السابقة</h3>${runsTable(rs, user)}</div>`;
  else if (tab === 'mine') body = `<div class="card">${runsTable(rs, user)}</div>`;
  else body = teacherBoard(user, asg);
  const due = stu ? asg.filter(a => !rs.some(r => r.assignmentId === a.id)) : [];
  $('#app').innerHTML = shell(user, 'labs', `<div class="labhero"><div><h1>🔬 المختبرات الافتراضية <small>Virtual Science Labs</small></h1><p>تجارب تفاعلية بحسابات علمية حقيقية: غيّر المتغيرات، سجّل القياسات، ارسم المنحنيات، واكتب تقريرك.</p></div><div class="labmol" aria-hidden="true">${'<i></i>'.repeat(6)}</div></div>
    ${due.length ? `<div class="card ldue"><h3>📌 تجارب مطلوبة منك</h3>${due.map(a => { const e = EXPS.find(x => x.id === a.expId); return e ? `<a class="lslot" href="#lab-${e.id}~${a.id}"><b>${e.icon}</b><div><b>${esc(e.title)}</b><div class="meta">${a.due ? 'آخر موعد ' + fmtDateY(a.due) + ' · ' : ''}${nn(a.points,'درجة')}${a.note ? ' · ' + esc(a.note) : ''}</div></div><span class="btn btn-teal btn-sm">ابدأ</span></a>` : ''; }).join('')}</div>` : ''}
    <div class="tabs">${tabs.map(([k, n]) => `<button data-lb="${k}" class="${tab === k ? 'on' : ''}">${n}</button>`).join('')}</div>${body}
    <p class="meta" style="margin-top:14px">ℹ ${SAFE_VIRTUAL} النماذج الحسابية موضّحة في كل تجربة، والنتائج محسوبة من القوانين وليست قياسات معملية حقيقية.</p>`);
  $$('[data-lb]').forEach(b => b.onclick = () => { UI.sel.labTab = b.dataset.lb; route(); });
  $$('[data-lg]').forEach(b => b.onclick = () => { UI.sel.labGrade = b.dataset.lg; route(); });
  $('#lq') && ($('#lq').oninput = ev => { clearTimeout(UI.labQT); UI.labQT = setTimeout(() => { UI.sel.labQ = ev.target.value; route(); const i = $('#lq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); });
  $$('[data-rv]').forEach(b => b.onclick = () => labReport(DB.labRuns.find(r => r.id === b.dataset.rv), 'view'));
  $$('[data-pr]').forEach(b => b.onclick = () => labReport(DB.labRuns.find(r => r.id === b.dataset.pr), 'print'));
  $$('[data-cert]').forEach(b => b.onclick = () => labReport(DB.labRuns.find(r => r.id === b.dataset.cert), 'cert'));
  $$('[data-ts]').forEach(b => b.onclick = async () => { const r = DB.labRuns.find(x => x.id === b.dataset.ts); if (!guardWrite(user)) return;
    const v = await formDialog('درجة المعلم', [{k:'s', label:`الدرجة من ${r.maxScore} (التقدير الآلي ${fx(r.score, 1)})`, type:'number', value:r.teacherScore ?? r.score, attrs:`min="0" max="${r.maxScore}" step="0.1"`}], 'حفظ', v => +v.s < 0 || +v.s > r.maxScore ? 'خارج المدى' : '');
    if (!v) return; r.teacherScore = +v.s; log('تعديل درجة تجربة'); save(); route(); });
  $$('[data-rr]').forEach(b => b.onclick = async () => { if (!guardWrite(user) || !await confirmAction('إعادة تعيين التجربة لهذا الطالب؟ سيُحذف تقريره ويستطيع إعادتها.')) return; DB.labRuns = DB.labRuns.filter(r => r.id !== b.dataset.rr); save(); route(); });
  if (!stu && tab === 'teach') bindTeacherBoard(user);
}};
function runsTable(rs, user) {
  if (!rs.length) return '<p class="empty">لا توجد تجارب مسجلة بعد.</p>';
  const stu = user.role === 'student', name = id => DB.students.find(s => s.id === id)?.name || '—';
  return `<div class="tbl"><table class="t"><thead><tr>${stu ? '' : '<th>الطالب</th>'}<th>التجربة</th><th class="c">القياسات</th><th class="c">التلميحات</th><th class="c">الدرجة</th><th>التاريخ</th><th></th></tr></thead><tbody>${[...rs].sort((a, b) => b.at - a.at).map(r => { const e = EXPS.find(x => x.id === r.expId);
    return `<tr>${stu ? '' : `<td><b>${esc(name(r.studentId))}</b></td>`}<td>${e ? e.icon + ' ' + esc(e.title) : esc(r.expId)}</td><td class="c">${(r.data.rows || []).length}</td><td class="c">${r.hints || 0}</td><td class="c"><b>${fx(r.teacherScore ?? r.score, 1)}</b> / ${r.maxScore}${r.teacherScore != null ? ' <span class="meta">(المعلم)</span>' : ''}</td><td class="meta">${fmtTime(r.at)}</td>
      <td><div class="acts"><button class="btn btn-line btn-sm" data-rv="${r.id}">التقرير</button>${(r.teacherScore ?? r.score) >= 0.8 * r.maxScore ? `<button class="btn btn-line btn-sm" data-cert="${r.id}">🏅 شهادة</button>` : ''}${stu ? '' : `<button class="btn btn-line btn-sm" data-ts="${r.id}">الدرجة</button><button class="ib" data-rr="${r.id}" title="إعادة تعيين">${I.x}</button>`}</div></td></tr>`; }).join('')}</tbody></table></div>`;
}
function teacherBoard(user, asg) {
  const cls = Data.classes(user);
  return `<div class="card"><h3>تعيين تجربة لفصل</h3>${cls.length ? `<div class="fgrid2"><div><label class="fl">الفصل</label><select class="inp" id="la_c">${cls.map(c => `<option value="${c.id}">${esc(c.section)} – ${esc(c.subject)}</option>`).join('')}</select></div>
    <div><label class="fl">التجربة</label><select class="inp" id="la_e">${EXPS.map(e => `<option value="${e.id}">${e.icon} ${esc(e.title)} (الصف ${e.grade})</option>`).join('')}</select></div>
    <div><label class="fl">آخر موعد</label><input class="inp" type="date" id="la_d" value="${isoDate(addDays(7))}"></div><div><label class="fl">الدرجة</label><input class="inp" type="number" id="la_p" min="1" max="100" value="10"></div></div>
    <label class="fl">ملاحظة للطلاب (اختياري)</label><input class="inp" id="la_n" maxlength="200" placeholder="مثال: سجّل 3 قراءات على الأقل">
    <div class="cta" style="margin-top:10px"><button class="btn btn-teal" id="la_go">تعيين ونشر للطلاب</button></div>` : '<p class="empty">أنشئ فصلًا أولًا.</p>'}</div>
    <div class="card" style="margin-top:14px"><h3>التجارب المعيّنة</h3>${asg.length ? `<div class="tbl"><table class="t"><thead><tr><th>التجربة</th><th>الفصل</th><th>الموعد</th><th class="c">أنجزها</th><th class="c">المتوسط</th><th></th></tr></thead><tbody>${[...asg].sort((a, b) => b.at - a.at).map(a => { const e = EXPS.find(x => x.id === a.expId), c = DB.classes.find(x => x.id === a.classId), n = DB.students.filter(s => s.classId === a.classId).length, rr = DB.labRuns.filter(r => r.assignmentId === a.id);
      return `<tr><td>${e ? e.icon + ' ' + esc(e.title) : '—'}</td><td>${esc(c?.section || '')}</td><td>${a.due ? fmtDateY(a.due) : '—'}</td><td class="c">${rr.length} / ${n}</td><td class="c">${rr.length ? fx(avg(rr.map(r => (r.teacherScore ?? r.score) / r.maxScore * a.points)), 1) + ' / ' + a.points : '—'}</td><td><div class="acts"><button class="btn btn-line btn-sm" data-la="${a.id}">المتابعة</button><button class="ib" data-lad="${a.id}" title="حذف التعيين">${I.x}</button></div></td></tr>`; }).join('')}</tbody></table></div>` : '<p class="empty">لم تعيّن تجارب بعد.</p>'}</div><div id="la_view"></div>`;
}
function bindTeacherBoard(user) {
  $('#la_go') && ($('#la_go').onclick = () => { if (!guardWrite(user)) return; const c = DB.classes.find(x => x.id === $('#la_c').value), e = EXPS.find(x => x.id === $('#la_e').value);
    const a = {id:uid('la'), teacherId:c.teacherId, classId:c.id, expId:e.id, due:$('#la_d').value, points:Math.max(1, Math.min(100, +$('#la_p').value || 10)), note:$('#la_n').value.trim(), at:Date.now()};
    DB.labAssign.push(a); DB.notifications.push({id:uid('n'), to:c.id, text:`تجربة جديدة في المختبر الافتراضي: «${e.title}»`, at:Date.now(), by:c.teacherId}); log(`تعيين تجربة «${e.title}» – ${c.section}`); save(); toast('تم التعيين ✔'); route(); });
  $$('[data-lad]').forEach(b => b.onclick = async () => { if (!guardWrite(user) || !await confirmAction('حذف هذا التعيين؟ تبقى تقارير الطلاب محفوظة.')) return; DB.labAssign = DB.labAssign.filter(a => a.id !== b.dataset.lad); DB.labRuns.forEach(r => { if (r.assignmentId === b.dataset.lad) r.assignmentId = null; }); save(); route(); });
  $$('[data-la]').forEach(b => b.onclick = () => { const a = DB.labAssign.find(x => x.id === b.dataset.la), sts = DB.students.filter(s => s.classId === a.classId).sort((x, y) => x.name.localeCompare(y.name, 'ar')), rr = DB.labRuns.filter(r => r.assignmentId === a.id);
    const errs = rr.flatMap(r => (r.data.warns || []).map(w => w)), common = Object.entries(errs.reduce((m, w) => (m[w] = (m[w] || 0) + 1, m), {})).sort((x, y) => y[1] - x[1]).slice(0, 4);
    $('#la_view').innerHTML = `<div class="card" style="margin-top:14px"><h3>متابعة: ${esc(EXPS.find(e => e.id === a.expId)?.title || '')}</h3>
      <div class="tbl"><table class="t"><thead><tr><th>الطالب</th><th>الحالة</th><th class="c">القياسات</th><th class="c">الدرجة</th><th></th></tr></thead><tbody>${sts.map(s => { const r = rr.find(x => x.studentId === s.id);
        return `<tr><td>${esc(s.name)}</td><td>${r ? '<span class="tag c-teal">أنجزها</span>' : '<span class="meta">لم ينجزها</span>'}</td><td class="c">${r ? (r.data.rows || []).length : ''}</td><td class="c">${r ? fx((r.teacherScore ?? r.score) / r.maxScore * a.points, 1) + ' / ' + a.points : ''}</td><td>${r ? `<button class="btn btn-line btn-sm" data-rv2="${r.id}">التقرير</button>` : ''}</td></tr>`; }).join('')}</tbody></table></div>
      ${common.length ? `<h4 class="sh">أخطاء متكررة لدى الطلاب</h4><ul class="list">${common.map(([w, n]) => `<li><span>${esc(w)}</span><span class="tag c-amber">${n}</span></li>`).join('')}</ul>` : ''}</div>`;
    $$('[data-rv2]').forEach(x => x.onclick = () => labReport(DB.labRuns.find(r => r.id === x.dataset.rv2), 'view')); });
}

/* ---------- صفحة التجربة: الهدف ← السلامة ← الأدوات ← التنفيذ ← الأسئلة ← التحليل والتقرير ---------- */
/* ---------- تحديث سلس: مقارنة DOM وترقيع ما تغيّر فقط (لا يُعاد بناء الصفحة ولا تنقطع حركة المنزلق) ---------- */
let LAB_DRAG = null; document.addEventListener('pointerup', () => { LAB_DRAG = null; }); document.addEventListener('pointercancel', () => { LAB_DRAG = null; });
function labMorph(a, b) {
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b); return; }
  if (a.nodeType === 3 || a.nodeType === 8) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  if (a.nodeType !== 1 || a.nodeName === 'CANVAS' || a.hasAttribute('data-keep')) return;
  for (const {name} of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  for (const {name, value} of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  if (a.nodeName === 'INPUT') { if (a.type === 'checkbox' || a.type === 'radio') a.checked = b.hasAttribute('checked');
    else if (a !== LAB_DRAG && !(a === document.activeElement && a.type !== 'range') && b.hasAttribute('value') && a.value !== b.getAttribute('value')) a.value = b.getAttribute('value'); }
  if (a.nodeName === 'TEXTAREA') return;
  const ac = [...a.childNodes], bc = [...b.childNodes];
  bc.forEach((n, i) => i < ac.length ? labMorph(ac[i], n) : a.appendChild(n));
  for (let i = bc.length; i < ac.length; i++) ac[i].remove();
  if (a.nodeName === 'SELECT') { const o = [...b.options].find(x => x.hasAttribute('selected')); if (o && a.value !== o.value) a.value = o.value; }
}
function labPatch(el, html) { const n = el.cloneNode(false); n.innerHTML = html; const ac = [...el.childNodes], bc = [...n.childNodes];
  bc.forEach((x, i) => i < ac.length ? labMorph(ac[i], x) : el.appendChild(x)); for (let i = bc.length; i < ac.length; i++) ac[i].remove(); }
// كل منزلق يحصل تلقائيًا على زرّي (− / +) بخطوة واحدة مع الضغط المستمر
const labEnhance = html => html.replace(/<input([^>]*type="range"[^>]*)>/g, '<div class="lrg"><button type="button" class="lstp" data-stp="-1" aria-label="إنقاص">−</button><input$1><button type="button" class="lstp" data-stp="1" aria-label="زيادة">+</button></div>');
const labFill = root => root.querySelectorAll('input[type=range]').forEach(i => i.style.setProperty('--p', ((+i.value - +i.min) / ((+i.max - +i.min) || 1) * 100) + '%'));

const STAGES = ['الهدف', 'السلامة', 'الأدوات', 'التنفيذ', 'الأسئلة', 'التحليل والتقرير'];
PAGES.lab = {roles:['teacher', 'admin', 'student'], render(user, arg) {
  const [eid, aid] = decodeURIComponent(arg || '').split('~'), e = EXPS.find(x => x.id === eid); if (!e) return go('labs');
  const asg = aid ? DB.labAssign.find(a => a.id === aid) : null, key = labStore(eid);
  let S; try { S = JSON.parse(localStorage.getItem(key) || 'null'); } catch {}
  if (!S || S.v !== 2) S = {v:2, stage:0, maxStage:0, st:e.init(), rows:[], hints:0, warns:[], ans:{}, log:[]};
  if (S.st) { S.st.sw = null; } PSIM = null;
  const persist = () => { try { localStorage.setItem(key, JSON.stringify(S)); } catch {} };
  const msgs = [];
  const ctx = {record:row => { S.rows.push(row); S.log.push({t:Date.now(), m:'تسجيل قياس'}); }, rows:() => S.rows, warn:m => { S.warns.push(m); msgs.push(['warn', m]); }, ok:m => msgs.push(['ok', m]), save:persist, refresh:() => (S.stage === 3 && $('[data-sim]') ? update() : draw())};
  const rowsInner = () => `<h3>جدول القياسات (${S.rows.length})</h3>${S.rows.length ? `<div class="tbl"><table class="t"><thead><tr><th>#</th>${Object.keys(S.rows[0]).map(k => `<th>${esc(k)}</th>`).join('')}<th></th></tr></thead><tbody>${S.rows.map((r, i) => `<tr><td>${i + 1}</td>${Object.keys(S.rows[0]).map(k => `<td>${esc(String(r[k] ?? ''))}</td>`).join('')}<td><button class="ib" data-delr="${i}" title="حذف">${I.x}</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">لم تسجل قياسات بعد.</p>'}
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal" data-next ${S.rows.length >= e.minRec ? '' : 'disabled'}>التالي: الأسئلة ←</button>${S.rows.length < e.minRec ? `<span class="meta">سجّل ${e.minRec} قياسات على الأقل</span>` : ''}<button class="btn btn-line btn-sm" data-restart>إعادة التجربة من البداية</button></div>`;
  const draw = () => {
    persist(); const st = S.stage;
    const head = `<div class="page-h"><div><a class="meta" href="#labs">← المختبرات</a><h1>${e.icon} ${esc(e.title)}</h1><p>${e.subject === 'chem' ? 'الكيمياء' : 'الفيزياء'} · الصف ${e.grade} · ${esc(e.unit)} · ${esc(e.lesson)}${asg ? ` · <span class="tag c-gold">مطلوبة – ${nn(asg.points,'درجة')}</span>` : ''}</p></div></div>
      <div class="lsteps">${STAGES.map((n, i) => `<button data-stg="${i}" class="${i === st ? 'on' : i < st ? 'done' : ''}" ${i > S.maxStage + 1 && i > st ? 'disabled' : ''}>${i + 1}. ${n}</button>`).join('')}</div>`;
    let body = '';
    if (st === 0) body = `<div class="card"><h3>الأهداف</h3><ul class="lul">${e.objectives.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h3>المفاهيم العلمية</h3><div class="lbadges">${e.concepts.map(x => `<span class="lbadge on">${esc(x)}</span>`).join('')}</div><h3>القوانين</h3><div class="leqs">${e.equations.map(x => `<code dir="ltr">${esc(x)}</code>`).join('')}</div></div>`;
    if (st === 1) body = `<div class="card lsafe"><h3>⚠ احتياطات السلامة</h3><ul class="lul">${e.safety.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="meta">${SAFE_VIRTUAL}</p></div>`;
    if (st === 2) body = `<div class="grid g2">${e.tools.map(([n, d]) => `<div class="card"><b>${esc(n)}</b><p class="meta">${esc(d)}</p></div>`).join('')}</div>`;
    if (st < 3) body += `<div class="cta" style="margin-top:12px"><button class="btn btn-teal" data-next>التالي: ${STAGES[st + 1]} ←</button></div>`;
    if (st === 3) body = `<div class="lrun"><div class="card lsim"><div class="lfb" data-fb></div><div data-sim>${labEnhance(e.view(S.st))}</div></div>
      <aside class="card lai"><div class="laih">🤖 ${LabAssistant.name}</div><div class="laim" data-msgs>${msgs.map(([k, m]) => `<div class="lmsg ${k}">${esc(m)}</div>`).join('') || `<div class="lmsg intro">${esc(LabAssistant.intro)}</div>`}</div>
        <div class="cta"><button class="btn btn-line btn-sm" data-ai="hint">💡 تلميح (${Math.min(S.hints, e.hints.length)}/${e.hints.length})</button><button class="btn btn-line btn-sm" data-ai="why">لماذا هذه النتيجة؟</button><button class="btn btn-line btn-sm" data-ai="tools">الأدوات</button></div></aside></div>
      <div class="card lrows" style="margin-top:12px" data-rows>${rowsInner()}</div>`;
    if (st === 4) body = `<div class="card">${e.questions.map((q, i) => `<div class="lq"><b>${i + 1}. ${esc(q.q)}</b><div class="xop">${q.o.map((o, j) => `<label class="${S.ans[i] === j ? 'on' : ''}"><input type="radio" name="lq${i}" value="${j}" ${S.ans[i] === j ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div></div>`).join('')}
      <div class="cta"><button class="btn btn-teal" data-next ${Object.keys(S.ans).length === e.questions.length ? '' : 'disabled'}>التالي: التحليل ←</button></div></div>`;
    if (st === 5) { const sc = score(e, S, asg); body = `<div class="card"><h3>تحليل النتائج</h3><p>${esc(e.explain(S.st))}</p>
      <div class="lmeters"><div class="meter"><span>القياسات</span><b>${S.rows.length}</b></div><div class="meter"><span>إجابات صحيحة</span><b>${sc.right} / ${e.questions.length}</b></div><div class="meter"><span>التلميحات</span><b>${S.hints}</b></div><div class="meter"><span>التقدير الآلي</span><b>${fx(sc.score, 1)} / ${sc.max}</b></div></div>
      ${e.questions.map((q, i) => `<div class="rvq ${S.ans[i] === q.a ? 'ok' : 'no'}"><b>${i + 1}. ${esc(q.q)}</b><div class="rvk">الإجابة الصحيحة: ${esc(q.o[q.a])}</div></div>`).join('')}
      <label class="fl" style="margin-top:12px">استنتاجك بكلماتك</label><textarea class="inp" data-concl rows="3" maxlength="1000" placeholder="ماذا تعلمت من التجربة؟">${esc(S.concl || '')}</textarea>
      <div class="cta" style="margin-top:12px">${user.role === 'student' ? `<button class="btn btn-gold" data-save>💾 حفظ التقرير${asg ? ' وتسليمه' : ''}</button>` : '<span class="meta">المعلم يجرّب التجربة فقط – التقارير تُحفظ للطلاب.</span>'}<button class="btn btn-line" data-print>🖨 طباعة / PDF</button><button class="btn btn-line" data-restart>تجربة جديدة</button></div></div>`; }
    $('#app').innerHTML = shell(user, 'labs', head + body);
    S.maxStage = Math.max(S.maxStage || 0, st);
    const sim = $('[data-sim]');
    if (sim) { e.mount?.(S.st, sim, ctx); e.draw?.(S.st, sim, !!S.st.reveal, S.rows); labFill(sim); bindSim(sim); }
    $('[data-rows]') && ($('[data-rows]').onclick = ev => { const d = ev.target.closest('[data-delr]'); if (d) { S.rows.splice(+d.dataset.delr, 1); update(); }
      const n = ev.target.closest('[data-next]'); if (n && !n.disabled) { S.stage++; draw(); scrollTo(0, 0); }
      const r = ev.target.closest('[data-restart]'); if (r) restart(); });
    $$('[data-stg]').forEach(b => b.onclick = () => { S.stage = +b.dataset.stg; draw(); scrollTo(0, 0); });
    $$('[data-next]').forEach(b => { if (!b.closest('[data-rows]')) b.onclick = () => { S.stage++; draw(); scrollTo(0, 0); }; });
    $$('[data-ai]').forEach(b => b.onclick = () => { const k = b.dataset.ai, box = $('[data-msgs]'); let m;
      if (k === 'hint') { m = e.hints[Math.min(S.hints, e.hints.length - 1)]; S.hints = Math.min(S.hints + 1, e.hints.length); }
      if (k === 'why') m = e.explain(S.st); if (k === 'tools') m = e.tools.map(([n, d]) => `${n}: ${d}`).join(' • ');
      box.insertAdjacentHTML('beforeend', `<div class="lmsg">${esc(m)}</div>`); box.scrollTop = box.scrollHeight; b.innerHTML = k === 'hint' ? `💡 تلميح (${S.hints}/${e.hints.length})` : b.innerHTML; persist(); });
    $$('.lq input').forEach(i => i.onchange = () => { S.ans[+i.name.slice(2)] = +i.value; draw(); });
    $('[data-concl]') && ($('[data-concl]').oninput = ev => { S.concl = ev.target.value; persist(); });
    $$('[data-restart]').forEach(b => { if (!b.closest('[data-rows]')) b.onclick = restart; });
    $('[data-print]') && ($('[data-print]').onclick = () => labReport({expId:e.id, studentId:user.studentId, data:{rows:S.rows, ans:S.ans, concl:S.concl, warns:S.warns, explain:e.explain(S.st)}, ...score(e, S, asg), hints:S.hints, at:Date.now()}, 'print'));
    $('[data-save]') && ($('[data-save]').onclick = () => { if (!guardWrite(user)) return; const me = labMe(); if (!me) return toast('حساب الطالب غير مرتبط.');
      const sc = score(e, S, asg), prev = asg && DB.labRuns.find(r => r.assignmentId === asg.id && r.studentId === me.id);
      const run = {id:prev?.id || uid('lr'), studentId:me.id, teacherId:me.teacherId, assignmentId:asg?.id || null, expId:e.id, data:{rows:S.rows, ans:S.ans, concl:S.concl || '', warns:S.warns.slice(-20), explain:e.explain(S.st), st:S.st}, score:sc.score, maxScore:sc.max, teacherScore:prev?.teacherScore ?? null, hints:S.hints, at:Date.now()};
      if (prev) Object.assign(prev, run); else DB.labRuns.push(run);
      DB.notifications.push({id:uid('n'), to:me.teacherId, text:`${me.name} أنجز تجربة «${e.title}»`, at:Date.now(), by:me.id}); save(); try { localStorage.removeItem(key); } catch {}
      toast('تم حفظ التقرير ✔'); UI.sel.labTab = 'mine'; go('labs'); });
    showMsgs();
  };
  const restart = async () => { if (!await confirmAction('بدء التجربة من جديد؟ ستُمسح القياسات الحالية.')) return; PSIM = null; S = {v:2, stage:3, st:e.init(), rows:[], hints:0, warns:[], ans:{}, log:[], maxStage:3}; draw(); };
  let fbT;
  const showMsgs = () => { const box = $('[data-msgs]'), fb = $('[data-fb]'); const list = msgs.splice(0); if (!list.length) return;
    if (box) { if (box.querySelector('.lmsg.intro')) box.innerHTML = ''; list.forEach(([k, m]) => box.insertAdjacentHTML('beforeend', `<div class="lmsg ${k} new">${esc(m)}</div>`)); box.scrollTop = box.scrollHeight; }
    if (fb) { const [k, m] = list[list.length - 1]; fb.className = 'lfb show ' + k; fb.textContent = (k === 'warn' ? '⚠ ' : '✔ ') + m; clearTimeout(fbT); fbT = setTimeout(() => fb.className = 'lfb', 6000); }
    else list.forEach(([, m]) => toast(m.slice(0, 120))); };
  const update = () => { persist(); const sim = $('[data-sim]'); if (!sim) return draw();
    labPatch(sim, labEnhance(e.view(S.st))); labFill(sim); e.draw?.(S.st, sim, !!S.st.reveal, S.rows); sim._redraw?.();
    const rc = $('[data-rows]'); if (rc) labPatch(rc, rowsInner()); showMsgs(); };
  const bindSim = sim => { let raf = 0, hold;
    const later = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
    sim.addEventListener('input', ev => { const i = ev.target; if (!i.matches?.('input[type=range][data-k]')) return; i.style.setProperty('--p', ((+i.value - +i.min) / ((+i.max - +i.min) || 1) * 100) + '%'); e.act(S.st, {k:i.dataset.k, v:i.value}, ctx, sim); later(); });
    sim.addEventListener('change', ev => { const i = ev.target; if (!i.matches?.('[data-k]') || i.type === 'range') return; e.act(S.st, {k:i.dataset.k, v:i.value}, ctx, sim); update(); });
    const step = b => { const i = b.parentNode.querySelector('input[type=range]'); if (!i || i.disabled) return; const d = +i.step || 1, v = Math.max(+i.min, Math.min(+i.max, +i.value + +b.dataset.stp * d));
      if (+i.value === v) return; i.value = +v.toFixed(6); i.dispatchEvent(new Event('input', {bubbles:true})); };
    const stop = () => { clearTimeout(hold); clearInterval(hold); hold = null; LAB_DRAG = null; };
    sim.addEventListener('pointerdown', ev => { const r = ev.target.closest('input[type=range]'); if (r) LAB_DRAG = r;
      const b = ev.target.closest('[data-stp]'); if (!b) return; ev.preventDefault(); step(b); hold = setTimeout(() => { hold = setInterval(() => step(b), 60); }, 380); });
    ['pointerup', 'pointercancel'].forEach(t => sim.addEventListener(t, stop));
    sim.addEventListener('pointerleave', ev => { if (hold) stop(); });
    sim.addEventListener('keydown', ev => { const b = ev.target.closest('[data-stp]'); if (b && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); step(b); } });
    sim.addEventListener('click', ev => { if (ev.target.closest('[data-stp]')) return;
      const b = ev.target.closest('[data-v],[data-add],[data-act],[data-set]'); if (!b || b.disabled || !sim.contains(b)) return;
      let a; if (b.dataset.set) { const [k, ...v] = b.dataset.set.split('='); a = {k, v:v.join('=')}; } else a = {v:b.dataset.v, add:b.dataset.add, act:b.dataset.act};
      const r = e.act(S.st, a, ctx, sim); if (r === 'fire') { sim._fire?.(); return; } update(); }); };
  draw();
}};
function score(e, S, asg) {
  const max = asg?.points || 10, right = e.questions.filter((q, i) => S.ans[i] === q.a).length;
  const proc = Math.min(1, S.rows.length / e.minRec), qz = right / e.questions.length, hintPen = Math.min(0.1, S.hints * 0.03);
  return {right, max, score:Math.max(0, Math.round((0.5 * proc + 0.5 * qz - hintPen) * max * 10) / 10)};
}
function labReport(r, mode) {
  const e = EXPS.find(x => x.id === r.expId), s = DB.students.find(x => x.id === r.studentId), rows = r.data.rows || [], sc = r.teacherScore ?? r.score;
  const html = mode === 'cert' ? `<div class="cert"><div class="cb"><h1>شهادة إنجاز</h1><p>تشهد منصة HABIB EDU بأن الطالب</p><h2>${esc(s?.name || '')}</h2><p>أنجز بنجاح تجربة</p><h3>${e.icon} ${esc(e.title)}</h3><p>في المختبر الافتراضي بدرجة ${fx(sc, 1)} من ${r.maxScore}</p><p class="d">${new Date(r.at).toLocaleDateString('ar-EG')}</p><p class="sg">Mr. Habib Ouda – حبيب عودة</p></div></div>`
    : `<h1>${e.icon} تقرير تجربة: ${esc(e.title)}</h1><p>${s ? 'الطالب: <b>' + esc(s.name) + '</b> · ' : ''}الصف ${e.grade} · ${esc(e.unit)} · ${new Date(r.at).toLocaleString('ar-EG')}</p>
    <h2>الأهداف</h2><ul>${e.objectives.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h2>القوانين</h2><p dir="ltr" style="text-align:right">${e.equations.map(esc).join(' · ')}</p>
    <h2>القياسات</h2>${rows.length ? `<table><tr><th>#</th>${Object.keys(rows[0]).map(k => `<th>${esc(k)}</th>`).join('')}</tr>${rows.map((x, i) => `<tr><td>${i + 1}</td>${Object.keys(rows[0]).map(k => `<td>${esc(String(x[k] ?? ''))}</td>`).join('')}</tr>`).join('')}</table>` : '<p>—</p>'}
    <h2>التحليل</h2><p>${esc(r.data.explain || '')}</p>${r.data.concl ? `<h2>استنتاج الطالب</h2><p>${esc(r.data.concl)}</p>` : ''}
    <h2>الأسئلة</h2><ol>${e.questions.map((q, i) => `<li>${esc(q.q)}<br>إجابة الطالب: ${esc(q.o[r.data.ans?.[i]] ?? '—')} ${r.data.ans?.[i] === q.a ? '✔' : '✘ (الصحيحة: ' + esc(q.o[q.a]) + ')'}</li>`).join('')}</ol>
    ${(r.data.warns || []).length ? `<h2>ملاحظات المساعد أثناء التنفيذ</h2><ul>${r.data.warns.map(w => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
    <h2>الدرجة</h2><p><b>${fx(sc, 1)} / ${r.maxScore}</b> · التلميحات المستخدمة: ${r.hints || 0}${r.teacherScore != null ? ' · (درجة المعلم)' : ' · (تقدير آلي)'}</p><p class="ft">محاكاة تعليمية – النتائج محسوبة من نماذج علمية وليست قياسات معملية حقيقية. © HABIB EDU – Mr. Habib Ouda</p>`;
  const doc = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(e.title)}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet"><style>body{font-family:Cairo,sans-serif;padding:24px;color:#111;line-height:1.8}h1{color:#0B1F4B;font-size:22px}h2{color:#0f9b8e;font-size:16px;margin:16px 0 4px}table{border-collapse:collapse;width:100%;font-size:13px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:center}th{background:#eef6f5}.ft{color:#777;font-size:11px;margin-top:20px}
    .cert{display:grid;place-items:center;min-height:90vh}.cb{border:10px double #c9a227;padding:40px 60px;text-align:center;max-width:720px}.cb h1{font-size:38px;margin:0}.cb h2{font-size:30px;color:#0f9b8e}.cb .sg{margin-top:30px;font-weight:700}@media print{body{padding:0}}</style></head><body>${html}<script>document.fonts.ready.then(()=>setTimeout(()=>print(),400))<\/script></body></html>`;
  if (mode === 'view') { const o = document.createElement('div'); o.className = 'modal'; o.innerHTML = `<div class="mbox wide lrep">${html}<div class="cta" style="margin-top:12px"><button class="btn btn-teal" data-p>🖨 طباعة / PDF</button><button class="btn btn-line" data-x>إغلاق</button></div></div>`; document.body.appendChild(o);
    o.querySelector('[data-x]').onclick = () => o.remove(); o.querySelector('[data-p]').onclick = () => labReport(r, 'print'); return; }
  const w = window.open('', '_blank'); if (!w) return toast('اسمح بالنوافذ المنبثقة للطباعة'); w.document.write(doc); w.document.close();
}
function seedLabs(db) { db.labAssign = []; db.labRuns = []; }
