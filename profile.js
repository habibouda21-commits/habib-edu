'use strict';
/* =========================================================
   HABIB EDU – الملف الشخصي: الصورة، الاسم، بيانات المدرسة، كلمة المرور
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
I.user = sv('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>');
I.cam = sv('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>');
NAV.teacher.push(['profile','ملفي الشخصي',I.user]); NAV.admin.push(['profile','ملفي',I.user]); NAV.student.push(['profile','ملفي',I.user]);

/* صورة أي مستخدم (أو الحروف الأولى من اسمه) */
const PROF = {teacherCard:null};
function avatarSrc(userId) {
  const u = DB.users.find(x => x.id === userId); if (u?.avatar) return u.avatar;
  const me = currentUser();
  if (PROF.teacherCard && me?.role === 'student' && userId === PROF.teacherCard.id) return PROF.teacherCard.avatar || null;
  return null;
}
const studentAvatar = sid => DB.users.find(u => u.studentId === sid)?.avatar || null;
function avInner(src, name) { return src ? `<img src="${esc(src)}" alt="">` : esc(initials(name || '')); }

/* الصورة في الشريط العلوي → رابط للملف الشخصي */
const _shellP = shell;
shell = function (user, active, inner) {
  return _shellP(user, active, inner).replace(/<div class="avatar">([^<]*)<\/div>/, () => `<a href="#profile" class="avatar" title="ملفي الشخصي">${avInner(user.avatar, user.name)}</a>`);
};

/* تصغير الصورة إلى 192×192 (قص من المنتصف) */
async function shrinkImage(file, size = 192) {
  if (!/^image\//.test(file.type)) throw new Error('اختر ملف صورة.');
  if (file.size > 15 * 1024 * 1024) throw new Error('الصورة كبيرة جدًا (الحد 15 ميجابايت).');
  const bmp = await createImageBitmap(file);
  const s = Math.min(bmp.width, bmp.height), c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, size, size);
  x.drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, size, size);
  return c.toDataURL('image/jpeg', 0.85);
}

/* حفظ بيانات الملف الشخصي */
async function saveProfile(user, patch) {
  if (Cloud.on) {
    const {error} = await Cloud.sb.rpc('update_my_profile', {p_name:patch.name ?? user.name, p_avatar:patch.avatar === undefined ? (user.avatar || null) : patch.avatar, p_school:patch.school ?? user.school ?? null, p_subject:patch.subject ?? user.subject ?? null});
    if (error) throw error;
    Object.assign(user, patch);
    if (Cloud.snap.profiles) Cloud.snap.profiles.set(String(user.id), JSON.stringify(MAP.profiles.to(user)));
  } else { Object.assign(user, patch); save(); }
}
async function changePassword(user, cur, nw) {
  if (Cloud.on) {
    const {data:{session}} = await Cloud.sb.auth.getSession(); const email = session?.user?.email;
    const {error:e1} = await Cloud.sb.auth.signInWithPassword({email, password:cur});
    if (e1) throw new Error('كلمة المرور الحالية غير صحيحة.');
    const {error:e2} = await Cloud.sb.auth.updateUser({password:nw});
    if (e2) throw new Error(/same|different/i.test(e2.message) ? 'كلمة المرور الجديدة يجب أن تختلف عن الحالية.' : /weak|short|least/i.test(e2.message) ? 'كلمة المرور ضعيفة – 6 أحرف على الأقل.' : e2.message);
  } else {
    if (user.pass !== await hashPass(user.username, cur)) throw new Error('كلمة المرور الحالية غير صحيحة.');
    user.pass = await hashPass(user.username, nw); save();
  }
}

PAGES.profile = {roles:['teacher','admin','student'], render(user) {
  const stu = user.role === 'student'; const st = stu ? DB.students.find(s => s.id === user.studentId) : null;
  const cls = st ? DB.classes.find(c => c.id === st.classId) : null;
  const sub = user.role === 'teacher' ? subStatus(user) : null;
  const roleL = {admin:'المدير الرئيسي', teacher:'معلم', student:'طالب'}[user.role];
  const inner = `<div class="page-h"><div><h1>ملفي الشخصي</h1><p>صورتك واسمك وكلمة المرور</p></div></div>
  <div class="grid g2">
    <div class="card">
      <div class="pf-top"><div class="pf-av" id="pfav">${avInner(user.avatar, user.name)}</div>
        <div><b class="pf-n">${esc(user.name)}</b><div class="meta">${roleL}${cls ? ' · ' + esc(cls.section) : ''}</div>
          <div class="cta" style="margin-top:8px"><label class="btn btn-teal btn-sm fileb">${I.cam} ${user.avatar ? 'تغيير الصورة' : 'إضافة صورة'}<input type="file" id="pfimg" accept="image/*" hidden></label>${user.avatar ? '<button class="btn btn-line btn-sm" id="pfdel">إزالة الصورة</button>' : ''}</div></div></div>
      <form id="pff" style="margin-top:14px">
        <label class="fl">الاسم ${stu ? '' : '(يظهر للطلاب في المنشورات والمحادثات)'}</label>
        <input class="inp" id="pfn" maxlength="80" value="${esc(user.name)}" ${stu ? 'disabled' : 'required'}>
        ${stu ? '<p class="meta" style="margin-top:4px">اسمك يكتبه معلمك – اطلب منه تصحيحه إن كان فيه خطأ.</p>' : `
        <label class="fl">المدرسة</label><input class="inp" id="pfs" maxlength="120" value="${esc(user.school || '')}" placeholder="مثال: ثانوية ...">
        <label class="fl">المادة / التخصص</label><input class="inp" id="pfsub" maxlength="80" value="${esc(user.subject || '')}" placeholder="مثال: الكيمياء">`}
        <label class="fl">${stu ? 'اسم المستخدم' : 'البريد / اسم المستخدم'}</label><input class="inp" id="pfe" dir="ltr" disabled value="${esc(stu ? (user.username || '') : (user.username || ''))}">
        ${stu ? '' : '<div class="cta" style="margin-top:14px"><button class="btn btn-teal" type="submit">حفظ البيانات</button></div>'}
      </form>
    </div>
    <div class="card"><h3>تغيير كلمة المرور</h3>
      <form id="pwf">
        <label class="fl">كلمة المرور الحالية</label><input class="inp" type="password" id="pw0" autocomplete="current-password" required>
        <label class="fl">كلمة المرور الجديدة</label><input class="inp" type="password" id="pw1" autocomplete="new-password" minlength="6" required>
        <label class="fl">تأكيد كلمة المرور الجديدة</label><input class="inp" type="password" id="pw2" autocomplete="new-password" minlength="6" required>
        <p class="meta" style="margin-top:6px">6 أحرف على الأقل، ويُفضّل خليط من حروف وأرقام.</p>
        <div class="cta" style="margin-top:12px"><button class="btn btn-teal" type="submit" id="pwb">تغيير كلمة المرور</button></div>
      </form>
      ${sub ? `<h3 style="margin-top:18px">اشتراكي</h3><p>${sub.owner ? '<span class="tag c-gold">مجاني دائم</span>' : sub.active ? `<span class="tag c-teal">فعّال حتى ${fmtDateY(sub.until)}</span> · باقة «${esc(planOf(user).name)}»` : `<span class="tag c-red">${esc(sub.reason)}</span>`}</p>` : ''}
    </div>
  </div>`;
  $('#app').innerHTML = shell(user, 'profile', inner);
  if (Cloud.on && !stu) Cloud.sb.auth.getSession().then(({data}) => { const e = data?.session?.user?.email; if (e && $('#pfe')) $('#pfe').value = e; });
  $('#pfimg').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { toast('جاري رفع الصورة…'); const d = await shrinkImage(f); await saveProfile(user, {avatar:d}); toast('تم تحديث الصورة ✔'); route(); }
    catch (err) { toast('تعذّر حفظ الصورة: ' + (Cloud.on ? Cloud.err(err) : err.message || err)); }
  };
  const del = $('#pfdel'); if (del) del.onclick = async () => { if (!await confirmAction('إزالة صورتك الشخصية؟')) return; try { await saveProfile(user, {avatar:null}); route(); } catch (err) { toast(Cloud.err(err)); } };
  $('#pff').onsubmit = async e => {
    e.preventDefault(); if (stu) return;
    const name = $('#pfn').value.trim(); if (name.length < 3) return toast('اكتب الاسم كاملًا.');
    try { await saveProfile(user, {name, school:$('#pfs').value.trim(), subject:$('#pfsub').value.trim()}); toast('تم حفظ البيانات ✔'); route(); }
    catch (err) { toast('تعذّر الحفظ: ' + (Cloud.on ? Cloud.err(err) : err.message)); }
  };
  $('#pwf').onsubmit = async e => {
    e.preventDefault(); const a = $('#pw0').value, b = $('#pw1').value, c = $('#pw2').value;
    if (b.length < 6) return toast('كلمة المرور الجديدة 6 أحرف على الأقل.');
    if (b !== c) return toast('تأكيد كلمة المرور غير مطابق.');
    if (a === b) return toast('كلمة المرور الجديدة يجب أن تختلف عن الحالية.');
    const btn = $('#pwb'); btn.disabled = true; btn.textContent = 'جاري التغيير…';
    try { await changePassword(user, a, b); $('#pwf').reset(); toast('تم تغيير كلمة المرور ✔'); }
    catch (err) { toast(err.message || String(err)); }
    finally { btn.disabled = false; btn.textContent = 'تغيير كلمة المرور'; }
  };
}};

/* بطاقة معلم الطالب (الاسم والصورة) – للطالب فقط */
if (typeof Cloud !== 'undefined') {
  const _pullP = Cloud.pull;
  Cloud.pull = async function () {
    await _pullP.apply(this, arguments);
    PROF.teacherCard = null;
    const me = currentUser();
    if (Cloud.uid && me?.role === 'student') { try { const {data} = await Cloud.sb.rpc('my_teacher_card'); if (data) PROF.teacherCard = data; } catch {} }
  };
}
