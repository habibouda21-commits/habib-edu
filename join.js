'use strict';
/* =========================================================
   HABIB EDU – دخول الطلاب بالرابط أو QR (بدون حفظ كلمات مرور)
   الطالب يفتح رابطه الشخصي مرة واحدة فيبقى مسجّلًا على جهازه.
   لو ضاع: المعلم يُنشئ رابطًا جديدًا فيتوقف القديم فورًا.
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
const QR_LIB = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';
let _qrLoad = null;
function loadQR() {
  if (window.qrcode) return Promise.resolve(window.qrcode);
  return _qrLoad ||= new Promise(res => { const s = document.createElement('script'); s.src = QR_LIB; s.onload = () => res(window.qrcode || null); s.onerror = () => { _qrLoad = null; res(null); }; document.head.appendChild(s); });
}
async function qrDataUrl(text, cell = 5) { const q = await loadQR(); if (!q) return null; try { const g = q(0, 'M'); g.addData(text); g.make(); return g.createDataURL(cell, 2); } catch { return null; } }
const siteBase = () => location.origin + location.pathname;
const joinLink = (u, p) => `${siteBase()}#join-${u}-${p}`;
const waPhone = ph => { const d = String(ph || '').replace(/\D/g, ''); return d.length === 8 ? '965' + d : d.length >= 10 ? d.replace(/^00/, '') : ''; };
const waText = (s, u, p) => `مرحبًا ${s.name} 👋\nهذا رابط دخولك لمنصة HABIB EDU:\n${joinLink(u, p)}\n\nافتحه مرة واحدة من موبايلك وستبقى مسجّلًا دائمًا – لا تحتاج حفظ كلمة مرور.\n(احتياطيًا: اسم المستخدم ${u} – كلمة المرور ${p})\nلا تشارك هذا الرابط مع أحد.`;

/* إنشاء/تجديد دخول الطالب → {username, password} */
async function studentAccess(s, exists) {
  if (Cloud.on) {
    const {data:{session}} = await Cloud.sb.auth.getSession();
    const r = await fetch(CLOUD.url + '/functions/v1/student-account', {method:'POST', headers:{'Content-Type':'application/json', apikey:CLOUD.key, Authorization:'Bearer ' + session.access_token}, body:JSON.stringify({student_id:s.id})});
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) throw new Error(j.error === 'subscription' ? 'اشتراكك غير فعّال.' : j.error === 'forbidden' ? 'هذا الطالب ليس من طلابك.' : (j.error || ('HTTP ' + r.status)));
    return {username:j.username, password:j.password};
  }
  const pw = randPass(); let acct = DB.users.find(u => u.studentId === s.id);
  if (acct) acct.pass = await hashPass(acct.username, pw);
  else { let un = 's' + String(s.schoolNo).replace(/\D/g, ''); if (DB.users.some(u => u.username === un)) un += Math.floor(Math.random() * 90 + 10); acct = {id:uid('u'), role:'student', username:un, name:s.name, studentId:s.id, ownerId:s.teacherId}; acct.pass = await hashPass(un, pw); DB.users.push(acct); }
  save(); return {username:acct.username, password:pw};
}

/* نافذة رابط الدخول */
async function showStudentAccess(s, u, p) {
  const link = joinLink(u, p), qr = await qrDataUrl(link, 6), ph = waPhone(s.phone);
  const o = document.createElement('div'); o.className = 'modal';
  o.innerHTML = `<div class="mbox wide jbox"><h3>رابط دخول ${esc(s.name)}</h3>
    <p class="meta">يفتح الطالب الرابط أو يمسح الكود <b>مرة واحدة</b> من موبايله فيبقى مسجّلًا دائمًا. لو ضاع منه، اضغط «رابط دخول جديد» من ملفه فيتوقف القديم فورًا.</p>
    <div class="jqr">${qr ? `<img src="${qr}" alt="QR">` : '<p class="meta">تعذّر إنشاء الكود – استخدم الرابط.</p>'}</div>
    <input class="inp" dir="ltr" readonly value="${esc(link)}" id="jlink">
    <div class="cta" style="margin-top:10px;flex-wrap:wrap"><button class="btn btn-teal" id="jcopy">نسخ الرابط</button><a class="btn btn-gold" id="jwa" target="_blank" rel="noopener" href="https://wa.me/${ph}?text=${encodeURIComponent(waText(s, u, p))}">إرسال واتساب${ph ? '' : ' (اختر جهة الاتصال)'}</a><button class="btn btn-line" id="jprint">طباعة البطاقة</button><button class="btn btn-line" id="jclose">تم</button></div>
    <p class="meta" style="margin-top:10px" dir="rtl">احتياطيًا – اسم المستخدم: <b dir="ltr">${esc(u)}</b> · كلمة المرور: <b dir="ltr">${esc(p)}</b></p></div>`;
  document.body.appendChild(o);
  return new Promise(res => {
    const close = () => { o.remove(); res(); };
    o.querySelector('#jclose').onclick = close; o.onclick = e => { if (e.target === o) close(); };
    o.querySelector('#jcopy').onclick = async () => { try { await navigator.clipboard.writeText(link); toast('تم نسخ الرابط ✔'); } catch { o.querySelector('#jlink').select(); toast('انسخ الرابط من المربع'); } };
    o.querySelector('#jprint').onclick = () => printCards([{s, u, p, qr}]);
  });
}

/* بطاقات دخول للطباعة */
function printCards(list, title) {
  const cn = s => DB.classes.find(c => c.id === s.classId)?.section || '';
  const w = window.open('', '_blank'); if (!w) return toast('اسمح بالنوافذ المنبثقة للطباعة.');
  w.document.write(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title || 'بطاقات دخول الطلاب')}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800&display=swap" rel="stylesheet"><style>
    body{font-family:Cairo,sans-serif;margin:12px;color:#0F172A}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .c{border:2px dashed #94A3B8;border-radius:12px;padding:10px;display:flex;gap:10px;align-items:center;break-inside:avoid;page-break-inside:avoid}
    .c img{width:120px;height:120px}.t{flex:1;line-height:1.6}.b{font-weight:800;color:#0B1F4B}.b span{color:#B8860B}.n{font-size:1.05rem;font-weight:800}
    .s{font-size:.78rem;color:#475569}.k{direction:ltr;display:inline-block;font-weight:700;color:#0B1F4B}@page{margin:10mm}</style></head><body>
    <div class="g">${list.map(x => `<div class="c">${x.qr ? `<img src="${x.qr}">` : ''}<div class="t"><div class="b">HABIB <span>EDU</span></div><div class="n">${esc(x.s.name)}</div><div class="s">${esc(cn(x.s))}</div>
      <div class="s">📱 امسح الكود بكاميرا الموبايل مرة واحدة وستبقى مسجّلًا.</div><div class="s">احتياطيًا: <span class="k">${esc(x.u)}</span> / <span class="k">${esc(x.p)}</span></div></div></div>`).join('')}</div>
    <script>window.onload=()=>{document.fonts.ready.then(()=>setTimeout(()=>window.print(),400))}<\/script></body></html>`);
  w.document.close();
}

/* بطاقات فصل كامل */
async function classCards(user, classId) {
  if (!guardWrite(user)) return;
  const sts = Data.students(user).filter(s => !classId || s.classId === classId).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  if (!sts.length) return toast('لا يوجد طلاب.');
  if (!await confirmAction(`إنشاء روابط دخول جديدة لـ ${nn(sts.length,'طالب')} وطباعة بطاقاتهم؟\nالروابط وكلمات المرور السابقة لهؤلاء الطلاب ستتوقف.`)) return;
  const out = []; let i = 0;
  for (const s of sts) {
    i++; toast(`جاري التجهيز ${i} / ${sts.length}…`);
    try { const {username, password} = await studentAccess(s, true); out.push({s, u:username, p:password, qr:await qrDataUrl(joinLink(username, password), 4)}); }
    catch (e) { toast(`تعذّر ${s.name}: ${e.message}`); }
  }
  log(`إنشاء بطاقات دخول (${nn(out.length,'طالب')})`); save(); if (Cloud.on) await Cloud.pull().catch(() => {});
  if (out.length) printCards(out, 'بطاقات دخول ' + (DB.classes.find(c => c.id === classId)?.section || 'الطلاب'));
}

/* المعلم: زر ملف الطالب → رابط الدخول */
cloudStudentAccount = async function (s, exists) {
  if (!guardWrite(currentUser())) return;
  if (exists && !await confirmAction(`إنشاء رابط دخول جديد لـ ${s.name}؟ الرابط القديم سيتوقف فورًا.`)) return;
  toast('جاري تجهيز رابط الدخول…');
  try { const {username, password} = await studentAccess(s, exists); await Cloud.pull(); await showStudentAccess(s, username, password); route(); }
  catch (e) { toast('تعذّر: ' + Cloud.err(e)); }
};

/* الطالب: فتح الرابط */
PAGES.join = {render(_, arg) {
  const i = (arg || '').indexOf('-'); const u = i > 0 ? decodeURIComponent(arg.slice(0, i)) : '', p = i > 0 ? decodeURIComponent(arg.slice(i + 1)) : '';
  $('#app').innerHTML = `<div class="auth"><div class="auth-box" style="text-align:center">${brand()}<h2 id="jmsg">جاري تسجيل دخولك…</h2><div class="spin"></div><p class="meta" id="jsub"></p></div></div>`;
  const fail = m => { $('#jmsg').textContent = 'تعذّر الدخول'; $('#jsub').innerHTML = `${esc(m)}<br><br><a class="btn btn-teal" href="#login">الدخول باسم المستخدم</a>`; $('.spin')?.remove(); };
  const done = () => { history.replaceState(null, '', location.pathname + '#student'); toast('أهلًا بك 👋 – ستبقى مسجّلًا على هذا الجهاز'); route(); };
  if (!u || !p) return fail('الرابط غير مكتمل.');
  (async () => {
    if (Cloud.on) {
      const cur = currentUser();
      if (cur && cur.username === u) return done();
      if (cur) await Cloud.signOut();
      try { await Cloud.signIn(u, p); } catch { return fail('هذا الرابط قديم أو غير صحيح – اطلب من معلمك رابطًا جديدًا.'); }
      const me = currentUser(); if (!me || me.role !== 'student') { await Cloud.signOut(); return fail('هذا الرابط ليس رابط طالب.'); }
      return done();
    }
    const user = DB.users.find(x => x.username.toLowerCase() === u.toLowerCase());
    if (!user || user.role !== 'student' || user.pass !== await hashPass(user.username, p)) return fail('هذا الرابط قديم أو غير صحيح – اطلب من معلمك رابطًا جديدًا.');
    store.set(APP.sessKey, JSON.stringify({userId:user.id, at:Date.now()})); done();
  })();
}};

/* زر «بطاقات دخول الفصل» في صفحة الطلاب */
(() => {
  const S = PAGES.students; if (!S) return; const r = S.render;
  S.render = function (user, ...a) {
    r.call(this, user, ...a);
    const cta = $('.page-h .cta'); if (!cta || $('#bcards')) return;
    const b = document.createElement('button'); b.className = 'btn btn-gold'; b.id = 'bcards'; b.textContent = '🔗 بطاقات دخول الطلاب (QR)';
    b.onclick = () => classCards(user, $('#fc')?.value || ''); cta.prepend(b);
  };
})();
