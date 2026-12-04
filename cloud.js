'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB EDU – طبقة الاتصال بالسحابة (Supabase)
   تعمل تلقائيًا عند فتح المنصة من رابطها المستضاف.
   المبدأ: نحمّل بيانات المستخدم (حسب صلاحياته RLS) إلى الذاكرة،
   وكل حفظ يُرسل الفروقات فقط (إضافة/تعديل/حذف) إلى قاعدة البيانات.
   ========================================================= */
const Cloud = {
  on: typeof CLOUD !== 'undefined' && !!CLOUD.url && !/(^|\.)claude\.ai$|claudeusercontent|^localhost$|^127\.0\.0\.1$/.test(location.hostname) && !/[?&]local\b/.test(location.search),
  sb: null, uid: null, snap: {}, timer: null, busy: false, again: false, status: 'idle',
};

/* ---- table mappings: local (camelCase) ⇄ remote (snake_case) ---- */
const teacherOfClass = cid => (DB.classes.find(c => c.id === cid) || {}).teacherId;
const teacherOfExam = eid => teacherOfClass((DB.exams.find(e => e.id === eid) || {}).classId);
const MAP = {
  schemes: {from:r => ({id:r.id, teacherId:r.teacher_id, name:r.name, items:r.items}),
            to:x => ({id:x.id, teacher_id:x.teacherId, name:x.name, items:x.items})},
  classes: {from:r => ({id:r.id, teacherId:r.teacher_id, grade:r.grade, section:r.section, subject:r.subject, term:r.term || '', year:r.year || '', schemeId:r.scheme_id, chatOpen:r.chat_open !== false}),
            to:x => ({id:x.id, teacher_id:x.teacherId, grade:x.grade, section:x.section, subject:x.subject, term:x.term || null, year:x.year || null, scheme_id:x.schemeId || null, chat_open:x.chatOpen !== false})},
  students:{from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, name:r.name, schoolNo:r.school_no, phone:r.phone || '', note:r.note || ''}),
            to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId, name:x.name, school_no:x.schoolNo, phone:x.phone || null, note:x.note || null})},
  exams:   {from:r => ({id:r.id, classId:r.class_id, title:r.title, date:r.date, maxScore:+r.max_score, category:r.category}),
            to:x => ({id:x.id, teacher_id:teacherOfClass(x.classId), class_id:x.classId, title:x.title, date:x.date, max_score:x.maxScore, category:x.category})},
  daily:   {from:r => ({id:r.id, studentId:r.student_id, classId:r.class_id, date:r.date, status:r.status, part:r.part, book:r.book, notebook:r.notebook, hw:r.hw, activity:r.activity, beh:r.beh || '', aca:r.aca || '', by:r.updated_by, at:Date.parse(r.updated_at)}),
            to:x => ({id:x.id, teacher_id:teacherOfClass(x.classId), student_id:x.studentId, class_id:x.classId, date:x.date, status:x.status, part:x.part || 0, book:x.book ?? null, notebook:x.notebook ?? null, hw:x.hw ?? null, activity:x.activity ?? null, beh:x.beh || null, aca:x.aca || null})},
  grades:  {from:r => ({id:r.id, examId:r.exam_id, studentId:r.student_id, score:+r.score, by:r.updated_by, at:Date.parse(r.updated_at)}),
            to:x => ({id:x.id, teacher_id:teacherOfExam(x.examId), exam_id:x.examId, student_id:x.studentId, score:x.score})},
  notifications:{local:'notifications', from:r => ({id:r.id, to:r.target, text:r.text, at:Date.parse(r.created_at), by:r.teacher_id}),
            to:x => ({id:x.id, teacher_id:x.by, target:x.to, text:x.text})},
  profiles:{local:'users', adminOnly:true, noInsert:true, noDelete:true,
            from:r => ({id:r.id, role:r.role, name:r.full_name, username:r.username || '', sub:{plan:r.plan, until:r.sub_until}, disabled:r.disabled, approved:r.approved !== false, avatar:r.avatar || null, school:r.school || '', subject:r.subject || '', studentId:r.student_id, ownerId:r.owner_id}),
            to:x => ({id:x.id, role:x.role, full_name:x.name, username:x.username || null, plan:x.sub?.plan || 'trial', sub_until:x.sub?.until || null, disabled:!!x.disabled, approved:x.approved !== false, avatar:x.avatar || null, school:x.school || null, subject:x.subject || null, student_id:x.studentId || null, owner_id:x.ownerId || null})},
  plans:   {local:'__plans', adminOnly:true, noDelete:true,
            from:r => ({id:r.id, name:r.name, price:+r.price, maxClasses:r.max_classes, maxStudents:r.max_students, public:r.is_public}),
            to:x => ({id:x.id, name:x.name, price:x.price, max_classes:x.maxClasses, max_students:x.maxStudents, is_public:!!x.public})},
  questions:{from:r => ({id:r.id, teacherId:r.teacher_id, subject:r.subject || '', grade:r.grade || '', unit:r.unit || '', lesson:r.lesson || '', type:r.type, diff:r.diff, points:+r.points, text:r.text, options:r.options || [], answer:r.answer || '', steps:r.steps || '', source:r.source || '', year:r.year || ''}),
            to:x => ({id:x.id, teacher_id:x.teacherId, subject:x.subject, grade:x.grade, unit:x.unit, lesson:x.lesson, type:x.type, diff:x.diff, points:x.points, text:x.text, options:x.options || [], answer:x.answer, steps:x.steps, source:x.source, year:x.year})},
  tests:   {from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, title:r.title, duration:r.duration, forms:r.forms, items:r.items || [], instructions:r.instructions || '', at:Date.parse(r.created_at)}),
            to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId || null, title:x.title, duration:x.duration, forms:x.forms, items:x.items, instructions:x.instructions})},
  assignments:{from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, title:r.title, body:r.body || '', due:r.due, maxScore:+r.max_score, examId:r.exam_id, fileIds:r.file_ids || [], at:Date.parse(r.created_at)}),
            to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId, title:x.title, body:x.body, due:x.due, max_score:x.maxScore, exam_id:x.examId || null, file_ids:x.fileIds || []})},
  files:   {from:r => ({id:r.id, teacherId:r.teacher_id, kind:r.kind, name:r.name, size:+r.size, mime:r.mime || '', path:r.path, classId:r.class_id, shared:r.shared, meta:r.meta || {}, assignmentId:r.assignment_id, studentId:r.student_id, at:Date.parse(r.created_at)}),
            to:x => ({id:x.id, teacher_id:x.teacherId, kind:x.kind, name:x.name, size:x.size, mime:x.mime, path:x.path, class_id:x.classId || null, shared:!!x.shared, meta:x.meta || {}, assignment_id:x.assignmentId || null, student_id:x.studentId || null})},
  submissions:{from:r => ({id:r.id, assignmentId:r.assignment_id, studentId:r.student_id, teacherId:r.teacher_id, text:r.text || '', fileIds:r.file_ids || [], at:Date.parse(r.submitted_at), score:r.score == null ? null : +r.score, feedback:r.feedback || '', gradedAt:r.graded_at ? Date.parse(r.graded_at) : null}),
            to:x => ({id:x.id, assignment_id:x.assignmentId, student_id:x.studentId, teacher_id:x.teacherId, text:x.text, file_ids:x.fileIds || [], submitted_at:new Date(x.at).toISOString(), score:x.score, feedback:x.feedback || null, graded_at:x.gradedAt ? new Date(x.gradedAt).toISOString() : null})},
  posts:   {from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, authorId:r.author_id, authorName:r.author_name || '', kind:r.kind, text:r.text || '', fileIds:r.file_ids || [], pinned:r.pinned, commentsOff:r.comments_off, at:Date.parse(r.created_at)}),
            to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId, author_id:x.authorId, author_name:x.authorName, kind:x.kind, text:x.text, file_ids:x.fileIds || [], pinned:!!x.pinned, comments_off:!!x.commentsOff, created_at:new Date(x.at).toISOString()})},
  comments:{from:r => ({id:r.id, postId:r.post_id, teacherId:r.teacher_id, authorId:r.author_id, authorName:r.author_name || '', text:r.text, at:Date.parse(r.created_at)}),
            to:x => ({id:x.id, post_id:x.postId, teacher_id:x.teacherId, author_id:x.authorId, author_name:x.authorName, text:x.text, created_at:new Date(x.at).toISOString()})},
  likes:   {from:r => ({id:r.id, postId:r.post_id, teacherId:r.teacher_id, userId:r.user_id, at:Date.parse(r.created_at)}),
            to:x => ({id:x.id, post_id:x.postId, teacher_id:x.teacherId, user_id:x.userId, created_at:new Date(x.at).toISOString()})},
  messages:{from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, studentId:r.student_id, senderId:r.sender_id, senderName:r.sender_name || '', text:r.text || '', fileIds:r.file_ids || [], at:Date.parse(r.created_at)}),
            to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId || null, student_id:x.studentId || null, sender_id:x.senderId, sender_name:x.senderName, text:x.text, file_ids:x.fileIds || [], created_at:new Date(x.at).toISOString()})},
  meetings:{from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, title:r.title, start:Date.parse(r.starts_at), duration:r.duration, url:r.url, provider:r.provider || '', at:Date.parse(r.created_at)}),
            to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId, title:x.title, starts_at:new Date(x.start).toISOString(), duration:x.duration, url:x.url, provider:x.provider, created_at:new Date(x.at).toISOString()})},
  settings:{local:'__settings', adminOnly:true, noDelete:true, noInsert:true,
            from:r => ({id:1, subscriptionsEnabled:r.subscriptions_enabled, currency:r.currency, trialDays:r.trial_days, paymentInfo:r.payment_info, turnUrl:r.turn_url || '', site:r.site || {}}),
            to:x => ({id:1, subscriptions_enabled:!!x.subscriptionsEnabled, currency:x.currency, trial_days:x.trialDays, payment_info:x.paymentInfo, turn_url:x.turnUrl || null, site:x.site || {}})},
};
const PUSH_ORDER = ['settings','plans','profiles','schemes','classes','students','exams','daily','grades','notifications','questions','tests','assignments','files','submissions','posts','comments','likes','messages','meetings'];
const localRows = t => t === 'settings' ? [{id:1, ...DB.settings}] : t === 'plans' ? DB.settings.plans : DB[MAP[t].local || t] || [];

function emptyDB() {
  return {meta:{version:APP.version, schema:APP.schema, mode:'cloud'}, settings:DEFAULT_SETTINGS(), users:[], schemes:[], classes:[], students:[], daily:[], exams:[], grades:[], homework:[], notifications:[], activity:[], audit:[], notes:[], files:[], assignments:[], submissions:[], questions:[], tests:[], posts:[], comments:[], likes:[], messages:[], meetings:[]};
}

Cloud.init = function () {
  if (!Cloud.on) return false;
  if (!window.supabase) { Cloud.on = false; return false; }
  Cloud.sb = window.supabase.createClient(CLOUD.url, CLOUD.key, {auth:{persistSession:true, autoRefreshToken:true}});
  return true;
};
Cloud.err = e => { const m = e?.message || String(e); if (/حد الباقة/.test(m)) return m; if (/row-level security|permission denied/i.test(m)) return 'ليس لديك صلاحية لهذا الإجراء (أو انتهى الاشتراك).'; if (/duplicate key/i.test(m)) return 'البيان موجود مسبقًا (رقم مكرر).'; if (/Failed to fetch|NetworkError/i.test(m)) return 'لا يوجد اتصال بالإنترنت – سيُعاد المحاولة.'; return m; };

/* ---- load everything the signed-in user is allowed to see ---- */
Cloud.pull = async function () {
  const sb = Cloud.sb; const {data:{session}} = await sb.auth.getSession();
  DB = emptyDB(); Cloud.snap = {}; Cloud.uid = session?.user?.id || null;
  const one = async (t, cols = '*') => { const {data, error} = await sb.from(t).select(cols).limit(10000); if (error) throw error; return data; };
  // الزائر غير المسجل يقرأ الإعدادات العامة فقط (بدون رابط/مفتاح خادم TURN)
  const [settings, plans] = await Promise.all([one('settings', session ? '*' : 'id,subscriptions_enabled,currency,trial_days,payment_info,site'), one('plans')]);
  if (settings[0]) Object.assign(DB.settings, MAP.settings.from(settings[0]));
  if (plans.length) DB.settings.plans = plans.map(MAP.plans.from).sort((a, b) => a.price - b.price);
  if (Cloud.uid) {
    const names = ['profiles','schemes','classes','students','exams','daily','grades','notifications','questions','tests','assignments','files','submissions','posts','comments','likes','messages','meetings'];
    const res = await Promise.all(names.map(t => one(t)));
    names.forEach((t, i) => { DB[MAP[t].local || t] = res[i].map(MAP[t].from); });
    const {data:aud} = await sb.from('audit_log').select('*').order('at', {ascending:false}).limit(1000);
    DB.audit = (aud || []).map(Cloud.mapAudit);
    DB.activity = DB.audit.slice(0, 50).map(a => ({at:a.at, text:a.label, by:a.by}));
  }
  for (const t of PUSH_ORDER) Cloud.snap[t] = new Map(localRows(t).map(x => [String(x.id), JSON.stringify(MAP[t].to(x))]));
  Cloud.status = 'synced';
};

/* ---- push only what changed ---- */
Cloud.schedule = function () { clearTimeout(Cloud.timer); Cloud.status = 'pending'; Cloud.badge(); Cloud.timer = setTimeout(Cloud.push, 350); };
Cloud.push = async function () {
  if (!Cloud.uid) return;
  if (Cloud.busy) { Cloud.again = true; return; }
  Cloud.busy = true; Cloud.status = 'saving'; Cloud.badge();
  const me = DB.users.find(u => u.id === Cloud.uid); const admin = me?.role === 'admin';
  try {
    const dels = [];
    for (const t of PUSH_ORDER) {
      const m = MAP[t]; if (m.adminOnly && !admin) continue;
      const snap = Cloud.snap[t] || new Map(), cur = new Map(localRows(t).map(x => [String(x.id), MAP[t].to(x)]));
      const up = [...cur].filter(([id, row]) => snap.get(id) !== JSON.stringify(row) && !(m.noInsert && !snap.has(id))).map(([, r]) => r);
      if (up.length) { const {error} = await Cloud.sb.from(t).upsert(up); if (error) throw error; up.forEach(r => snap.set(String(r.id), JSON.stringify(r))); }
      if (!m.noDelete) { const gone = [...snap.keys()].filter(id => !cur.has(id)); if (gone.length) dels.push([t, gone]); }
      Cloud.snap[t] = snap;
    }
    for (const [t, ids] of dels.reverse()) { const {error} = await Cloud.sb.from(t).delete().in('id', ids); if (error) throw error; ids.forEach(id => Cloud.snap[t].delete(id)); }
    Cloud.status = 'synced';
  } catch (e) {
    Cloud.status = 'error'; toast('لم يُحفظ في السحابة: ' + Cloud.err(e));
    try { await Cloud.pull(); route(); } catch {}
  } finally {
    Cloud.busy = false; Cloud.badge();
    if (Cloud.again) { Cloud.again = false; Cloud.push(); }
  }
};
Cloud.badge = function () {
  let b = document.getElementById('cloudBadge'); if (!b) return;
  const s = {synced:['☁︎ محفوظ في السحابة','c-teal'], pending:['… جاري الحفظ','c-gold'], saving:['… جاري الحفظ','c-gold'], error:['⚠ لم يُحفظ','c-red'], idle:['☁︎','c-navy']}[Cloud.status];
  b.textContent = s[0]; b.className = 'tag ' + s[1];
};
window.addEventListener('beforeunload', e => { if (Cloud.on && (Cloud.status === 'pending' || Cloud.status === 'saving')) { e.preventDefault(); e.returnValue = ''; } });
window.addEventListener('online', () => { if (Cloud.on && Cloud.status === 'error') Cloud.schedule(); });

/* ---- audit rows → readable lines ---- */
Cloud.mapAudit = function (r) {
  const o = r.old || {}, n = r.new || {}, st = DB.students.find(s => s.id === (n.student_id || o.student_id));
  const ex = DB.exams.find(e => e.id === (n.exam_id || o.exam_id));
  const by = DB.users.find(u => u.id === r.by);
  const opName = {insert:'إضافة', update:'تعديل', delete:'حذف'}[r.op];
  let label = `${opName} – ${r.entity}`, field = null, ov = null, nv = null;
  if (r.entity === 'grades') { label = `${opName} درجة «${ex?.title || ''}» – ${st?.name || ''}`; ov = o.score ?? null; nv = n.score ?? null; }
  else if (r.entity === 'daily') { const L = {status:'الحضور', part:'المشاركة', book:'الكتاب', notebook:'الدفتر', hw:'الواجب', activity:'النشاط', beh:'ملاحظة سلوكية', aca:'ملاحظة أكاديمية'};
    field = Object.keys(L).find(k => JSON.stringify(o[k]) !== JSON.stringify(n[k])) || 'status'; label = `${L[field]} – ${st?.name || ''} – ${n.date || o.date}`; ov = r.op === 'insert' ? null : o[field]; nv = n[field]; }
  else if (r.entity === 'students') { label = `${opName} طالب ${n.name || o.name}`; ov = o.class_id !== n.class_id && r.op === 'update' ? DB.classes.find(c => c.id === o.class_id)?.section : null; nv = r.op === 'update' && o.class_id !== n.class_id ? DB.classes.find(c => c.id === n.class_id)?.section : (n.name || null); }
  else if (r.entity === 'exams') { label = `${opName} التقييم «${n.title || o.title}»`; }
  else if (r.entity === 'classes') { label = `${opName} فصل ${n.section || o.section}`; }
  else if (r.entity === 'schemes') { label = `${opName} نظام الدرجات «${n.name || o.name}»`; }
  const ent = {grades:'grade', daily:'daily', students:'student', exams:'exam', classes:'class', schemes:'scheme'}[r.entity] || r.entity;
  return {id:'a' + r.id, at:Date.parse(r.at), by:r.by, byName:by?.name || '', teacherId:r.teacher_id, entity:ent, entityId:r.entity_id, field, old:ov, new:nv, label};
};

/* ---- auth ---- */
Cloud.STUDENT_DOMAIN = 'students.habib-edu.app';
Cloud.signIn = async function (email, password) {
  if (!email.includes('@')) email = email.toLowerCase() + '@' + Cloud.STUDENT_DOMAIN;
  const {error} = await Cloud.sb.auth.signInWithPassword({email, password});
  if (error) throw new Error(/confirm/i.test(error.message) ? 'لم يتم تأكيد البريد بعد – افتح رسالة التأكيد في بريدك أولًا.' : 'البريد أو كلمة المرور غير صحيحة.');
  await Cloud.pull();
};
Cloud.signUp = async function (email, password, fullName) {
  const {data, error} = await Cloud.sb.auth.signUp({email, password, options:{data:{full_name:fullName}, emailRedirectTo:location.origin + location.pathname}});
  if (error) throw new Error(/registered|exists/i.test(error.message) ? 'هذا البريد مسجّل من قبل.' : /password/i.test(error.message) ? 'كلمة المرور ضعيفة – 6 أحرف على الأقل.' : error.message);
  return data;
};
Cloud.signOut = async function () { try { await Cloud.sb.auth.signOut(); } catch {} Cloud.uid = null; DB = emptyDB(); await Cloud.pull().catch(() => {}); };

/* ---- student accounts: created on the server by the Edge Function «student-account» ---- */
async function cloudStudentAccount(s, exists) {
  if (!guardWrite(currentUser())) return;
  if (exists && !await confirmAction(`إعادة تعيين كلمة مرور ${s.name}؟`)) return;
  toast('جاري إنشاء بيانات الدخول…');
  try {
    const {data:{session}} = await Cloud.sb.auth.getSession();
    const r = await fetch(CLOUD.url + '/functions/v1/student-account', {method:'POST', headers:{'Content-Type':'application/json', apikey:CLOUD.key, Authorization:'Bearer ' + session.access_token}, body:JSON.stringify({student_id:s.id})});
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) throw new Error(j.error === 'subscription' ? 'اشتراكك غير فعّال.' : j.error === 'forbidden' ? 'هذا الطالب ليس من طلابك.' : (j.error || ('HTTP ' + r.status)));
    await Cloud.pull();
    await formDialog('بيانات دخول الطالب', [{type:'html', html:`<p>سلّم هذه البيانات للطالب (لن تظهر مرة أخرى). يدخل من «تسجيل الدخول» ← «طالب».</p><div class="demo" dir="ltr" style="text-align:center;font-size:1.1rem">username: <b>${esc(j.username)}</b><br>password: <b>${esc(j.password)}</b></div>`}], 'تم');
    route();
  } catch (e) { toast('تعذّر إنشاء الحساب: ' + Cloud.err(e)); }
}
