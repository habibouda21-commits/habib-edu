'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
const ROLE = {admin:'مدير', teacher:'معلم', student:'طالب'};
let adminTab = 'users';

/* =================== Admin =================== */
PAGES.admin = {roles:['admin'], render(user) {
  const teachers = DB.users.filter(u => u.role === 'teacher');
  const tName = id => (DB.users.find(u => u.id === id) || {}).name || '—';
  const linked = new Set(DB.users.filter(u => u.studentId).map(u => u.studentId));
  const free = DB.students.filter(s => !linked.has(s.id));
  const usersTab = (Cloud.on ? `<div class="note">في الوضع السحابي: المعلم ينشئ حسابه بنفسه من صفحة «إنشاء حساب معلم» ويؤكد بريده، ثم تفعّله أنت من صفحة الاشتراكات.</div><div class="hidden">` : '') + `
    <div class="card"><h3>إضافة حساب</h3><form id="af" class="form-row">
      <div><label class="fl">النوع</label><select class="inp" id="ar"><option value="teacher">معلم</option><option value="student">طالب</option></select></div>
      <div id="anw"><label class="fl">الاسم</label><input class="inp" id="an"></div>
      <div id="asw" class="hidden"><label class="fl">ملف الطالب</label><select class="inp" id="as">${free.map(s => `<option value="${s.id}">${esc(s.name)} (${esc(s.schoolNo)})</option>`).join('')}</select></div>
      <div><label class="fl">اسم المستخدم</label><input class="inp" id="au" dir="ltr" required pattern="[A-Za-z0-9_.]{3,30}" title="حروف إنجليزية وأرقام و _ . فقط"></div>
      <div><label class="fl">كلمة المرور</label><input class="inp" id="ap" dir="ltr" required minlength="4"></div>
      <button class="btn btn-teal" type="submit">إضافة</button></form><div id="aerr" class="err hidden"></div>
      <p class="empty">المعلم الذي تضيفه هنا يحصل على «تجربة مجانية» ويمكنك تغيير باقته من صفحة الاشتراكات.</p></div>${Cloud.on ? '</div>' : ''}
    <div class="card" style="margin-top:14px"><h3>المستخدمون <span class="c">${DB.users.length}</span></h3><div class="tbl"><table class="t"><thead><tr><th>الاسم</th><th>اسم المستخدم</th><th>النوع</th><th>تابع لـ</th><th></th></tr></thead><tbody>
      ${DB.users.map(u => `<tr><td>${esc(u.name)}</td><td dir="ltr" style="text-align:right">${esc(u.username)}</td><td><span class="tag ${u.role === 'admin' ? 'c-gold' : u.role === 'teacher' ? 'c-navy' : 'c-teal'}">${ROLE[u.role]}</span></td><td class="meta">${u.role === 'student' ? esc(tName(u.ownerId)) : ''}</td>
      <td style="white-space:nowrap">${u.id === user.id || Cloud.on ? '' : `<button class="btn btn-line btn-sm" data-pw="${u.id}">كلمة مرور</button> <button class="btn btn-red btn-sm" data-del="${u.id}">حذف</button>`}</td></tr>`).join('')}</tbody></table></div></div>`;
  const dataTab = `
    <div class="grid g3">
      <div class="card"><h3>نسخة احتياطية</h3><p class="empty">كل بيانات المنصة في ملف JSON تحتفظ به عندك.</p><div class="cta"><button class="btn btn-teal" id="bexp">تنزيل</button><button class="btn btn-line" id="bcopy">نسخ البيانات</button></div></div>
      ${Cloud.on ? '' : `<div class="card"><h3>استعادة نسخة</h3><p class="empty">استرجاع البيانات من ملف نسخة احتياطية.</p><input type="file" id="bimp" accept="application/json,.json" class="inp"></div>
      <div class="card"><h3>إعادة الضبط</h3><p class="empty">حذف كل البيانات وإرجاع البيانات التجريبية.</p><button class="btn btn-red" id="breset">إعادة البيانات التجريبية</button></div>`}
    </div>
    <div class="note" style="margin-top:14px">${Cloud.on ? 'الوضع الحالي: <b>قاعدة بيانات سحابية (Supabase)</b> محمية بصلاحيات RLS. النسخة الاحتياطية هنا تنزّل البيانات التي تراها.' : 'الوضع الحالي: <b>تخزين محلي على هذا الجهاز</b>. للانتقال إلى قاعدة البيانات السحابية راجع ملف <b>supabase/schema.sql</b> ودليل README.'}</div>`;
  const inner = `
  <div class="page-h"><div><h1>لوحة الإدارة</h1><p>المدير الرئيسي · كامل الصلاحيات</p></div></div>
  <div class="grid g4">${statCard(I.teacher,'c-navy',teachers.length,'معلمون')}${statCard(I.student,'c-teal',DB.students.length,'ملفات طلاب')}${statCard(I.users,'c-gold',DB.users.filter(u => u.role === 'student').length,'حسابات طلاب')}${statCard(I.card,DB.settings.subscriptionsEnabled ? 'c-teal' : 'c-red',DB.settings.subscriptionsEnabled ? 'مفتوح' : 'مغلق','الاشتراك للمعلمين')}</div>
  ${regPanel()}
  <div class="tabs" style="margin-top:16px">${[['users','المستخدمون'],['data','البيانات والنسخ الاحتياطي'],['log','سجل النشاطات']].map(([k, t]) => `<button data-tab="${k}" class="${adminTab === k ? 'on' : ''}">${t}</button>`).join('')}</div>
  ${adminTab === 'users' ? usersTab : adminTab === 'data' ? dataTab : `<div class="card"><ul class="list">${DB.activity.slice(0, 150).map(a => `<li><span>${esc(a.text)}</span><span class="meta">${fmtTime(a.at)}</span></li>`).join('')}</ul></div>`}
  <div class="card" style="margin-top:14px;text-align:center;border-color:var(--gold)"><b style="color:var(--ink)">HABIB EDU v${APP.version}</b><br><span class="empty">المالك والمؤسس: <b>Mr. Habib Ouda – حبيب عودة</b> · جميع الحقوق محفوظة</span></div>`;
  $('#app').innerHTML = shell(user, 'admin', inner);
  $$('[data-tab]').forEach(b => b.onclick = () => { adminTab = b.dataset.tab; route(); });
  bindRegPanel();
  if (adminTab === 'users') {
    $('#ar').onchange = () => { const s = $('#ar').value === 'student'; $('#anw').classList.toggle('hidden', s); $('#asw').classList.toggle('hidden', !s); };
    $('#af').onsubmit = async e => {
      e.preventDefault(); const err = $('#aerr'); err.classList.add('hidden'); const fail = m => { err.textContent = m; err.classList.remove('hidden'); };
      const role = $('#ar').value, username = $('#au').value.trim().toLowerCase(), pw = $('#ap').value;
      if (DB.users.some(u => u.username.toLowerCase() === username)) return fail('اسم المستخدم مستخدم من قبل.');
      const u = {id:uid('u'), role, username, pass:await hashPass(username, pw)};
      if (role === 'student') { const sid = $('#as').value; if (!sid) return fail('كل ملفات الطلاب مرتبطة بحسابات.'); const s = DB.students.find(x => x.id === sid); Object.assign(u, {name:s.name, studentId:sid, ownerId:s.teacherId}); }
      else { u.name = $('#an').value.trim(); if (!u.name) return fail('اكتب اسم المعلم.'); u.sub = {plan:'trial', until:isoDate(addDays(DB.settings.trialDays))}; DB.schemes.push(defaultScheme(u.id)); }
      DB.users.push(u); log(`إضافة حساب ${ROLE[role]}: ${u.name}`); save(); toast('تمت إضافة الحساب ✔'); route();
    };
    $$('[data-pw]').forEach(b => b.onclick = async () => {
      const u = DB.users.find(x => x.id === b.dataset.pw); const v = await formDialog('كلمة مرور جديدة لـ ' + u.name, [{k:'pw', label:'كلمة المرور الجديدة', required:true, attrs:'dir="ltr" minlength="4"'}]);
      if (!v) return; u.pass = await hashPass(u.username, v.pw); log(`تغيير كلمة مرور ${u.name}`); save(); toast('تم التغيير ✔');
    });
    $$('[data-del]').forEach(b => b.onclick = async () => {
      const u = DB.users.find(x => x.id === b.dataset.del); if (!u) return;
      if (u.role === 'teacher' && DB.students.some(s => s.teacherId === u.id)) { if (!await confirmAction(`«${u.name}» لديه طلاب وفصول. سيتم حذف حسابه وكل بياناته نهائيًا. متأكد؟`)) return; purgeTeacher(u.id); }
      else if (!await confirmAction(`حذف حساب «${u.name}»؟`)) return;
      DB.users = DB.users.filter(x => x.id !== u.id); log(`حذف حساب: ${u.name}`); save(); route();
    });
  }
  if (adminTab === 'data') {
    $('#bexp').onclick = () => { downloadFile(`habib-edu-backup-${today()}.json`, JSON.stringify(DB, null, 2), 'application/json'); log('تنزيل نسخة احتياطية'); save(); };
    $('#bcopy').onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(DB)); toast('تم النسخ – الصقها في ملف نصي واحفظه.'); } catch { toast('تعذّر النسخ في هذا المتصفح.'); } };
    if ($('#bimp')) $('#bimp').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { const d = JSON.parse(await f.text()); if (!d.users || !d.students || !d.classes || d.meta?.schema !== APP.schema) throw 0; if (!await confirmAction('استبدال كل البيانات الحالية بهذه النسخة؟')) return; DB = d; log('استعادة نسخة احتياطية'); save(); toast('تمت الاستعادة ✔'); route(); }
      catch { toast('الملف غير صالح أو من إصدار مختلف.'); }
    };
    if ($('#breset')) $('#breset').onclick = async () => { if (!await confirmAction('سيتم حذف كل البيانات وإعادة البيانات التجريبية. متأكد؟')) return; DB = await seed(); save(); store.del(APP.sessKey); toast('تمت إعادة الضبط'); go('login'); };
  }
}};
function purgeTeacher(tid) {
  const sIds = new Set(DB.students.filter(s => s.teacherId === tid).map(s => s.id)), cIds = new Set(DB.classes.filter(c => c.teacherId === tid).map(c => c.id));
  const eIds = new Set(DB.exams.filter(e => cIds.has(e.classId)).map(e => e.id));
  DB.grades = DB.grades.filter(g => !eIds.has(g.examId)); DB.exams = DB.exams.filter(e => !cIds.has(e.classId));
  DB.daily = DB.daily.filter(d => !sIds.has(d.studentId)); DB.homework = DB.homework.filter(h => !cIds.has(h.classId));
  DB.students = DB.students.filter(s => s.teacherId !== tid); DB.classes = DB.classes.filter(c => c.teacherId !== tid);
  DB.schemes = DB.schemes.filter(s => s.teacherId !== tid); DB.users = DB.users.filter(u => u.ownerId !== tid);
}

/* =================== التسجيل وطلبات المعلمين =================== */
const pendingTeachers = () => DB.users.filter(u => u.role === 'teacher' && u.approved === false);
function regPanel() {
  const S = DB.settings, P = pendingTeachers();
  return `<div class="grid g2" style="margin-top:14px">
    <div class="card"><h3>تسجيل المعلمين الجدد</h3>
      <p style="margin:6px 0">الحالة الآن: <span class="tag ${S.subscriptionsEnabled ? 'c-teal' : 'c-red'}">${S.subscriptionsEnabled ? 'مفتوح – يبدأ المعلم مباشرة بتجربة ' + S.trialDays + ' يومًا' : 'مغلق – أي تسجيل جديد ينتظر موافقتك'}</span></p>
      <button class="btn ${S.subscriptionsEnabled ? 'btn-red' : 'btn-teal'}" id="regtg">${S.subscriptionsEnabled ? 'قفل التسجيل' : 'فتح التسجيل'}</button>
      <a class="btn btn-line" href="#subs">إعدادات الباقات والدفع</a></div>
    <div class="card"><h3>طلبات التسجيل <span class="c">${P.length}</span></h3>
      ${P.length ? `<ul class="list">${P.map(t => `<li><div>${esc(t.name)}<div class="meta" dir="ltr" style="text-align:right">${esc(t.username || '')}</div></div><span style="white-space:nowrap"><button class="btn btn-teal btn-sm" data-ok="${t.id}">قبول</button> <button class="btn btn-red btn-sm" data-no="${t.id}">رفض</button></span></li>`).join('')}</ul>` : '<p class="empty">لا توجد طلبات جديدة.</p>'}</div></div>`;
}
function bindRegPanel() {
  const S = DB.settings;
  $('#regtg').onclick = async () => {
    const open = !S.subscriptionsEnabled;
    if (!await confirmAction(open ? 'فتح التسجيل؟ سيظهر زر «اشترك كمعلم» في الصفحة الرئيسية ويبدأ أي معلم جديد بتجربة مجانية مباشرة.' : 'قفل التسجيل؟ أي معلم يسجّل بعد الآن سينتظر موافقتك.')) return;
    S.subscriptionsEnabled = open; log(`${open ? 'فتح' : 'قفل'} تسجيل المعلمين`); save(); toast(open ? 'تم فتح التسجيل ✔' : 'تم قفل التسجيل ✔'); route();
  };
  $$('[data-ok]').forEach(b => b.onclick = async () => {
    const t = DB.users.find(u => u.id === b.dataset.ok); if (!await confirmAction(`قبول «${t.name}» وبدء تجربة مجانية ${S.trialDays} يومًا؟`)) return;
    t.approved = true; t.disabled = false; t.sub = {plan:'trial', until:isoDate(addDays(S.trialDays))}; log(`قبول تسجيل المعلم ${t.name}`); save(); toast('تم القبول ✔'); route();
  });
  $$('[data-no]').forEach(b => b.onclick = async () => {
    const t = DB.users.find(u => u.id === b.dataset.no); if (!await confirmAction(`رفض «${t.name}»؟ سيبقى حسابه موقوفًا ولن يستطيع استخدام المنصة.`)) return;
    t.approved = true; t.disabled = true; log(`رفض تسجيل المعلم ${t.name}`); save(); toast('تم الرفض'); route();
  });
}

/* =================== Subscriptions =================== */
PAGES.subs = {roles:['admin'], render(user) {
  const S = DB.settings;
  const teachers = DB.users.filter(u => u.role === 'teacher');
  const paid = teachers.filter(t => t.sub?.plan !== 'owner' && t.sub?.plan !== 'trial' && subStatus(t).active);
  const monthly = paid.reduce((n, t) => n + (planOf(t).price || 0), 0);
  const inner = `
  <div class="page-h"><div><h1>الاشتراكات</h1><p>المنصة مجانية لك دائمًا. افتح الاشتراك عندما تريد إتاحتها لمعلمين آخرين.</p></div></div>
  <div class="grid g4">${statCard(I.card, S.subscriptionsEnabled ? 'c-teal' : 'c-red', S.subscriptionsEnabled ? 'مفتوح' : 'مغلق', 'التسجيل العام للمعلمين')}${statCard(I.teacher,'c-navy',teachers.length,'معلمون')}${statCard(I.check,'c-teal',paid.length,'اشتراكات مدفوعة فعّالة')}${statCard(I.grade,'c-gold',monthly + ' ' + esc(S.currency),'دخل شهري تقديري')}</div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h3>إعدادات الاشتراك</h3>
      <label class="fl"><input type="checkbox" id="sen" ${S.subscriptionsEnabled ? 'checked' : ''}> فتح التسجيل للمعلمين وإظهار الباقات في الصفحة الرئيسية</label>
      <div class="fgrid2"><div><label class="fl">العملة</label><input class="inp" id="scur" value="${esc(S.currency)}"></div><div><label class="fl">أيام التجربة المجانية</label><input class="inp" id="strial" type="number" min="0" max="90" value="${S.trialDays}"></div></div>
      <label class="fl">طريقة الدفع / التواصل (تظهر للمعلم عند انتهاء الاشتراك)</label><textarea class="inp" id="spay" rows="2">${esc(S.paymentInfo)}</textarea>
      <label class="fl">رابط خادم TURN للحصص المباشرة (اختياري)</label><input class="inp" id="sturn" dir="ltr" placeholder="https://xxxx.metered.live/api/v1/turn/credentials?apiKey=..." value="${esc(S.turnUrl || '')}"><p class="meta">يحسّن الاتصال عبر شبكات الموبايل. احصل عليه مجانًا (20 جيجابايت شهريًا) من metered.ca ← Open Relay.</p>
      <button class="btn btn-teal" id="ssave" style="margin-top:10px">حفظ الإعدادات</button></div>
    <div class="card"><h3>الباقات</h3><div class="tbl"><table class="t"><thead><tr><th>الباقة</th><th class="c">السعر</th><th class="c">فصول</th><th class="c">طلاب</th><th class="c">ظاهرة</th></tr></thead><tbody>
      ${S.plans.map((p, i) => `<tr><td><input class="inp" data-p="${i}" data-f="name" value="${esc(p.name)}"></td><td class="c"><input class="ginp" data-p="${i}" data-f="price" value="${p.price}"></td><td class="c"><input class="ginp" data-p="${i}" data-f="maxClasses" value="${p.maxClasses}"></td><td class="c"><input class="ginp" data-p="${i}" data-f="maxStudents" value="${p.maxStudents}"></td><td class="c"><input type="checkbox" data-p="${i}" data-f="public" ${p.public ? 'checked' : ''} ${p.id === 'trial' ? 'disabled' : ''}></td></tr>`).join('')}
      </tbody></table></div><button class="btn btn-teal btn-sm" id="psave" style="margin-top:10px">حفظ الباقات</button></div>
  </div>
  <div class="card" style="margin-top:14px"><h3>المعلمون واشتراكاتهم</h3><div class="tbl"><table class="t"><thead><tr><th>المعلم</th><th>الباقة</th><th>الحالة</th><th class="c">فصول / طلاب</th><th></th></tr></thead><tbody>
    ${teachers.map(t => { const st = subStatus(t), p = planOf(t); const nc = DB.classes.filter(c => c.teacherId === t.id).length, ns = DB.students.filter(s => s.teacherId === t.id).length;
      return `<tr><td>${esc(t.name)}<div class="meta" dir="ltr" style="text-align:right">${esc(t.username)}</div></td><td>${esc(p.name)}</td>
      <td>${t.approved === false ? '<span class="tag c-amber">بانتظار الموافقة</span>' : st.owner ? '<span class="tag c-gold">مجاني دائم</span>' : st.active ? `<span class="tag c-teal">فعّال حتى ${fmtDateY(st.until)}</span>` : `<span class="tag c-red">${esc(st.reason)}</span>`}</td>
      <td class="c">${nc} / ${ns}</td><td style="white-space:nowrap"><button class="btn btn-teal btn-sm" data-act="${t.id}">تفعيل / تجديد</button> <button class="btn btn-line btn-sm" data-own="${t.id}">${st.owner ? 'إلغاء المجاني' : 'مجاني دائم'}</button> <button class="btn ${t.disabled ? 'btn-line' : 'btn-red'} btn-sm" data-dis="${t.id}">${t.disabled ? 'إلغاء الإيقاف' : 'إيقاف'}</button></td></tr>`; }).join('')}
  </tbody></table></div>
  <p class="empty">الدفع الإلكتروني المباشر غير مفعّل بعد؛ حاليًا يدفع المعلم بالطريقة التي تحددها أعلاه ثم تضغط «تفعيل / تجديد». عند انتهاء الاشتراك يستطيع المعلم عرض بياناته فقط بدون تعديل، ولا تُحذف بياناته.</p></div>`;
  $('#app').innerHTML = shell(user, 'subs', inner);
  $('#ssave').onclick = () => { S.subscriptionsEnabled = $('#sen').checked; S.currency = $('#scur').value.trim() || 'د.ك'; S.trialDays = Math.max(0, Math.min(90, +$('#strial').value || 0)); S.paymentInfo = $('#spay').value.trim(); S.turnUrl = $('#sturn').value.trim(); log(`تعديل إعدادات الاشتراك (${S.subscriptionsEnabled ? 'مفتوح' : 'مغلق'})`); save(); toast('تم الحفظ ✔'); route(); };
  $('#psave').onclick = () => {
    $$('[data-p]').forEach(i => { const p = S.plans[i.dataset.p], f = i.dataset.f; p[f] = f === 'public' ? i.checked : f === 'name' ? (i.value.trim() || p[f]) : Math.max(0, num(i.value) ?? p[f]); });
    log('تعديل الباقات'); save(); toast('تم حفظ الباقات ✔'); route();
  };
  $$('[data-act]').forEach(b => b.onclick = async () => {
    const t = DB.users.find(u => u.id === b.dataset.act);
    const base = subStatus(t).active && t.sub?.until && t.sub.plan !== 'owner' ? new Date(t.sub.until + 'T00:00:00') : new Date();
    const v = await formDialog('تفعيل اشتراك ' + t.name, [
      {k:'plan', label:'الباقة', type:'select', value:t.sub?.plan === 'owner' ? 'basic' : t.sub?.plan, options:S.plans.map(p => [p.id, `${p.name} – ${p.price} ${S.currency}`])},
      {k:'months', label:'المدة (أشهر) – تُضاف لتاريخ الانتهاء الحالي إن كان فعّالًا', type:'number', value:1, required:true, attrs:'min="0" max="24"'},
      {k:'days', label:'أو أيام إضافية', type:'number', value:0, attrs:'min="0" max="365"'},
    ], 'تفعيل');
    if (!v) return; const d = new Date(base); d.setMonth(d.getMonth() + (+v.months || 0)); d.setDate(d.getDate() + (+v.days || 0));
    t.sub = {plan:v.plan, until:isoDate(d)}; t.disabled = false; t.approved = true; log(`تفعيل اشتراك ${t.name}: ${S.plans.find(p => p.id === v.plan).name} حتى ${t.sub.until}`); save(); toast('تم التفعيل ✔'); route();
  });
  $$('[data-own]').forEach(b => b.onclick = () => { const t = DB.users.find(u => u.id === b.dataset.own); if (t.sub?.plan === 'owner') t.sub = {plan:'trial', until:isoDate(addDays(S.trialDays))}; else t.sub = {plan:'owner'}; log(`تغيير باقة ${t.name} إلى ${planOf(t).name}`); save(); route(); });
  $$('[data-dis]').forEach(b => b.onclick = () => { const t = DB.users.find(u => u.id === b.dataset.dis); t.disabled = !t.disabled; if (!t.disabled) t.approved = true; log(`${t.disabled ? 'إيقاف' : 'إلغاء إيقاف'} حساب ${t.name}`); save(); route(); });
}};
