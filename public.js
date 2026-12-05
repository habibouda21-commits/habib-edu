'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* ---------- Landing ---------- */
PAGES.landing = {render() {
  const S = DB.settings;
  const feats = [
    [I.users,'إدارة الطلاب والفصول','ملف مستقل لكل طالب، استيراد من Excel، ونقل بين الفصول.'],
    [I.list,'المتابعة اليومية','حضور وغياب وتأخير ومشاركة وكتاب ودفتر وواجب بلمسة من الهاتف.'],
    [I.grade,'رصد الدرجات','نظام درجات مخصص لكل مادة مع أوزان وسجل زمني لكل تعديل.'],
    [I.exam,'بنك الأسئلة والاختبارات','اختبارات يدوية وعشوائية بنماذج متعددة وطباعة PDF.'],
    [I.ai,'مساعد ذكي يستند لملفاتك','تلخيص واستخراج أسئلة مع ذكر المصدر والصفحة.'],
    [I.shield,'حماية بيانات الطلاب','كل طالب يرى بياناته فقط، وكل معلم يرى طلابه فقط.'],
  ];
  const plans = S.plans.filter(p => p.public);
  $('#app').innerHTML = `
  <section class="hero">
    <div class="topbar">${brand()}<button class="btn btn-ghost" onclick="go('login')">تسجيل الدخول</button></div>
    <div class="hero-main">
      <div>
        <h1>مساعدك <em>الذكي</em> لإدارة<br>كل طالب وكل فصل وكل درجة.</h1>
        <p class="lead">منصة عربية متكاملة للمعلم: الطلاب، الحضور، الدرجات، الاختبارات، الملفات والتقارير – في مكان واحد، على الهاتف والكمبيوتر.</p>
        <div class="cta">
          <button class="btn btn-teal" onclick="goLogin('teacher')">دخول المعلم</button>
          <button class="btn btn-gold" onclick="goLogin('student')">دخول الطالب</button>
          ${S.subscriptionsEnabled ? `<button class="btn btn-ghost" onclick="go('register')">اشترك كمعلم – ${S.trialDays} يوم مجانًا</button>` : ''}
        </div>
      </div>
      <div class="hero-card"><div class="mini-stats">
        <div class="mini t"><b>${I.list.replace('<svg', '<svg width="30" height="30"')}</b><span>متابعة يومية سريعة</span></div>
        <div class="mini g"><b>${I.grade.replace('<svg', '<svg width="30" height="30"')}</b><span>درجات بأوزان مخصصة</span></div>
        <div class="mini"><b>RTL</b><span>عربي بالكامل</span></div>
        <div class="mini t"><b>PWA</b><span>يُثبَّت على الهاتف</span></div>
      </div></div>
    </div>
  </section>
  <section class="features">
    <h2>كل ما يحتاجه المعلم في منصة واحدة</h2><p class="sub">تُبنى خطوة بخطوة – كل مرحلة تُختبر قبل التي بعدها</p>
    <div class="fgrid">${feats.map(([ic, t, d]) => `<div class="f"><div class="ic">${ic}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </section>
  ${S.subscriptionsEnabled && plans.length ? `<section class="features" style="background:var(--bg)"><h2>باقات الاشتراك للمعلمين</h2><p class="sub">ابدأ بتجربة مجانية ${S.trialDays} يومًا</p>
    <div class="plans">${plans.map((p, i) => `<div class="plan ${i === plans.length - 1 ? 'hl' : ''}"><h3>${esc(p.name)}</h3><div class="pr">${p.price} <small>${esc(S.currency)} / شهريًا</small></div><ul><li>حتى ${p.maxClasses} فصول</li><li>حتى ${nn(p.maxStudents,'طالب')}</li><li>متابعة يومية ودرجات وتقارير</li><li>واجهة خاصة لكل طالب</li></ul><button class="btn btn-teal" onclick="go('register')">ابدأ التجربة</button></div>`).join('')}</div>
    <p class="sub" style="margin-top:18px">${esc(S.paymentInfo)}</p></section>` : ''}
  <footer class="site">© ${new Date().getFullYear()} <b>HABIB EDU</b> – جميع الحقوق محفوظة لـ <b>Mr. Habib Ouda – حبيب عودة</b> · الإصدار ${APP.version}</footer>`;
}};

/* ---------- Login ---------- */
let loginRole = 'teacher';
function goLogin(r) { loginRole = r; go('login'); }
PAGES.login = {render() {
  const roles = [['teacher','معلم',I.teacher],['student','طالب',I.student],['admin','المدير',I.shield]];
  $('#app').innerHTML = `
  <div class="auth"><div class="auth-box">
    ${brand()}<h2>تسجيل الدخول</h2>
    <div class="roles">${roles.map(([k, t, ic]) => `<button type="button" class="role ${k === loginRole ? 'on' : ''}" data-role="${k}">${ic}${t}</button>`).join('')}</div>
    <form id="lf" autocomplete="on">
      <label class="fl" for="lu">${Cloud.on ? 'البريد الإلكتروني (أو اسم مستخدم الطالب)' : 'اسم المستخدم'}</label><input class="inp" id="lu" autocomplete="${Cloud.on ? 'email' : 'username'}" ${Cloud.on ? 'inputmode="email"' : ''} required dir="ltr">
      <label class="fl" for="lp">كلمة المرور</label><input class="inp" id="lp" type="password" autocomplete="current-password" required dir="ltr">
      <div id="lerr" class="err hidden"></div>
      <button class="btn btn-teal" style="width:100%;justify-content:center;margin-top:16px" type="submit">دخول</button>
    </form>
    ${Cloud.on ? `<button class="back" onclick="go('register')">ليس لديك حساب؟ أنشئ حساب معلم</button>` : `<div class="demo"><b>حسابات تجريبية:</b><br>
      معلم (المالك): <span dir="ltr">teacher / teacher123</span> <button data-fill="teacher|teacher123|teacher">تعبئة</button><br>
      معلم مشترك: <span dir="ltr">teacher2 / teacher123</span> <button data-fill="teacher2|teacher123|teacher">تعبئة</button><br>
      طالب: <span dir="ltr">student1 / 1234</span> <button data-fill="student1|1234|student">تعبئة</button><br>
      المدير: <span dir="ltr">admin / admin123</span> <button data-fill="admin|admin123|admin">تعبئة</button>
    </div>`}
    ${!Cloud.on && DB.settings.subscriptionsEnabled ? `<button class="back" onclick="go('register')">معلم جديد؟ أنشئ حسابًا – تجربة مجانية ${DB.settings.trialDays} يومًا</button>` : ''}
    <button class="back" onclick="go('')">← العودة للصفحة الرئيسية</button>
  </div></div>`;
  const setRole = r => { loginRole = r; $$('.role').forEach(x => x.classList.toggle('on', x.dataset.role === r)); };
  $$('.role').forEach(b => b.onclick = () => setRole(b.dataset.role));
  $$('[data-fill]').forEach(b => b.onclick = () => { const [u, p, r] = b.dataset.fill.split('|'); $('#lu').value = u; $('#lp').value = p; setRole(r); });
  $('#lf').onsubmit = async e => {
    e.preventDefault();
    const u = $('#lu').value.trim().toLowerCase(), p = $('#lp').value, err = $('#lerr');
    const fail = m => { err.textContent = m; err.classList.remove('hidden'); };
    if (Cloud.on) {
      const btn = $('#lf button[type=submit]'); btn.disabled = true; btn.textContent = 'جاري الدخول…';
      try { await Cloud.signIn(u, p); } catch (e2) { btn.disabled = false; btn.textContent = 'دخول'; return fail(e2.message); }
      const cu = currentUser(); btn.disabled = false; btn.textContent = 'دخول';
      if (!cu) { await Cloud.signOut(); return fail('لم يُعثر على ملف المستخدم.'); }
      if (cu.role !== loginRole) { await Cloud.signOut(); return fail(`هذا الحساب خاص بـ«${{teacher:'المعلم', student:'الطالب', admin:'المدير'}[cu.role]}». اختر نوع المستخدم الصحيح.`); }
      return go(HOME[cu.role]);
    }
    const user = DB.users.find(x => x.username.toLowerCase() === u);
    if (!user || user.pass !== await hashPass(u, p)) return fail('اسم المستخدم أو كلمة المرور غير صحيحة.');
    if (user.role !== loginRole) return fail(`هذا الحساب خاص بـ«${{teacher:'المعلم', student:'الطالب', admin:'المدير'}[user.role]}». اختر نوع المستخدم الصحيح.`);
    if (user.disabled) return fail('هذا الحساب موقوف. تواصل مع إدارة المنصة.');
    store.set(APP.sessKey, JSON.stringify({userId:user.id, at:Date.now()}));
    log(`تسجيل دخول: ${user.name}`, user.id); save();
    go(HOME[user.role]);
  };
}};

/* ---------- Register (only when subscriptions are open) ---------- */
PAGES.register = {render() {
  const S = DB.settings;
  if (Cloud.on) return registerCloud(S);
  if (!S.subscriptionsEnabled) {
    $('#app').innerHTML = `<div class="auth"><div class="auth-box">${brand()}<h2>التسجيل مغلق حاليًا</h2><p class="empty" style="text-align:center">المنصة خاصة حاليًا. ${esc(S.paymentInfo)}</p><button class="back" onclick="go('')">← العودة</button></div></div>`;
    return;
  }
  $('#app').innerHTML = `
  <div class="auth"><div class="auth-box">${brand()}<h2>حساب معلم جديد – تجربة ${S.trialDays} يومًا مجانًا</h2>
    <form id="rf">
      <label class="fl" for="rn">الاسم الكامل</label><input class="inp" id="rn" required>
      <label class="fl" for="ru">اسم المستخدم (إنجليزي)</label><input class="inp" id="ru" dir="ltr" required pattern="[A-Za-z0-9_.]{3,30}">
      <label class="fl" for="rp">كلمة المرور (6 أحرف على الأقل)</label><input class="inp" id="rp" type="password" dir="ltr" required minlength="6">
      <div id="rerr" class="err hidden"></div>
      <button class="btn btn-teal" style="width:100%;justify-content:center;margin-top:16px" type="submit">إنشاء الحساب</button>
    </form>
    <button class="back" onclick="go('login')">لديك حساب؟ سجّل الدخول</button>
  </div></div>`;
  $('#rf').onsubmit = async e => {
    e.preventDefault();
    const name = $('#rn').value.trim(), username = $('#ru').value.trim().toLowerCase(), pw = $('#rp').value;
    if (DB.users.some(u => u.username.toLowerCase() === username)) { const er = $('#rerr'); er.textContent = 'اسم المستخدم مستخدم من قبل.'; er.classList.remove('hidden'); return; }
    const u = {id:uid('u'), role:'teacher', username, name, pass:await hashPass(username, pw), sub:{plan:'trial', until:isoDate(addDays(S.trialDays))}, createdAt:Date.now()};
    DB.users.push(u); DB.schemes.push(defaultScheme(u.id));
    log(`تسجيل معلم جديد (تجربة): ${name}`, u.id); save();
    store.set(APP.sessKey, JSON.stringify({userId:u.id, at:Date.now()}));
    toast('مرحبًا بك! بدأت تجربتك المجانية.'); go('teacher');
  };
}};

function registerCloud(S) {
  $('#app').innerHTML = `
  <div class="auth"><div class="auth-box">${brand()}<h2>إنشاء حساب معلم</h2>
    ${S.subscriptionsEnabled ? `<p class="empty" style="text-align:center">تبدأ بتجربة مجانية ${S.trialDays} يومًا.</p>` : `<p class="empty" style="text-align:center">التسجيل حاليًا بموافقة الإدارة: سيُفعَّل حسابك بعد مراجعته.</p>`}
    <form id="rf">
      <label class="fl" for="rn">الاسم الكامل</label><input class="inp" id="rn" required>
      <label class="fl" for="re">البريد الإلكتروني</label><input class="inp" id="re" type="email" dir="ltr" required autocomplete="email">
      <label class="fl" for="rp">كلمة المرور (8 أحرف على الأقل)</label><input class="inp" id="rp" type="password" dir="ltr" required minlength="8" autocomplete="new-password">
      <div id="rerr" class="err hidden"></div>
      <button class="btn btn-teal" style="width:100%;justify-content:center;margin-top:16px" type="submit">إنشاء الحساب</button>
    </form>
    <button class="back" onclick="go('login')">لديك حساب؟ سجّل الدخول</button>
  </div></div>`;
  $('#rf').onsubmit = async e => {
    e.preventDefault(); const er = $('#rerr'), b = $('#rf button[type=submit]'); er.classList.add('hidden'); b.disabled = true;
    try { await Cloud.signUp($('#re').value.trim(), $('#rp').value, $('#rn').value.trim()); }
    catch (x) { er.textContent = x.message; er.classList.remove('hidden'); b.disabled = false; return; }
    $('#app').querySelector('.auth-box').innerHTML = `${brand()}<h2>تم إنشاء الحساب ✔</h2><p style="text-align:center">أرسلنا رسالة تأكيد إلى <b dir="ltr">${esc($('#re')?.value || '')}</b>.<br>افتح بريدك واضغط رابط التأكيد، ثم سجّل الدخول.</p><button class="btn btn-teal" style="width:100%;justify-content:center;margin-top:16px" onclick="go('login')">تسجيل الدخول</button>`;
  };
}
