'use strict';
/* =========================================================
   HABIB EDU – الدورات والدروس · طلبات الانضمام من الموقع · تقدم الطالب
   الصلاحيات الحقيقية في قاعدة البيانات (RLS): الطالب لا يفتح دروس دورة غير مشترك فيها،
   ولا يفعّل اشتراكه بنفسه، والزائر يرسل طلبًا فقط دون أن يقرأ أي بيانات.
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
Object.assign(I, {
  play: sv('<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>'),
  lock: sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  up: sv('<path d="M12 19V5M5 12l7-7 7 7"/>'),
  down: sv('<path d="M12 5v14M5 12l7 7 7-7"/>'),
  edit: sv('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  trash: sv('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>'),
  inbox: sv('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>'),
  course: sv('<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>'),
});

/* ---------- البيانات ---------- */
const CDB_KEYS = ['courses', 'lessons', 'enrollments', 'lessonDone', 'joinReq'];
Object.assign(MAP, {
  courses:{from:r => ({id:r.id, teacherId:r.teacher_id, title:r.title, description:r.description || '', grade:r.grade || '', subject:r.subject || '', price:r.price || '', color:r.color || 'navy', classId:r.class_id, published:r.published, open:r.open, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, teacher_id:x.teacherId, title:x.title, description:x.description || '', grade:x.grade || '', subject:x.subject || '', price:x.price || '', color:x.color || 'navy', class_id:x.classId || null, published:!!x.published, open:x.open !== false, created_at:new Date(x.at || Date.now()).toISOString()})},
  lessons:{from:r => ({id:r.id, teacherId:r.teacher_id, courseId:r.course_id, ord:r.ord, title:r.title, kind:r.kind, url:r.url || '', body:r.body || '', fileId:r.file_id, free:r.free, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, teacher_id:x.teacherId, course_id:x.courseId, ord:x.ord || 0, title:x.title, kind:x.kind, url:x.url || null, body:x.body || '', file_id:x.fileId || null, free:!!x.free, created_at:new Date(x.at || Date.now()).toISOString()})},
  enrollments:{from:r => ({id:r.id, teacherId:r.teacher_id, courseId:r.course_id, studentId:r.student_id, status:r.status, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, teacher_id:x.teacherId, course_id:x.courseId, student_id:x.studentId, status:x.status, created_at:new Date(x.at || Date.now()).toISOString()})},
  lesson_done:{local:'lessonDone', from:r => ({id:r.id, teacherId:r.teacher_id, lessonId:r.lesson_id, studentId:r.student_id, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, teacher_id:x.teacherId, lesson_id:x.lessonId, student_id:x.studentId, created_at:new Date(x.at || Date.now()).toISOString()})},
  join_requests:{local:'joinReq',
    from:r => ({id:r.id, name:r.name, phone:r.phone, parentPhone:r.parent_phone || '', grade:r.grade || '', course:r.course || '', note:r.note || '', status:r.status, studentId:r.student_id, teacherId:r.teacher_id || null, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, name:x.name, phone:x.phone, parent_phone:x.parentPhone || null, grade:x.grade || '', course:x.course || '', note:x.note || '', status:x.status, student_id:x.studentId || null, teacher_id:x.teacherId || null, created_at:new Date(x.at || Date.now()).toISOString()})},
});
PUSH_ORDER.push('courses', 'lessons', 'enrollments', 'lesson_done', 'join_requests');
const _loadC = loadDB;
loadDB = async function () { await _loadC.apply(this, arguments); for (const k of CDB_KEYS) DB[k] ||= []; };
const _pullC = Cloud.pull;
Cloud.pull = async function () {
  await _pullC.apply(this, arguments);
  const sb = Cloud.sb;
  if (Cloud.uid) {
    const names = ['courses', 'lessons', 'enrollments', 'lesson_done', 'join_requests'];
    const res = await Promise.all(names.map(t => sb.from(t).select('*').limit(10000).then(r => r.error ? [] : r.data)));
    names.forEach((t, i) => { const L = MAP[t].local || t; DB[L] = res[i].map(MAP[t].from); Cloud.snap[t] = new Map(DB[L].map(x => [String(x.id), JSON.stringify(MAP[t].to(x))])); });
  } else for (const k of CDB_KEYS) DB[k] ||= [];
  try { const {data} = await sb.rpc('public_courses'); DB.pubCourses = (data || []).map(r => ({id:r.id, title:r.title, description:r.description, grade:r.grade, subject:r.subject, price:r.price, color:r.color, lessons:r.lessons, teacher:r.teacher, teacherId:r.teacher_id})); } catch { DB.pubCourses = []; }
};

/* ---------- منطق الوصول (نفس قواعد قاعدة البيانات) ---------- */
const CCOL = {navy:['#0B1F4B', '#1C3A80', 'كحلي'], blue:['#1565C0', '#3B9AF0', 'أزرق'], gold:['#8A6A1F', '#C9A54C', 'ذهبي'], green:['#0F766E', '#14B8A6', 'أخضر'], purple:['#5B21B6', '#8B5CF6', 'بنفسجي'], red:['#9F1239', '#E11D48', 'أحمر']};
const C = {
  mine: user => user.role === 'admin' ? DB.courses : DB.courses.filter(c => c.teacherId === user.id),
  canEdit: (user, c) => c && (user.role === 'admin' || c.teacherId === user.id),
  lessons: cid => DB.lessons.filter(l => l.courseId === cid).sort((a, b) => a.ord - b.ord || a.at - b.at),
  enr: (cid, sid) => DB.enrollments.find(e => e.courseId === cid && e.studentId === sid),
  access: (c, st) => !!(c && st && c.published && c.teacherId === st.teacherId && (c.classId && c.classId === st.classId || C.enr(c.id, st.id)?.status === 'active')),
  visible: (c, st) => C.access(c, st) ? C.lessons(c.id) : C.lessons(c.id).filter(l => l.free),
  members: c => { const ids = new Set(DB.enrollments.filter(e => e.courseId === c.id && e.status === 'active').map(e => e.studentId)); if (c.classId) DB.students.filter(s => s.classId === c.classId).forEach(s => ids.add(s.id)); return DB.students.filter(s => ids.has(s.id)); },
  pending: c => DB.enrollments.filter(e => e.courseId === c.id && e.status === 'pending'),
  done: (lid, sid) => DB.lessonDone.find(d => d.lessonId === lid && d.studentId === sid),
  progress(c, sid) { const ls = C.lessons(c.id); const d = ls.filter(l => C.done(l.id, sid)).length; return {done:d, total:ls.length, pct:ls.length ? d / ls.length * 100 : 0}; },
  student: user => user?.role === 'student' ? DB.students.find(s => s.id === user.studentId) : null,
  cover: c => { const [a, b] = CCOL[c.color] || CCOL.navy; return `background:linear-gradient(135deg,${a},${b})`; },
};
const KIND = {video:['فيديو', '🎬'], text:['شرح مكتوب', '📝'], link:['رابط', '🔗'], file:['ملف', '📎']};
const pbar = p => `<div class="pbar"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;

/* روابط الفيديو المدعومة → رابط تضمين آمن (يُبنى من المعرّف فقط) */
function embedUrl(u) {
  try {
    const x = new URL(u); if (x.protocol !== 'https:') return null;
    const h = x.hostname.replace(/^(www|m)\./, ''); let id = null;
    if (h === 'youtu.be') id = x.pathname.slice(1).split('/')[0];
    else if (h === 'youtube.com' || h === 'youtube-nocookie.com') id = x.searchParams.get('v') || (x.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/) || [])[1];
    if (id && /^[\w-]{6,20}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
    if (h === 'vimeo.com') { const v = (x.pathname.match(/^\/(\d{5,12})/) || [])[1]; if (v) return `https://player.vimeo.com/video/${v}`; }
    if (h === 'drive.google.com') { const d = (x.pathname.match(/\/file\/d\/([\w-]{10,})/) || [])[1] || x.searchParams.get('id'); if (d && /^[\w-]{10,}$/.test(d)) return `https://drive.google.com/file/d/${d}/preview`; }
  } catch {}
  return null;
}

/* ---------- القوائم ---------- */
NAV.teacher.splice(NAV.teacher.findIndex(n => n[0] === 'library') + 1, 0, ['courses', 'الدورات', I.course]);
NAV.admin.splice(NAV.admin.findIndex(n => n[0] === 'library') + 1, 0, ['courses', 'الدورات', I.course]);
NAV.admin.splice(NAV.admin.findIndex(n => n[0] === 'subs') + 1, 0, ['requests', 'طلبات الانضمام', I.inbox]);
NAV.student.splice(1, 0, ['mycourses', 'دوراتي', I.course]);
NAV.teacher.splice(NAV.teacher.findIndex(n => n[0] === 'students') + 1, 0, ['requests', 'طلبات الانضمام', I.inbox]);
/* طلبات المستخدم الحالي: المعلم يرى طلباته، والمدير طلباته + الطلبات العامة من الصفحة الرئيسية */
const myReqs = user => (DB.joinReq || []).filter(r => r.teacherId === user.id || (user.role === 'admin' && !r.teacherId));
const applyLink = user => `${location.origin + location.pathname}#apply-${user.id}`;
const _shellC = shell;
shell = function (user, active, inner) {
  let h = _shellC(user, active, inner);
  const n = user.role !== 'student' ? myReqs(user).filter(r => r.status === 'new').length : 0;
  if (n) h = h.replace(/(<a href="#requests"[^>]*>[\s\S]*?)(<\/a>)/, `$1<span class="nbadge">${n}</span>$2`);
  const p = user.role !== 'student' ? C.mine(user).reduce((s, c) => s + C.pending(c).length, 0) : 0;
  if (p) h = h.replace(/(<a href="#courses"[^>]*>[\s\S]*?)(<\/a>)/, `$1<span class="nbadge">${p}</span>$2`);
  return h;
};

/* ---------- المعلم: الدورات ---------- */
async function courseDialog(user, c) {
  const cls = Data.classes(user).filter(x => !c || x.teacherId === c.teacherId);
  const v = await formDialog(c ? 'تعديل الدورة' : 'دورة جديدة', [
    {k:'title', label:'عنوان الدورة', value:c?.title, required:true, attrs:'maxlength="200"'},
    {k:'description', label:'وصف قصير', type:'textarea', value:c?.description},
    {k:'grade', label:'الصف', value:c?.grade, attrs:'placeholder="مثال: الصف العاشر"'},
    {k:'subject', label:'المادة', value:c?.subject ?? 'الكيمياء'},
    {k:'price', label:'السعر (اختياري – يظهر للطلاب)', value:c?.price, attrs:'placeholder="مثال: 10 د.ك شهريًا · أو: مجانية"'},
    {k:'classId', label:'متاحة تلقائيًا لفصل كامل؟', type:'select', value:c?.classId || '', options:[['', 'لا – بالاشتراك والموافقة فقط'], ...cls.map(x => [x.id, `نعم – كل طلاب ${x.section} · ${x.subject}`])]},
    {k:'published', label:'الحالة', type:'select', value:c ? (c.published ? '1' : '0') : '0', options:[['0', 'مسودة – لا يراها الطلاب'], ['1', 'منشورة – تظهر للطلاب وفي الصفحة الرئيسية']]},
    {k:'open', label:'طلبات الاشتراك', type:'select', value:c ? (c.open !== false ? '1' : '0') : '1', options:[['1', 'مفتوحة'], ['0', 'مغلقة']]},
    {k:'color', label:'لون الغلاف', type:'select', value:c?.color || 'navy', options:Object.entries(CCOL).map(([k, v]) => [k, v[2]])},
  ], c ? 'حفظ' : 'إنشاء الدورة');
  if (!v) return null;
  const rec = {...v, published:v.published === '1', open:v.open === '1', classId:v.classId || null};
  if (c) { Object.assign(c, rec); log(`تعديل الدورة «${c.title}»`); }
  else { c = {id:uid('k'), teacherId:user.id, at:Date.now(), ...rec}; DB.courses.push(c); log(`إنشاء الدورة «${c.title}»`); }
  save(); return c;
}

PAGES.courses = {roles:['teacher', 'admin'], render(user) {
  const list = C.mine(user).sort((a, b) => b.at - a.at);
  const card = c => { const ls = C.lessons(c.id).length, m = C.members(c).length, p = C.pending(c).length;
    return `<a class="ccard" href="#course-${c.id}"><div class="cover" style="${C.cover(c)}">${I.course}<b>${esc(c.title)}</b><span>${esc([c.grade, c.subject].filter(Boolean).join(' · '))}</span></div>
      <div class="cb"><div class="tags"><span class="tag ${c.published ? 'c-teal' : 'c-navy'}">${c.published ? 'منشورة' : 'مسودة'}</span>${p ? `<span class="tag c-gold">${p} طلب اشتراك</span>` : ''}${c.price ? `<span class="tag c-navy">${esc(c.price)}</span>` : ''}</div>
      <p class="meta">${nn(ls,'درس')} · ${nn(m,'طالب')}${c.classId ? ' · ' + esc(DB.classes.find(x => x.id === c.classId)?.section || '') : ''}</p></div></a>`; };
  const inner = `<div class="page-h"><div><h1>الدورات</h1><p>رتّب شرحك في دورات ودروس: فيديو، شرح مكتوب، ملفات وروابط – ويتابع كل طالب تقدمه.</p></div><button class="btn btn-teal" id="cnew">+ دورة جديدة</button></div>
  ${list.length ? `<div class="cgrid">${list.map(card).join('')}</div>` : `<div class="card" style="text-align:center"><p class="empty">لا توجد دورات بعد.</p><p class="meta">مثال: «مراجعة الوحدة الأولى – الصف العاشر» واربطها بفصلك ليفتحها كل طلابه، أو اتركها بالاشتراك ليطلبها الطالب وتوافق أنت.</p></div>`}`;
  $('#app').innerHTML = shell(user, 'courses', inner);
  $('#cnew').onclick = async () => { if (!guardWrite(user)) return; const c = await courseDialog(user); if (c) go('course-' + c.id); };
}};

async function lessonDialog(user, c, l) {
  const files = DB.files.filter(f => f.kind === 'library' && f.teacherId === c.teacherId);
  const v = await formDialog(l ? 'تعديل الدرس' : 'درس جديد', [
    {k:'title', label:'عنوان الدرس', value:l?.title, required:true, attrs:'maxlength="200"'},
    {k:'kind', label:'نوع الدرس', type:'select', value:l?.kind || 'video', options:Object.entries(KIND).map(([k, v]) => [k, v[1] + ' ' + v[0]])},
    {k:'url', label:'الرابط (للفيديو أو الرابط)', value:l?.url, attrs:'dir="ltr" placeholder="https://youtu.be/…"'},
    {k:'html', type:'html', html:'<p class="meta">الفيديو: يوتيوب (يُفضّل «غير مُدرج» Unlisted)، أو Google Drive، أو Vimeo – يُعرض داخل المنصة.</p>'},
    {k:'body', label:'الشرح المكتوب / ملاحظات الدرس', type:'textarea', value:l?.body},
    {k:'fileId', label:'ملف من المكتبة (اختياري)', type:'select', value:l?.fileId || '', options:[['', '— بدون ملف —'], ...files.map(f => [f.id, (f.shared ? '' : '🔒 ') + f.name])]},
    {k:'free', label:'درس مجاني تجريبي؟', type:'select', value:l?.free ? '1' : '0', options:[['0', 'لا – للمشتركين فقط'], ['1', 'نعم – يراه كل طلابك قبل الاشتراك']]},
  ], 'حفظ الدرس', v => {
    if (v.url && !/^https:\/\//.test(v.url)) return 'الرابط يجب أن يبدأ بـ https://';
    if (v.kind === 'video' && !embedUrl(v.url)) return 'ضع رابط فيديو من يوتيوب أو Google Drive أو Vimeo.';
    if (v.kind === 'link' && !v.url) return 'ضع الرابط.';
    if (v.kind === 'file' && !v.fileId) return 'اختر الملف من المكتبة (ارفعه أولًا من صفحة المكتبة).';
    if (v.kind === 'text' && !v.body) return 'اكتب الشرح.';
    const f = files.find(x => x.id === v.fileId); if (f && !f.shared) return 'هذا الملف غير مشترك مع الطلاب – شاركه أولًا من صفحة المكتبة.';
  });
  if (!v) return;
  const rec = {title:v.title, kind:v.kind, url:v.url, body:v.body, fileId:v.fileId || null, free:v.free === '1'};
  if (l) Object.assign(l, rec); else { const ls = C.lessons(c.id); DB.lessons.push({id:uid('ls'), teacherId:c.teacherId, courseId:c.id, ord:ls.length ? Math.max(...ls.map(x => x.ord)) + 1 : 1, at:Date.now(), ...rec}); }
  log(`${l ? 'تعديل' : 'إضافة'} درس «${v.title}» – ${c.title}`); save();
}

PAGES.course = {roles:['teacher', 'admin'], render(user, id) {
  const c = DB.courses.find(x => x.id === id);
  if (!C.canEdit(user, c)) { $('#app').innerHTML = shell(user, 'courses', '<div class="card"><p class="empty">الدورة غير موجودة.</p><a class="btn btn-line" href="#courses">رجوع</a></div>'); return; }
  const ls = C.lessons(c.id), mem = C.members(c), pend = C.pending(c), cls = DB.classes.find(x => x.id === c.classId);
  const tab = UI.sel.ctab || 'lessons';
  const lessonsHtml = ls.length ? `<ul class="list lsn">${ls.map((l, i) => `<li><div><b>${i + 1}. ${KIND[l.kind][1]} ${esc(l.title)}</b><div class="meta">${KIND[l.kind][0]}${l.free ? ' · <span class="tag c-gold">مجاني</span>' : ''}${l.fileId ? ' · 📎' : ''}</div></div>
      <div class="acts"><button class="ib" data-mv="${l.id}" data-d="-1" ${i ? '' : 'disabled'} title="لأعلى">${I.up}</button><button class="ib" data-mv="${l.id}" data-d="1" ${i < ls.length - 1 ? '' : 'disabled'} title="لأسفل">${I.down}</button><button class="ib" data-el="${l.id}" title="تعديل">${I.edit}</button><button class="ib" data-dl="${l.id}" title="حذف">${I.trash}</button></div></li>`).join('')}</ul>`
    : '<p class="empty">لا توجد دروس بعد – أضف أول درس.</p>';
  const studentsHtml = `${pend.length ? `<h4 class="sh">طلبات اشتراك بانتظار موافقتك</h4><ul class="list">${pend.map(e => { const s = DB.students.find(x => x.id === e.studentId); return `<li><div><b>${esc(s?.name || '—')}</b><div class="meta">${fmtTime(e.at)}</div></div><div class="acts"><button class="btn btn-teal btn-sm" data-ok="${e.id}">قبول</button><button class="btn btn-line btn-sm" data-no="${e.id}">رفض</button></div></li>`; }).join('')}</ul>` : ''}
    <h4 class="sh">الطلاب المشتركون (${mem.length})${cls ? ` <span class="meta">– يشمل كل طلاب ${esc(cls.section)} تلقائيًا</span>` : ''}</h4>
    ${mem.length ? `<ul class="list">${mem.map(s => { const p = C.progress(c, s.id), e = C.enr(c.id, s.id); return `<li><div style="flex:1"><b>${esc(s.name)}</b><div class="meta">${p.done} / ${nn(p.total,'درس',1)}</div>${pbar(p.pct)}</div>${e && e.status === 'active' ? `<button class="ib" data-rm="${e.id}" title="إلغاء الاشتراك">${I.x}</button>` : ''}</li>`; }).join('')}</ul>` : '<p class="empty">لا يوجد طلاب مشتركون بعد.</p>'}
    <div class="cta" style="margin-top:12px"><button class="btn btn-line btn-sm" id="cadd">+ إضافة طالب</button><button class="btn btn-line btn-sm" id="caddc">+ إضافة فصل كامل</button></div>`;
  const inner = `<div class="page-h"><div><a class="meta" href="#courses">← الدورات</a><h1>${esc(c.title)}</h1><p>${esc([c.grade, c.subject, c.price].filter(Boolean).join(' · '))}</p></div>
    <div class="cta"><span class="tag ${c.published ? 'c-teal' : 'c-navy'}">${c.published ? 'منشورة' : 'مسودة'}</span><button class="btn btn-line btn-sm" id="cpub">${c.published ? 'إخفاء عن الطلاب' : 'نشر للطلاب'}</button><a class="btn btn-line btn-sm" href="#learn-${c.id}">معاينة كطالب</a><button class="btn btn-line btn-sm" id="cedit">تعديل</button><button class="btn btn-line btn-sm" id="cdel">حذف</button></div></div>
  ${c.description ? `<div class="card" style="margin-bottom:14px"><p style="white-space:pre-line">${esc(c.description)}</p></div>` : ''}
  <div class="tabs"><button data-t="lessons" class="${tab === 'lessons' ? 'on' : ''}">الدروس (${ls.length})</button><button data-t="students" class="${tab === 'students' ? 'on' : ''}">الطلاب (${mem.length})${pend.length ? ` · ${pend.length} طلب` : ''}</button></div>
  <div class="card">${tab === 'lessons' ? lessonsHtml + '<div class="cta" style="margin-top:12px"><button class="btn btn-teal" id="ladd">+ درس جديد</button></div>' : studentsHtml}</div>`;
  $('#app').innerHTML = shell(user, 'courses', inner);
  const re = () => PAGES.course.render(user, id);
  const w = () => guardWrite(user);
  $$('[data-t]').forEach(b => b.onclick = () => { UI.sel.ctab = b.dataset.t; re(); });
  $('#cedit').onclick = async () => { if (w() && await courseDialog(user, c)) re(); };
  $('#cpub').onclick = () => { if (!w()) return; c.published = !c.published; log(`${c.published ? 'نشر' : 'إخفاء'} الدورة «${c.title}»`); save(); toast(c.published ? 'الدورة الآن ظاهرة للطلاب ✔' : 'تم إخفاء الدورة'); re(); };
  $('#cdel').onclick = async () => { if (!w() || !await confirmAction(`حذف الدورة «${c.title}» بكل دروسها واشتراكاتها؟ لا يمكن التراجع.`)) return;
    const lids = new Set(ls.map(l => l.id)); DB.lessonDone = DB.lessonDone.filter(d => !lids.has(d.lessonId)); DB.lessons = DB.lessons.filter(l => l.courseId !== c.id); DB.enrollments = DB.enrollments.filter(e => e.courseId !== c.id); DB.courses = DB.courses.filter(x => x.id !== c.id);
    log(`حذف الدورة «${c.title}»`); save(); go('courses'); };
  $('#ladd') && ($('#ladd').onclick = async () => { if (w()) { await lessonDialog(user, c); re(); } });
  $$('[data-el]').forEach(b => b.onclick = async () => { if (w()) { await lessonDialog(user, c, DB.lessons.find(l => l.id === b.dataset.el)); re(); } });
  $$('[data-dl]').forEach(b => b.onclick = async () => { const l = DB.lessons.find(x => x.id === b.dataset.dl); if (!w() || !await confirmAction(`حذف الدرس «${l.title}»؟`)) return; DB.lessonDone = DB.lessonDone.filter(d => d.lessonId !== l.id); DB.lessons = DB.lessons.filter(x => x.id !== l.id); log(`حذف درس «${l.title}»`); save(); re(); });
  $$('[data-mv]').forEach(b => b.onclick = () => { if (!w()) return; const i = ls.findIndex(l => l.id === b.dataset.mv), j = i + +b.dataset.d; if (j < 0 || j >= ls.length) return; ls.forEach((l, k) => l.ord = k + 1); [ls[i].ord, ls[j].ord] = [ls[j].ord, ls[i].ord]; save(); re(); });
  $$('[data-ok]').forEach(b => b.onclick = () => { if (!w()) return; const e = DB.enrollments.find(x => x.id === b.dataset.ok); e.status = 'active'; const s = DB.students.find(x => x.id === e.studentId); DB.notifications.push({id:uid('n'), to:e.studentId, text:`تم قبول اشتراكك في دورة «${c.title}» ✔`, at:Date.now(), by:c.teacherId}); log(`قبول اشتراك ${s?.name || ''} في «${c.title}»`); save(); re(); });
  $$('[data-no]').forEach(b => b.onclick = async () => { if (!w() || !await confirmAction('رفض طلب الاشتراك؟')) return; DB.enrollments = DB.enrollments.filter(x => x.id !== b.dataset.no); save(); re(); });
  $$('[data-rm]').forEach(b => b.onclick = async () => { if (!w() || !await confirmAction('إلغاء اشتراك هذا الطالب في الدورة؟')) return; DB.enrollments = DB.enrollments.filter(x => x.id !== b.dataset.rm); log(`إلغاء اشتراك طالب في «${c.title}»`); save(); re(); });
  const enrollAll = list => { let n = 0; for (const s of list) { const e = C.enr(c.id, s.id); if (e) { if (e.status !== 'active') { e.status = 'active'; n++; } } else { DB.enrollments.push({id:uid('en'), teacherId:c.teacherId, courseId:c.id, studentId:s.id, status:'active', at:Date.now()}); n++; } } if (n) { log(`إضافة ${nn(n,'طالب')} إلى «${c.title}»`); save(); } toast(n ? `تمت إضافة ${nn(n,'طالب')} ✔` : 'كلهم مشتركون بالفعل'); re(); };
  $('#cadd') && ($('#cadd').onclick = async () => { if (!w()) return; const ids = new Set(mem.map(s => s.id)); const opts = DB.students.filter(s => s.teacherId === c.teacherId && !ids.has(s.id)).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    if (!opts.length) return toast('كل طلابك مشتركون بالفعل.');
    const v = await formDialog('إضافة طالب إلى الدورة', [{k:'sid', label:'الطالب', type:'select', options:opts.map(s => [s.id, `${s.name} – ${DB.classes.find(x => x.id === s.classId)?.section || ''}`])}], 'إضافة');
    if (v) enrollAll([DB.students.find(s => s.id === v.sid)]); });
  $('#caddc') && ($('#caddc').onclick = async () => { if (!w()) return; const cl = DB.classes.filter(x => x.teacherId === c.teacherId); if (!cl.length) return toast('لا توجد فصول.');
    const v = await formDialog('إضافة كل طلاب فصل', [{k:'cid', label:'الفصل', type:'select', options:cl.map(x => [x.id, `${x.section} · ${x.subject}`])}], 'إضافة الكل');
    if (v) enrollAll(DB.students.filter(s => s.classId === v.cid)); });
}};

/* ---------- الطالب: دوراتي ---------- */
PAGES.mycourses = {roles:['student'], render(user) {
  const st = C.student(user); if (!st) { $('#app').innerHTML = shell(user, 'mycourses', '<div class="card">لم يتم ربط حسابك بملف طالب بعد.</div>'); return; }
  const list = DB.courses.filter(c => c.published && c.teacherId === st.teacherId).sort((a, b) => a.at - b.at);
  const card = c => { const ok = C.access(c, st), e = C.enr(c.id, st.id), p = C.progress(c, st.id), free = C.lessons(c.id).filter(l => l.free).length, total = C.lessons(c.id).length;
    const act = ok ? `<a class="btn btn-teal btn-sm" href="#learn-${c.id}">${p.done ? 'متابعة التعلم' : 'ابدأ الآن'}</a>`
      : e?.status === 'pending' ? `<span class="tag c-gold">بانتظار موافقة المعلم</span><button class="lnk" data-cancel="${e.id}">إلغاء الطلب</button>`
      : c.open !== false ? `<button class="btn btn-gold btn-sm" data-req="${c.id}">طلب الاشتراك</button>` : '<span class="tag c-navy">الاشتراك مغلق حاليًا</span>';
    return `<div class="ccard"><div class="cover" style="${C.cover(c)}">${I.course}<b>${esc(c.title)}</b><span>${esc([c.grade, c.subject].filter(Boolean).join(' · '))}</span></div>
      <div class="cb">${c.description ? `<p class="meta clamp">${esc(c.description)}</p>` : ''}<p class="meta">${nn(total,'درس')}${!ok && c.price ? ' · ' + esc(c.price) : ''}</p>
      ${ok ? `${pbar(p.pct)}<p class="meta">أنهيت ${p.done} من ${p.total} (${Math.round(p.pct)}٪)</p>` : ''}
      <div class="cta">${act}${!ok && free ? `<a class="btn btn-line btn-sm" href="#learn-${c.id}">${nn(free,'درس')} مجاني</a>` : ''}</div></div></div>`; };
  const inner = `<div class="page-h"><div><h1>دوراتي</h1><p>كل دروس معلمك في مكان واحد – شاهد، اقرأ، وعلّم على الدرس عند إنهائه.</p></div></div>
  ${list.length ? `<div class="cgrid">${list.map(card).join('')}</div>` : '<div class="card"><p class="empty">لا توجد دورات متاحة حاليًا.</p></div>'}`;
  $('#app').innerHTML = shell(user, 'mycourses', inner);
  $$('[data-req]').forEach(b => b.onclick = async () => { const c = DB.courses.find(x => x.id === b.dataset.req);
    if (!await confirmAction(`إرسال طلب اشتراك في «${c.title}»؟${c.price ? ' السعر: ' + c.price + '.' : ''} سيصلك إشعار بعد موافقة المعلم.`)) return;
    DB.enrollments.push({id:uid('en'), teacherId:c.teacherId, courseId:c.id, studentId:st.id, status:'pending', at:Date.now()}); save(); toast('تم إرسال طلبك ✔'); PAGES.mycourses.render(user); });
  $$('[data-cancel]').forEach(b => b.onclick = () => { DB.enrollments = DB.enrollments.filter(e => e.id !== b.dataset.cancel); save(); PAGES.mycourses.render(user); });
}};

/* ---------- صفحة التعلم (للطالب، ومعاينة للمعلم) ---------- */
PAGES.learn = {roles:['student', 'teacher', 'admin'], render(user, arg) {
  const [cid, lid] = String(arg || '').split('~');
  const c = DB.courses.find(x => x.id === cid), st = C.student(user), staff = user.role !== 'student';
  const back = staff ? `#course-${cid}` : '#mycourses', nav = staff ? 'courses' : 'mycourses';
  if (!c || (staff ? !C.canEdit(user, c) : !(c.published && c.teacherId === st?.teacherId))) { $('#app').innerHTML = shell(user, nav, `<div class="card"><p class="empty">الدورة غير متاحة.</p><a class="btn btn-line" href="${back}">رجوع</a></div>`); return; }
  const all = C.lessons(c.id), vis = staff ? all : C.visible(c, st), ok = staff || C.access(c, st);
  const cur = vis.find(l => l.id === lid) || vis.find(l => !st || !C.done(l.id, st.id)) || vis[0];
  const i = cur ? vis.indexOf(cur) : -1, p = st ? C.progress(c, st.id) : null;
  let view = '<p class="empty">لا توجد دروس متاحة بعد.</p>';
  if (cur) {
    const em = cur.kind === 'video' ? embedUrl(cur.url) : null, f = cur.fileId ? DB.files.find(x => x.id === cur.fileId) : null, dn = st && C.done(cur.id, st.id);
    view = `<h2 class="lt2">${KIND[cur.kind][1]} ${esc(cur.title)}</h2>
      ${em ? `<div class="vwrap"><iframe src="${esc(em)}" title="${esc(cur.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" loading="lazy"></iframe></div>` : ''}
      ${cur.kind === 'video' && !em && cur.url ? `<a class="btn btn-teal" href="${esc(cur.url)}" target="_blank" rel="noopener">${I.play} فتح الفيديو</a>` : ''}
      ${cur.body ? `<div class="lbody">${esc(cur.body).replace(/\n/g, '<br>')}</div>` : ''}
      ${cur.kind === 'link' && cur.url ? `<a class="btn btn-teal" href="${esc(cur.url)}" target="_blank" rel="noopener noreferrer">🔗 فتح الرابط</a>` : ''}
      ${cur.fileId ? (f ? `<div style="margin-top:12px">${fileChips([f.id])}</div>` : '<p class="meta">الملف غير متاح لك حاليًا.</p>') : ''}
      <div class="cta lnav2">${i > 0 ? `<a class="btn btn-line btn-sm" href="#learn-${c.id}~${vis[i - 1].id}">→ السابق</a>` : '<span></span>'}
        ${st && ok ? `<button class="btn ${dn ? 'btn-line' : 'btn-teal'} btn-sm" id="ldone">${dn ? '✓ أنهيت هذا الدرس (إلغاء)' : 'أنهيت الدرس ✓'}</button>` : ''}
        ${i < vis.length - 1 ? `<a class="btn btn-line btn-sm" href="#learn-${c.id}~${vis[i + 1].id}">التالي ←</a>` : '<span></span>'}</div>`;
  }
  const side = all.map((l, k) => { const can = vis.includes(l), dn = st && C.done(l.id, st.id);
    return can ? `<a class="li ${cur && l.id === cur.id ? 'on' : ''}" href="#learn-${c.id}~${l.id}"><span class="n">${dn ? '✓' : k + 1}</span><span>${esc(l.title)}<small>${KIND[l.kind][0]}${l.free && !staff ? ' · مجاني' : ''}</small></span></a>`
      : `<div class="li locked"><span class="n">${I.lock}</span><span>${esc(l.title)}<small>للمشتركين</small></span></div>`; }).join('');
  const inner = `<div class="page-h"><div><a class="meta" href="${back}">← ${staff ? 'إدارة الدورة' : 'دوراتي'}</a><h1>${esc(c.title)}</h1>${staff ? '<p>معاينة كما يراها الطالب المشترك</p>' : ''}</div>${p && ok ? `<div style="min-width:200px">${pbar(p.pct)}<p class="meta">أنهيت ${p.done} من ${p.total}</p></div>` : ''}</div>
  ${!ok ? `<div class="banner gold"><span>أنت تشاهد الدروس المجانية فقط. للاشتراك في الدورة كاملة اطلبها من صفحة «دوراتي».</span></div>` : ''}
  <div class="learn"><aside class="card lside">${side || '<p class="empty">لا توجد دروس.</p>'}</aside><section class="card lmain">${view}</section></div>`;
  $('#app').innerHTML = shell(user, nav, inner);
  $('#ldone') && ($('#ldone').onclick = () => {
    const d = C.done(cur.id, st.id);
    if (d) DB.lessonDone = DB.lessonDone.filter(x => x !== d);
    else { DB.lessonDone.push({id:uid('ld'), teacherId:c.teacherId, lessonId:cur.id, studentId:st.id, at:Date.now()}); toast('أحسنت 👏'); }
    save(); const nx = !d && vis[i + 1]; if (nx) go(`learn-${c.id}~${nx.id}`); else PAGES.learn.render(user, `${c.id}~${cur.id}`);
  });
}};

/* ---------- المدير: طلبات الانضمام من الموقع ---------- */
PAGES.requests = {roles:['teacher', 'admin'], render(user) {
  const tab = UI.sel.rtab || 'new';
  const all = myReqs(user).sort((a, b) => b.at - a.at), list = all.filter(r => tab === 'new' ? r.status === 'new' : r.status !== 'new');
  const row = r => { const wa = waPhone(r.phone), st = r.studentId && DB.students.find(s => s.id === r.studentId);
    return `<div class="rq"><div class="rh"><b>${esc(r.name)}</b><span class="meta">${fmtTime(r.at)}</span></div>
      <div class="rd"><span dir="ltr">📱 ${wa ? `<a href="https://wa.me/${wa}" target="_blank" rel="noopener">${esc(r.phone)}</a>` : esc(r.phone)}</span>${r.parentPhone ? `<span>ولي الأمر: <b dir="ltr">${esc(r.parentPhone)}</b></span>` : ''}${r.grade ? `<span>${esc(r.grade)}</span>` : ''}${r.course ? `<span>📘 ${esc(r.course)}</span>` : ''}</div>
      ${r.note ? `<p class="meta">${esc(r.note)}</p>` : ''}
      <div class="acts">${r.status === 'new' ? `<button class="btn btn-teal btn-sm" data-acc="${r.id}">قبول وإنشاء حساب</button><button class="btn btn-line btn-sm" data-rej="${r.id}">رفض</button>`
        : `<span class="tag ${r.status === 'done' ? 'c-teal' : 'c-red'}">${r.status === 'done' ? 'تم القبول' : 'مرفوض'}</span>${st ? ` <a class="meta" href="#profile-${st.id}">ملف الطالب</a>` : ''} <button class="ib" data-del="${r.id}" title="حذف">${I.trash}</button>`}</div></div>`; };
  const n = all.filter(r => r.status === 'new').length;
  const link = applyLink(user), share = `سجّل في فصولي على منصة HABIB EDU من هذا الرابط:\n${link}`;
  const inner = `<div class="page-h"><div><h1>طلبات الانضمام</h1><p>طلبات التسجيل التي يرسلها طلابك من رابطك الخاص. عند القبول يُنشأ حساب الطالب ويظهر رابط دخوله لإرساله واتساب مباشرة.</p></div></div>
  <div class="card alink"><div class="aq" id="aqr"></div><div style="flex:1;min-width:220px"><h3>رابط التسجيل الخاص بك</h3><p class="meta">أرسله لطلابك أو ضعه في جروب الفصل. أي طالب يسجّل منه يصل طلبه إليك أنت فقط.</p>
    <input class="inp" dir="ltr" readonly value="${esc(link)}" id="alink">
    <div class="cta" style="margin-top:8px;flex-wrap:wrap"><button class="btn btn-teal btn-sm" id="acopy">نسخ الرابط</button><a class="btn btn-gold btn-sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(share)}">مشاركة واتساب</a><a class="btn btn-line btn-sm" href="#apply-${user.id}" target="_blank">معاينة الصفحة</a></div></div></div>
  <div class="tabs"><button data-t="new" class="${tab === 'new' ? 'on' : ''}">جديدة (${n})</button><button data-t="old" class="${tab === 'old' ? 'on' : ''}">تمت معالجتها (${all.length - n})</button></div>
  <div class="card">${list.length ? `<div class="rqs">${list.map(row).join('')}</div>`
    : `<p class="empty">${tab === 'new' ? 'لا توجد طلبات جديدة.' : 'لا يوجد.'}</p>`}</div>`;
  $('#app').innerHTML = shell(user, 'requests', inner);
  const re = () => PAGES.requests.render(user);
  $$('[data-t]').forEach(b => b.onclick = () => { UI.sel.rtab = b.dataset.t; re(); });
  $$('[data-rej]').forEach(b => b.onclick = async () => { if (!await confirmAction('رفض هذا الطلب؟')) return; const r = DB.joinReq.find(x => x.id === b.dataset.rej); r.status = 'rejected'; log(`رفض طلب انضمام ${r.name}`); save(); re(); });
  $$('[data-del]').forEach(b => b.onclick = async () => { if (!await confirmAction('حذف هذا الطلب من السجل؟')) return; DB.joinReq = DB.joinReq.filter(x => x.id !== b.dataset.del); save(); re(); });
  $$('[data-acc]').forEach(b => b.onclick = () => acceptRequest(user, DB.joinReq.find(x => x.id === b.dataset.acc)));
  $('#acopy').onclick = async () => { try { await navigator.clipboard.writeText(link); toast('تم نسخ الرابط ✔'); } catch { $('#alink').select(); toast('انسخ الرابط من المربع'); } };
  qrDataUrl(link, 4).then(u => { const q = $('#aqr'); if (q && u) q.innerHTML = `<img src="${u}" alt="QR">`; else q?.remove(); });
}};

async function acceptRequest(user, r) {
  if (!guardWrite(user)) return;
  const cls = user.role === 'admin' && !DB.classes.some(c => c.teacherId === user.id) ? DB.classes : DB.classes.filter(c => c.teacherId === user.id);
  if (!cls.length) return toast('أنشئ فصلًا أولًا من صفحة «الفصول» ثم اقبل الطلب.');
  const match = DB.courses.find(c => r.course && c.title === r.course);
  const v = await formDialog(`قبول ${r.name}`, [
    {k:'name', label:'اسم الطالب', value:r.name, required:true},
    {k:'classId', label:'الفصل', type:'select', value:match?.classId || cls[0].id, options:cls.map(c => [c.id, `${c.section} · ${c.subject}`])},
    {k:'courseId', label:'إضافته إلى دورة', type:'select', value:match?.id || '', options:[['', '— لا —'], ...DB.courses.filter(c => cls.some(x => x.teacherId === c.teacherId)).map(c => [c.id, c.title])]},
  ], 'قبول وإنشاء الحساب');
  if (!v) return;
  const cl = DB.classes.find(c => c.id === v.classId);
  if (user.role === 'teacher' && !checkLimit(user, 'students')) return;
  const used = new Set(DB.students.filter(s => s.teacherId === cl.teacherId).map(s => s.schoolNo));
  let no; do { no = '9' + String(Math.floor(Math.random() * 1e6)).padStart(6, '0'); } while (used.has(no));
  const s = {id:uid('s'), teacherId:cl.teacherId, classId:cl.id, name:v.name, schoolNo:no, phone:r.phone, note:[r.parentPhone && 'ولي الأمر: ' + r.parentPhone, r.note].filter(Boolean).join(' · ')};
  DB.students.push(s);
  const k = DB.courses.find(c => c.id === v.courseId);
  if (k && k.teacherId === cl.teacherId) DB.enrollments.push({id:uid('en'), teacherId:k.teacherId, courseId:k.id, studentId:s.id, status:'active', at:Date.now()});
  r.status = 'done'; r.studentId = s.id;
  audit('student', s.id, 'create', null, s.name, `إضافة طالب ${s.name} (طلب انضمام)`); log(`قبول طلب انضمام ${s.name}`); save();
  toast('جاري إنشاء الحساب…');
  try {
    if (Cloud.on) { clearTimeout(Cloud.timer); while (Cloud.busy) await new Promise(res => setTimeout(res, 200)); await Cloud.push(); if (Cloud.status === 'error') return; }
    const {username, password} = await studentAccess(s, false);
    if (Cloud.on) await Cloud.pull();
    await showStudentAccess(DB.students.find(x => x.id === s.id) || s, username, password);
  } catch (e) { toast('تم حفظ الطالب، لكن تعذّر إنشاء رابط الدخول: ' + Cloud.err(e) + ' – أنشئه من ملف الطالب.'); }
  route();
}

/* ---------- الصفحة الرئيسية: الدورات المنشورة + نموذج «سجّل الآن» ---------- */
SITE_DEFAULT.signup = 'on';
const pubCourses = () => Cloud.on ? (DB.pubCourses || []) : DB.courses.filter(c => c.published).map(c => ({...c, lessons:C.lessons(c.id).length}));
const _landC = PAGES.landing.render;
PAGES.landing.render = function () {
  _landC.apply(this, arguments);
  if (!$('.hero2')) return;
  const X = SITE(), pc = pubCourses(), on = X.signup !== 'off', wa = waLink();
  const secs = $$('.ls'), after = id => document.getElementById('s-' + id);
  const ins = (html, refIds) => { const ref = refIds.map(after).find(Boolean); const d = document.createElement('div'); d.innerHTML = html; const el = d.firstElementChild; if (ref) ref.after(el); else secs[secs.length - 1].before(el); return el; };
  if (pc.length) {
    const grid = `<div class="cgrid">${pc.map(c => `<div class="ccard"><div class="cover" style="${C.cover(c)}">${I.course}<b>${esc(c.title)}</b><span>${esc([c.grade, c.subject].filter(Boolean).join(' · '))}</span></div><div class="cb">${c.description ? `<p class="meta clamp">${esc(c.description)}</p>` : ''}<p class="meta">${nn(c.lessons,'درس')}${c.price ? ' · <b class="price">' + esc(c.price) + '</b>' : ''}</p><div class="cta">${on ? `<button class="btn btn-teal btn-sm" data-jc="${esc(c.title)}">سجّل في الدورة</button>` : wa ? `<a class="btn btn-teal btn-sm" target="_blank" rel="noopener" href="${esc(waLink('أرغب في الاشتراك في دورة: ' + c.title))}">اشترك الآن</a>` : ''}</div></div></div>`).join('')}</div>`;
    const cs = after('courses');
    if (cs) cs.querySelector('.lw').insertAdjacentHTML('beforeend', `<div style="margin-top:18px">${grid}</div>`);
    else ins(`<section class="ls alt" id="s-courses"><div class="lw"><h2>الدورات المتاحة</h2><p class="sub">دورات منظمة بدروس فيديو وشرح مكتوب وملفات – وتتابع تقدمك درسًا بدرس</p>${grid}</div></section>`, ['subjects', 'why']);
  }
  if (on) {
    ins(`<section class="ls" id="s-join"><div class="lw"><h2>سجّل الآن</h2><p class="sub">اترك بياناتك وسيتواصل معك المعلم ويرسل لك رابط دخولك الشخصي على واتساب</p>${joinFormHtml(pc)}</div></section>`, ['plans', 'courses', 'subjects', 'why']);
    const nav = $('.lnav nav'); if (nav && !nav.querySelector('[data-go=join]')) { const b = document.createElement('button'); b.dataset.go = 'join'; b.textContent = 'سجّل الآن'; b.onclick = () => after('join').scrollIntoView({behavior:'smooth'}); nav.insertBefore(b, nav.querySelector('[data-go=faq]')); }
    const cta = $('.hero2 .cta'); if (cta) { const b = document.createElement('button'); b.className = 'btn btn-teal'; b.textContent = '✍️ سجّل الآن'; b.onclick = () => after('join').scrollIntoView({behavior:'smooth'}); cta.prepend(b); }
    $$('[data-jc]').forEach(b => b.onclick = () => { const s = $('#jf_course'); if (s) s.value = b.dataset.jc; after('join').scrollIntoView({behavior:'smooth'}); setTimeout(() => $('#jf_name').focus(), 500); });
    bindJoinForm(null, pc);
  }
};

/* نموذج التسجيل (مشترك بين الصفحة الرئيسية وصفحة المعلم) */
function joinFormHtml(pc) {
  const grades = lines(SITE().grades);
  return `<form class="card jform" id="jform" novalidate>
        <div class="fgrid2"><div><label class="fl" for="jf_name">اسم الطالب الثلاثي *</label><input class="inp" id="jf_name" maxlength="80" required autocomplete="name"></div>
        <div><label class="fl" for="jf_phone">رقم واتساب الطالب *</label><input class="inp" id="jf_phone" dir="ltr" inputmode="tel" maxlength="20" placeholder="9xxxxxxx" required></div>
        <div><label class="fl" for="jf_parent">رقم ولي الأمر</label><input class="inp" id="jf_parent" dir="ltr" inputmode="tel" maxlength="20"></div>
        <div><label class="fl" for="jf_grade">الصف</label><select class="inp" id="jf_grade"><option value="">— اختر —</option>${grades.map(g => `<option>${esc(g)}</option>`).join('')}</select></div></div>
        ${pc.length ? `<label class="fl" for="jf_course">الدورة المطلوبة</label><select class="inp" id="jf_course"><option value="">— غير محدد —</option>${pc.map(c => `<option>${esc(c.title)}</option>`).join('')}</select>` : ''}
        <label class="fl" for="jf_note">ملاحظة (اختياري)</label><textarea class="inp" id="jf_note" rows="2" maxlength="500"></textarea>
        <div id="jferr" class="err hidden"></div>
        <div class="cta" style="margin-top:14px"><button class="btn btn-gold" type="submit">إرسال طلب التسجيل</button></div>
        <p class="meta" style="margin-top:8px">بإرسال الطلب أنت توافق على <a href="#privacy">سياسة الخصوصية</a>. لن نستخدم رقمك إلا للتواصل بخصوص التسجيل.</p>
      </form>`;
}
/* teacherId: المعلم صاحب الرابط · بدونه: الطلب يذهب لمعلم الدورة المختارة، أو لإدارة الأكاديمية */
function bindJoinForm(teacherId, pc) {
  const wa = waLink();
  $('#jform').onsubmit = async e => {
    e.preventDefault();
    const val = id => ($('#' + id)?.value || '').trim(), digits = s => s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+ ]/g, '');
    const rec = {name:val('jf_name').replace(/\s+/g, ' '), phone:digits(val('jf_phone')), parent_phone:digits(val('jf_parent')), grade:val('jf_grade'), course:val('jf_course'), note:val('jf_note')};
    rec.teacher_id = teacherId || pc.find(c => c.title === rec.course)?.teacherId || null;
    const err = m => { $('#jferr').textContent = m; $('#jferr').classList.remove('hidden'); };
    if (rec.name.length < 3) return err('اكتب اسم الطالب.');
    if (!/^[0-9+ ]{8,20}$/.test(rec.phone)) return err('اكتب رقم واتساب صحيحًا (8 أرقام على الأقل).');
    if (rec.parent_phone && !/^[0-9+ ]{8,20}$/.test(rec.parent_phone)) return err('رقم ولي الأمر غير صحيح.');
    const btn = e.target.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'جاري الإرسال…';
    try {
      if (Cloud.on) { const {error} = await Cloud.sb.from('join_requests').insert(rec); if (error) throw error; }
      else { if (DB.joinReq.some(r => r.phone === rec.phone && r.status === 'new' && (r.teacherId || null) === rec.teacher_id)) throw new Error('تم استلام طلبك بالفعل، وسنتواصل معك قريبًا'); DB.joinReq.push({id:uid('jr'), name:rec.name, phone:rec.phone, parentPhone:rec.parent_phone, grade:rec.grade, course:rec.course, note:rec.note, status:'new', studentId:null, teacherId:rec.teacher_id, at:Date.now()}); save(); }
      e.target.outerHTML = `<div class="card jform jok"><div class="okc">✓</div><h3>تم استلام طلبك بنجاح</h3><p class="meta">سيتواصل معك المعلم على واتساب ويرسل لك رابط دخولك الشخصي. افتحه مرة واحدة فتبقى مسجّلًا.</p>${wa && !teacherId ? `<a class="btn btn-line btn-sm" style="margin-top:10px" href="${esc(wa)}" target="_blank" rel="noopener">${I.wa} تواصل معنا الآن</a>` : ''}</div>`;
    } catch (x) { btn.disabled = false; btn.textContent = 'إرسال طلب التسجيل'; const m = x?.message || ''; err(/تم استلام|كثيرة|غير صالح/.test(m) ? m : 'تعذّر الإرسال، تأكد من الاتصال وحاول مرة أخرى.'); }
  };
}

/* صفحة التسجيل الخاصة بكل معلم: #apply-<معرّف المعلم> */
PAGES.apply = {render(user, tid) {
  const head = `<header class="lnav"><div class="lw">${brand()}<div class="la">${themeBtn()}<button class="btn btn-line btn-sm" onclick="go('')">الرئيسية</button></div></div></header>`;
  $('#app').innerHTML = `${head}<main class="wrap"><div class="spin"></div></main>`;
  (async () => {
    let t = null, pc = [];
    try {
      if (Cloud.on) { const {data} = await Cloud.sb.rpc('public_teacher', {t:tid}); t = data && data[0]; pc = (DB.pubCourses || []).filter(c => c.teacherId === tid); }
      else { const u = DB.users.find(x => x.id === tid && (x.role === 'teacher' || x.role === 'admin') && !x.disabled); if (u) t = {id:u.id, name:u.name, subject:u.subject || '', school:u.school || '', avatar:u.avatar || null}; pc = pubCourses().filter(c => c.teacherId === tid); }
    } catch {}
    if (!t) { $('#app').innerHTML = `${head}<main class="wrap"><div class="card" style="text-align:center"><h2>رابط التسجيل غير صالح</h2><p class="meta">تأكد من الرابط مع معلمك.</p></div></main>`; return; }
    $('#app').innerHTML = `${head}<main class="wrap apply">
      <div class="card tcard">${t.avatar ? `<img class="tav" src="${esc(t.avatar)}" alt="">` : `<div class="tav">${esc(initials(t.name))}</div>`}<div><span class="meta">التسجيل لدى</span><h1>${esc(t.name)}</h1><p class="meta">${esc([t.subject, t.school].filter(Boolean).join(' · '))}</p></div></div>
      ${pc.length ? `<h3 class="sh" style="margin-top:18px">الدورات المتاحة</h3><div class="cgrid">${pc.map(c => `<div class="ccard"><div class="cover" style="${C.cover(c)}">${I.course}<b>${esc(c.title)}</b><span>${esc([c.grade, c.subject].filter(Boolean).join(' · '))}</span></div><div class="cb"><p class="meta">${nn(c.lessons,'درس')}${c.price ? ' · <b class="price">' + esc(c.price) + '</b>' : ''}</p></div></div>`).join('')}</div>` : ''}
      <h3 class="sh" style="margin-top:18px">بيانات التسجيل</h3>${joinFormHtml(pc)}</main>`;
    bindJoinForm(tid, pc);
    document.title = `التسجيل لدى ${t.name} – HABIB EDU`;
  })();
}};
const _siteC = PAGES.site.render;
PAGES.site.render = function (user) {
  _siteC.apply(this, arguments);
  const g = $('.grid.g2'); if (!g) return;
  g.insertAdjacentHTML('afterbegin', `<div class="card"><h3>التسجيل من الموقع</h3><label class="fl" for="st_signup">نموذج «سجّل الآن» في الصفحة الرئيسية</label><select class="inp" id="st_signup"><option value="on" ${SITE().signup !== 'off' ? 'selected' : ''}>ظاهر – الطلبات تصلك في «طلبات الانضمام»</option><option value="off" ${SITE().signup === 'off' ? 'selected' : ''}>مخفي</option></select><p class="meta">الدورات المنشورة من صفحة «الدورات» تظهر في الصفحة الرئيسية تلقائيًا.</p></div>`);
};

/* ---------- رسوم بيانية (SVG بدون مكتبات) ---------- */
const Charts = {
  line(pts) {   // pts: [{label, v (0..100), title}]
    if (pts.length < 2) return '<p class="empty">يظهر المنحنى بعد رصد درجتين على الأقل.</p>';
    const W = 600, H = 210, L = 34, R = 12, T = 14, B = 34, n = pts.length;
    const x = i => W - R - 16 - (W - L - R - 32) * i / (n - 1), y = v => T + (H - T - B) * (1 - v / 100);   // من اليمين لليسار
    const path = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
    const area = `${path} L${x(n - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;
    const step = Math.ceil(n / 6);
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="تطور الدرجات">
      ${[0, 50, 75, 100].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${L - 6}" y="${y(v) + 4}" class="ax" text-anchor="end">${v}</text>`).join('')}
      <path d="${area}" class="ar"/><path d="${path}" class="ln"/>
      ${pts.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4.5" class="dt ${p.v < 50 ? 'bad' : p.v < 75 ? 'mid' : ''}"><title>${esc(p.title)} – ${Math.round(p.v)}٪</title></circle>${i % step === 0 || i === n - 1 ? `<text x="${x(i).toFixed(1)}" y="${H - 10}" class="ax" text-anchor="middle">${esc(p.label)}</text>` : ''}`).join('')}
    </svg>`;
  },
  bars(rows) {  // rows: [{name, v}]
    return rows.length ? `<div class="hbars">${rows.map(r => `<div class="hb"><span class="hn">${esc(r.name)}</span><div class="ht"><i class="${r.v == null ? '' : r.v < 50 ? 'bad' : r.v < 75 ? 'mid' : 'good'}" style="width:${r.v == null ? 0 : Math.max(3, r.v)}%"></i></div><b>${r.v == null ? '—' : Math.round(r.v) + '٪'}</b></div>`).join('')}</div>` : '<p class="empty">لا توجد بيانات.</p>';
  },
};
/* تحليل الأداء للطالب: المنحنى + المحاور + نقاط القوة والضعف */
function studentInsights(st, cls, scheme) {
  const ex = Data.examPct(st.id);
  const pts = ex.map(r => ({label:new Date(r.e.date + 'T00:00:00').toLocaleDateString('ar-EG', {day:'numeric', month:'numeric'}), v:Math.min(100, r.p), title:r.e.title}));
  const cats = scheme.items.map(it => { const v = ex.filter(r => r.e.category === it.key).map(r => r.p); return {name:it.name, v:v.length ? avg(v) : null, n:v.length}; });
  const has = cats.filter(c => c.v != null).sort((a, b) => a.v - b.v);
  const tips = [];
  if (has.length) {
    const weak = has[0], strong = has[has.length - 1];
    if (strong.v >= 75) tips.push(`💪 نقطة قوتك: <b>${esc(strong.name)}</b> (${Math.round(strong.v)}٪) – استمر.`);
    if (weak.v < 75 && weak !== strong) tips.push(`🎯 ركّز على: <b>${esc(weak.name)}</b> (${Math.round(weak.v)}٪) – راجع الدروس المرتبطة وحلّ تدريبات إضافية.`);
    else if (weak.v < 75) tips.push(`🎯 مستواك في <b>${esc(weak.name)}</b> ${Math.round(weak.v)}٪ – تحتاج مراجعة إضافية.`);
  }
  if (pts.length >= 4) { const a = avg(pts.slice(-2).map(p => p.v)), b = avg(pts.slice(-4, -2).map(p => p.v)); if (a - b >= 5) tips.push(`📈 درجاتك تتحسن في آخر التقييمات (+${Math.round(a - b)}٪) – أحسنت!`); else if (b - a >= 5) tips.push(`📉 تراجعت درجاتك في آخر التقييمات (−${Math.round(b - a)}٪) – لا تتردد في سؤال معلمك.`); }
  const att = DB.daily.filter(d => d.studentId === st.id), miss = att.filter(d => d.hw === 'missing').length;
  if (att.length && att.filter(d => d.status === 'absent').length / att.length > .15) tips.push('📅 نسبة غيابك مرتفعة – الحضور المنتظم أهم خطوة للتفوق.');
  if (miss >= 2) tips.push(`📝 لم تُسلّم ${miss} واجبات – الواجبات جزء من درجتك.`);
  if (!tips.length) tips.push(pts.length ? '🌟 أداؤك متوازن – استمر على هذا المستوى.' : 'ستظهر هنا نصائح مخصصة لك بعد رصد درجاتك.');
  return {pts, cats, tips};
}
/* ملخص الدورات للطالب */
function studentCoursesCard(user) {
  const st = C.student(user); if (!st) return '';
  const list = DB.courses.filter(c => C.access(c, st));
  if (!list.length) return '';
  return `<div class="card"><h3>دوراتي <a class="c" href="#mycourses">كل الدورات ←</a></h3><ul class="list">${list.map(c => { const p = C.progress(c, st.id); return `<li><div style="flex:1"><a href="#learn-${c.id}"><b>${esc(c.title)}</b></a><div class="meta">${p.done} / ${nn(p.total,'درس',1)}</div>${pbar(p.pct)}</div></li>`; }).join('')}</ul></div>`;
}

/* ---------- بيانات تجريبية (الوضع المحلي فقط) ---------- */
function seedCourses(db, T) {
  db.courses = [{id:'k1', teacherId:T, title:'الوحدة الأولى: المادة وتركيبها', description:'شرح مبسّط للوحدة الأولى بالفيديو مع أوراق عمل وتدريبات بعد كل درس.', grade:'الصف العاشر', subject:'الكيمياء', price:'', color:'navy', classId:'c1', published:true, open:true, at:Date.now() - 864e5 * 5},
    {id:'k2', teacherId:T, title:'مراجعة نهائية – الصف العاشر', description:'مراجعة مركزة قبل الاختبار مع حل نماذج سابقة.', grade:'الصف العاشر', subject:'الكيمياء', price:'5 د.ك', color:'gold', classId:null, published:true, open:true, at:Date.now() - 864e5 * 2}];
  db.lessons = [{id:'ls1', teacherId:T, courseId:'k1', ord:1, title:'مقدمة: ما هي الكيمياء؟', kind:'text', url:'', body:'الكيمياء هي العلم الذي يدرس المادة: تركيبها وخواصها والتغيرات التي تطرأ عليها.\nفي هذه الوحدة سنتعرف على حالات المادة والفرق بين التغير الفيزيائي والكيميائي.', fileId:null, free:false, at:Date.now() - 864e5 * 5},
    {id:'ls2', teacherId:T, courseId:'k1', ord:2, title:'حالات المادة', kind:'link', url:'https://phet.colorado.edu/ar/simulations/states-of-matter-basics', body:'محاكاة تفاعلية لحالات المادة الثلاث – جرّب تسخين وتبريد المادة ولاحظ حركة الجزيئات.', fileId:null, free:false, at:Date.now() - 864e5 * 4},
    {id:'ls3', teacherId:T, courseId:'k2', ord:1, title:'خطة المراجعة', kind:'text', url:'', body:'نراجع الوحدات بالترتيب، ثم نحل نموذجين كاملين.', fileId:null, free:true, at:Date.now() - 864e5 * 2},
    {id:'ls4', teacherId:T, courseId:'k2', ord:2, title:'حل النموذج الأول', kind:'text', url:'', body:'حل تفصيلي للنموذج الأول خطوة بخطوة.', fileId:null, free:false, at:Date.now() - 864e5}];
  db.enrollments = []; db.lessonDone = [{id:'ld1', teacherId:T, lessonId:'ls1', studentId:'s1', at:Date.now() - 864e5}]; db.joinReq = [];
}

/* ---------- القائمة العلوية المبسطة: أقسام رئيسية قليلة، وخيارات كل قسم تظهر تحته ---------- */
// صفحات لا تظهر في القائمة: «ملفي» (من الصورة الشخصية أعلى الصفحة)
const NAV_GROUPS = {
  teacher:[['home', 'الرئيسية', I.home || '', ['teacher']], ['mine', 'فصولي', I.users || '', ['classes', 'students', 'followup', 'grades', 'requests', 'log']], ['teach', 'التدريس', I.book || '', ['live', 'assign', 'tests', 'bank', 'courses', 'library']], ['talk', 'التواصل', I.chat || '', ['stream', 'chat', 'calendar']]],
  admin:[['adm', 'الإدارة', I.shield || '', ['admin', 'subs', 'requests', 'site', 'log']], ['mine', 'فصولي', I.users || '', ['teacher', 'classes', 'students', 'followup', 'grades']], ['teach', 'التدريس', I.book || '', ['live', 'assign', 'tests', 'bank', 'courses', 'library']], ['talk', 'التواصل', I.chat || '', ['stream', 'chat', 'calendar']]],
  student:[['home', 'الرئيسية', I.home || '', ['student']], ['study', 'دراستي', I.book || '', ['mycourses', 'shw', 'sfiles', 'live']], ['talk', 'التواصل', I.chat || '', ['stream', 'chat', 'calendar']]],
};
let NAV_LINKS = [];
const NAV_HOOKS = [];   // وحدات لاحقة تضيف شارات أو تعديلات قبل تجميع القائمة
const _shellN = shell;
shell = function (user, active, inner) {
  const h = NAV_HOOKS.reduce((x, f) => f(user, x), _shellN(user, active, inner)), groups = NAV_GROUPS[user.role];
  const m = h.match(/<nav class="nav"><div class="in">([\s\S]*?)<\/div><\/nav>/);
  if (!m || !groups) return h;
  const links = {}; for (const a of m[1].match(/<a href="#[^"]*"[\s\S]*?<\/a>/g) || []) links[a.match(/href="#([^"]*)"/)[1]] = a;
  const count = a => [...(a || '').matchAll(/class="(?:nb|nbadge)"[^>]*>(\d+)</g)].reduce((t, x) => t + +x[1], 0);
  const cur = groups.find(g => g[3].includes(active));
  NAV_LINKS = groups.map(g => [g[1], g[3].filter(k => links[k]).map(k => links[k].replace(/ class="on"/, ''))]);
  const top = groups.map(g => { const ks = g[3].filter(k => links[k]); if (!ks.length) return ''; const n = ks.reduce((t, k) => t + count(links[k]), 0), on = g === cur;
    return `<a href="#${on ? active : ks[0]}" class="${on ? 'on' : ''}">${g[2]}${g[1]}${n ? `<span class="nbadge">${n}</span>` : ''}</a>`; }).join('');
  const subs = cur && cur[3].filter(k => links[k]).length > 1 ? `<div class="subnav"><div class="in">${cur[3].filter(k => links[k]).map(k => links[k]).join('')}</div></div>` : '';
  setTimeout(() => document.querySelector('.subnav a.on')?.scrollIntoView({block:'nearest', inline:'center'}), 0);
  return h.replace(m[0], `<nav class="nav"><div class="in">${top}</div><button class="navm" type="button" onclick="navSheet()" aria-label="كل الخيارات">☰<span>الكل</span></button></nav>${subs}`);
};
function navSheet() {
  const o = document.createElement('div'); o.className = 'modal navsheet';
  o.innerHTML = `<div class="mbox"><div class="nsh"><h3>كل الخيارات</h3><button class="ib" data-x aria-label="إغلاق">✕</button></div>${NAV_LINKS.filter(g => g[1].length).map(([t, ls]) => `<h4 class="nsgh">${t}</h4><div class="nsg">${ls.join('')}</div>`).join('')}</div>`;
  o.onclick = e => { if (e.target === o || e.target.closest('[data-x]') || e.target.closest('a')) o.remove(); };
  document.body.appendChild(o);
}
