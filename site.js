'use strict';
/* =========================================================
   HABIB EDU – أكاديمية حبيب عودة التعليمية
   الهوية · الصفحة الرئيسية · الخصوصية والشروط · الوضع الليلي · محتوى الموقع من لوحة المدير
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
const ACADEMY = {en:'HABIB EDU', ar:'أكاديمية حبيب عودة التعليمية', motto:'Your Knowledge. Your Future.', mottoAr:'نتعلم بفهم… ونتميز بالعلم.', founder:'Mr. Habib Ouda – حبيب عودة'};
Object.assign(I, {
  sun: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: sv('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  wa: sv('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.6 1.6c-3.5.4-7.8-3.9-7.4-7.4l1.6-.6 1 2z"/>'),
  tg: sv('<path d="M22 3L2 11l7 2 2 7 4-5 5 4z"/><path d="M9 13l9-7"/>'),
  mail: sv('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>'),
  book: sv('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'),
  atom: sv('<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'),
  quote: sv('<path d="M3 21c3 0 7-1 7-8V5H3v8h4M14 21c3 0 7-1 7-8V5h-7v8h4"/>'),
  q: sv('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'),
});

/* ---------- الوضع الليلي / النهاري ---------- */
const Theme = {
  get() { return document.documentElement.dataset.theme || 'light'; },
  set(t) { document.documentElement.dataset.theme = t; try { localStorage.setItem('habibedu.theme', t); } catch {} const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0A1222' : '#0B1F4B'; $$('.thm').forEach(b => b.innerHTML = t === 'dark' ? I.sun : I.moon); },
  toggle() { this.set(this.get() === 'dark' ? 'light' : 'dark'); },
};
const themeBtn = () => `<button class="thm" onclick="Theme.toggle()" title="الوضع الليلي / النهاري" aria-label="تبديل الوضع">${Theme.get() === 'dark' ? I.sun : I.moon}</button>`;

/* ---------- الهوية ---------- */
brand = function () { return `<div class="brand">${I.logo}<div class="bt"><b>HABIB <span>EDU</span></b><small>${ACADEMY.ar}</small></div></div>`; };
const _shellS = shell;
shell = function (user, active, inner) { return _shellS(user, active, inner).replace('<div class="who">', '<div class="who">' + themeBtn()); };

/* ---------- محتوى الموقع (يُدار من لوحة المدير) ---------- */
const SITE_DEFAULT = {
  heroTitle:'نتعلم بفهم… ونتميز بالعلم.',
  heroText:'أكاديمية تعليمية إلكترونية متكاملة: حصص مباشرة بسبورة ذكية، واجبات واختبارات، متابعة يومية ودرجات، ومحادثة مباشرة مع المعلم – على الموبايل والكمبيوتر.',
  about:'أسّس الأستاذ حبيب عودة أكاديمية حبيب عودة التعليمية لتقديم تعليم يقوم على الفهم لا الحفظ، لجميع المراحل الدراسية وفي مختلف المواد: شرح مبسّط، تدريب مستمر، ومتابعة شخصية لكل طالب حتى يتميّز.',
  subjects:'جميع المواد الدراسية | شرح المنهج كاملًا، تدريبات وأوراق عمل، واجبات واختبارات إلكترونية\nالمواد العلمية | مختبرات افتراضية تفاعلية وسبورة ذكية بأدوات علمية\nالمواد الأدبية واللغات | دروس منظمة وملفات ومتابعة مستمرة لكل طالب',
  grades:'المرحلة الابتدائية\nالمرحلة المتوسطة\nالمرحلة الثانوية',
  courses:'', studentPlans:'', testimonials:'',
  faq:'كيف أسجل في الأكاديمية؟ | تواصل معنا عبر واتساب، وسيُنشئ لك المعلم حسابًا ويرسل لك رابط دخول شخصيًا تفتحه مرة واحدة فتبقى مسجّلًا.\nهل أحتاج إلى تحميل تطبيق؟ | لا. المنصة تعمل من المتصفح على الموبايل والكمبيوتر، ويمكنك إضافتها للشاشة الرئيسية لتعمل كتطبيق.\nكيف تكون الحصص المباشرة؟ | داخل المنصة نفسها بصوت المعلم وسبورة ذكية، ويمكن للطالب رفع يده والمشاركة بإذن المعلم.\nهل يرى الطلاب درجات بعضهم؟ | لا. كل طالب يرى بياناته فقط، وصلاحيات الوصول محمية في قاعدة البيانات نفسها.\nكيف يتابع ولي الأمر ابنه؟ | من حساب الطالب: الحضور، الدرجات، الواجبات، وملاحظات المعلم – كلها في مكان واحد.',
  whatsapp:'96567747700', telegram:'https://t.me/habibouda1', email:'', privacy:'', terms:'',
};
const SITE = () => ({...SITE_DEFAULT, ...(DB.settings.site || {})});
const lines = t => String(t || '').split('\n').map(s => s.trim()).filter(Boolean);
const cols = t => lines(t).map(l => l.split('|').map(s => s.trim()));
const waLink = (msg) => { const n = String(SITE().whatsapp || '').replace(/\D/g, ''); return n ? `https://wa.me/${n}?text=${encodeURIComponent(msg || 'مرحبًا، أرغب في التسجيل في أكاديمية حبيب عودة التعليمية')}` : ''; };

/* ---------- الصفحة الرئيسية ---------- */
PAGES.landing = {render() {
  const nm = location.hash.slice(1).split('-')[0]; if (nm && !PAGES[nm]) return PAGES.notfound.render(currentUser());   // رابط غير موجود
  const S = DB.settings, X = SITE();
  const subjects = cols(X.subjects), grades = lines(X.grades), courses = cols(X.courses), splans = cols(X.studentPlans), tst = cols(X.testimonials), faq = cols(X.faq);
  const tplans = S.subscriptionsEnabled ? S.plans.filter(p => p.public) : [];
  const nav = [['about', 'عن الأكاديمية'], subjects.length && ['subjects', 'المواد'], courses.length && ['courses', 'الدورات'], (splans.length || tplans.length) && ['plans', 'الباقات'], ['faq', 'الأسئلة الشائعة'], ['contact', 'تواصل معنا']].filter(Boolean);
  const feats = [
    [I.video, 'حصص مباشرة داخل المنصة', 'صوت المعلم وسبورة ذكية وملفات PDF، ومشاركة الطالب برفع اليد – بدون أي تطبيق خارجي.'],
    [I.hw, 'واجبات وتصحيح', 'يسلّم الطالب واجبه بصورة أو ملف، ويصله التصحيح وملاحظة المعلم.'],
    [I.exam, 'بنك أسئلة واختبارات', 'أسئلة بكل الأنواع: اختيار، صح وخطأ، أكمل، علّل، مسائل حسابية بخطوات الحل.'],
    [I.grade, 'درجات وحضور', 'متابعة يومية للحضور والمشاركة، ودرجات موزونة يراها الطالب أولًا بأول.'],
    [I.chat, 'تواصل مباشر مع المعلم', 'محادثة خاصة مع المعلم، ومحادثة للفصل، وإعلانات مهمة لا تضيع.'],
    [I.shield, 'خصوصية وأمان', 'كل طالب يرى بياناته فقط، والملفات محفوظة في مساحة خاصة.'],
  ];
  const sec = (id, title, sub, body, alt) => `<section class="ls ${alt ? 'alt' : ''}" id="s-${id}"><div class="lw"><h2>${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}${body}</div></section>`;
  const wa = waLink();
  $('#app').innerHTML = `
  <header class="lnav"><div class="lw">${brand()}<nav>${nav.map(([k, t]) => `<button data-go="${k}">${t}</button>`).join('')}</nav><div class="la">${themeBtn()}<button class="btn btn-gold btn-sm" onclick="go('login')">تسجيل الدخول</button></div></div></header>
  <section class="hero2"><div class="lw hgrid">
    <div><span class="kicker">${ACADEMY.ar}</span><h1>${esc(X.heroTitle)}</h1><p class="motto" dir="ltr">${ACADEMY.motto}</p><p class="lead">${esc(X.heroText)}</p>
      <div class="cta"><button class="btn btn-gold" onclick="goLogin('student')">دخول الطالب</button><button class="btn btn-ghost" onclick="goLogin('teacher')">دخول المعلم</button>${wa ? `<a class="btn btn-ghost" href="${esc(wa)}" target="_blank" rel="noopener">${I.wa} انضم إلينا</a>` : ''}</div></div>
    <div class="hcard"><div class="hlogo">${I.logo}</div><b>HABIB <span>EDU</span></b><small>${ACADEMY.ar}</small><p>${ACADEMY.mottoAr}</p><div class="hfounder">بإشراف <b>${ACADEMY.founder}</b></div></div>
  </div></section>
  ${sec('about', 'عن الأكاديمية ومؤسسها', '', `<div class="about"><div class="av">${I.atom}</div><div><h3>${ACADEMY.founder}</h3><p>${esc(X.about).replace(/\n/g, '<br>')}</p></div></div>`)}
  ${sec('why', 'لماذا HABIB EDU؟', 'كل ما يحتاجه الطالب وولي الأمر في مكان واحد', `<div class="fgrid">${feats.map(([ic, t, d]) => `<div class="f"><div class="ic">${ic}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`, true)}
  ${subjects.length ? sec('subjects', 'المواد الدراسية', grades.length ? 'المراحل: ' + grades.map(esc).join(' · ') : '', `<div class="fgrid">${subjects.map(([t, d]) => `<div class="f subj"><div class="ic">${/كيمياء|علمية|علوم/.test(t) ? I.atom : I.book}</div><h3>${esc(t)}</h3><p>${esc(d || '')}</p></div>`).join('')}</div>${grades.length ? `<div class="chips">${grades.map(g => `<span class="chip">${esc(g)}</span>`).join('')}</div>` : ''}`) : ''}
  ${courses.length ? sec('courses', 'الدورات المتاحة', '', `<div class="fgrid">${courses.map(([t, d, pr]) => `<div class="f course"><h3>${esc(t)}</h3><p>${esc(d || '')}</p>${pr ? `<div class="price">${esc(pr)}</div>` : ''}${wa ? `<a class="btn btn-teal btn-sm" target="_blank" rel="noopener" href="${esc(waLink('أرغب في الاشتراك في دورة: ' + t))}">اشترك الآن</a>` : ''}</div>`).join('')}</div>`, true) : ''}
  ${splans.length || tplans.length ? sec('plans', 'الاشتراكات والباقات', '', `${splans.length ? `<div class="plans">${splans.map(([n, pr, per, f], i) => `<div class="plan ${i === 1 ? 'hl' : ''}"><h3>${esc(n)}</h3><div class="pr">${esc(pr || '')} <small>${esc(per || '')}</small></div><ul>${(f || '').split(';').map(x => x.trim()).filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('')}</ul>${wa ? `<a class="btn btn-teal btn-sm" target="_blank" rel="noopener" href="${esc(waLink('أرغب في الاشتراك في باقة: ' + n))}">اشترك</a>` : ''}</div>`).join('')}</div>` : ''}
    ${tplans.length ? `<h3 class="ph">باقات المعلمين (استخدام المنصة لفصولك)</h3><div class="plans">${tplans.map((p, i) => `<div class="plan ${i === tplans.length - 1 ? 'hl' : ''}"><h3>${esc(p.name)}</h3><div class="pr">${p.price} <small>${esc(S.currency)} / شهريًا</small></div><ul><li>حتى ${p.maxClasses} فصول</li><li>حتى ${nn(p.maxStudents,'طالب')}</li><li>حصص مباشرة وسبورة ذكية</li><li>واجبات واختبارات ودرجات</li></ul><button class="btn btn-teal btn-sm" onclick="go('register')">ابدأ تجربة ${S.trialDays} يومًا</button></div>`).join('')}</div>` : ''}`) : ''}
  ${tst.length ? sec('reviews', 'آراء الطلاب وأولياء الأمور', '', `<div class="fgrid">${tst.map(([n, r, t]) => `<figure class="f tst">${I.quote}<blockquote>${esc(t || '')}</blockquote><figcaption><b>${esc(n)}</b>${r ? ` – ${esc(r)}` : ''}</figcaption></figure>`).join('')}</div>`, true) : ''}
  ${faq.length ? sec('faq', 'الأسئلة الشائعة', '', `<div class="faq">${faq.map(([q, a]) => `<details><summary>${I.q}<span>${esc(q)}</span></summary><p>${esc(a || '')}</p></details>`).join('')}</div>`) : ''}
  ${sec('contact', 'تواصل معنا', 'يسعدنا الرد على استفساراتك', `<div class="contact">${wa ? `<a class="cbox" href="${esc(wa)}" target="_blank" rel="noopener">${I.wa}<b>واتساب</b><span dir="ltr">+${esc(String(X.whatsapp).replace(/\D/g, ''))}</span></a>` : ''}${X.telegram ? `<a class="cbox" href="${esc(X.telegram)}" target="_blank" rel="noopener">${I.tg}<b>تيليجرام</b><span dir="ltr">${esc(X.telegram.replace(/^https?:\/\//, ''))}</span></a>` : ''}${X.email ? `<a class="cbox" href="mailto:${esc(X.email)}">${I.mail}<b>البريد الإلكتروني</b><span dir="ltr">${esc(X.email)}</span></a>` : ''}</div>`, true)}
  <footer class="site2"><div class="lw"><div>${brand()}<p>${ACADEMY.mottoAr} · <span dir="ltr">${ACADEMY.motto}</span></p></div>
    <div class="fl2"><a href="#privacy">سياسة الخصوصية</a><a href="#terms">شروط الاستخدام</a><button onclick="go('login')">تسجيل الدخول</button>${S.subscriptionsEnabled ? `<button onclick="go('register')">انضم كمعلم – ${S.trialDays} يوم مجانًا</button>` : ''}</div>
    <small>© ${new Date().getFullYear()} ${ACADEMY.en} – ${ACADEMY.ar}. جميع الحقوق محفوظة لـ ${ACADEMY.founder} · الإصدار ${APP.version}</small></div></footer>`;
  $$('[data-go]').forEach(b => b.onclick = () => document.getElementById('s-' + b.dataset.go)?.scrollIntoView({behavior:'smooth'}));
  document.title = `${ACADEMY.en} – ${ACADEMY.ar}`;
}};

/* ---------- الخصوصية والشروط ---------- */
const PRIVACY_DEFAULT = `نحترم خصوصية طلابنا وأولياء الأمور. توضح هذه السياسة البيانات التي نجمعها وكيف نحميها.

البيانات التي نجمعها:
• بيانات الحساب: الاسم، الرقم المدرسي، الفصل، والبريد الإلكتروني للمعلمين.
• البيانات التعليمية: الحضور، الدرجات، الواجبات المسلّمة، الملفات المرفوعة، ونتائج الاختبارات.
• الرسائل والتعليقات داخل المنصة.

كيف نحمي البيانات:
• تُحفظ البيانات لدى مزوّد الخدمة السحابية Supabase، مع صلاحيات وصول محمية في قاعدة البيانات نفسها: كل طالب يرى بياناته فقط، وكل معلم يرى طلابه فقط.
• الملفات محفوظة في مساحة خاصة وتُفتح بروابط مؤقتة.
• الحصص المباشرة تتم مباشرة بين الأجهزة ولا يتم تسجيلها.
• لا نبيع البيانات ولا نشاركها مع أي جهة إعلانية.

حقوقك:
• يمكنك طلب نسخة من بياناتك أو تصحيحها أو حذف حسابك بالتواصل معنا.

التخزين في المتصفح:
• نستخدم التخزين المحلي في المتصفح فقط لإبقائك مسجّلًا ولحفظ تفضيلاتك (مثل الوضع الليلي).`;
const TERMS_DEFAULT = `باستخدامك منصة HABIB EDU – أكاديمية حبيب عودة التعليمية فإنك توافق على ما يلي:

• المنصة مخصصة للتعلم، والحساب شخصي ولا يجوز مشاركته أو مشاركة رابط الدخول مع أي شخص.
• الالتزام بالاحترام في المحادثات والتعليقات والحصص المباشرة، ويحق للمعلم إخراج أي طالب يسيء الاستخدام.
• المحتوى التعليمي (الشروحات والملفات والاختبارات) ملك للأكاديمية، ولا يجوز نشره أو بيعه دون إذن.
• الاشتراكات تُفعَّل بعد تأكيد الدفع وفق الباقة المعلنة، وتتوقف تلقائيًا عند انتهاء مدتها.
• يحق للإدارة إيقاف أي حساب يخالف هذه الشروط.
• قد نحدّث هذه الشروط، وسيُعلن عن أي تغيير جوهري داخل المنصة.`;
function legalPage(title, text) {
  $('#app').innerHTML = `<header class="lnav"><div class="lw">${brand()}<div class="la">${themeBtn()}<button class="btn btn-line btn-sm" onclick="go('')">الرئيسية</button></div></div></header>
  <main class="wrap legal"><div class="card"><h1>${title}</h1><div class="lt">${esc(text).replace(/\n/g, '<br>')}</div><p class="meta" style="margin-top:16px">${ACADEMY.ar} – ${ACADEMY.founder}</p></div></main>`;
  window.scrollTo(0, 0);
}
PAGES.privacy = {render() { legalPage('سياسة الخصوصية', SITE().privacy || PRIVACY_DEFAULT); }};
PAGES.terms = {render() { legalPage('شروط الاستخدام', SITE().terms || TERMS_DEFAULT); }};
PAGES.notfound = {render() {
  $('#app').innerHTML = `<div class="auth"><div class="auth-box" style="text-align:center">${brand()}<h2>الصفحة غير موجودة</h2><p class="meta">ربما تغيّر الرابط أو انتهت صلاحيته.</p><div class="cta" style="justify-content:center;margin-top:16px"><button class="btn btn-teal" onclick="go(currentUser() ? HOME[currentUser().role] : '')">العودة للرئيسية</button></div></div></div>`;
}};

/* ---------- لوحة المدير: محتوى الموقع ---------- */
NAV.admin.splice(2, 0, ['site', 'محتوى الموقع', I.book]);
PAGES.site = {roles:['admin'], render(user) {
  const X = SITE();
  const f = (k, label, hint, rows = 3, dir) => `<label class="fl">${label}</label>${hint ? `<p class="meta">${hint}</p>` : ''}<textarea class="inp" id="st_${k}" rows="${rows}" ${dir ? `dir="${dir}"` : ''}>${esc(X[k] || '')}</textarea>`;
  const i = (k, label, hint, dir) => `<label class="fl">${label}</label>${hint ? `<p class="meta">${hint}</p>` : ''}<input class="inp" id="st_${k}" value="${esc(X[k] || '')}" ${dir ? `dir="${dir}"` : ''}>`;
  const inner = `<div class="page-h"><div><h1>محتوى الموقع</h1><p>كل ما يظهر في الصفحة الرئيسية – بدون أي تعديل في الكود. القسم الفارغ لا يظهر للزوار.</p></div><div class="cta"><a class="btn btn-line" href="#" target="_blank">معاينة الصفحة</a><button class="btn btn-teal" id="stsave">حفظ</button></div></div>
  <div class="grid g2">
    <div class="card"><h3>الواجهة والتعريف</h3>${i('heroTitle', 'العنوان الرئيسي')}${f('heroText', 'نص تعريفي قصير', '', 3)}${f('about', 'عن الأكاديمية ومؤسسها', '', 5)}</div>
    <div class="card"><h3>المواد والمراحل</h3>${f('subjects', 'المواد', 'مادة في كل سطر: اسم المادة | وصف قصير', 4)}${f('grades', 'الصفوف والمراحل', 'صف في كل سطر', 4)}</div>
    <div class="card"><h3>الدورات</h3>${f('courses', 'الدورات المتاحة', 'دورة في كل سطر: العنوان | الوصف | السعر (اختياري). زر «اشترك» يفتح واتساب برسالة جاهزة.', 5)}</div>
    <div class="card"><h3>باقات الطلاب</h3>${f('studentPlans', 'الباقات', 'باقة في كل سطر: الاسم | السعر | المدة | ميزة; ميزة; ميزة', 5)}</div>
    <div class="card"><h3>آراء الطلاب وأولياء الأمور</h3>${f('testimonials', 'الآراء (حقيقية فقط)', 'رأي في كل سطر: الاسم | الصفة (طالب / ولي أمر) | نص الرأي. يُفضّل أخذ إذن صاحب الرأي قبل نشره.', 5)}</div>
    <div class="card"><h3>الأسئلة الشائعة</h3>${f('faq', 'الأسئلة', 'سؤال في كل سطر: السؤال | الإجابة', 7)}</div>
    <div class="card"><h3>التواصل</h3>${i('whatsapp', 'رقم واتساب', 'بالأرقام مع كود الدولة، مثل 96567747700', 'ltr')}${i('telegram', 'رابط تيليجرام', '', 'ltr')}${i('email', 'البريد الإلكتروني', '', 'ltr')}</div>
    <div class="card"><h3>الخصوصية والشروط</h3>${f('privacy', 'سياسة الخصوصية', 'اتركها فارغة لاستخدام النص الافتراضي', 5)}${f('terms', 'شروط الاستخدام', 'اتركها فارغة لاستخدام النص الافتراضي', 5)}</div>
  </div>`;
  $('#app').innerHTML = shell(user, 'site', inner);
  $('#stsave').onclick = () => {
    const site = {}; for (const k of Object.keys(SITE_DEFAULT)) { const e = $('#st_' + k); if (e) site[k] = e.value.trim(); }
    DB.settings.site = site; log('تحديث محتوى الموقع'); save(); toast('تم حفظ محتوى الموقع ✔');
  };
}};

