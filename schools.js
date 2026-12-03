'use strict';
/* =========================================================
   HABIB EDU – المدارس المتعددة · إدارة المدرسة والمشرف · بوابة ولي الأمر
   العزل الحقيقي في قاعدة البيانات (RLS): إدارة المدرسة ترى أرقامًا مجمعة فقط،
   وولي الأمر يقرأ بيانات أبنائه المربوطين بكود المعلم ولا يعدّل شيئًا.
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
Object.assign(I, {
  school: sv('<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M9 21v-6h6v6M12 5V2l3 1.5"/>'),
  family: sv('<circle cx="8" cy="6" r="3"/><circle cx="17" cy="8" r="2.4"/><path d="M2 21v-2a5 5 0 0 1 10 0v2M13 21v-1.5a4 4 0 0 1 8 0V21"/>'),
});
const SROLE = {owner:'مالك المدرسة', admin:'مدير المدرسة', supervisor:'مشرف أكاديمي', teacher:'معلم'};
const SPLAN = {free:'مجانية', basic:'أساسية', pro:'احترافية', enterprise:'مؤسسات'};

/* ---------- البيانات ---------- */
const SDB_KEYS = ['schools', 'members', 'parentLinks'];
Object.assign(MAP, {
  schools:{from:r => ({id:r.id, name:r.name, country:r.country || '', city:r.city || '', code:r.code, plan:r.plan, active:r.active, logo:r.logo || null, rankingPublic:!!r.ranking_public, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, name:x.name, country:x.country || '', city:x.city || '', code:x.code, plan:x.plan || 'basic', active:x.active !== false, logo:x.logo || null, ranking_public:!!x.rankingPublic, created_at:new Date(x.at || Date.now()).toISOString()})},
  school_members:{local:'members', from:r => ({id:r.id, schoolId:r.school_id, userId:r.user_id, role:r.role, subject:r.subject || '', status:r.status, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, school_id:x.schoolId, user_id:x.userId, role:x.role, subject:x.subject || '', status:x.status, created_at:new Date(x.at || Date.now()).toISOString()})},
  parent_links:{local:'parentLinks', noInsert:true, from:r => ({id:r.id, parentId:r.parent_id, studentId:r.student_id, teacherId:r.teacher_id, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, parent_id:x.parentId, student_id:x.studentId, teacher_id:x.teacherId, created_at:new Date(x.at || Date.now()).toISOString()})},
});
{ const f = MAP.students.from, t = MAP.students.to; MAP.students.from = r => ({...f(r), parentCode:r.parent_code || ''}); MAP.students.to = x => ({...t(x), parent_code:x.parentCode || null}); }
PUSH_ORDER.push('schools', 'school_members', 'parent_links');
const _loadS = loadDB;
loadDB = async function () { await _loadS.apply(this, arguments); for (const k of SDB_KEYS) DB[k] ||= []; };
const _pullS = Cloud.pull;
Cloud.pull = async function () {
  await _pullS.apply(this, arguments);
  const names = ['schools', 'school_members', 'parent_links'];
  if (Cloud.uid) {
    const res = await Promise.all(names.map(t => Cloud.sb.from(t).select('*').limit(10000).then(r => r.error ? [] : r.data)));
    names.forEach((t, i) => { const L = MAP[t].local || t; DB[L] = res[i].map(MAP[t].from); Cloud.snap[t] = new Map(DB[L].map(x => [String(x.id), JSON.stringify(MAP[t].to(x))])); });
  } else for (const k of SDB_KEYS) DB[k] ||= [];
};

/* ---------- الأدوار والقوائم ---------- */
HOME.parent = 'parent';
NAV.parent = [['parent', 'أبنائي', I.family], ['me', 'ملفي', I.users]];
NAV_GROUPS.parent = [['home', 'أبنائي', I.family, ['parent']]];
NAV.teacher.push(['school', 'مدرستي', I.school]);
NAV.admin.push(['schools', 'المدارس', I.school]);
NAV_GROUPS.teacher.find(g => g[0] === 'mine')[3].push('school');
NAV_GROUPS.admin.find(g => g[0] === 'adm')[3].splice(1, 0, 'schools');
if (PAGES.me) PAGES.me.roles.push('parent');
const _subS = subStatus;
subStatus = function (user) { return user && user.role === 'parent' ? {active:true} : _subS(user); };
NAV_HOOKS.push((user, h) => {
  if (user.role === 'parent') h = h.replace('<small>undefined</small>', '<small>ولي أمر</small>');
  const n = user.role === 'teacher' ? staffSchools(user).reduce((t, s) => t + DB.members.filter(m => m.schoolId === s.id && m.status === 'pending').length, 0) : 0;
  return n ? h.replace(/(<a href="#school"[^>]*>[\s\S]*?)(<\/a>)/, `$1<span class="nbadge">${n}</span>$2`) : h;
});
const myMemberships = user => DB.members.filter(m => m.userId === user.id);
const staffSchools = user => myMemberships(user).filter(m => m.status === 'active' && (m.role === 'owner' || m.role === 'admin')).map(m => DB.schools.find(s => s.id === m.schoolId)).filter(Boolean);
const canManage = (user, sid) => user.role === 'admin' || DB.members.some(m => m.schoolId === sid && m.userId === user.id && m.status === 'active' && (m.role === 'owner' || m.role === 'admin'));
const canReport = (user, sid) => canManage(user, sid) || DB.members.some(m => m.schoolId === sid && m.userId === user.id && m.status === 'active' && m.role === 'supervisor');
const genCode = n => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const b = crypto.getRandomValues(new Uint8Array(n)); return [...b].map(x => A[x % A.length]).join(''); };
const userName = id => DB.users.find(u => u.id === id)?.name || '—';

/* تقرير المدرسة: من الخادم (أرقام مجمعة فقط) أو محسوب محليًا في الوضع التجريبي */
async function schoolReport(sid) {
  if (Cloud.on) { const {data, error} = await Cloud.sb.rpc('school_report', {p_school:sid}); if (error) throw error; return data?.teachers || []; }
  const me = currentUser(), mine = DB.members.find(m => m.schoolId === sid && m.userId === me.id);
  return DB.members.filter(m => m.schoolId === sid && m.status === 'active' && (me.role === 'admin' || mine?.role !== 'supervisor' || !mine.subject || m.subject === mine.subject)).map(m => {
    const cls = new Set(DB.classes.filter(c => c.teacherId === m.userId).map(c => c.id));
    const d = DB.daily.filter(x => cls.has(x.classId) && x.date >= isoDate(addDays(-30)));
    const g = DB.grades.map(x => ({x, e:DB.exams.find(e => e.id === x.examId)})).filter(r => r.e && cls.has(r.e.classId));
    return {id:m.userId, name:userName(m.userId), role:m.role, subject:m.subject, classes:DB.classes.filter(c => c.teacherId === m.userId).length, students:DB.students.filter(s => s.teacherId === m.userId).length,
      attendance:d.length ? Math.round(1000 * d.filter(x => x.status !== 'absent').length / d.length) / 10 : null, avg:g.length ? Math.round(10 * avg(g.map(r => 100 * r.x.score / r.e.maxScore))) / 10 : null,
      last:d.length ? Math.max(...d.map(x => Date.parse(x.date))) : null};
  }).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
async function rpcOr(name, args, local) {
  if (!Cloud.on) return local();
  const {data, error} = await Cloud.sb.rpc(name, args); if (error) throw new Error(error.message); await Cloud.pull(); return data;
}

/* ---------- المعلم: مدرستي ---------- */
PAGES.school = {roles:['teacher', 'admin'], render(user, sid) {
  const ms = myMemberships(user), visible = user.role === 'admin' ? DB.schools : ms.map(m => DB.schools.find(s => s.id === m.schoolId)).filter(Boolean);
  const cur = visible.find(s => s.id === sid) || visible.find(s => canReport(user, s.id)) || visible[0];
  const chips = visible.length > 1 ? `<div class="tabs">${visible.map(s => `<button data-sc="${s.id}" class="${s === cur ? 'on' : ''}">${esc(s.name)}</button>`).join('')}</div>` : '';
  const join = `<div class="card"><h3>الانضمام لمدرسة</h3><p class="meta">إذا كانت مدرستك تستخدم HABIB EDU، اطلب من إدارتها «كود المدرسة» واكتبه هنا. بياناتك وفصولك تبقى ملكك، وتطّلع إدارة المدرسة على أرقام مجمعة فقط (عدد الفصول والطلاب ونسب الحضور والمتوسطات).</p>
    <form id="jsf" style="display:flex;gap:8px;margin-top:10px"><input class="inp" id="jsc" dir="ltr" maxlength="6" placeholder="ABC123" style="max-width:160px;text-transform:uppercase"><button class="btn btn-teal">طلب الانضمام</button></form></div>`;
  let body = '';
  if (!cur) body = join;
  else {
    const m = ms.find(x => x.schoolId === cur.id);
    if (m && m.status === 'pending') body = `<div class="card"><h3>${esc(cur.name)}</h3><p>طلب انضمامك <b>بانتظار موافقة إدارة المدرسة</b>.</p><button class="btn btn-line btn-sm" data-leave="${m.id}">إلغاء الطلب</button></div>${join}`;
    else if (canReport(user, cur.id)) body = `<div id="sdash"><div class="spin"></div></div>`;
    else body = `<div class="card school-card">${cur.logo ? `<img src="${esc(cur.logo)}" alt="">` : I.school}<div><h3>${esc(cur.name)}</h3><p class="meta">${esc([cur.city, cur.country].filter(Boolean).join(' · '))}</p><p>دورك: <b>${SROLE[m.role]}</b>${m.subject ? ' · ' + esc(m.subject) : ''}</p></div><button class="btn btn-line btn-sm" data-leave="${m.id}">مغادرة المدرسة</button></div>${join}`;
  }
  $('#app').innerHTML = shell(user, user.role === 'admin' ? 'schools' : 'school', `<div class="page-h"><div><h1>${user.role === 'admin' && cur ? esc(cur.name) : 'مدرستي'}</h1><p>${cur && canReport(user, cur.id) ? 'لوحة المدرسة: المعلمون والفصول والطلاب ونسب الحضور والمتوسطات.' : 'ارتباطك بمدرستك على المنصة.'}</p></div></div>${chips}${body}`);
  const re = () => PAGES.school.render(user, cur?.id);
  $$('[data-sc]').forEach(b => b.onclick = () => PAGES.school.render(user, b.dataset.sc));
  $('#jsf') && ($('#jsf').onsubmit = async e => {
    e.preventDefault(); const code = $('#jsc').value.trim().toUpperCase(); if (!/^[A-Z0-9]{6}$/.test(code)) return toast('الكود 6 أحرف وأرقام.');
    try {
      const name = await rpcOr('join_school', {p_code:code}, () => {
        const s = DB.schools.find(x => x.code === code && x.active !== false); if (!s) throw new Error('كود المدرسة غير صحيح');
        if (DB.members.some(x => x.schoolId === s.id && x.userId === user.id)) throw new Error('طلبك موجود بالفعل');
        DB.members.push({id:uid('sm'), schoolId:s.id, userId:user.id, role:'teacher', subject:user.subject || '', status:'pending', at:Date.now()}); save(); return s.name; });
      toast(`تم إرسال طلب الانضمام إلى «${name}» ✔`); PAGES.school.render(user);
    } catch (x) { toast(x.message); }
  });
  $$('[data-leave]').forEach(b => b.onclick = async () => { if (!await confirmAction('مغادرة المدرسة؟ بياناتك وفصولك تبقى كما هي.')) return; DB.members = DB.members.filter(x => x.id !== b.dataset.leave); save(); PAGES.school.render(user); });
  if (cur && $('#sdash')) schoolDash(user, cur, re);
}};

async function schoolDash(user, s, re) {
  let rows; try { rows = await schoolReport(s.id); } catch (x) { $('#sdash').innerHTML = `<div class="card"><p class="err">${esc(Cloud.err ? Cloud.err(x) : x.message)}</p></div>`; return; }
  const mgr = canManage(user, s.id), pend = DB.members.filter(m => m.schoolId === s.id && m.status === 'pending');
  const sum = k => rows.reduce((t, r) => t + (+r[k] || 0), 0), at = rows.filter(r => r.attendance != null), av = rows.filter(r => r.avg != null);
  const pc = v => v == null ? '—' : Math.round(v) + '٪';
  const mem = id => DB.members.find(m => m.schoolId === s.id && m.userId === id);
  $('#sdash').innerHTML = `
  <div class="card school-card">${s.logo ? `<img src="${esc(s.logo)}" alt="">` : I.school}<div><h3>${esc(s.name)}</h3><p class="meta">${esc([s.city, s.country].filter(Boolean).join(' · '))} · باقة ${SPLAN[s.plan] || s.plan}${s.active === false ? ' · <span class="tag c-red">موقوفة</span>' : ''}</p></div>
    ${mgr ? `<div class="scode"><span class="meta">كود الانضمام للمعلمين</span><b dir="ltr">${esc(s.code)}</b></div><button class="btn btn-line btn-sm" id="sedit">تعديل البيانات</button>` : ''}</div>
  <div class="grid g4" style="margin:14px 0">${statCard(I.users, 'c-navy', rows.length, 'معلمون')}${statCard(I.school, 'c-teal', sum('classes'), 'فصول')}${statCard(I.student || I.users, 'c-gold', sum('students'), 'طلاب')}${statCard(I.check || I.users, 'c-teal', at.length ? pc(avg(at.map(r => +r.attendance))) : '—', 'الحضور – آخر 30 يومًا')}</div>
  ${mgr && pend.length ? `<div class="card" style="margin-bottom:14px"><h3>طلبات انضمام معلمين <span class="tag c-gold">${pend.length}</span></h3><ul class="list">${pend.map(m => `<li><div><b>${esc(userName(m.userId))}</b><div class="meta">${esc(m.subject || '')} · ${fmtTime(m.at)}</div></div><div class="acts"><button class="btn btn-teal btn-sm" data-ok="${m.id}">قبول</button><button class="btn btn-line btn-sm" data-no="${m.id}">رفض</button></div></li>`).join('')}</ul></div>` : ''}
  <div class="card"><h3>المعلمون</h3>${rows.length ? `<div class="tbl"><table class="t"><thead><tr><th>المعلم</th><th>الدور</th><th>المادة</th><th class="c">فصول</th><th class="c">طلاب</th><th class="c">الحضور</th><th class="c">متوسط الدرجات</th><th>آخر متابعة</th>${mgr ? '<th></th>' : ''}</tr></thead><tbody>
    ${rows.map(r => { const m = mem(r.id); return `<tr><td><b>${esc(r.name)}</b></td><td>${SROLE[r.role] || r.role}</td><td>${esc(r.subject || '—')}</td><td class="c">${r.classes}</td><td class="c">${r.students}</td><td class="c">${pc(r.attendance)}</td><td class="c">${pc(r.avg)}</td><td class="meta">${r.last ? fmtDateY(isoDate(new Date(r.last))) : '—'}</td>
      ${mgr ? `<td>${m && m.role !== 'owner' && m.userId !== user.id ? `<button class="ib" data-mem="${m.id}" title="تعديل">${I.edit || '✎'}</button>` : ''}</td>` : ''}</tr>`; }).join('')}
  </tbody></table></div>` : '<p class="empty">لا يوجد معلمون بعد. أرسل «كود الانضمام» لمعلمي المدرسة.</p>'}
  <p class="meta" style="margin-top:10px">تعرض لوحة المدرسة أرقامًا مجمعة لكل معلم فقط، ولا تعرض بيانات الطلاب الفردية – حفاظًا على خصوصيتهم.</p></div>`;
  const w = () => user.role === 'admin' || guardWrite(user);
  $$('[data-ok]').forEach(b => b.onclick = () => { if (!w()) return; const m = DB.members.find(x => x.id === b.dataset.ok); m.status = 'active'; log(`قبول ${userName(m.userId)} في مدرسة ${s.name}`); save(); re(); });
  $$('[data-no]').forEach(b => b.onclick = async () => { if (!w() || !await confirmAction('رفض طلب الانضمام؟')) return; DB.members = DB.members.filter(x => x.id !== b.dataset.no); save(); re(); });
  $$('[data-mem]').forEach(b => b.onclick = async () => { if (!w()) return; const m = DB.members.find(x => x.id === b.dataset.mem);
    const v = await formDialog(userName(m.userId), [{k:'role', label:'الدور في المدرسة', type:'select', value:m.role, options:[['teacher', 'معلم'], ['supervisor', 'مشرف أكاديمي (يرى تقارير معلمي مادته)'], ['admin', 'مدير المدرسة']]}, {k:'subject', label:'المادة', value:m.subject}, {k:'rm', label:'إزالة من المدرسة؟', type:'select', value:'0', options:[['0', 'لا'], ['1', 'نعم – إزالة المعلم من المدرسة']]}], 'حفظ');
    if (!v) return; if (v.rm === '1') { if (!await confirmAction('إزالة المعلم من المدرسة؟ بياناته تبقى ملكه.')) return; DB.members = DB.members.filter(x => x !== m); }
    else Object.assign(m, {role:v.role, subject:v.subject.trim()});
    log(`تعديل عضوية ${userName(m.userId)} – ${s.name}`); save(); re(); });
  $('#sedit') && ($('#sedit').onclick = async () => { if (!w()) return;
    const v = await formDialog('بيانات المدرسة', [{k:'name', label:'اسم المدرسة', value:s.name, required:true}, {k:'city', label:'المدينة / المنطقة', value:s.city}, {k:'country', label:'الدولة', value:s.country}, {k:'logo', label:'الشعار', type:'html', html:'<input type="file" id="slogo" accept="image/*" class="inp"><p class="meta">صورة مربعة يُفضَّل – تُصغَّر تلقائيًا.</p>'}], 'حفظ');
    if (!v) return; Object.assign(s, {name:v.name.trim(), city:v.city.trim(), country:v.country.trim()});
    const f = window.__slogo; if (f && typeof shrinkImage === 'function') { try { s.logo = await shrinkImage(f); } catch {} } window.__slogo = null;
    log(`تعديل بيانات مدرسة ${s.name}`); save(); re(); });
}
document.addEventListener('change', e => { if (e.target && e.target.id === 'slogo') window.__slogo = e.target.files[0] || null; });

/* ---------- مالك المنصة: المدارس ---------- */
PAGES.schools = {roles:['admin'], render(user) {
  const list = [...DB.schools].sort((a, b) => b.at - a.at);
  const teachers = DB.users.filter(u => u.role === 'teacher' || u.role === 'admin');
  const owner = s => DB.members.find(m => m.schoolId === s.id && m.role === 'owner');
  const inner = `<div class="page-h"><div><h1>المدارس</h1><p>كل مدرسة لها بياناتها المعزولة وإدارتها وكود انضمام لمعلميها. المعلم المستقل يبقى يعمل بدون مدرسة.</p></div><button class="btn btn-teal" id="snew">+ مدرسة جديدة</button></div>
  <div class="grid g4" style="margin-bottom:14px">${statCard(I.school, 'c-navy', list.length, 'مدارس')}${statCard(I.check || I.school, 'c-teal', list.filter(s => s.active !== false).length, 'نشطة')}${statCard(I.users, 'c-gold', DB.members.filter(m => m.status === 'active').length, 'عضويات معلمين')}${statCard(I.family, 'c-navy', DB.users.filter(u => u.role === 'parent').length, 'أولياء أمور')}</div>
  <div class="card">${list.length ? `<div class="tbl"><table class="t"><thead><tr><th>المدرسة</th><th class="c">الكود</th><th>الباقة</th><th>المالك</th><th class="c">المعلمون</th><th>الحالة</th><th></th></tr></thead><tbody>
    ${list.map(s => { const o = owner(s); return `<tr><td><b>${esc(s.name)}</b><div class="meta">${esc([s.city, s.country].filter(Boolean).join(' · '))}</div></td><td class="c" dir="ltr"><b>${esc(s.code)}</b></td><td>${SPLAN[s.plan] || s.plan}</td><td>${o ? esc(userName(o.userId)) : '<span class="meta">—</span>'}</td><td class="c">${DB.members.filter(m => m.schoolId === s.id && m.status === 'active').length}</td>
      <td><span class="tag ${s.active !== false ? 'c-teal' : 'c-red'}">${s.active !== false ? 'نشطة' : 'موقوفة'}</span></td><td><div class="acts"><a class="btn btn-line btn-sm" href="#school-${s.id}">لوحتها</a><button class="btn btn-line btn-sm" data-se="${s.id}">إدارة</button></div></td></tr>`; }).join('')}
  </tbody></table></div>` : '<p class="empty">لا توجد مدارس بعد.</p>'}</div>`;
  $('#app').innerHTML = shell(user, 'schools', inner);
  const re = () => PAGES.schools.render(user);
  const dlg = async s => {
    const o = s && owner(s);
    const v = await formDialog(s ? 'إدارة المدرسة' : 'مدرسة جديدة', [
      {k:'name', label:'اسم المدرسة', value:s?.name, required:true}, {k:'city', label:'المدينة / المنطقة', value:s?.city}, {k:'country', label:'الدولة', value:s?.country ?? 'الكويت'},
      {k:'plan', label:'الباقة', type:'select', value:s?.plan || 'basic', options:Object.entries(SPLAN)},
      {k:'owner', label:'مالك / مسؤول المدرسة', type:'select', value:o?.userId || '', options:[['', '— لاحقًا —'], ...teachers.map(u => [u.id, u.name])]},
      ...(s ? [{k:'active', label:'الحالة', type:'select', value:s.active !== false ? '1' : '0', options:[['1', 'نشطة'], ['0', 'موقوفة']]}] : []),
    ], s ? 'حفظ' : 'إنشاء');
    if (!v) return;
    if (!s) { s = {id:uid('sc'), code:genCode(6), active:true, at:Date.now(), logo:null}; DB.schools.push(s); }
    Object.assign(s, {name:v.name.trim(), city:v.city.trim(), country:v.country.trim(), plan:v.plan}); if (v.active) s.active = v.active === '1';
    if ((o?.userId || '') !== v.owner) {
      if (o) o.role = 'admin';
      if (v.owner) { const m = DB.members.find(x => x.schoolId === s.id && x.userId === v.owner); if (m) Object.assign(m, {role:'owner', status:'active'}); else DB.members.push({id:uid('sm'), schoolId:s.id, userId:v.owner, role:'owner', subject:'', status:'active', at:Date.now()}); }
    }
    log(`${v.active ? 'تعديل' : 'إنشاء'} مدرسة ${s.name}`); save(); re();
  };
  $('#snew').onclick = () => dlg();
  $$('[data-se]').forEach(b => b.onclick = () => dlg(DB.schools.find(s => s.id === b.dataset.se)));
}};

/* ---------- المعلم: كود ولي الأمر في ملف الطالب ---------- */
const _profS = PAGES.profile.render;
PAGES.profile.render = function (user, id) {
  _profS.apply(this, arguments);
  const s = DB.students.find(x => x.id === id), wrap = $('main.wrap'); if (!s || !wrap) return;
  const links = DB.parentLinks.filter(l => l.studentId === s.id);
  const url = location.origin + location.pathname + '#pregister';
  const msg = `ولي أمر الطالب ${s.name}: لمتابعة الحضور والدرجات والواجبات على منصة HABIB EDU\n1) أنشئ حساب ولي أمر من الرابط: ${url}\n2) أدخل كود الطالب: ${s.parentCode}`;
  const card = document.createElement('div'); card.className = 'card'; card.style.marginTop = '14px';
  card.innerHTML = `<h3>${I.family} ولي الأمر</h3><p class="meta">ولي الأمر يتابع حضور ابنه ودرجاته وواجباته وملاحظاتك – قراءة فقط بدون أي تعديل.</p>
    ${s.parentCode ? `<div class="pcode"><span class="meta">كود الربط</span><b dir="ltr">${esc(s.parentCode)}</b></div><div class="cta" style="margin-top:8px"><a class="btn btn-gold btn-sm" target="_blank" rel="noopener" href="https://wa.me/${typeof waPhone === 'function' ? waPhone(s.phone) || '' : ''}?text=${encodeURIComponent(msg)}">إرسال واتساب</a><button class="btn btn-line btn-sm" id="pcnew">كود جديد (يلغي القديم)</button></div>`
      : `<button class="btn btn-teal btn-sm" id="pcnew">إنشاء كود ولي الأمر</button>`}
    ${links.length ? `<ul class="list" style="margin-top:10px">${links.map(l => `<li><div><b>${esc(userName(l.parentId))}</b><div class="meta">مربوط منذ ${fmtTime(l.at)}</div></div><button class="ib" data-unl="${l.id}" title="إلغاء الربط">${I.x}</button></li>`).join('')}</ul>` : '<p class="meta" style="margin-top:8px">لا يوجد ولي أمر مربوط بعد.</p>'}`;
  const cp = wrap.querySelector('.copyright'); wrap.insertBefore(card, cp || null);
  card.querySelector('#pcnew').onclick = async () => { if (!guardWrite(user)) return; if (s.parentCode && !await confirmAction('إنشاء كود جديد؟ الكود القديم سيتوقف (أولياء الأمور المربوطون يبقون).')) return; s.parentCode = genCode(8); log(`كود ولي أمر للطالب ${s.name}`); save(); PAGES.profile.render(user, id); };
  card.querySelectorAll('[data-unl]').forEach(b => b.onclick = async () => { if (!await confirmAction('إلغاء ربط ولي الأمر؟')) return; DB.parentLinks = DB.parentLinks.filter(l => l.id !== b.dataset.unl); save(); PAGES.profile.render(user, id); });
};

/* ---------- تسجيل ولي الأمر ---------- */
PAGES.pregister = {render() {
  if (currentUser()) return go(HOME[currentUser().role]);
  $('#app').innerHTML = `<div class="auth"><div class="auth-box">${brand()}<h2>حساب ولي أمر</h2>
    <p class="meta" style="text-align:center">تابع حضور أبنائك ودرجاتهم وواجباتهم من حساب واحد. ستحتاج «كود الطالب» من المعلم بعد إنشاء الحساب.</p>
    <form id="pf">
      <label class="fl" for="pn">الاسم</label><input class="inp" id="pn" required maxlength="80">
      ${Cloud.on ? `<label class="fl" for="pe">البريد الإلكتروني</label><input class="inp" id="pe" type="email" dir="ltr" required autocomplete="email">`
        : `<label class="fl" for="pu">اسم المستخدم (إنجليزي)</label><input class="inp" id="pu" dir="ltr" required pattern="[A-Za-z0-9_.]{3,30}">`}
      <label class="fl" for="pp">كلمة المرور (8 أحرف على الأقل)</label><input class="inp" id="pp" type="password" dir="ltr" required minlength="8" autocomplete="new-password">
      <div id="perr" class="err hidden"></div>
      <button class="btn btn-teal" style="width:100%;justify-content:center;margin-top:16px" type="submit">إنشاء الحساب</button>
    </form>
    <button class="back" onclick="goLogin('parent')">لديك حساب؟ سجّل الدخول</button>
    <button class="back" onclick="go('')">← العودة للصفحة الرئيسية</button></div></div>`;
  $('#pf').onsubmit = async e => {
    e.preventDefault(); const er = $('#perr'), b = $('#pf button[type=submit]'), fail = m => { er.textContent = m; er.classList.remove('hidden'); b.disabled = false; };
    const name = $('#pn').value.trim(), pw = $('#pp').value; b.disabled = true; er.classList.add('hidden');
    if (Cloud.on) {
      const email = $('#pe').value.trim();
      const {error} = await Cloud.sb.auth.signUp({email, password:pw, options:{data:{full_name:name, account:'parent'}, emailRedirectTo:location.origin + location.pathname}});
      if (error) return fail(/registered|exists/i.test(error.message) ? 'هذا البريد مسجّل من قبل.' : /password/i.test(error.message) ? 'كلمة المرور ضعيفة.' : error.message);
      $('.auth-box').innerHTML = `${brand()}<h2>تم إنشاء الحساب ✔</h2><p style="text-align:center">أرسلنا رسالة تأكيد إلى <b dir="ltr">${esc(email)}</b>. افتحها واضغط رابط التأكيد، ثم سجّل الدخول واختر «ولي أمر».</p><button class="btn btn-teal" style="width:100%;justify-content:center;margin-top:16px" onclick="goLogin('parent')">تسجيل الدخول</button>`;
      return;
    }
    const username = $('#pu').value.trim().toLowerCase();
    if (DB.users.some(u => u.username?.toLowerCase() === username)) return fail('اسم المستخدم مستخدم من قبل.');
    const u = {id:uid('u'), role:'parent', username, name, pass:await hashPass(username, pw), createdAt:Date.now()};
    DB.users.push(u); log(`تسجيل ولي أمر: ${name}`, u.id); save();
    store.set(APP.sessKey, JSON.stringify({userId:u.id, at:Date.now()})); go('parent');
  };
}};
const _loginS = PAGES.login.render;
PAGES.login.render = function () {
  _loginS.apply(this, arguments);
  const roles = $('.roles'); if (!roles) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'role' + (loginRole === 'parent' ? ' on' : ''); b.dataset.role = 'parent'; b.innerHTML = I.family + 'ولي أمر';
  roles.insertBefore(b, roles.querySelector('[data-role=admin]'));
  b.onclick = () => { loginRole = 'parent'; $$('.role').forEach(x => x.classList.toggle('on', x === b)); };
  $$('.role').forEach(x => { if (x !== b) x.addEventListener('click', () => b.classList.remove('on')); });
  const p = document.createElement('button'); p.className = 'back'; p.textContent = 'ولي أمر جديد؟ أنشئ حسابًا'; p.onclick = () => go('pregister');
  $('.auth-box').insertBefore(p, $('.auth-box .back'));
  if (!Cloud.on) { const d = $('.demo'); if (d) { d.insertAdjacentHTML('beforeend', `<br>ولي أمر: <span dir="ltr">parent1 / parent123</span> <button data-pfill>تعبئة</button>`); d.querySelector('[data-pfill]').onclick = () => { $('#lu').value = 'parent1'; $('#lp').value = 'parent123'; b.click(); }; } }
};

/* ---------- بوابة ولي الأمر ---------- */
PAGES.parent = {roles:['parent'], render(user, sid) {
  const kids = DB.parentLinks.filter(l => l.parentId === user.id).map(l => ({l, s:DB.students.find(s => s.id === l.studentId)})).filter(k => k.s);
  const cur = kids.find(k => k.s.id === sid) || kids[0];
  const addCard = `<div class="card"><h3>ربط ابن ${kids.length ? 'آخر' : ''}</h3><p class="meta">اطلب «كود الطالب» من معلمه (8 أحرف) واكتبه هنا.</p><form id="lkf" style="display:flex;gap:8px;margin-top:8px"><input class="inp" id="lkc" dir="ltr" maxlength="8" placeholder="ABCD2345" style="max-width:180px;text-transform:uppercase"><button class="btn btn-teal">ربط</button></form></div>`;
  let body = '';
  if (cur) {
    const s = cur.s, c = DB.classes.find(x => x.id === s.classId), t = userName(s.teacherId);
    const d = DB.daily.filter(x => x.studentId === s.id).sort((a, b) => b.date.localeCompare(a.date));
    const n = k => d.filter(x => x.status === k).length, rate = d.length ? (n('present') + n('late')) / d.length * 100 : null;
    let pct = null; try { pct = Data.studentPct(s.id); } catch {}
    const ex = (() => { try { return Data.examPct(s.id); } catch { return []; } })().slice(-8).reverse();
    const asg = DB.assignments.filter(a => a.classId === s.classId), subs = DB.submissions.filter(x => x.studentId === s.id);
    const missing = asg.filter(a => !subs.some(x => x.assignmentId === a.id) && a.due && a.due < isoDate(new Date())).length;
    const notes = d.filter(x => x.beh || x.aca).slice(0, 6);
    body = `${kids.length > 1 ? `<div class="tabs">${kids.map(k => `<button data-kid="${k.s.id}" class="${k === cur ? 'on' : ''}">${esc(k.s.name)}</button>`).join('')}</div>` : ''}
    <div class="card kid"><div class="avatar big">${esc(initials(s.name))}</div><div><h2>${esc(s.name)}</h2><p class="meta">${c ? esc(c.section + ' · ' + c.subject) : ''} · المعلم: ${esc(t)}</p></div></div>
    <div class="grid g4" style="margin:14px 0">${statCard(I.check || I.users, 'c-teal', rate == null ? '—' : Math.round(rate) + '٪', 'نسبة الحضور')}${statCard(I.x || I.users, 'c-red', n('absent'), 'أيام الغياب')}${statCard(I.users, 'c-gold', n('late'), 'مرات التأخر')}${statCard(I.grade || I.users, 'c-navy', pct == null ? '—' : Math.round(pct) + '٪', 'المستوى العام')}</div>
    <div class="grid g2">
      <div class="card"><h3>آخر الدرجات</h3>${ex.length ? `<ul class="list">${ex.map(r => `<li><div><b>${esc(r.e.title)}</b><div class="meta">${fmtDateY(r.e.date)}</div></div><span class="tag ${r.p < 50 ? 'c-red' : r.p < 75 ? 'c-gold' : 'c-teal'}">${Math.round(r.p)}٪</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد درجات بعد.</p>'}</div>
      <div class="card"><h3>الحضور والواجبات</h3><ul class="list">
        ${d.filter(x => x.status !== 'present').slice(0, 6).map(x => `<li><span>${fmtDateY(x.date)}</span><span class="tag ${x.status === 'absent' ? 'c-red' : 'c-gold'}">${x.status === 'absent' ? 'غائب' : 'متأخر'}</span></li>`).join('') || '<li><span class="meta">لا غياب ولا تأخر مسجّل 👏</span></li>'}
        </ul><p style="margin-top:10px">الواجبات: ${asg.length} · مسلَّم ${subs.length}${missing ? ` · <span class="tag c-red">${missing} متأخر عن موعده</span>` : ''}</p></div>
      <div class="card"><h3>ملاحظات المعلم</h3>${notes.length ? `<ul class="list">${notes.map(x => `<li><div><span class="meta">${fmtDateY(x.date)}</span><div>${esc([x.beh, x.aca].filter(Boolean).join(' · '))}</div></div></li>`).join('')}</ul>` : '<p class="empty">لا توجد ملاحظات.</p>'}</div>
      <div class="card"><h3>تواصل</h3><p class="meta">للاستفسار عن مستوى ${esc(s.name.split(' ')[0])} تواصل مع المعلم عبر المدرسة.</p><button class="btn btn-line btn-sm" data-unlink="${cur.l.id}" style="margin-top:10px">إلغاء ربط هذا الطالب من حسابي</button></div>
    </div>`;
  }
  $('#app').innerHTML = shell(user, 'parent', `<div class="page-h"><div><h1>أبنائي</h1><p>متابعة الحضور والدرجات والواجبات وملاحظات المعلم – قراءة فقط.</p></div></div>${body}<div style="margin-top:14px">${addCard}</div>`);
  $$('[data-kid]').forEach(b => b.onclick = () => PAGES.parent.render(user, b.dataset.kid));
  $$('[data-unlink]').forEach(b => b.onclick = async () => { if (!await confirmAction('إلغاء ربط الطالب من حسابك؟ يمكنك ربطه لاحقًا بكود جديد من المعلم.')) return; DB.parentLinks = DB.parentLinks.filter(l => l.id !== b.dataset.unlink); save(); PAGES.parent.render(user); });
  $('#lkf').onsubmit = async e => {
    e.preventDefault(); const code = $('#lkc').value.trim().toUpperCase(); if (!/^[A-Z0-9]{8}$/.test(code)) return toast('الكود 8 أحرف وأرقام.');
    try {
      const name = await rpcOr('link_child', {p_code:code}, () => {
        const st = DB.students.find(x => x.parentCode === code); if (!st) throw new Error('الكود غير صحيح – اطلب كودًا جديدًا من المعلم');
        if (!DB.parentLinks.some(l => l.parentId === user.id && l.studentId === st.id)) DB.parentLinks.push({id:uid('pl'), parentId:user.id, studentId:st.id, teacherId:st.teacherId, at:Date.now()});
        save(); return st.name; });
      toast(`تم ربط ${name} ✔`); PAGES.parent.render(user);
    } catch (x) { toast(x.message); }
  };
}};

/* ---------- بيانات تجريبية (الوضع المحلي فقط) ---------- */
async function seedSchools(db, T, T2) {
  db.schools = [{id:'sc1', name:'مدرسة تجريبية – ثانوية', country:'الكويت', city:'مبارك الكبير', code:'DEMO01', plan:'pro', active:true, logo:null, rankingPublic:false, at:Date.now() - 864e5 * 9}];
  db.members = [{id:'sm1', schoolId:'sc1', userId:T, role:'owner', subject:'الكيمياء', status:'active', at:Date.now() - 864e5 * 9}, {id:'sm2', schoolId:'sc1', userId:T2, role:'teacher', subject:'الفيزياء', status:'pending', at:Date.now() - 864e5}];
  db.users.push({id:'u_p1', role:'parent', username:'parent1', name:'ولي أمر تجريبي', pass:await hashPass('parent1', 'parent123'), createdAt:Date.now()});
  db.parentLinks = [{id:'pl1', parentId:'u_p1', studentId:'s1', teacherId:T, at:Date.now() - 864e5 * 3}];
  const s1 = db.students.find(s => s.id === 's1'); if (s1) s1.parentCode = 'DEMO2345';
}
