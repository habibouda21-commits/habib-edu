'use strict';
const STAT = {present:['حاضر','c-teal'], absent:['غائب','c-red'], late:['متأخر','c-amber']};
const pickClass = (user, wanted) => { const cs = Data.classes(user); return cs.find(c => c.id === wanted) || cs.find(c => c.id === UI.sel.cls) || cs[0] || null; };

/* =================== Dashboard =================== */
PAGES.teacher = {roles:['teacher','admin'], render(user) {
  const classes = Data.classes(user), cIds = new Set(classes.map(c => c.id));
  const students = Data.students(user), sIds = new Set(students.map(s => s.id));
  const att = DB.daily.filter(a => sIds.has(a.studentId));
  let day = today(), isToday = true;
  if (!att.some(a => a.date === day)) { const ds = [...new Set(att.map(a => a.date))].sort(); day = ds[ds.length - 1] || today(); isToday = false; }
  const cnt = st => att.filter(a => a.date === day && a.status === st).length;
  const upcoming = DB.exams.filter(e => cIds.has(e.classId) && e.date >= today()).sort((a, b) => a.date.localeCompare(b.date));
  const toGrade = DB.homework.filter(h => cIds.has(h.classId)).reduce((n, h) => n + h.submissions.filter(s => s.status === 'submitted').length, 0);
  const follow = followList(students, att);
  const clsAvg = classes.map(c => ({c, v:avg(students.filter(s => s.classId === c.id).map(s => Data.studentPct(s.id)).filter(v => v != null))}));
  const cName = id => (DB.classes.find(x => x.id === id) || {}).section || '';
  const acts = DB.activity.filter(a => user.role === 'admin' || a.by === user.id).slice(0, 6);
  const quick = [[I.addUser,'إضافة طالب','students','add'],[I.check,'تسجيل حضور','followup'],[I.grade,'رصد درجات','grades'],[I.exam,'إنشاء اختبار','grades','exam'],[I.file,'إضافة ملف',null],[I.note,'تسجيل ملاحظة','followup']];
  const inner = `
  <div class="page-h"><div><h1>${new Date().getHours() < 12 ? 'صباح الخير' : 'مساء الخير'}، ${esc(user.name)} 👋</h1><p>${fmtDate(today())} · ${classes.length} فصول · ${students.length} طالب</p></div></div>
  <div class="grid g4">
    ${statCard(I.users,'c-navy',students.length,'إجمالي الطلاب')}${statCard(I.class,'c-gold',classes.length,'عدد الفصول')}
    ${statCard(I.check,'c-teal',cnt('present'),'حاضرون ' + (isToday ? 'اليوم' : ''))}${statCard(I.x,'c-red',cnt('absent'),'غائبون ' + (isToday ? 'اليوم' : ''))}
    ${statCard(I.clock,'c-amber',cnt('late'),'متأخرون ' + (isToday ? 'اليوم' : ''))}${statCard(I.exam,'c-navy',upcoming.length,'اختبارات قادمة')}
    ${statCard(I.hw,'c-gold',toGrade,'واجبات للتصحيح')}${statCard(I.flag,'c-red',follow.length,'طلاب يحتاجون متابعة')}
  </div>
  ${!isToday && att.length ? `<div class="note" style="margin-top:14px">لم يُسجَّل حضور اليوم بعد – الأرقام من آخر يوم مسجَّل (${fmtDate(day)}). <a href="#followup">سجّل حضور اليوم</a></div>` : ''}
  ${!classes.length ? `<div class="note" style="margin-top:14px">ابدأ بإنشاء أول فصل من صفحة <a href="#classes">الفصول</a>، ثم أضف طلابك أو استوردهم من Excel.</div>` : ''}
  <div class="quick">${quick.map(([ic, t, to, x], i) => `<button class="qa" data-i="${i}">${ic}${t}</button>`).join('')}</div>
  <div class="grid g2">
    <div class="card"><h3>متوسط كل فصل <span class="c">موزون حسب نظام الدرجات</span></h3>
      ${clsAvg.length ? `<div class="bars">${clsAvg.map(({c, v}) => `<div class="bar-row"><span>${esc(c.section)} · ${esc(c.subject)}</span><div class="bar"><i style="width:${v == null ? 0 : Math.round(v)}%"></i></div><b>${pct(v)}</b></div>`).join('')}</div>` : '<p class="empty">لا توجد فصول بعد.</p>'}</div>
    <div class="card"><h3>الاختبارات القادمة <span class="c">${upcoming.length}</span></h3>
      ${upcoming.length ? `<ul class="list">${upcoming.slice(0, 6).map(e => `<li><div>${esc(e.title)}<div class="meta">${esc(cName(e.classId))} · من ${e.maxScore}</div></div><span class="tag c-navy">${fmtDate(e.date)}</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد اختبارات قادمة.</p>'}</div>
    <div class="card"><h3>طلاب يحتاجون متابعة <span class="c">بناءً على البيانات المسجّلة</span></h3>
      ${follow.length ? `<ul class="list">${follow.map(({s, reasons}) => `<li><div><a class="lnk" href="#profile-${s.id}">${esc(s.name)}</a><div class="meta">${esc(cName(s.classId))} · رقم ${esc(s.schoolNo)}</div></div><span class="tag c-amber">${esc(reasons.join(' · '))}</span></li>`).join('')}</ul>` : '<p class="empty">لا يوجد طلاب يحتاجون متابعة حاليًا 🎉</p>'}</div>
    <div class="card"><h3>آخر الأنشطة</h3>${acts.length ? `<ul class="list">${acts.map(a => `<li><span>${esc(a.text)}</span><span class="meta">${fmtTime(a.at)}</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد أنشطة.</p>'}</div>
  </div>`;
  $('#app').innerHTML = shell(user, 'teacher', inner);
  $$('.qa').forEach(b => b.onclick = () => { const [, t, to, x] = quick[b.dataset.i]; if (!to) return toast(`«${t}» ضمن المرحلة الرابعة (المكتبة).`); UI.pending = x || null; go(to); });
}};
function followList(students, att) {
  return students.map(s => {
    const p = Data.studentPct(s.id), mine = att.filter(x => x.studentId === s.id);
    const abs = mine.filter(x => x.status === 'absent').length, miss = mine.filter(x => x.hw === 'missing').length;
    const r = []; if (p != null && p < 60) r.push('المتوسط ' + pct(p)); if (abs >= 2) r.push(abs + ' أيام غياب'); if (miss >= 3) r.push(miss + ' واجبات ناقصة');
    return {s, reasons:r};
  }).filter(x => x.reasons.length);
}

/* =================== Classes =================== */
PAGES.classes = {roles:['teacher','admin'], render(user) {
  const classes = Data.classes(user); const p = planOf(user);
  const inner = `
  <div class="page-h"><div><h1>الفصول الدراسية</h1><p>${classes.length} فصول${p.maxClasses !== Infinity && user.role === 'teacher' ? ` · باقتك تسمح بـ ${p.maxClasses}` : ''}</p></div>
    <div class="cta"><button class="btn btn-line" id="bsch">أنظمة الدرجات</button><button class="btn btn-teal" id="badd">+ فصل جديد</button></div></div>
  ${classes.length ? `<div class="grid g3">${classes.map(c => {
    const st = DB.students.filter(s => s.classId === c.id); const v = avg(st.map(s => Data.studentPct(s.id)).filter(x => x != null));
    return `<div class="ccard"><div class="top"><div><h4>${esc(c.section)}</h4><div class="meta">${esc(c.grade)} · ${esc(c.subject)}</div><div class="meta">${esc(c.term)} · ${esc(c.year)}</div></div><span class="tag c-teal">${pct(v)}</span></div>
      <div class="meta">${st.length} طالب · نظام: ${esc(Data.scheme(c).name)}</div>
      <div class="acts"><a class="btn btn-line btn-sm" href="#followup" data-c="${c.id}">المتابعة</a><a class="btn btn-line btn-sm" href="#grades" data-c="${c.id}">الدرجات</a><a class="btn btn-line btn-sm" href="#students" data-c="${c.id}">الطلاب</a><button class="btn btn-line btn-sm" data-edit="${c.id}">تعديل</button><button class="btn btn-red btn-sm" data-del="${c.id}">حذف</button></div></div>`; }).join('')}</div>`
    : '<div class="card empty">لا توجد فصول بعد. اضغط «فصل جديد» للبدء.</div>'}`;
  $('#app').innerHTML = shell(user, 'classes', inner);
  $$('[data-c]').forEach(a => a.addEventListener('click', () => { UI.sel.cls = a.dataset.c; }));
  $('#badd').onclick = () => editClass(user, null);
  $('#bsch').onclick = () => editSchemes(user);
  $$('[data-edit]').forEach(b => b.onclick = () => editClass(user, Data.cls(user, b.dataset.edit)));
  $$('[data-del]').forEach(b => b.onclick = async () => {
    const c = Data.cls(user, b.dataset.del); if (!c || !guardWrite(user)) return;
    if (DB.students.some(s => s.classId === c.id)) return toast('انقل طلاب الفصل أو احذفهم أولًا، ثم احذف الفصل.');
    if (!await confirmAction(`حذف فصل «${c.section}» وكل اختباراته ودرجاته وسجلات متابعته؟`)) return;
    const ex = new Set(DB.exams.filter(e => e.classId === c.id).map(e => e.id));
    DB.grades = DB.grades.filter(g => !ex.has(g.examId)); DB.exams = DB.exams.filter(e => e.classId !== c.id);
    DB.daily = DB.daily.filter(d => d.classId !== c.id); DB.classes = DB.classes.filter(x => x.id !== c.id);
    audit('class', c.id, 'delete', c.section, null, `حذف فصل ${c.section}`); log(`حذف فصل ${c.section}`); save(); route();
  });
}};
async function editClass(user, c) {
  if (!guardWrite(user)) return; if (!c && user.role === 'teacher' && !checkLimit(user, 'classes')) return;
  const owner = c ? c.teacherId : (user.role === 'admin' ? (DB.users.find(u => u.username === 'teacher') || user).id : user.id);
  const schemes = DB.schemes.filter(s => s.teacherId === owner);
  const v = await formDialog(c ? 'تعديل الفصل' : 'فصل جديد', [
    {k:'grade', label:'الصف', value:c?.grade || 'الصف العاشر', required:true},
    {k:'section', label:'اسم/رقم الفصل', value:c?.section || '', required:true, attrs:'placeholder="مثال: 10/1"'},
    {k:'subject', label:'المادة', value:c?.subject || 'كيمياء', required:true},
    {k:'term', label:'الفصل الدراسي', type:'select', value:c?.term || 'الفصل الدراسي الأول', options:[['الفصل الدراسي الأول','الفصل الدراسي الأول'],['الفصل الدراسي الثاني','الفصل الدراسي الثاني']]},
    {k:'year', label:'العام الدراسي', value:c?.year || '2026/2027', required:true},
    {k:'schemeId', label:'نظام الدرجات', type:'select', value:c?.schemeId, options:schemes.map(s => [s.id, s.name])},
  ]);
  if (!v) return;
  if (c) { Object.assign(c, v); audit('class', c.id, 'edit', null, v.section, `تعديل فصل ${v.section}`); log(`تعديل فصل ${v.section}`); }
  else { if (!schemes.length) { const s = defaultScheme(owner); DB.schemes.push(s); v.schemeId = s.id; } DB.classes.push({id:uid('c'), teacherId:owner, ...v}); log(`إنشاء فصل ${v.section}`); }
  save(); toast('تم الحفظ ✔'); route();
}
/* محرر أنظمة الدرجات: بنود وأوزان لكل مادة */
function editSchemes(user) {
  const owner = user.role === 'admin' ? (DB.users.find(u => u.username === 'teacher') || user).id : user.id;
  const list = DB.schemes.filter(s => s.teacherId === owner);
  let cur = JSON.parse(JSON.stringify(list[0] || defaultScheme(owner)));
  const o = document.createElement('div'); o.className = 'modal'; document.body.appendChild(o);
  const draw = () => {
    const total = cur.items.reduce((n, i) => n + (+i.weight || 0), 0);
    o.innerHTML = `<div class="mbox wide"><h3>أنظمة الدرجات</h3>
      <label class="fl">النظام</label><select class="inp" id="ssel">${list.map(s => `<option value="${s.id}" ${s.id === cur.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}<option value="__new" ${list.some(s => s.id === cur.id) ? '' : 'selected'}>+ نظام جديد…</option></select>
      <label class="fl">اسم النظام</label><input class="inp" id="sname" value="${esc(cur.name)}">
      <label class="fl">البنود والأوزان (المجموع ${total}٪)</label>
      ${cur.items.map((it, i) => `<div class="toolbar" style="margin-bottom:6px"><input class="inp" data-n="${i}" value="${esc(it.name)}"><input class="inp" style="flex:0 0 80px" type="number" min="0" max="100" data-w="${i}" value="${it.weight}"><button class="btn btn-red btn-sm" data-rm="${i}">×</button></div>`).join('')}
      <button class="btn btn-line btn-sm" id="sadd">+ بند</button>
      <p class="empty">النسبة النهائية للطالب = متوسط كل بند × وزنه. البنود التي لا توجد بها درجات تُستبعد ويُعاد توزيع الأوزان.</p>
      <div id="serr" class="err hidden"></div>
      <div class="cta" style="margin-top:12px"><button class="btn btn-teal" id="ssave">حفظ</button><button class="btn btn-line" id="sclose">إغلاق</button></div></div>`;
    o.querySelector('#ssel').onchange = e => { cur = e.target.value === '__new' ? {...defaultScheme(owner), name:'نظام جديد'} : JSON.parse(JSON.stringify(list.find(s => s.id === e.target.value))); draw(); };
    const sync = () => { cur.name = o.querySelector('#sname').value; o.querySelectorAll('[data-n]').forEach(x => cur.items[x.dataset.n].name = x.value); o.querySelectorAll('[data-w]').forEach(x => cur.items[x.dataset.w].weight = +x.value || 0); };
    o.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { sync(); const it = cur.items[b.dataset.rm]; if (DB.exams.some(e => e.category === it.key && DB.classes.find(c => c.id === e.classId && c.schemeId === cur.id))) return toast('يوجد تقييمات على هذا البند؛ لا يمكن حذفه.'); cur.items.splice(b.dataset.rm, 1); draw(); });
    o.querySelector('#sadd').onclick = () => { sync(); cur.items.push({key:uid('k'), name:'بند جديد', weight:10}); draw(); };
    o.querySelector('#sclose').onclick = () => { o.remove(); route(); };
    o.querySelector('#ssave').onclick = () => {
      sync(); if (!guardWrite(user)) return;
      const t = cur.items.reduce((n, i) => n + i.weight, 0), err = o.querySelector('#serr');
      if (!cur.items.length || t !== 100) { err.textContent = 'مجموع الأوزان يجب أن يساوي 100٪ (الآن ' + t + '٪).'; err.classList.remove('hidden'); return; }
      const i = DB.schemes.findIndex(s => s.id === cur.id); if (i >= 0) DB.schemes[i] = cur; else { DB.schemes.push(cur); list.push(cur); }
      audit('scheme', cur.id, 'edit', null, cur.items.map(x => x.name + ' ' + x.weight + '%').join('، '), `تعديل نظام الدرجات «${cur.name}»`); save(); toast('تم حفظ نظام الدرجات ✔'); draw();
    };
  };
  draw();
}

/* =================== Students =================== */
PAGES.students = {roles:['teacher','admin'], render(user) {
  const cls = UI.sel.studentsCls ?? UI.sel.cls ?? ''; const q = UI.sel.q || '';
  const all = Data.students(user);
  const list = all.filter(s => (!cls || s.classId === cls) && (!q || s.name.includes(q) || s.schoolNo.includes(q))).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  const cName = id => (DB.classes.find(x => x.id === id) || {}).section || '—';
  const absN = id => DB.daily.filter(d => d.studentId === id && d.status === 'absent').length;
  const inner = `
  <div class="page-h"><div><h1>الطلاب</h1><p>${all.length} طالب${planOf(user).maxStudents !== Infinity && user.role === 'teacher' ? ` · باقتك تسمح بـ ${planOf(user).maxStudents}` : ''}</p></div>
    <div class="cta"><button class="btn btn-line" id="bexp">تصدير CSV</button><button class="btn btn-line" id="bimp">استيراد Excel / CSV</button><button class="btn btn-teal" id="badd">+ طالب</button></div></div>
  <div class="toolbar"><input class="inp" id="q" placeholder="ابحث بالاسم أو الرقم المدرسي" value="${esc(q)}"><select class="inp" id="fc">${classOptions(user, cls, true)}</select></div>
  <div class="card"><div class="tbl"><table class="t"><thead><tr><th>الاسم</th><th>الرقم</th><th>الفصل</th><th class="c">النسبة</th><th class="c">غياب</th><th></th></tr></thead><tbody>
  ${list.map(s => `<tr><td><a class="lnk" href="#profile-${s.id}">${esc(s.name)}</a></td><td>${esc(s.schoolNo)}</td><td>${esc(cName(s.classId))}</td><td class="c">${pct(Data.studentPct(s.id))}</td><td class="c">${absN(s.id)}</td>
    <td style="white-space:nowrap"><button class="btn btn-line btn-sm" data-edit="${s.id}">تعديل</button> <button class="btn btn-line btn-sm" data-move="${s.id}">نقل</button> <button class="btn btn-red btn-sm" data-del="${s.id}">حذف</button></td></tr>`).join('')}
  </tbody></table></div>${list.length ? '' : '<p class="empty">لا يوجد طلاب مطابقون.</p>'}</div>`;
  $('#app').innerHTML = shell(user, 'students', inner);
  $('#q').oninput = e => { UI.sel.q = e.target.value; clearTimeout(UI.qt); UI.qt = setTimeout(() => { route(); const i = $('#q'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 250); };
  $('#fc').onchange = e => { UI.sel.studentsCls = e.target.value; route(); };
  $('#badd').onclick = () => editStudent(user, null);
  $('#bimp').onclick = () => importStudents(user);
  $('#bexp').onclick = () => { const rows = [['الاسم','الرقم المدرسي','الفصل','النسبة']].concat(list.map(s => [s.name, s.schoolNo, cName(s.classId), Math.round(Data.studentPct(s.id) ?? 0)])); downloadFile(`students-${today()}.csv`, '﻿' + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv'); };
  $$('[data-edit]').forEach(b => b.onclick = () => editStudent(user, Data.student(user, b.dataset.edit)));
  $$('[data-move]').forEach(b => b.onclick = () => moveStudent(user, Data.student(user, b.dataset.move)));
  $$('[data-del]').forEach(b => b.onclick = () => deleteStudent(user, Data.student(user, b.dataset.del)));
  if (UI.pending === 'add') { UI.pending = null; editStudent(user, null); }
}};
async function editStudent(user, s) {
  if (!guardWrite(user)) return;
  const classes = Data.classes(user); if (!classes.length) return toast('أنشئ فصلًا أولًا من صفحة الفصول.');
  if (!s && user.role === 'teacher' && !checkLimit(user, 'students')) return;
  const v = await formDialog(s ? 'تعديل بيانات الطالب' : 'إضافة طالب', [
    {k:'name', label:'الاسم الكامل', value:s?.name, required:true},
    {k:'schoolNo', label:'الرقم المدرسي', value:s?.schoolNo, required:true, attrs:'dir="ltr"'},
    {k:'classId', label:'الفصل', type:'select', value:s?.classId || UI.sel.studentsCls || UI.sel.cls, options:classes.map(c => [c.id, c.section + ' · ' + c.subject])},
    {k:'phone', label:'هاتف ولي الأمر (اختياري)', value:s?.phone, attrs:'dir="ltr" inputmode="tel"'},
  ], 'حفظ', v => DB.students.some(x => x.id !== s?.id && x.teacherId === (s?.teacherId || DB.classes.find(c => c.id === v.classId).teacherId) && x.schoolNo === v.schoolNo) ? 'هذا الرقم المدرسي مسجّل لطالب آخر.' : null);
  if (!v) return;
  if (s) { for (const k of ['name','schoolNo','classId','phone']) if (s[k] !== v[k]) audit('student', s.id, k, s[k], v[k], `تعديل بيانات ${v.name}`); Object.assign(s, v); log(`تعديل بيانات الطالب ${v.name}`); }
  else { const teacherId = DB.classes.find(c => c.id === v.classId).teacherId; const n = {id:uid('s'), teacherId, note:'', ...v}; DB.students.push(n); audit('student', n.id, 'create', null, v.name, `إضافة طالب ${v.name}`); log(`إضافة طالب ${v.name}`); }
  save(); toast('تم الحفظ ✔'); route();
}
async function moveStudent(user, s) {
  if (!s || !guardWrite(user)) return;
  const v = await formDialog(`نقل ${s.name}`, [{k:'classId', label:'إلى الفصل', type:'select', value:s.classId, options:DB.classes.filter(c => c.teacherId === s.teacherId).map(c => [c.id, c.section + ' · ' + c.subject])}], 'نقل');
  if (!v || v.classId === s.classId) return;
  const from = DB.classes.find(c => c.id === s.classId)?.section, to = DB.classes.find(c => c.id === v.classId)?.section;
  audit('student', s.id, 'classId', from, to, `نقل ${s.name}`); s.classId = v.classId; log(`نقل ${s.name} من ${from} إلى ${to}`); save(); toast('تم النقل ✔'); route();
}
async function deleteStudent(user, s) {
  if (!s || !guardWrite(user)) return;
  if (!await confirmAction(`حذف الطالب «${s.name}» وكل درجاته وسجلات متابعته وحسابه؟ لا يمكن التراجع.`)) return;
  DB.grades = DB.grades.filter(g => g.studentId !== s.id); DB.daily = DB.daily.filter(d => d.studentId !== s.id);
  DB.users = DB.users.filter(u => u.studentId !== s.id); DB.students = DB.students.filter(x => x.id !== s.id);
  audit('student', s.id, 'delete', s.name, null, `حذف طالب ${s.name}`); log(`حذف الطالب ${s.name}`); save(); toast('تم الحذف'); go('students');
}

/* ---------- Import from Excel / CSV ---------- */
function parseCSV(text) {
  text = text.replace(/^﻿/, ''); const first = text.split(/\r?\n/)[0] || '';
  const d = [',', ';', '\t'].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) { const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true; else if (ch === d) { row.push(f); f = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += ch; }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim()));
}
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
/* قارئ xlsx مدمج بدون مكتبات (يعمل بدون إنترنت) */
async function readXlsx(buf) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf); let eocd = -1;
  for (let i = u8.length - 22; i >= 0; i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('not zip');
  const files = {}; let p = dv.getUint32(eocd + 16, true); const n = dv.getUint16(eocd + 10, true);
  for (let k = 0; k < n; k++) {
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl)); files[name] = {method, csize, off}; p += 46 + nl + el + cl;
  }
  const read = async name => { const f = files[name]; if (!f) return null;
    const start = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true), data = u8.subarray(start, start + f.csize);
    if (f.method === 0) return new TextDecoder().decode(data);
    const st = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')); return await new Response(st).text(); };
  const xml = t => new DOMParser().parseFromString(t, 'application/xml');
  const ss = []; const sst = await read('xl/sharedStrings.xml');
  if (sst) for (const si of xml(sst).getElementsByTagName('si')) ss.push([...si.getElementsByTagName('t')].map(t => t.textContent).join(''));
  const sheetName = Object.keys(files).filter(f => /^xl\/worksheets\/sheet\d+\.xml$/.test(f)).sort()[0];
  const doc = xml(await read(sheetName)); const rows = [];
  const col = ref => { let c = 0; for (const ch of ref.replace(/\d+/g, '')) c = c * 26 + ch.charCodeAt(0) - 64; return c - 1; };
  for (const r of doc.getElementsByTagName('row')) { const row = [];
    for (const c of r.getElementsByTagName('c')) { const t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0]?.textContent ?? '';
      row[col(c.getAttribute('r') || 'A1')] = t === 's' ? ss[+v] : t === 'inlineStr' ? [...c.getElementsByTagName('t')].map(x => x.textContent).join('') : v; }
    rows.push([...row].map(x => x ?? '')); }
  return rows.filter(r => r.some(c => String(c).trim()));
}
async function readRows(file) {
  if (/\.csv$|\.txt$/i.test(file.name)) return parseCSV(await file.text());
  if (/\.xlsx$/i.test(file.name)) { try { return await readXlsx(await file.arrayBuffer()); } catch (e) { /* fall back to SheetJS */ } }
  if (!window.XLSX) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
  const wb = XLSX.read(await file.arrayBuffer(), {type:'array'});
  return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header:1, raw:false, defval:''}).filter(r => r.some(c => String(c).trim()));
}
function mapRows(rows) {
  const h = (rows[0] || []).map(x => String(x).trim());
  let ni = h.findIndex(x => /اسم|name/i.test(x)), di = h.findIndex(x => /رقم|مدني|number|no\b|id/i.test(x)), start = 1;
  if (ni < 0) { start = 0; ni = 0; di = 1; const r0 = rows[0] || []; if (/^\d+$/.test(String(r0[0]).trim()) && r0.length > 1) { ni = 1; di = 0; } }
  return rows.slice(start).map(r => ({name:String(r[ni] ?? '').trim().replace(/\s+/g, ' '), schoolNo:String(r[di] ?? '').trim()})).filter(x => x.name);
}
function importStudents(user) {
  if (!guardWrite(user)) return; const classes = Data.classes(user); if (!classes.length) return toast('أنشئ فصلًا أولًا.');
  const o = document.createElement('div'); o.className = 'modal'; document.body.appendChild(o);
  o.innerHTML = `<div class="mbox wide"><h3>استيراد الطلاب من Excel أو CSV</h3>
    <p class="empty">الملف يحتوي عمود «الاسم» وعمود «الرقم المدرسي» (الصف الأول عناوين). بدون عناوين: العمود الأول الاسم والثاني الرقم.</p>
    <label class="fl">إلى الفصل</label><select class="inp" id="ic">${classOptions(user, UI.sel.studentsCls || UI.sel.cls)}</select>
    <label class="fl">الملف</label><div class="drop"><input type="file" id="if" accept=".csv,.xlsx,.xls,.txt" class="inp"></div>
    <div id="ipv"></div><div id="ierr" class="err hidden"></div>
    <div class="cta" style="margin-top:12px"><button class="btn btn-teal" id="iok" disabled>استيراد</button><button class="btn btn-line" id="ix">إلغاء</button></div></div>`;
  let items = [];
  o.querySelector('#ix').onclick = () => o.remove();
  o.querySelector('#if').onchange = async e => {
    const f = e.target.files[0], err = o.querySelector('#ierr'); err.classList.add('hidden'); if (!f) return;
    try { items = mapRows(await readRows(f)); } catch { err.textContent = 'تعذّرت قراءة الملف. جرّب حفظه بصيغة CSV (UTF-8).'; err.classList.remove('hidden'); return; }
    const owner = DB.classes.find(c => c.id === o.querySelector('#ic').value).teacherId;
    const nos = new Set(DB.students.filter(s => s.teacherId === owner).map(s => s.schoolNo));
    items.forEach(it => it.dup = !!it.schoolNo && nos.has(it.schoolNo));
    const ok = items.filter(i => !i.dup);
    o.querySelector('#ipv').innerHTML = `<p style="margin:10px 0"><b>${ok.length}</b> طالب جاهز للاستيراد${items.length - ok.length ? ` · <span style="color:var(--red)">${items.length - ok.length} مكرر سيتم تجاهله</span>` : ''}</p>
      <div class="tbl" style="max-height:220px;overflow:auto"><table class="t"><tr><th>الاسم</th><th>الرقم</th><th></th></tr>${items.slice(0, 100).map(i => `<tr><td>${esc(i.name)}</td><td>${esc(i.schoolNo) || '—'}</td><td>${i.dup ? '<span class="tag c-red">مكرر</span>' : ''}</td></tr>`).join('')}</table></div>`;
    o.querySelector('#iok').disabled = !ok.length;
  };
  o.querySelector('#iok').onclick = () => {
    const cid = o.querySelector('#ic').value, owner = DB.classes.find(c => c.id === cid).teacherId; const ok = items.filter(i => !i.dup);
    const ownerUser = DB.users.find(u => u.id === owner);
    if (ownerUser && !checkLimit(ownerUser, 'students', ok.length)) return;
    let n = 0; for (const it of ok) { DB.students.push({id:uid('s'), teacherId:owner, name:it.name, schoolNo:it.schoolNo || String(Date.now()).slice(-6) + n, classId:cid, phone:'', note:''}); n++; }
    audit('student', cid, 'import', null, n, `استيراد ${n} طالب إلى ${DB.classes.find(c => c.id === cid).section}`); log(`استيراد ${n} طالب`); save(); o.remove(); toast(`تم استيراد ${n} طالب ✔`); route();
  };
}

/* =================== Student profile =================== */
PAGES.profile = {roles:['teacher','admin'], render(user, id) {
  const s = Data.student(user, id); if (!s) return go('students');
  const c = DB.classes.find(x => x.id === s.classId), sch = Data.scheme(c);
  const d = DB.daily.filter(x => x.studentId === s.id).sort((a, b) => b.date.localeCompare(a.date));
  const n = k => d.filter(x => x.status === k).length;
  const rate = d.length ? (n('present') + n('late')) / d.length * 100 : null;
  const p = Data.studentPct(s.id), ex = Data.examPct(s.id);
  const exams = DB.exams.filter(e => e.classId === s.classId && e.date <= today()).sort((a, b) => a.date.localeCompare(b.date));
  const cat = it => avg(exams.filter(e => e.category === it.key).map(e => { const g = DB.grades.find(x => x.examId === e.id && x.studentId === s.id); return g ? g.score / e.maxScore * 100 : null; }).filter(v => v != null));
  const here = d.filter(x => x.status !== 'absent');
  const notes = d.filter(x => x.beh || x.aca);
  const acct = DB.users.find(u => u.studentId === s.id);
  const W = 600, H = 150, pts = ex.map((x, i) => [ex.length === 1 ? W / 2 : 20 + i * (W - 40) / (ex.length - 1), H - 15 - x.p / 100 * (H - 30)]);
  const inner = `
  <div class="page-h"><div><h1>${esc(s.name)}</h1><p>${esc(c?.grade || '')} · ${esc(c?.section || '')} · ${esc(c?.subject || '')} · الرقم المدرسي ${esc(s.schoolNo)}</p></div>
    <div class="cta acts"><button class="btn btn-line" id="bpr">طباعة / PDF</button><button class="btn btn-line" id="bed">تعديل</button><button class="btn btn-line" id="bacc">${acct ? 'إعادة كلمة مرور الطالب' : 'إنشاء حساب للطالب'}</button></div></div>
  <div class="grid g4">${statCard(I.grade,'c-teal',pct(p),'النسبة الموزونة · ' + level(p))}${statCard(I.check,'c-navy',pct(rate),'نسبة الحضور')}${statCard(I.x,'c-red',n('absent'),'أيام الغياب')}${statCard(I.clock,'c-amber',n('late'),'مرات التأخير')}</div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h3>الدرجات في جميع الاختبارات</h3>${exams.length ? `<div class="tbl"><table class="t"><thead><tr><th>التقييم</th><th>البند</th><th class="c">الدرجة</th><th class="c">النسبة</th></tr></thead><tbody>${exams.map(e => { const g = DB.grades.find(x => x.examId === e.id && x.studentId === s.id); return `<tr><td>${esc(e.title)}<div class="meta">${fmtDate(e.date)}</div></td><td>${esc((sch.items.find(i => i.key === e.category) || {}).name || '—')}</td><td class="c">${g ? g.score + ' / ' + e.maxScore : '—'}</td><td class="c">${g ? pct(g.score / e.maxScore * 100) : '—'}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="empty">لا توجد تقييمات.</p>'}</div>
    <div class="card"><h3>حسب بنود نظام الدرجات</h3><div class="bars">${sch.items.map(it => { const v = cat(it); return `<div class="bar-row"><span>${esc(it.name)} <small class="meta">${it.weight}٪</small></span><div class="bar"><i style="width:${v == null ? 0 : Math.round(v)}%"></i></div><b>${pct(v)}</b></div>`; }).join('')}</div></div>
    <div class="card"><h3>سجل التطور خلال العام</h3>${ex.length ? `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line x1="0" x2="${W}" y1="${H - 15 - .6 * (H - 30)}" y2="${H - 15 - .6 * (H - 30)}" stroke="#FCA5A5" stroke-dasharray="4 4"/><polyline fill="none" stroke="#14B8A6" stroke-width="3" points="${pts.map(q => q.join(',')).join(' ')}" vector-effect="non-scaling-stroke"/>${pts.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#0B1F4B"/>`).join('')}</svg><p class="meta">كل نقطة اختبار مرتّبة زمنيًا · الخط الأحمر = 60٪</p>` : '<p class="empty">لا توجد بيانات كافية.</p>'}</div>
    <div class="card"><h3>المتابعة الصفية <span class="c">${d.length} يوم مسجّل</span></h3><dl class="kv">
      <dt>المشاركة (مجموع النقاط)</dt><dd>${here.reduce((t, x) => t + (+x.part || 0), 0)}</dd>
      <dt>إحضار الكتاب</dt><dd>${here.filter(x => x.book).length} / ${here.filter(x => x.book != null).length}</dd>
      <dt>الدفتر</dt><dd>${here.filter(x => x.notebook).length} / ${here.filter(x => x.notebook != null).length}</dd>
      <dt>الواجبات المنجزة</dt><dd>${here.filter(x => x.hw === 'done').length} · ناقص ${here.filter(x => x.hw === 'missing').length}</dd>
      <dt>الأنشطة</dt><dd>${here.filter(x => x.activity).length}</dd>
      <dt>مستوى التحصيل</dt><dd>${level(p)}</dd></dl></div>
    <div class="card"><h3>السلوك والملاحظات الأكاديمية</h3>${notes.length ? `<ul class="list">${notes.map(x => `<li><div>${x.beh ? `<span class="tag c-amber">سلوك</span> ${esc(x.beh)}` : ''}${x.beh && x.aca ? '<br>' : ''}${x.aca ? `<span class="tag c-navy">أكاديمي</span> ${esc(x.aca)}` : ''}</div><span class="meta">${fmtDate(x.date)}</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد ملاحظات.</p>'}</div>
    <div class="card"><h3>ملاحظات المعلم</h3><textarea class="inp" id="tnote" rows="4" placeholder="ملاحظات عامة عن الطالب…">${esc(s.note)}</textarea><button class="btn btn-teal btn-sm" id="bnote" style="margin-top:8px">حفظ الملاحظة</button></div>
    <div class="card"><h3>سجل الحضور</h3><ul class="list">${d.slice(0, 10).map(x => `<li><span>${fmtDate(x.date)}</span><span class="tag ${STAT[x.status][1]}">${STAT[x.status][0]}</span></li>`).join('') || '<li class="empty">لا يوجد</li>'}</ul></div>
  </div>`;
  $('#app').innerHTML = shell(user, 'students', inner);
  $('#bpr').onclick = printPage;
  $('#bed').onclick = () => editStudent(user, s);
  $('#bnote').onclick = () => { if (!guardWrite(user)) return; const v = $('#tnote').value.trim(); if (v !== s.note) { audit('student', s.id, 'note', s.note, v, `ملاحظة المعلم – ${s.name}`); s.note = v; save(); } toast('تم حفظ الملاحظة ✔'); };
  $('#bacc').onclick = async () => {
    if (Cloud.on) return toast('حسابات الطلاب في النسخة السحابية: الخطوة القادمة من التطوير.');
    if (!guardWrite(user)) return; const pw = randPass();
    if (acct) { if (!await confirmAction(`إعادة تعيين كلمة مرور ${s.name}؟`)) return; acct.pass = await hashPass(acct.username, pw); }
    else { let un = 's' + s.schoolNo.replace(/\D/g, ''); if (DB.users.some(u => u.username === un)) un += Math.floor(Math.random() * 90 + 10); DB.users.push({id:uid('u'), role:'student', username:un, name:s.name, studentId:s.id, ownerId:s.teacherId, pass:await hashPass(un, pw)}); }
    const a = DB.users.find(u => u.studentId === s.id); log(`${acct ? 'إعادة كلمة مرور' : 'إنشاء حساب'} الطالب ${s.name}`); save();
    await formDialog('بيانات دخول الطالب', [{type:'html', html:`<p>سلّم هذه البيانات للطالب (لن تظهر مرة أخرى):</p><div class="demo" dir="ltr" style="text-align:center;font-size:1.1rem">username: <b>${esc(a.username)}</b><br>password: <b>${esc(pw)}</b></div>`}], 'تم');
    route();
  };
}};

/* =================== Daily follow-up =================== */
PAGES.followup = {roles:['teacher','admin'], render(user) {
  const c = pickClass(user); if (!c) { $('#app').innerHTML = shell(user, 'followup', '<div class="card empty">أنشئ فصلًا وأضف طلابًا أولًا.</div>'); return; }
  UI.sel.cls = c.id; const date = UI.sel.date || today();
  const sts = DB.students.filter(s => s.classId === c.id).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  const rec = sid => DB.daily.find(d => d.studentId === sid && d.date === date);
  const cnt = k => sts.filter(s => rec(s.id)?.status === k).length;
  const ro = !canWrite(user);
  const row = s => { const r = rec(s.id) || {}; const on = (k, v) => r[k] === v ? 'on' : ''; const off = r.status === 'absent';
    return `<div class="frow" data-s="${s.id}"><div class="h"><div class="nm"><a class="lnk" href="#profile-${s.id}">${esc(s.name)}</a><small>${esc(s.schoolNo)}</small></div>
      <div class="seg"><button class="p ${on('status','present')}" data-k="status" data-v="present">حاضر</button><button class="l ${on('status','late')}" data-k="status" data-v="late">متأخر</button><button class="a ${on('status','absent')}" data-k="status" data-v="absent">غائب</button></div></div>
      <div class="ctl" ${off ? 'style="opacity:.45;pointer-events:none"' : ''}>
        <span class="step"><button data-part="-1">−</button><b title="المشاركة">${r.part || 0}</b><button data-part="1">+</button></span><span class="meta">مشاركة</span>
        <button class="chip ${r.book === true ? 'on' : r.book === false ? 'bad' : ''}" data-t="book">الكتاب</button>
        <button class="chip ${r.notebook === true ? 'on' : r.notebook === false ? 'bad' : ''}" data-t="notebook">الدفتر</button>
        <button class="chip ${r.hw === 'done' ? 'on' : r.hw === 'missing' ? 'bad' : ''}" data-t="hw">الواجب</button>
        <button class="chip ${r.activity === true ? 'on' : r.activity === false ? 'bad' : ''}" data-t="activity">النشاط</button>
      </div>
      <div class="notes"><input class="inp" data-note="beh" placeholder="ملاحظة سلوكية" value="${esc(r.beh)}"><input class="inp" data-note="aca" placeholder="ملاحظة أكاديمية" value="${esc(r.aca)}"></div></div>`; };
  const inner = `
  <div class="page-h"><div><h1>المتابعة اليومية</h1><p>اضغط على الحالة أمام كل طالب – الحفظ تلقائي. الأزرار: ضغطة = ✓ ، ضغطتان = ✗ ، ثالثة = فارغ.</p></div></div>
  <div class="toolbar"><select class="inp" id="fc">${classOptions(user, c.id)}</select><input class="inp" type="date" id="fd" value="${date}" max="${today()}" style="flex:0 1 170px"><button class="btn btn-line" id="ball" ${ro ? 'disabled' : ''}>الكل حاضر</button></div>
  <div class="pill-sum"><span class="tag c-teal">حاضر ${cnt('present')}</span><span class="tag c-amber">متأخر ${cnt('late')}</span><span class="tag c-red">غائب ${cnt('absent')}</span><span class="tag c-navy">لم يُسجَّل ${sts.length - cnt('present') - cnt('late') - cnt('absent')}</span><span class="meta">${fmtDateY(date)}</span></div>
  <div class="flist">${sts.map(row).join('') || '<div class="card empty">لا يوجد طلاب في هذا الفصل.</div>'}</div>`;
  $('#app').innerHTML = shell(user, 'followup', inner);
  $('#fc').onchange = e => { UI.sel.cls = e.target.value; route(); };
  $('#fd').onchange = e => { UI.sel.date = e.target.value || today(); route(); };
  const upsert = (sid, patch) => {
    if (!guardWrite(user)) return false;
    const st = DB.students.find(x => x.id === sid); let r = rec(sid);
    if (!r) { r = {id:uid('d'), studentId:sid, classId:c.id, date, status:'present', part:0, book:null, notebook:null, hw:null, activity:null, beh:'', aca:''}; DB.daily.push(r); }
    const L = {status:'الحضور', part:'المشاركة', book:'الكتاب', notebook:'الدفتر', hw:'الواجب', activity:'النشاط', beh:'ملاحظة سلوكية', aca:'ملاحظة أكاديمية'};
    for (const [k, v] of Object.entries(patch)) if (r[k] !== v) { audit('daily', r.id, k, r[k], v, `${L[k]} – ${st.name} – ${date}`); r[k] = v; }
    r.by = user.id; r.at = Date.now(); save(); return true;
  };
  $('#ball').onclick = () => { if (!guardWrite(user)) return; sts.forEach(s => { if (!rec(s.id)) upsert(s.id, {status:'present'}); }); log(`تسجيل حضور ${c.section} – ${date}`); save(); route(); };
  $$('.frow').forEach(el => {
    const sid = el.dataset.s;
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (upsert(sid, {status:b.dataset.v})) route(); });
    el.querySelectorAll('[data-part]').forEach(b => b.onclick = () => { const r = rec(sid); if (upsert(sid, {part:Math.max(0, Math.min(10, (r?.part || 0) + +b.dataset.part))})) route(); });
    el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const k = b.dataset.t, r = rec(sid) || {}; const cyc = k === 'hw' ? [null, 'done', 'missing'] : [null, true, false]; const nx = cyc[(cyc.indexOf(r[k] ?? null) + 1) % 3]; if (upsert(sid, {[k]:nx})) route(); });
    el.querySelectorAll('[data-note]').forEach(i => i.onchange = () => { if (upsert(sid, {[i.dataset.note]:i.value.trim()})) toast('تم حفظ الملاحظة ✔'); });
  });
}};

/* =================== Grades =================== */
PAGES.grades = {roles:['teacher','admin'], render(user) {
  const c = pickClass(user); if (!c) { $('#app').innerHTML = shell(user, 'grades', '<div class="card empty">أنشئ فصلًا أولًا.</div>'); return; }
  UI.sel.cls = c.id; const sch = Data.scheme(c);
  const sts = DB.students.filter(s => s.classId === c.id).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  const exams = DB.exams.filter(e => e.classId === c.id).sort((a, b) => a.date.localeCompare(b.date));
  const g = (eid, sid) => DB.grades.find(x => x.examId === eid && x.studentId === sid);
  const catName = k => (sch.items.find(i => i.key === k) || {}).name || '—';
  const inner = `
  <div class="page-h"><div><h1>رصد الدرجات</h1><p>نظام الدرجات: ${esc(sch.name)} (${sch.items.map(i => esc(i.name) + ' ' + i.weight + '٪').join(' · ')})</p></div>
    <div class="cta"><button class="btn btn-line" id="bsch">نظام الدرجات</button><button class="btn btn-teal" id="bex">+ تقييم جديد</button></div></div>
  <div class="toolbar"><select class="inp" id="fc">${classOptions(user, c.id)}</select><span class="meta">اكتب الدرجة واضغط Enter أو انتقل للخانة التالية – الحفظ تلقائي وكل تعديل يُسجَّل.</span></div>
  <div class="card"><div class="tbl"><table class="t"><thead><tr><th class="sticky-col">الطالب</th>${exams.map(e => `<th class="c"><button class="lnk" data-ex="${e.id}" title="تعديل التقييم">${esc(e.title)}</button><div class="meta">${esc(catName(e.category))} · من ${e.maxScore}</div></th>`).join('')}<th class="c">النسبة الموزونة</th></tr></thead><tbody>
  ${sts.map(s => `<tr><td class="sticky-col"><a class="lnk" href="#profile-${s.id}">${esc(s.name)}</a></td>${exams.map(e => { const x = g(e.id, s.id); return `<td class="c"><input class="ginp" inputmode="decimal" data-e="${e.id}" data-s="${s.id}" value="${x ? x.score : ''}" aria-label="${esc(s.name)} – ${esc(e.title)}" ${canWrite(user) ? '' : 'readonly'}></td>`; }).join('')}<td class="c" data-pct="${s.id}"><b>${pct(Data.studentPct(s.id))}</b></td></tr>`).join('')}
  </tbody></table></div>${!exams.length ? '<p class="empty">لا توجد تقييمات. أضف تقييمًا جديدًا.</p>' : ''}${!sts.length ? '<p class="empty">لا يوجد طلاب في هذا الفصل.</p>' : ''}</div>`;
  $('#app').innerHTML = shell(user, 'grades', inner);
  $('#fc').onchange = e => { UI.sel.cls = e.target.value; route(); };
  $('#bsch').onclick = () => editSchemes(user);
  $('#bex').onclick = () => editExam(user, c, null);
  $$('[data-ex]').forEach(b => b.onclick = () => editExam(user, c, DB.exams.find(e => e.id === b.dataset.ex)));
  if (UI.pending === 'exam') { UI.pending = null; editExam(user, c, null); }
  $$('.ginp').forEach(inp => {
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const all = $$('.ginp'); const i = all.indexOf(inp); const cols = exams.length; (all[i + cols] || all[i + 1])?.focus(); } };
    inp.onchange = () => {
      if (!guardWrite(user)) { inp.value = g(inp.dataset.e, inp.dataset.s)?.score ?? ''; return; }
      const e = DB.exams.find(x => x.id === inp.dataset.e), s = DB.students.find(x => x.id === inp.dataset.s), v = num(inp.value), old = g(e.id, s.id);
      inp.classList.remove('bad', 'saved');
      if (v != null && (isNaN(v) || v < 0 || v > e.maxScore)) { inp.classList.add('bad'); toast(`الدرجة يجب أن تكون بين 0 و ${e.maxScore}`); return; }
      if (v == null) { if (old) { DB.grades = DB.grades.filter(x => x !== old); audit('grade', old.id, 'score', old.score, null, `حذف درجة «${e.title}» – ${s.name}`); } }
      else if (!old) { const n = {id:uid('g'), examId:e.id, studentId:s.id, score:v, at:Date.now(), by:user.id}; DB.grades.push(n); audit('grade', n.id, 'score', null, v, `رصد «${e.title}» – ${s.name}`); }
      else if (old.score !== v) { audit('grade', old.id, 'score', old.score, v, `تعديل «${e.title}» – ${s.name}`); old.score = v; old.at = Date.now(); old.by = user.id; }
      save(); inp.value = v ?? ''; inp.classList.add('saved'); $(`[data-pct="${s.id}"]`).innerHTML = `<b>${pct(Data.studentPct(s.id))}</b>`;
    };
  });
}};
async function editExam(user, c, e) {
  if (!guardWrite(user)) return; const sch = Data.scheme(c);
  const pr = formDialog(e ? 'تعديل التقييم' : 'تقييم جديد', [
    {k:'title', label:'العنوان', value:e?.title, required:true, attrs:'placeholder="مثال: اختبار قصير ٣"'},
    {k:'category', label:'البند في نظام الدرجات', type:'select', value:e?.category, options:sch.items.map(i => [i.key, `${i.name} (${i.weight}٪)`])},
    {k:'maxScore', label:'الدرجة العظمى', type:'number', value:e?.maxScore ?? 10, required:true, attrs:'min="0.5" step="0.5"'},
    {k:'date', label:'التاريخ', type:'date', value:e?.date || today(), required:true},
    ...(e ? [{type:'html', html:`<p style="margin-top:12px"><button type="button" class="btn btn-red btn-sm" id="delex">حذف هذا التقييم ودرجاته</button></p>`}] : []),
  ], 'حفظ', v => { const m = num(v.maxScore); if (!(m > 0)) return 'الدرجة العظمى غير صحيحة.'; if (e && DB.grades.some(g => g.examId === e.id && g.score > m)) return 'توجد درجات مرصودة أعلى من هذه الدرجة العظمى.'; return null; });
  const del = document.getElementById('delex');
  if (del && e) del.onclick = async () => {
    del.closest('.modal').remove();
    if (!await confirmAction(`حذف «${e.title}» وكل درجاته؟`)) return;
    DB.grades = DB.grades.filter(g => g.examId !== e.id); DB.exams = DB.exams.filter(x => x.id !== e.id);
    audit('exam', e.id, 'delete', e.title, null, `حذف التقييم «${e.title}»`); log(`حذف التقييم «${e.title}»`); save(); route();
  };
  const v = await pr;
  if (!v) return;
  v.maxScore = num(v.maxScore);
  if (e) { for (const k of ['title','category','maxScore','date']) if (e[k] !== v[k]) audit('exam', e.id, k, e[k], v[k], `تعديل التقييم «${v.title}»`); Object.assign(e, v); }
  else { const n = {id:uid('e'), classId:c.id, ...v}; DB.exams.push(n); audit('exam', n.id, 'create', null, v.title, `إنشاء تقييم «${v.title}» – ${c.section}`); log(`إنشاء تقييم «${v.title}» – ${c.section}`); }
  save(); toast('تم الحفظ ✔'); route();
}
/* =================== Audit log =================== */
PAGES.log = {roles:['teacher','admin'], render(user) {
  const f = UI.sel.logF || '', q = UI.sel.logQ || '';
  const mine = DB.audit.filter(a => user.role === 'admin' || a.by === user.id);
  const list = mine.filter(a => (!f || a.entity === f) && (!q || (a.label || '').includes(q))).slice(0, 300);
  const show = v => v === null || v === undefined || v === '' ? '—' : v === true ? '✓' : v === false ? '✗' : ({present:'حاضر', absent:'غائب', late:'متأخر', done:'منجز', missing:'ناقص'}[v] || String(v));
  const inner = `
  <div class="page-h"><div><h1>سجل التعديلات</h1><p>كل رصد أو تعديل يُسجَّل بالوقت والقيمة القديمة والجديدة · ${mine.length} عملية</p></div></div>
  <div class="toolbar"><input class="inp" id="lq" placeholder="ابحث باسم طالب أو تقييم" value="${esc(q)}"><select class="inp" id="lf"><option value="">كل الأنواع</option>${[['grade','الدرجات'],['daily','المتابعة اليومية'],['exam','التقييمات'],['student','الطلاب'],['class','الفصول'],['scheme','أنظمة الدرجات']].map(([k, t]) => `<option value="${k}" ${k === f ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
  <div class="card"><div class="tbl"><table class="t"><thead><tr><th>الوقت</th><th>العملية</th><th class="c">قبل</th><th class="c">بعد</th><th>بواسطة</th></tr></thead><tbody>
  ${list.map(a => `<tr><td style="white-space:nowrap">${fmtTime(a.at)}</td><td>${esc(a.label)}</td><td class="c">${esc(show(a.old))}</td><td class="c"><b>${esc(show(a.new))}</b></td><td class="meta">${esc(a.byName)}</td></tr>`).join('')}
  </tbody></table></div>${list.length ? '' : '<p class="empty">لا توجد عمليات مسجّلة بعد.</p>'}</div>`;
  $('#app').innerHTML = shell(user, 'log', inner);
  $('#lf').onchange = e => { UI.sel.logF = e.target.value; route(); };
  $('#lq').onchange = e => { UI.sel.logQ = e.target.value.trim(); route(); };
}};
