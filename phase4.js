'use strict';
/* =========================================================
   HABIB EDU – المرحلة الرابعة
   المكتبة · الواجبات والتسليم · بنك الأسئلة · الاختبارات والطباعة
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
const QT = {mcq:'اختيار من متعدد', tf:'صح وخطأ', fill:'أكمل', why:'علّل', list:'اذكر', compare:'قارن', calc:'مسألة حسابية', essay:'مقالي'};
const DIFF = {easy:'سهل', mid:'متوسط', hard:'صعب'};
const opts = o => Object.entries(o);
const selOpts = (o, v, all) => (all ? `<option value="">${all}</option>` : '') + opts(o).map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join('');
const owner = user => user.role === 'admin' ? user.id : user.id;
const mine = (user, arr) => user.role === 'admin' ? arr : arr.filter(x => x.teacherId === user.id);
const bindFileButtons = () => $$('[data-rmf]').forEach(b => b.onclick = async () => { if (!await confirmAction('حذف هذا الملف؟')) return; await Files.remove(b.dataset.rmf); save(); route(); });

/* =================== المكتبة =================== */
PAGES.library = {roles:['teacher','admin'], render(user) {
  const F = UI.sel.lib || {}; const classes = Data.classes(user);
  const list = mine(user, DB.files).filter(f => f.kind === 'library' && (!F.type || f.meta.type === F.type) && (!F.grade || f.meta.grade === F.grade) && (!F.q || (f.name + ' ' + Object.values(f.meta).join(' ')).includes(F.q))).sort((a, b) => b.at - a.at);
  const grades = [...new Set(mine(user, DB.files).map(f => f.meta.grade).filter(Boolean))];
  const share = f => !f.shared ? '<span class="tag c-navy">خاص بي</span>' : f.classId ? `<span class="tag c-teal">${esc((DB.classes.find(c => c.id === f.classId) || {}).section || '')}</span>` : '<span class="tag c-teal">كل طلابي</span>';
  const inner = `
  <div class="page-h"><div><h1>المكتبة</h1><p>كتب، خطط، مذكرات، أوراق عمل واختبارات سابقة – مصنّفة ويمكن مشاركتها مع الطلاب · ${nn(list.length,'ملف')}</p></div><button class="btn btn-teal" id="bup">+ رفع ملفات</button></div>
  <div class="toolbar"><input class="inp" id="lq" placeholder="بحث بالاسم أو الوحدة أو الدرس" value="${esc(F.q || '')}"><select class="inp" id="lt"><option value="">كل الأنواع</option>${FILE_TYPES.map(t => `<option ${t === F.type ? 'selected' : ''}>${t}</option>`).join('')}</select><select class="inp" id="lg"><option value="">كل الصفوف</option>${grades.map(g => `<option ${g === F.grade ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></div>
  <div class="card"><div class="tbl"><table class="t"><thead><tr><th>الملف</th><th>النوع</th><th>الصف / المادة</th><th>الوحدة / الدرس</th><th>المشاركة</th><th></th></tr></thead><tbody>
  ${list.map(f => `<tr><td><button class="lnk" data-open="${f.id}">${ficon(f.mime)} ${esc(f.name)}</button><div class="meta">${fsize(f.size)} · ${fmtTime(f.at)}</div></td><td>${esc(f.meta.type || '—')}</td><td>${esc(f.meta.grade || '')} ${f.meta.subject ? '· ' + esc(f.meta.subject) : ''}<div class="meta">${esc(f.meta.term || '')} ${esc(f.meta.year || '')}</div></td><td>${esc(f.meta.unit || '—')}<div class="meta">${esc(f.meta.lesson || '')}</div></td><td>${share(f)}</td>
    <td style="white-space:nowrap"><button class="btn btn-line btn-sm" data-ed="${f.id}">تعديل</button> <button class="btn btn-red btn-sm" data-rmf="${f.id}">حذف</button></td></tr>`).join('')}
  </tbody></table></div>${list.length ? '' : '<p class="empty">لا توجد ملفات. ارفع أول ملف.</p>'}</div>
  <p class="meta" style="margin-top:8px">الحد الأقصى للملف 25 ميجابايت. ${Cloud.on ? 'الملفات محفوظة في مساحة خاصة؛ الطالب يرى فقط ما تشاركه مع فصله.' : 'في الوضع المحلي تُحفظ الملفات على هذا الجهاز فقط.'}</p>`;
  $('#app').innerHTML = shell(user, 'library', inner);
  const set = (k, v) => { UI.sel.lib = {...F, [k]:v}; route(); };
  $('#lq').onchange = e => set('q', e.target.value.trim()); $('#lt').onchange = e => set('type', e.target.value); $('#lg').onchange = e => set('grade', e.target.value);
  bindFileButtons();
  $('#bup').onclick = () => fileMetaDialog(user, null);
  $$('[data-ed]').forEach(b => b.onclick = () => fileMetaDialog(user, DB.files.find(f => f.id === b.dataset.ed)));
}};
async function fileMetaDialog(user, f) {
  if (!guardWrite(user)) return; const m = f?.meta || {}; const cls = Data.classes(user);
  const shareVal = !f ? 'private' : !f.shared ? 'private' : f.classId || 'all';
  const pr = formDialog(f ? 'تعديل بيانات الملف' : 'رفع ملفات إلى المكتبة', [
    ...(f ? [] : [{type:'html', html:`<label class="fl">الملفات</label><div class="drop"><input type="file" id="fd_files" class="inp" multiple accept="${FILE_ACCEPT}"></div>`}]),
    {k:'type', label:'نوع الملف', type:'select', value:m.type || 'مذكرة', options:FILE_TYPES.map(t => [t, t])},
    {k:'grade', label:'الصف', value:m.grade || cls[0]?.grade || ''}, {k:'subject', label:'المادة', value:m.subject || cls[0]?.subject || ''},
    {k:'term', label:'الفصل الدراسي', type:'select', value:m.term || 'الفصل الدراسي الأول', options:[['الفصل الدراسي الأول','الفصل الدراسي الأول'],['الفصل الدراسي الثاني','الفصل الدراسي الثاني'],['العام كاملًا','العام كاملًا']]},
    {k:'unit', label:'الوحدة', value:m.unit}, {k:'lesson', label:'الدرس', value:m.lesson}, {k:'year', label:'السنة الدراسية', value:m.year || '2026/2027'},
    {k:'share', label:'المشاركة مع الطلاب', type:'select', value:shareVal, options:[['private','خاص بي فقط'],['all','كل طلابي'],...cls.map(c => [c.id, 'فصل ' + c.section])]},
  ], f ? 'حفظ' : 'رفع', v => (!f && !$('#fd_files').files.length) ? 'اختر ملفًا واحدًا على الأقل.' : null);
  const input = $('#fd_files'); let picked = [];
  if (input) input.onchange = () => { picked = [...input.files]; };
  const v = await pr; if (!v) return;
  const meta = {type:v.type, grade:v.grade, subject:v.subject, term:v.term, unit:v.unit, lesson:v.lesson, year:v.year};
  const shr = {shared:v.share !== 'private', classId:v.share !== 'private' && v.share !== 'all' ? v.share : null};
  try {
    if (f) { Object.assign(f, {meta}, shr); }
    else { toast('جاري رفع الملفات…'); const done = await Files.upload(picked, {kind:'library', teacherId:user.id, meta, ...shr}); log(`رفع ${nn(done.length,'ملف')} إلى المكتبة`); }
    save(); toast('تم الحفظ ✔'); route();
  } catch (e) { toast('تعذّر الرفع: ' + (e.message || e)); }
}

/* =================== الواجبات (المعلم) =================== */
const subStatusTag = (a, s) => !s ? (a.due && a.due < today() ? ['لم يُسلّم', 'c-red'] : ['لم يُسلّم بعد', 'c-navy']) : s.score != null ? ['مُصحّح ' + s.score + '/' + a.maxScore, 'c-teal'] : (a.due && new Date(s.at) > new Date(a.due + 'T23:59:59') ? ['سُلّم متأخرًا', 'c-amber'] : ['تم التسليم', 'c-gold']);
PAGES.assign = {roles:['teacher','admin'], render(user, id) {
  if (id) return assignDetail(user, id);
  const c = pickClass(user); if (!c) { $('#app').innerHTML = shell(user, 'assign', '<div class="card empty">أنشئ فصلًا أولًا.</div>'); return; }
  UI.sel.cls = c.id; const list = DB.assignments.filter(a => a.classId === c.id).sort((a, b) => (b.due || '').localeCompare(a.due || ''));
  const n = DB.students.filter(s => s.classId === c.id).length;
  const inner = `
  <div class="page-h"><div><h1>الواجبات والتكليفات</h1><p>أنشئ واجبًا مع مرفقات، يسلّم الطالب ملفه أو إجابته، وتصحّح وتُرصد الدرجة تلقائيًا</p></div><button class="btn btn-teal" id="badd">+ واجب جديد</button></div>
  <div class="toolbar"><select class="inp" id="fc">${classOptions(user, c.id)}</select></div>
  <div class="grid g3">${list.map(a => { const subs = DB.submissions.filter(s => s.assignmentId === a.id); const un = subs.filter(s => s.score == null).length;
    return `<div class="ccard"><div class="top"><div><h4>${esc(a.title)}</h4><div class="meta">التسليم: ${a.due ? fmtDate(a.due) : '—'} · من ${a.maxScore}</div></div>${un ? `<span class="tag c-gold">${un} للتصحيح</span>` : ''}</div>
      <div class="meta">${subs.length} / ${n} سلّموا · ${(a.fileIds || []).length} مرفق</div><div class="acts"><a class="btn btn-teal btn-sm" href="#assign-${a.id}">فتح والتصحيح</a></div></div>`; }).join('') || '<div class="card empty">لا توجد واجبات لهذا الفصل.</div>'}</div>`;
  $('#app').innerHTML = shell(user, 'assign', inner);
  $('#fc').onchange = e => { UI.sel.cls = e.target.value; route(); };
  $('#badd').onclick = () => editAssign(user, c, null);
}};
async function editAssign(user, c, a) {
  if (!guardWrite(user)) return;
  const pr = formDialog(a ? 'تعديل الواجب' : 'واجب جديد – ' + c.section, [
    {k:'title', label:'العنوان', value:a?.title, required:true}, {k:'body', label:'التعليمات', type:'textarea', value:a?.body},
    {k:'due', label:'آخر موعد للتسليم', type:'date', value:a?.due || isoDate(addDays(3)), required:true},
    {k:'maxScore', label:'الدرجة', type:'number', value:a?.maxScore ?? 5, required:true, attrs:'min="0.5" step="0.5"'},
    {type:'html', html:`<label class="fl">مرفقات (اختياري)</label><div class="drop"><input type="file" id="fd_files" class="inp" multiple accept="${FILE_ACCEPT}"></div>`},
  ], 'حفظ', v => num(v.maxScore) > 0 ? null : 'الدرجة غير صحيحة.');
  let picked = []; $('#fd_files').onchange = e => { picked = [...e.target.files]; };
  const v = await pr; if (!v) return; v.maxScore = num(v.maxScore);
  try {
    if (!a) {
      const sch = Data.scheme(c); const cat = (sch.items.find(i => i.key === 'hw') || sch.items[0] || {}).key || 'hw';
      const ex = {id:uid('e'), classId:c.id, title:'واجب: ' + v.title, date:v.due, maxScore:v.maxScore, category:cat}; DB.exams.push(ex);
      a = {id:uid('as'), teacherId:c.teacherId, classId:c.id, title:v.title, body:v.body, due:v.due, maxScore:v.maxScore, examId:ex.id, fileIds:[], at:Date.now()}; DB.assignments.push(a);
      log(`إنشاء واجب «${v.title}» – ${c.section}`);
    } else { Object.assign(a, v); const ex = DB.exams.find(e => e.id === a.examId); if (ex) Object.assign(ex, {title:'واجب: ' + v.title, date:v.due, maxScore:v.maxScore}); }
    if (picked.length) { toast('جاري رفع المرفقات…'); const fs = await Files.upload(picked, {kind:'assignment', teacherId:a.teacherId, assignmentId:a.id, classId:c.id, shared:true}); a.fileIds = [...(a.fileIds || []), ...fs.map(f => f.id)]; }
    save(); toast('تم الحفظ ✔'); go('assign-' + a.id);
  } catch (e) { toast('تعذّر الحفظ: ' + (e.message || e)); }
}
function assignDetail(user, id) {
  const a = DB.assignments.find(x => x.id === id && (user.role === 'admin' || x.teacherId === user.id)); if (!a) return go('assign');
  const c = DB.classes.find(x => x.id === a.classId); const sts = DB.students.filter(s => s.classId === a.classId).sort((x, y) => x.name.localeCompare(y.name, 'ar'));
  const subOf = sid => DB.submissions.find(s => s.assignmentId === a.id && s.studentId === sid);
  const inner = `
  <div class="page-h"><div><h1>${esc(a.title)}</h1><p>${esc(c?.section || '')} · التسليم ${a.due ? fmtDateY(a.due) : '—'} · الدرجة من ${a.maxScore} · تُرصد تلقائيًا في «الدرجات»</p></div>
    <div class="cta"><a class="btn btn-line" href="#assign">رجوع</a><button class="btn btn-line" id="bed">تعديل</button><button class="btn btn-red" id="bdel">حذف</button></div></div>
  <div class="card">${a.body ? `<p style="white-space:pre-wrap">${esc(a.body)}</p>` : '<p class="empty">بدون تعليمات.</p>'}<div style="margin-top:8px">${fileChips(a.fileIds, true)}</div></div>
  <div class="card" style="margin-top:14px"><h3>التسليمات <span class="meta" style="font-weight:400">· اكتب الدرجة واضغط Enter للحفظ والانتقال للطالب التالي</span> <span class="c">${DB.submissions.filter(s => s.assignmentId === a.id).length} / ${sts.length}</span></h3><div class="tbl"><table class="t"><thead><tr><th>الطالب</th><th>الحالة</th><th>التسليم</th><th class="c">الدرجة</th><th>ملاحظة المعلم</th><th></th></tr></thead><tbody>
  ${sts.map(s => { const sb = subOf(s.id); const [t, cl] = subStatusTag(a, sb);
    return `<tr data-s="${s.id}"><td>${esc(s.name)}</td><td><span class="tag ${cl}">${t}</span>${sb ? `<div class="meta">${fmtTime(sb.at)}</div>` : ''}</td><td style="max-width:260px">${sb?.text ? `<div style="white-space:pre-wrap;font-size:.88rem">${esc(sb.text)}</div>` : ''}${sb ? fileChips(sb.fileIds) : '—'}</td>
      <td class="c"><input class="ginp" data-score inputmode="decimal" value="${sb?.score ?? ''}"></td><td><input class="inp" data-fb style="padding:6px 8px;font-size:.88rem" value="${esc(sb?.feedback || '')}" placeholder="ملاحظة للطالب"></td><td><button class="btn btn-teal btn-sm" data-save>حفظ</button></td></tr>`; }).join('')}
  </tbody></table></div></div>`;
  $('#app').innerHTML = shell(user, 'assign', inner);
  bindFileButtons();
  $('#bed').onclick = () => editAssign(user, c, a);
  $('#bdel').onclick = async () => {
    if (!guardWrite(user) || !await confirmAction(`حذف الواجب «${a.title}» وكل التسليمات والمرفقات ودرجاته؟`)) return;
    for (const f of DB.files.filter(f => f.assignmentId === a.id)) await Files.del(f.path);
    DB.files = DB.files.filter(f => f.assignmentId !== a.id); DB.submissions = DB.submissions.filter(s => s.assignmentId !== a.id);
    DB.grades = DB.grades.filter(g => g.examId !== a.examId); DB.exams = DB.exams.filter(e => e.id !== a.examId); DB.assignments = DB.assignments.filter(x => x.id !== a.id);
    log(`حذف الواجب «${a.title}»`); save(); go('assign');
  };
  $$('[data-save]').forEach(b => b.onclick = () => {
    if (!guardWrite(user)) return; const tr = b.closest('tr'), sid = tr.dataset.s; const sc = num(tr.querySelector('[data-score]').value), fb = tr.querySelector('[data-fb]').value.trim();
    if (sc != null && (isNaN(sc) || sc < 0 || sc > a.maxScore)) return toast(`الدرجة بين 0 و ${a.maxScore}`);
    let sb = subOf(sid); const st = DB.students.find(x => x.id === sid);
    if (!sb) { sb = {id:uid('sb'), assignmentId:a.id, studentId:sid, teacherId:a.teacherId, text:'', fileIds:[], at:Date.now(), score:null, feedback:''}; DB.submissions.push(sb); }
    audit('grade', sb.id, 'score', sb.score, sc, `تصحيح واجب «${a.title}» – ${st.name}`);
    sb.score = sc; sb.feedback = fb; sb.gradedAt = sc == null ? null : Date.now();
    const g = DB.grades.find(x => x.examId === a.examId && x.studentId === sid);
    if (sc == null) { if (g) DB.grades = DB.grades.filter(x => x !== g); } else if (g) { g.score = sc; g.at = Date.now(); } else DB.grades.push({id:uid('g'), examId:a.examId, studentId:sid, score:sc, at:Date.now(), by:user.id});
    save(); toast('تم الحفظ ورصد الدرجة ✔'); route();
    if (UI.gnext != null) { const nx = $$('[data-score]')[UI.gnext]; UI.gnext = null; if (nx) { nx.focus(); nx.select?.(); } }
  });
  $$('[data-score],[data-fb]').forEach(inp => inp.onkeydown = e => {   // Enter يحفظ وينتقل للطالب التالي (مثل صفحة الدرجات)
    if (e.key !== 'Enter') return; e.preventDefault(); const tr = inp.closest('tr'); UI.gnext = $$('tr[data-s]').indexOf(tr) + 1; tr.querySelector('[data-save]').click();
  });
}

/* =================== الطالب: واجباتي وملفاتي =================== */
const myStudent = user => DB.students.find(s => s.id === user.studentId);
PAGES.shw = {roles:['student'], render(user) {
  const st = myStudent(user); if (!st) return go('student');
  const list = DB.assignments.filter(a => a.classId === st.classId).sort((a, b) => (b.due || '').localeCompare(a.due || ''));
  const inner = `<div class="page-h"><div><h1>واجباتي</h1><p>${nn(list.length,'واجب')}</p></div></div>
  <div class="flist">${list.map(a => { const sb = DB.submissions.find(s => s.assignmentId === a.id && s.studentId === st.id); const [t, cl] = subStatusTag(a, sb); const locked = sb && sb.score != null;
    return `<div class="card" data-a="${a.id}"><h3>${esc(a.title)} <span class="tag ${cl}">${t}</span></h3><p class="meta">آخر موعد: ${a.due ? fmtDateY(a.due) : '—'} · الدرجة من ${a.maxScore}</p>
      ${a.body ? `<p style="white-space:pre-wrap;margin:8px 0">${esc(a.body)}</p>` : ''}${(a.fileIds || []).length ? `<div style="margin:6px 0">${fileChips(a.fileIds)}</div>` : ''}
      ${sb?.feedback ? `<div class="note" style="margin-top:8px"><b>ملاحظة المعلم:</b> ${esc(sb.feedback)}</div>` : ''}
      ${sb ? `<div style="margin-top:8px"><b class="meta">تسليمك:</b> ${sb.text ? `<div style="white-space:pre-wrap">${esc(sb.text)}</div>` : ''}${fileChips(sb.fileIds, !locked)}</div>` : ''}
      ${locked ? '' : `<div style="margin-top:10px"><textarea class="inp" data-txt rows="2" placeholder="اكتب إجابتك أو ملاحظة (اختياري)">${esc(sb?.text || '')}</textarea><div class="toolbar" style="margin-top:8px"><input type="file" class="inp" data-file multiple accept="${FILE_ACCEPT}"><button class="btn btn-teal" data-sub>${sb ? 'تحديث التسليم' : 'تسليم الواجب'}</button></div></div>`}</div>`; }).join('') || '<div class="card empty">لا توجد واجبات.</div>'}</div>`;
  $('#app').innerHTML = shell(user, 'shw', inner);
  bindFileButtons();
  $$('[data-sub]').forEach(b => b.onclick = async () => {
    const card = b.closest('[data-a]'), a = DB.assignments.find(x => x.id === card.dataset.a); const txt = card.querySelector('[data-txt]').value.trim(), fl = [...card.querySelector('[data-file]').files];
    if (!txt && !fl.length && !DB.submissions.find(s => s.assignmentId === a.id && s.studentId === st.id)) return toast('اكتب إجابة أو أرفق ملفًا.');
    b.disabled = true; b.textContent = 'جاري الإرسال…';
    try {
      let sb = DB.submissions.find(s => s.assignmentId === a.id && s.studentId === st.id);
      const fs = await Files.upload(fl, {kind:'submission', teacherId:a.teacherId, studentId:st.id, assignmentId:a.id, classId:a.classId});
      if (!sb) { sb = {id:uid('sb'), assignmentId:a.id, studentId:st.id, teacherId:a.teacherId, text:'', fileIds:[], at:Date.now(), score:null, feedback:''}; DB.submissions.push(sb); }
      sb.text = txt; sb.fileIds = [...(sb.fileIds || []), ...fs.map(f => f.id)]; sb.at = Date.now();
      save(); toast('تم تسليم الواجب ✔'); route();
    } catch (e) { b.disabled = false; b.textContent = 'تسليم الواجب'; toast('تعذّر التسليم: ' + (e.message || e)); }
  });
}};
PAGES.sfiles = {roles:['student'], render(user) {
  const st = myStudent(user); if (!st) return go('student'); const cls = DB.classes.find(c => c.id === st.classId);
  const list = DB.files.filter(f => f.kind === 'library' && f.shared && f.teacherId === st.teacherId && (!f.classId || f.classId === st.classId));
  const groups = {}; list.forEach(f => (groups[f.meta.type || 'أخرى'] ||= []).push(f));
  const inner = `<div class="page-h"><div><h1>ملفات المادة</h1><p>${esc(cls?.subject || '')} · ما شاركه معلمك</p></div></div>
  ${Object.entries(groups).map(([t, fs]) => `<div class="card" style="margin-bottom:12px"><h3>${esc(t)} <span class="c">${fs.length}</span></h3><ul class="list">${fs.map(f => `<li><button class="lnk" data-open="${f.id}">${ficon(f.mime)} ${esc(f.name)}</button><span class="meta">${esc([f.meta.unit, f.meta.lesson].filter(Boolean).join(' · '))}</span></li>`).join('')}</ul></div>`).join('') || '<div class="card empty">لا توجد ملفات مشتركة بعد.</div>'}`;
  $('#app').innerHTML = shell(user, 'sfiles', inner);
}};

/* =================== بنك الأسئلة =================== */
PAGES.bank = {roles:['teacher','admin'], render(user) {
  const F = UI.sel.bank || {};
  const all = mine(user, DB.questions);
  const list = all.filter(q => (!F.type || q.type === F.type) && (!F.diff || q.diff === F.diff) && (!F.unit || q.unit === F.unit) && (!F.q || (q.text + ' ' + q.lesson + ' ' + q.source).includes(F.q)));
  const units = [...new Set(all.map(q => q.unit).filter(Boolean))];
  const counts = opts(QT).map(([k, t]) => [t, all.filter(q => q.type === k).length]).filter(x => x[1]);
  const inner = `
  <div class="page-h"><div><h1>بنك الأسئلة</h1><p>${nn(all.length,'سؤال')} · ${counts.map(([t, n]) => t + ' ' + n).join(' · ') || 'ابدأ بإضافة أسئلتك'}</p></div><button class="btn btn-teal" id="badd">+ سؤال</button></div>
  <div class="toolbar"><input class="inp" id="bq" placeholder="بحث في نص السؤال" value="${esc(F.q || '')}"><select class="inp" id="bt">${selOpts(QT, F.type, 'كل الأنواع')}</select><select class="inp" id="bd">${selOpts(DIFF, F.diff, 'كل المستويات')}</select><select class="inp" id="bu"><option value="">كل الوحدات</option>${units.map(u => `<option ${u === F.unit ? 'selected' : ''}>${esc(u)}</option>`).join('')}</select></div>
  <div class="flist">${list.map(q => `<div class="frow"><div class="h"><div><span class="tag c-navy">${QT[q.type]}</span> <span class="tag ${q.diff === 'hard' ? 'c-red' : q.diff === 'easy' ? 'c-teal' : 'c-amber'}">${DIFF[q.diff] || ''}</span> <span class="meta">${nn(q.points,'درجة')} · ${esc([q.grade, q.unit, q.lesson].filter(Boolean).join(' · '))}${q.source ? ' · المصدر: ' + esc(q.source) + (q.year ? ' ' + esc(q.year) : '') : ''}</span></div>
    <div class="ctl"><button class="btn btn-line btn-sm" data-ed="${q.id}">تعديل</button><button class="btn btn-line btn-sm" data-cp="${q.id}">نسخ</button><button class="btn btn-red btn-sm" data-del="${q.id}">حذف</button></div></div>
    <div style="white-space:pre-wrap">${esc(q.text)}</div>${q.type === 'mcq' ? `<ol style="margin:4px 22px 0" type="أ">${(q.options || []).map((o, i) => `<li ${String(i + 1) === String(q.answer) ? 'style="color:var(--teal-d);font-weight:700"' : ''}>${esc(o)}</li>`).join('')}</ol>` : `<div class="meta">الإجابة: ${esc(q.type === 'tf' ? (q.answer === 'T' ? 'صح' : 'خطأ') : q.answer || '—')}</div>`}</div>`).join('') || '<div class="card empty">لا توجد أسئلة مطابقة.</div>'}</div>`;
  $('#app').innerHTML = shell(user, 'bank', inner);
  const set = (k, v) => { UI.sel.bank = {...F, [k]:v}; route(); };
  $('#bq').onchange = e => set('q', e.target.value.trim()); $('#bt').onchange = e => set('type', e.target.value); $('#bd').onchange = e => set('diff', e.target.value); $('#bu').onchange = e => set('unit', e.target.value);
  $('#badd').onclick = () => editQuestion(user, null);
  $$('[data-ed]').forEach(b => b.onclick = () => editQuestion(user, DB.questions.find(q => q.id === b.dataset.ed)));
  $$('[data-cp]').forEach(b => b.onclick = () => { if (!guardWrite(user)) return; const q = DB.questions.find(x => x.id === b.dataset.cp); DB.questions.push({...JSON.parse(JSON.stringify(q)), id:uid('q'), text:q.text + ' (نسخة)'}); save(); route(); });
  $$('[data-del]').forEach(b => b.onclick = async () => { if (!guardWrite(user) || !await confirmAction('حذف هذا السؤال من البنك؟')) return; DB.questions = DB.questions.filter(q => q.id !== b.dataset.del); save(); route(); });
}};
async function editQuestion(user, q) {
  if (!guardWrite(user)) return; const last = UI.lastQ || {}; const c0 = Data.classes(user)[0] || {};
  const v = await formDialog(q ? 'تعديل السؤال' : 'سؤال جديد', [
    {k:'type', label:'نوع السؤال', type:'select', value:q?.type || last.type || 'mcq', options:opts(QT)},
    {k:'text', label:'نص السؤال', type:'textarea', value:q?.text, required:true},
    {k:'options', label:'الخيارات (للاختيار من متعدد: خيار في كل سطر)', type:'textarea', value:(q?.options || []).join('\n')},
    {k:'answer', label:'الإجابة النموذجية (اختيار من متعدد: رقم الخيار الصحيح 1-4 · صح وخطأ: صح أو خطأ)', type:'textarea', value:q ? (q.type === 'tf' ? (q.answer === 'T' ? 'صح' : 'خطأ') : q.answer) : ''},
    {k:'steps', label:'خطوات الحل (عند الحاجة)', type:'textarea', value:q?.steps},
    {k:'diff', label:'مستوى الصعوبة', type:'select', value:q?.diff || last.diff || 'mid', options:opts(DIFF)},
    {k:'points', label:'الدرجة', type:'number', value:q?.points ?? last.points ?? 1, attrs:'min="0.25" step="0.25"'},
    {k:'grade', label:'الصف', value:q?.grade || last.grade || c0.grade || ''}, {k:'subject', label:'المادة', value:q?.subject || last.subject || c0.subject || ''},
    {k:'unit', label:'الوحدة', value:q?.unit || last.unit || ''}, {k:'lesson', label:'الدرس', value:q?.lesson || last.lesson || ''},
    {k:'source', label:'مصدر السؤال (اختياري)', value:q?.source}, {k:'year', label:'سنة الاختبار (اختياري)', value:q?.year},
  ], 'حفظ', v => {
    if (v.type === 'mcq') { const o = v.options.split('\n').map(s => s.trim()).filter(Boolean); const n = +num(v.answer); if (o.length < 2) return 'أدخل خيارين على الأقل.'; if (!(n >= 1 && n <= o.length)) return 'رقم الإجابة الصحيحة غير صحيح.'; }
    if (v.type === 'tf' && !/^(صح|خطأ|خطا|T|F)$/i.test(v.answer)) return 'اكتب: صح أو خطأ.';
    return null; });
  if (!v) return;
  const rec = {...v, points:num(v.points) || 1, options:v.type === 'mcq' ? v.options.split('\n').map(s => s.trim()).filter(Boolean) : [], answer:v.type === 'mcq' ? String(+num(v.answer)) : v.type === 'tf' ? (/^(صح|T)$/i.test(v.answer) ? 'T' : 'F') : v.answer};
  UI.lastQ = {type:v.type, diff:v.diff, points:rec.points, grade:v.grade, subject:v.subject, unit:v.unit, lesson:v.lesson};
  if (q) Object.assign(q, rec); else DB.questions.push({id:uid('q'), teacherId:user.id, ...rec});
  save(); toast('تم حفظ السؤال ✔'); route();
}

/* =================== الاختبارات =================== */
PAGES.tests = {roles:['teacher','admin'], render(user, id) {
  if (id) return testBuilder(user, id);
  const list = mine(user, DB.tests).sort((a, b) => (b.at || 0) - (a.at || 0));
  const inner = `<div class="page-h"><div><h1>الاختبارات</h1><p>أنشئ اختبارًا يدويًا أو عشوائيًا من بنك الأسئلة، بنماذج مختلفة، واطبعه محلولًا أو غير محلول</p></div><button class="btn btn-teal" id="badd">+ اختبار جديد</button></div>
  <div class="grid g3">${list.map(t => { const pts = t.items.reduce((s, i) => s + (+i.points || 0), 0);
    return `<div class="ccard"><h4>${esc(t.title)}</h4><div class="meta">${nn(t.items.length,'سؤال')} · ${nn(pts,'درجة')} · ${nn(t.duration,'دقيقة')} · ${t.forms} نموذج</div><div class="meta">${esc((DB.classes.find(c => c.id === t.classId) || {}).section || 'بدون فصل')}</div><div class="acts"><a class="btn btn-teal btn-sm" href="#tests-${t.id}">فتح</a></div></div>`; }).join('') || '<div class="card empty">لا توجد اختبارات بعد.</div>'}</div>`;
  $('#app').innerHTML = shell(user, 'tests', inner);
  $('#badd').onclick = () => { if (!guardWrite(user)) return; const c = Data.classes(user)[0]; const t = {id:uid('t'), teacherId:user.id, classId:c?.id || null, title:'اختبار جديد', duration:45, forms:1, items:[], instructions:'أجب عن جميع الأسئلة التالية.', at:Date.now()}; DB.tests.push(t); save(); go('tests-' + t.id); };
}};
function testBuilder(user, id) {
  const t = DB.tests.find(x => x.id === id && (user.role === 'admin' || x.teacherId === user.id)); if (!t) return go('tests');
  const Q = qid => DB.questions.find(q => q.id === qid);
  const items = t.items.filter(i => Q(i.qid)); const pts = items.reduce((s, i) => s + (+i.points || 0), 0);
  const inner = `
  <div class="page-h"><div><h1>${esc(t.title)}</h1><p>${nn(items.length,'سؤال')} · المجموع ${nn(pts,'درجة')}</p></div><div class="cta"><a class="btn btn-line" href="#tests">رجوع</a><button class="btn btn-red" id="bdel">حذف</button></div></div>
  <div class="card"><div class="fgrid2">
    <div><label class="fl">عنوان الاختبار</label><input class="inp" id="tt" value="${esc(t.title)}"></div>
    <div><label class="fl">الفصل</label><select class="inp" id="tc"><option value="">بدون</option>${classOptions(user, t.classId)}</select></div>
    <div><label class="fl">الزمن (دقيقة)</label><input class="inp" id="td" type="number" min="5" value="${t.duration}"></div>
    <div><label class="fl">عدد النماذج</label><select class="inp" id="tf">${[1, 2, 3, 4].map(n => `<option ${n === t.forms ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
    <label class="fl">تعليمات</label><input class="inp" id="ti" value="${esc(t.instructions || '')}"></div>
  <div class="toolbar" style="margin-top:14px"><button class="btn btn-teal" id="bpick">+ إضافة من البنك</button><button class="btn btn-line" id="brand">🎲 توليد عشوائي</button>
    <span style="flex:1"></span>${Array.from({length:t.forms}, (_, i) => `<button class="btn btn-line btn-sm" data-pr="${i}|0">طباعة نموذج ${'أبجد'[i]}</button><button class="btn btn-line btn-sm" data-pr="${i}|1">محلول ${'أبجد'[i]}</button>`).join('')}</div>
  <div class="flist">${items.map((it, k) => { const q = Q(it.qid); return `<div class="frow"><div class="h"><div><b>${k + 1}.</b> <span class="tag c-navy">${QT[q.type]}</span> <span class="meta">${DIFF[q.diff] || ''} · ${esc(q.unit || '')}</span></div>
    <div class="ctl"><span class="meta">الدرجة</span><input class="ginp" data-pt="${k}" value="${it.points}"><button class="btn btn-line btn-sm" data-up="${k}">↑</button><button class="btn btn-line btn-sm" data-dn="${k}">↓</button><button class="btn btn-red btn-sm" data-rm="${k}">×</button></div></div><div style="white-space:pre-wrap">${esc(q.text)}</div></div>`; }).join('') || '<div class="card empty">أضف أسئلة من البنك أو ولّدها عشوائيًا.</div>'}</div>`;
  $('#app').innerHTML = shell(user, 'tests', inner);
  const put = () => { t.title = $('#tt').value.trim() || 'اختبار'; t.classId = $('#tc').value || null; t.duration = Math.max(5, +$('#td').value || 45); t.forms = +$('#tf').value; t.instructions = $('#ti').value; save(); };
  ['#tt', '#td', '#ti'].forEach(s => $(s).onchange = () => { put(); route(); }); $('#tc').onchange = put; $('#tf').onchange = () => { put(); route(); };
  $$('[data-pt]').forEach(i => i.onchange = () => { const v = num(i.value); if (v > 0) { t.items[i.dataset.pt].points = v; save(); route(); } });
  $$('[data-up]').forEach(b => b.onclick = () => { const k = +b.dataset.up; if (k) { [t.items[k - 1], t.items[k]] = [t.items[k], t.items[k - 1]]; save(); route(); } });
  $$('[data-dn]').forEach(b => b.onclick = () => { const k = +b.dataset.dn; if (k < t.items.length - 1) { [t.items[k + 1], t.items[k]] = [t.items[k], t.items[k + 1]]; save(); route(); } });
  $$('[data-rm]').forEach(b => b.onclick = () => { t.items.splice(+b.dataset.rm, 1); save(); route(); });
  $('#bdel').onclick = async () => { if (await confirmAction('حذف هذا الاختبار؟ (الأسئلة تبقى في البنك)')) { DB.tests = DB.tests.filter(x => x.id !== t.id); save(); go('tests'); } };
  $('#bpick').onclick = () => pickQuestions(user, t);
  $('#brand').onclick = () => randomQuestions(user, t);
  $$('[data-pr]').forEach(b => b.onclick = () => { const [f, s] = b.dataset.pr.split('|'); printTest(t, +f, s === '1'); });
}
function pickQuestions(user, t) {
  const have = new Set(t.items.map(i => i.qid)); const all = mine(user, DB.questions).filter(q => !have.has(q.id));
  const o = document.createElement('div'); o.className = 'modal'; document.body.appendChild(o);
  o.innerHTML = `<div class="mbox wide" style="max-width:720px"><h3>اختيار أسئلة من البنك</h3><div class="toolbar"><select class="inp" id="pt">${selOpts(QT, '', 'كل الأنواع')}</select><input class="inp" id="pq" placeholder="بحث"></div><div id="pl" style="max-height:50vh;overflow:auto"></div><div class="cta" style="margin-top:12px"><button class="btn btn-teal" id="pok">إضافة المحدد</button><button class="btn btn-line" id="px">إلغاء</button></div></div>`;
  const draw = () => { const ty = o.querySelector('#pt').value, s = o.querySelector('#pq').value.trim();
    o.querySelector('#pl').innerHTML = all.filter(q => (!ty || q.type === ty) && (!s || q.text.includes(s))).map(q => `<label class="frow" style="flex-direction:row;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" value="${q.id}" style="margin-top:6px"><div><span class="tag c-navy">${QT[q.type]}</span> <span class="meta">${DIFF[q.diff] || ''} · ${q.points} · ${esc(q.unit || '')}</span><div style="white-space:pre-wrap">${esc(q.text)}</div></div></label>`).join('') || '<p class="empty">لا توجد أسئلة.</p>'; };
  draw(); o.querySelector('#pt').onchange = draw; o.querySelector('#pq').oninput = draw; o.querySelector('#px').onclick = () => o.remove();
  o.querySelector('#pok').onclick = () => { o.querySelectorAll('#pl input:checked').forEach(c => { const q = DB.questions.find(x => x.id === c.value); t.items.push({qid:q.id, points:q.points}); }); o.remove(); save(); route(); };
}
async function randomQuestions(user, t) {
  const all = mine(user, DB.questions); const units = [...new Set(all.map(q => q.unit).filter(Boolean))];
  const avail = k => all.filter(q => q.type === k).length;
  const counts = {};
  const v = await formDialog('توليد اختبار عشوائي من البنك', [
    {k:'unit', label:'الوحدة', type:'select', value:'', options:[['', 'كل الوحدات'], ...units.map(u => [u, u])]},
    {k:'diff', label:'المستوى', type:'select', value:'', options:[['', 'مزيج'], ...opts(DIFF)]},
    {type:'html', html:`<label class="fl">عدد الأسئلة من كل نوع</label><div class="fgrid2">${opts(QT).map(([k, n]) => `<div><label class="meta">${n} (متاح ${avail(k)})</label><input class="inp" type="number" min="0" max="${avail(k)}" value="0" id="fd_n_${k}"></div>`).join('')}</div>`},
  ], 'توليد', () => { for (const k of Object.keys(QT)) counts[k] = +($('#fd_n_' + k)?.value || 0); return Object.values(counts).some(n => n > 0) ? null : 'حدد عدد الأسئلة.'; });
  if (!v) return;
  const have = new Set(t.items.map(i => i.qid)); let added = 0;
  for (const k of Object.keys(QT)) {
    const n = counts[k] || 0; if (!n) continue;
    const pool = all.filter(q => q.type === k && !have.has(q.id) && (!v.unit || q.unit === v.unit) && (!v.diff || q.diff === v.diff)).sort(() => Math.random() - .5).slice(0, n);
    pool.forEach(q => { t.items.push({qid:q.id, points:q.points}); have.add(q.id); added++; });
  }
  save(); toast(added ? `تمت إضافة ${nn(added,'سؤال')}` : 'لا توجد أسئلة مطابقة'); route();
}
/* نماذج مختلفة: ترتيب الأسئلة والخيارات يختلف حسب النموذج (ثابت لكل نموذج) */
function seeded(seed) { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function formVersion(t, f) {
  const r = seeded(f + 1); const items = t.items.map(i => ({...i, q:DB.questions.find(q => q.id === i.qid)})).filter(i => i.q);
  if (f > 0) items.sort(() => r() - .5);
  return items.map(i => { if (i.q.type !== 'mcq' || f === 0) return {...i, order:(i.q.options || []).map((_, k) => k)}; const order = (i.q.options || []).map((_, k) => k).sort(() => r() - .5); return {...i, order}; });
}
function printTest(t, f, solved, word) {
  const c = DB.classes.find(x => x.id === t.classId); const me = currentUser(); const items = formVersion(t, f); const pts = items.reduce((s, i) => s + (+i.points || 0), 0);
  const L = 'أبجده', lines = n => '<div class="ln"></div>'.repeat(n);
  const body = items.map((it, k) => { const q = it.q; let a = '';
    if (q.type === 'mcq') a = `<ol class="op">${it.order.map((oi, j) => `<li class="${solved && String(oi + 1) === String(q.answer) ? 'ok' : ''}"><b>${L[j]})</b> ${esc(q.options[oi])}</li>`).join('')}</ol>`;
    else if (q.type === 'tf') a = solved ? `<div class="ans">الإجابة: ${q.answer === 'T' ? 'صح ✓' : 'خطأ ✗'}</div>` : '<div class="tf">( صح )&nbsp;&nbsp;&nbsp;&nbsp;( خطأ )</div>';
    else a = solved ? `<div class="ans">${esc(q.answer || '').replace(/\n/g, '<br>')}${q.steps ? `<div class="st"><b>خطوات الحل:</b><br>${esc(q.steps).replace(/\n/g, '<br>')}</div>` : ''}</div>` : lines(q.type === 'essay' || q.type === 'calc' ? 5 : q.type === 'fill' ? 1 : 3);
    return `<div class="q"><div class="qh"><b>السؤال ${k + 1}:</b> <span>(${nn(it.points,'درجة')})</span></div><div class="qt">${esc(q.text).replace(/\n/g, '<br>')}</div>${a}</div>`; }).join('');
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(t.title)}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet"><style>
  body{font-family:Cairo,sans-serif;margin:24px;color:#0F172A;font-size:14px}.hd{display:grid;grid-template-columns:1fr auto 1fr;border:2px solid #0B1F4B;border-radius:10px;padding:10px 14px;gap:10px;align-items:center}
  .hd h1{font-size:18px;margin:0;text-align:center;color:#0B1F4B}.hd .r{font-size:12px;line-height:1.8}.sv{display:flex;gap:20px;margin:12px 0;font-size:13px}.sv span{flex:1;border-bottom:1px dotted #555;padding-bottom:4px}
  .q{border-bottom:1px dashed #ccc;padding:10px 0;break-inside:avoid}.qh{display:flex;justify-content:space-between;color:#0B1F4B}.qt{margin:4px 0}.op{list-style:none;padding:0;margin:4px 12px;display:grid;grid-template-columns:1fr 1fr;gap:4px 20px}
  .op li.ok{background:#CCFBF1;font-weight:700;border-radius:6px;padding:0 6px}.ln{border-bottom:1px solid #999;height:26px}.tf{margin:6px 12px}.ans{background:#F0FDFA;border-right:4px solid #14B8A6;padding:6px 10px;margin:6px 0}.st{margin-top:6px;color:#334155}
  .ft{margin-top:20px;font-size:11px;color:#64748B;text-align:center}.badge{display:inline-block;background:#D4AF37;color:#0B1F4B;border-radius:12px;padding:0 10px;font-weight:700}@page{margin:14mm}</style></head><body>
  <div class="hd"><div class="r">${esc(c?.grade || '')} ${c ? '· ' + esc(c.section) : ''}<br>المادة: ${esc(c?.subject || '')}<br>المعلم: ${esc(me?.name || '')}</div><h1>${esc(t.title)}<br><span class="badge">نموذج ${L[f]}${solved ? ' – محلول' : ''}</span></h1><div class="r" style="text-align:left">الزمن: ${nn(t.duration,'دقيقة')}<br>المجموع: ${nn(pts,'درجة')}<br>عدد الأسئلة: ${items.length}</div></div>
  ${solved ? '' : '<div class="sv"><span>اسم الطالب:</span><span>الفصل:</span><span>الدرجة:&nbsp;&nbsp;&nbsp;&nbsp;/ ' + pts + '</span></div>'}
  ${t.instructions ? `<p><b>تعليمات:</b> ${esc(t.instructions)}</p>` : ''}${body}<div class="ft">HABIB EDU – Mr. Habib Ouda</div>
  <script>window.onload=()=>{document.fonts.ready.then(()=>setTimeout(()=>window.print(),300))}<\/script></body></html>`;
  if (word) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + html.replace(/<script[\s\S]*?<\/script>/, '')], {type:'application/msword'})); a.download = `${t.title || 'اختبار'} – نموذج ${L[f]}${solved ? ' – محلول' : ''}.doc`; document.body.appendChild(a); a.click(); a.remove(); return; }
  const w = window.open('', '_blank'); if (!w) return toast('اسمح بالنوافذ المنبثقة لطباعة الاختبار.'); w.document.write(html); w.document.close();
}

/* بيانات تجريبية للوضع المحلي */
function seedPhase4(db, T) {
  const Q = (type, text, answer, extra = {}) => db.questions.push({id:'q' + (db.questions.length + 1), teacherId:T, subject:'كيمياء', grade:'الصف العاشر', unit:'الوحدة الأولى: المادة', lesson:'', type, diff:'mid', points:1, text, options:[], answer, steps:'', source:'', year:'', ...extra});
  Q('mcq', 'العنصر الذي يقع في المجموعة 1A والدورة الثالثة هو:', '2', {options:['الليثيوم','الصوديوم','البوتاسيوم','المغنيسيوم'], diff:'easy', lesson:'الجدول الدوري'});
  Q('mcq', 'عدد الإلكترونات في مستوى الطاقة الرئيسي الثاني يساوي بحد أقصى:', '3', {options:['2','6','8','18'], lesson:'التوزيع الإلكتروني'});
  Q('tf', 'النظائر ذرات للعنصر نفسه تختلف في عدد البروتونات.', 'F', {diff:'easy', lesson:'التركيب الذري'});
  Q('tf', 'الكتلة الذرية تساوي مجموع أعداد البروتونات والنيوترونات تقريبًا.', 'T', {lesson:'التركيب الذري'});
  Q('fill', 'الجسيم الذي لا يحمل شحنة في نواة الذرة هو ........', 'النيوترون', {diff:'easy', lesson:'التركيب الذري'});
  Q('why', 'علّل: تتشابه عناصر المجموعة الواحدة في خواصها الكيميائية.', 'لتشابه توزيعها الإلكتروني في المستوى الأخير (عدد إلكترونات التكافؤ).', {points:2, lesson:'الجدول الدوري'});
  Q('compare', 'قارن بين الفلزات واللافلزات من حيث التوصيل الكهربائي.', 'الفلزات جيدة التوصيل، واللافلزات رديئة التوصيل (عدا الجرافيت).', {points:2, diff:'hard'});
  Q('calc', 'احسب عدد النيوترونات في ذرة عددها الكتلي 23 وعددها الذري 11.', '12 نيوترون', {points:2, steps:'عدد النيوترونات = العدد الكتلي − العدد الذري = 23 − 11 = 12', lesson:'التركيب الذري'});
  const ex = {id:'e_hw_demo', classId:'c1', title:'واجب: تمارين التوزيع الإلكتروني', date:isoDate(addDays(2)), maxScore:5, category:'hw'}; db.exams.push(ex);
  db.assignments.push({id:'as1', teacherId:T, classId:'c1', title:'تمارين التوزيع الإلكتروني', body:'حل أسئلة صفحة 34 من الكتاب، وارفع صورة واضحة للحل.', due:isoDate(addDays(2)), maxScore:5, examId:ex.id, fileIds:[], at:Date.now()});
  db.submissions.push({id:'sb1', assignmentId:'as1', studentId:'s2', teacherId:T, text:'تم الحل في الدفتر', fileIds:[], at:Date.now() - 3600e3, score:null, feedback:''});
  db.tests.push({id:'t1', teacherId:T, classId:'c1', title:'اختبار قصير – الوحدة الأولى', duration:20, forms:2, items:db.questions.slice(0, 6).map(q => ({qid:q.id, points:q.points})), instructions:'أجب عن جميع الأسئلة.', at:Date.now()});
}
