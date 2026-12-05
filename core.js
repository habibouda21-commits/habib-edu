'use strict';
/* =========================================================
   HABIB EDU – حبيب إديو  |  core (v0.2)
   © Mr. Habib Ouda – حبيب عودة. جميع الحقوق محفوظة.
   البيانات في هذه النسخة تُحفظ على الجهاز (وضع محلي).
   مخطط قاعدة البيانات السحابية في supabase/schema.sql
   ========================================================= */
const APP = {version:'1.4.3', schema:2, key:'habibedu.v2', sessKey:'habibedu.session'};

/* ---------- Icons ---------- */
const sv = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  logo:`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1C3A80"/><stop offset="1" stop-color="#0B1F4B"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="16" fill="url(#lg)" stroke="#D4AF37" stroke-width="2"/><path d="M12 42c7-3 13-3 20 1 7-4 13-4 20-1V22c-7-3-13-3-20 1-7-4-13-4-20-1z" fill="#fff"/><path d="M32 23v20" stroke="#0B1F4B" stroke-width="2"/><path d="M16 36l5-5 4 3 4-6" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 30h12M36 34h9M36 38h11" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="13" r="3.2" fill="#D4AF37"/><circle cx="22" cy="15" r="2" fill="#14B8A6"/><circle cx="42" cy="15" r="2" fill="#14B8A6"/><path d="M24 15.3l5 -1.4M35 14l5 1.3" stroke="#14B8A6" stroke-width="1.4"/></svg>`,
  users:sv('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'),
  class:sv('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10M12 16v4"/>'),
  check:sv('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>'),
  x:sv('<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>'),
  clock:sv('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  exam:sv('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/>'),
  hw:sv('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  flag:sv('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>'),
  addUser:sv('<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/>'),
  file:sv('<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><path d="M12 11v6M9 14h6"/>'),
  note:sv('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  grade:sv('<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>'),
  teacher:sv('<rect x="2" y="3" width="20" height="13" rx="2"/><path d="M8 21h8M12 16v5M7 8l3 3 6-5"/>'),
  student:sv('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
  shield:sv('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
  bell:sv('<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
  ai:sv('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'),
  home:sv('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'),
  list:sv('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'),
  hist:sv('<path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/>'),
  card:sv('<rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/>'),
  out:`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>`,
};

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = p => (typeof Cloud !== 'undefined' && Cloud.on) ? crypto.randomUUID() : p + '_' + Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const isoDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => isoDate(new Date());
const addDays = (n, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() + n); return d; };
const fmtDate = s => { try { return new Date(s + 'T00:00:00').toLocaleDateString('ar-EG', {weekday:'short', day:'numeric', month:'long'}); } catch { return s; } };
const fmtDateY = s => { try { return new Date(s + 'T00:00:00').toLocaleDateString('ar-EG', {day:'numeric', month:'long', year:'numeric'}); } catch { return s; } };
const fmtTime = ts => { try { return new Date(ts).toLocaleString('ar-EG', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}); } catch { return ''; } };
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const pct = v => v == null ? '—' : Math.round(v) + '٪';
const initials = n => String(n || '').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join(' ');
const num = v => { const s = String(v ?? '').trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫', '.').replace(',', '.'); return s === '' ? null : Number(s); };
/* صياغة العدد مع المعدود بالعربية: 1 سؤال واحد، 2 سؤالان، 3-10 أسئلة، 11+ سؤال. keep=1 يُبقي الرقم دائمًا */
const AR_N = {'سؤال':['سؤالان','أسئلة'],'درجة':['درجتان','درجات'],'درس':['درسان','دروس'],'طالب':['طالبان','طلاب'],'ملف':['ملفان','ملفات'],'دقيقة':['دقيقتان','دقائق'],'صفحة':['صفحتان','صفحات'],'تجربة':['تجربتان','تجارب'],'واجب':['واجبان','واجبات'],'تعليق':['تعليقان','تعليقات'],'يوم':['يومان','أيام'],'فصل':['فصلان','فصول']};
function nn(n, w, keep) {
  const f = AR_N[w], v = Number(n);
  if (!f || !Number.isInteger(v) || v < 0) return `${n} ${w}`;
  if (v >= 3 && v <= 10) return `${v} ${f[1]}`;
  if (keep || v === 0 || v > 10) return `${v} ${w}`;
  return v === 1 ? `${w} واحد${w.endsWith('ة') ? 'ة' : ''}` : f[0];
}
const isSchoolDay = d => d.getDay() !== 5 && d.getDay() !== 6;   // الجمعة والسبت عطلة
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), 3400); }

/* ---------- Dialogs ---------- */
function confirmAction(msg) {
  return new Promise(res => {
    const o = document.createElement('div'); o.className = 'modal';
    o.innerHTML = `<div class="mbox"><p>${esc(msg)}</p><div class="cta" style="justify-content:center;margin-top:16px"><button class="btn ${/حذف|مسح|رفض|إزالة|إلغاء|استبدال|إخراج|نهائي/.test(msg) ? 'btn-red' : 'btn-teal'}" data-a="1">نعم، تأكيد</button><button class="btn btn-line" data-a="0">إلغاء</button></div></div>`;
    o.onclick = e => { const a = e.target.closest('[data-a]'); if (a || e.target === o) { o.remove(); res(!!(a && a.dataset.a === '1')); } };
    document.body.appendChild(o);
  });
}
/* form dialog: fields [{k,label,type,value,options,required,attrs}] → Promise<values|null> */
function formDialog(title, fields, okText = 'حفظ', validate) {
  return new Promise(res => {
    const o = document.createElement('div'); o.className = 'modal';
    const fld = f => {
      const id = 'fd_' + f.k, v = f.value ?? '';
      if (f.type === 'select') return `<label class="fl" for="${id}">${f.label}</label><select class="inp" id="${id}">${f.options.map(([val, t]) => `<option value="${esc(val)}" ${String(val) === String(v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
      if (f.type === 'textarea') return `<label class="fl" for="${id}">${f.label}</label><textarea class="inp" id="${id}" rows="3">${esc(v)}</textarea>`;
      if (f.type === 'html') return f.html;
      return `<label class="fl" for="${id}">${f.label}</label><input class="inp" id="${id}" type="${f.type || 'text'}" value="${esc(v)}" ${f.required ? 'required' : ''} ${f.attrs || ''}>`;
    };
    o.innerHTML = `<div class="mbox wide"><h3>${esc(title)}</h3><form id="fdf">${fields.map(fld).join('')}<div id="fderr" class="err hidden"></div><div class="cta" style="margin-top:16px"><button class="btn btn-teal" type="submit">${okText}</button><button class="btn btn-line" type="button" data-cancel>إلغاء</button></div></form></div>`;
    document.body.appendChild(o);
    const close = v => { o.remove(); res(v); };
    o.querySelector('[data-cancel]').onclick = () => close(null);
    o.onclick = e => { if (e.target === o) close(null); };
    o.querySelector('#fdf').onsubmit = e => {
      e.preventDefault();
      const vals = {}; fields.filter(f => f.type !== 'html').forEach(f => { vals[f.k] = o.querySelector('#fd_' + f.k).value.trim(); });
      for (const f of fields) if (f.required && !vals[f.k]) return showErr('أكمل حقل «' + f.label + '».');
      const msg = validate ? validate(vals) : null; if (msg) return showErr(msg);
      close(vals);
    };
    function showErr(m) { const e = o.querySelector('#fderr'); e.textContent = m; e.classList.remove('hidden'); }
    const first = o.querySelector('input,select,textarea'); if (first) first.focus();
  });
}

/* ---------- Storage ---------- */
const mem = {};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return mem[k] ?? null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { mem[k] = v; } },
  del(k) { try { localStorage.removeItem(k); } catch { delete mem[k]; } },
};
async function hashPass(username, password) {
  const input = 'habibedu|' + username.toLowerCase() + '|' + password;
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
    return 'sha256:' + [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  } catch {
    let h = 2166136261; for (const ch of input) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return 'fnv:' + (h >>> 0).toString(16);
  }
}
const randPass = () => Math.random().toString(36).slice(2, 8);

/* ---------- Subscriptions ---------- */
const DEFAULT_SETTINGS = () => ({
  subscriptionsEnabled:false,          // مغلق: المنصة خاصة بالمالك فقط
  currency:'د.ك', trialDays:14,
  paymentInfo:'للاشتراك أو التجديد تواصل مع إدارة المنصة: Mr. Habib Ouda – واتساب 0096567747700',
  plans:[
    {id:'trial', name:'تجربة مجانية', price:0, maxClasses:2, maxStudents:40, public:false},
    {id:'basic', name:'الأساسية', price:3, maxClasses:6, maxStudents:200, public:true},
    {id:'pro', name:'الاحترافية', price:6, maxClasses:30, maxStudents:1500, public:true},
  ],
});
const OWNER_PLAN = {id:'owner', name:'المالك – مجاني بلا حدود', price:0, maxClasses:Infinity, maxStudents:Infinity};
function planOf(user) {
  if (!user || user.role !== 'teacher') return OWNER_PLAN;
  const s = user.sub || {}; if (s.plan === 'owner') return OWNER_PLAN;
  return DB.settings.plans.find(p => p.id === s.plan) || DB.settings.plans[0];
}
function subStatus(user) {
  if (!user || user.role === 'admin') return {active:true, owner:true};
  if (user.role === 'student') { const t = DB.users.find(u => u.id === user.ownerId); return t ? subStatus(t) : {active:true}; }
  const s = user.sub || {}; if (s.plan === 'owner') return {active:true, owner:true};
  if (user.approved === false) return {active:false, reason:'حسابك بانتظار موافقة الإدارة'};
  if (user.disabled) return {active:false, reason:'الحساب موقوف من الإدارة'};
  if (!s.until) return {active:false, reason:'لا يوجد اشتراك فعّال'};
  const left = Math.ceil((new Date(s.until + 'T23:59:59') - new Date()) / 864e5);
  return left >= 0 ? {active:true, left, until:s.until} : {active:false, reason:'انتهى الاشتراك في ' + fmtDateY(s.until), until:s.until};
}
function canWrite(user) { return subStatus(user).active; }
function guardWrite(user) { const st = subStatus(user); if (!st.active) { toast('لا يمكن الحفظ: ' + st.reason + '. ' + DB.settings.paymentInfo); return false; } return true; }
function checkLimit(user, kind, adding = 1) {
  const p = planOf(user); const owned = kind === 'classes' ? DB.classes.filter(c => c.teacherId === user.id).length : DB.students.filter(s => s.teacherId === user.id).length;
  const max = kind === 'classes' ? p.maxClasses : p.maxStudents;
  if (owned + adding > max) { toast(`باقتك «${p.name}» تسمح بـ ${max} ${kind === 'classes' ? 'فصول' : 'طالب'} فقط. للترقية: ${DB.settings.paymentInfo}`); return false; }
  return true;
}

/* ---------- Default grading scheme ---------- */
const defaultScheme = teacherId => ({id:uid('sch'), teacherId, name:'نظام الدرجات الافتراضي', items:[
  {key:'quiz', name:'اختبارات قصيرة', weight:30}, {key:'hw', name:'واجبات وأنشطة', weight:20},
  {key:'part', name:'مشاركة وتقويم صفي', weight:10}, {key:'exam', name:'اختبارات الفترة', weight:40}]});

/* ---------- Seed ---------- */
const NAMES = ['أحمد خالد العتيبي','يوسف ناصر المطيري','عبدالله فهد العجمي','محمد سالم الرشيدي','فيصل عادل الشمري','حمد بدر الكندري','سعود مشعل الحربي','عمر طارق الظفيري',
  'علي حسين الصباح','بدر جاسم العنزي','خالد وليد الهاجري','ناصر سعد الدوسري','راشد منصور البناي','مشاري هاني الفضلي','طلال ماجد العازمي','زياد أنور القحطاني',
  'سلمان راشد الخالدي','حسن عيسى الموسوي','جاسم يعقوب الرومي','مبارك فواز السبيعي','نواف عبدالرحمن البدر','إبراهيم صالح المري','تركي سامي الحمدان','ماجد ثامر العصيمي'];
async function seed() {
  const db = {meta:{version:APP.version, schema:APP.schema, createdAt:Date.now(), mode:'local'}, settings:DEFAULT_SETTINGS(),
    users:[], schemes:[], classes:[], students:[], daily:[], exams:[], grades:[], homework:[], notifications:[], activity:[], audit:[], notes:[], files:[], assignments:[], submissions:[], questions:[], tests:[], posts:[], comments:[], likes:[], messages:[], meetings:[]};
  const T = 'u_teacher', T2 = 'u_teacher2';
  db.users.push({id:'u_admin', role:'admin', username:'admin', name:'Mr. Habib Ouda – حبيب عودة', pass:await hashPass('admin', 'admin123')});
  db.users.push({id:T, role:'teacher', username:'teacher', name:'أ. حبيب عودة', pass:await hashPass('teacher', 'teacher123'), sub:{plan:'owner'}});
  db.users.push({id:T2, role:'teacher', username:'teacher2', name:'أ. معلم مشترك (تجريبي)', pass:await hashPass('teacher2', 'teacher123'), sub:{plan:'trial', until:isoDate(addDays(10))}});
  const sch = defaultScheme(T); db.schemes.push(sch); const sch2 = defaultScheme(T2); db.schemes.push(sch2);
  [['الصف العاشر','10/1','كيمياء'],['الصف العاشر','10/2','كيمياء'],['الصف الحادي عشر','11/3 علمي','كيمياء']]
    .forEach(([grade, section, subject], i) => db.classes.push({id:'c' + (i + 1), teacherId:T, grade, section, subject, term:'الفصل الدراسي الأول', year:'2026/2027', schemeId:sch.id}));
  db.classes.push({id:'c9', teacherId:T2, grade:'الصف العاشر', section:'10/5', subject:'فيزياء', term:'الفصل الدراسي الأول', year:'2026/2027', schemeId:sch2.id});
  let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  NAMES.forEach((name, i) => db.students.push({id:'s' + (i + 1), teacherId:T, name, schoolNo:String(26100 + i + 1), classId:'c' + (Math.floor(i / 8) + 1), phone:'', note:''}));
  ['سالم عبدالله الكندري','منصور فهد العتيبي','عادل ناصر الشمري'].forEach((name, i) => db.students.push({id:'x' + (i + 1), teacherId:T2, name, schoolNo:String(27000 + i), classId:'c9', phone:'', note:''}));
  const weakIds = ['s4','s12','s19'], strongIds = ['s1','s10','s17'];
  const days = []; for (let k = 0; days.length < 10 && k < 20; k++) { const d = addDays(-k); if (isSchoolDay(d)) days.push(isoDate(d)); }
  for (const day of days) for (const st of db.students) {
    const r = rnd(); const weak = weakIds.includes(st.id);
    const status = r < (weak ? .22 : .05) ? 'absent' : r < (weak ? .32 : .11) ? 'late' : 'present';
    const here = status !== 'absent';
    db.daily.push({id:uid('d'), studentId:st.id, classId:st.classId, date:day, status,
      part:here ? (rnd() < .4 ? 1 : 0) + (strongIds.includes(st.id) ? 1 : 0) : 0,
      book:here ? rnd() > (weak ? .4 : .08) : null, notebook:here ? rnd() > (weak ? .45 : .1) : null,
      hw:here ? (rnd() > (weak ? .5 : .12) ? 'done' : 'missing') : null, activity:here ? rnd() > .3 : null, beh:'', aca:'', by:st.teacherId, at:Date.now() - 864e5});
  }
  db.daily.filter(d => d.studentId === 's4' && d.status === 'present').slice(0, 1).forEach(d => d.beh = 'كثير الحديث أثناء الشرح – تم التنبيه');
  db.daily.filter(d => d.studentId === 's12' && d.status !== 'absent').slice(0, 1).forEach(d => d.aca = 'يحتاج مراجعة توزيع الإلكترونات');
  db.classes.forEach((c, ci) => {
    [['اختبار قصير ١ – المادة وخواصها', -24, 10, 'quiz'], ['اختبار قصير ٢ – التركيب الذري', -9, 10, 'quiz'], ['واجب الوحدة الأولى', -12, 5, 'hw'], ['الاختبار التجريبي الأول', 5 + ci * 2, 20, 'exam']]
      .forEach(([title, off, max, cat], k) => { let d = addDays(off); while (!isSchoolDay(d)) d = addDays(off > 0 ? 1 : -1, d); db.exams.push({id:`e${c.id}_${k + 1}`, classId:c.id, title, date:isoDate(d), maxScore:max, category:cat}); });
  });
  for (const ex of db.exams) if (ex.date < today()) for (const st of db.students.filter(x => x.classId === ex.classId)) {
    const weak = weakIds.includes(st.id), strong = strongIds.includes(st.id);
    const p = strong ? .88 + rnd() * .12 : weak ? .35 + rnd() * .2 : .55 + rnd() * .4;
    db.grades.push({id:uid('g'), examId:ex.id, studentId:st.id, score:Math.round(p * ex.maxScore * 2) / 2, at:Date.now() - 864e5 * 3, by:st.teacherId});
  }
  db.classes.forEach((c, ci) => {
    const hw = {id:'h' + (ci + 1), classId:c.id, title:'ورقة عمل: الجدول الدوري', due:isoDate(addDays(2)), submissions:[]};
    db.students.filter(x => x.classId === c.id).forEach((st, j) => { if (j % 3 !== 2) hw.submissions.push({studentId:st.id, status:j % 4 === 0 ? 'graded' : 'submitted'}); });
    db.homework.push(hw);
  });
  db.notifications.push({id:uid('n'), to:'all', text:'مرحبًا بكم في منصة HABIB EDU 👋', at:Date.now() - 3600e3 * 30, by:T});
  db.notifications.push({id:uid('n'), to:'c1', text:'تذكير: الاختبار التجريبي الأول قريبًا – راجعوا الوحدة الأولى.', at:Date.now() - 3600e3 * 5, by:T});
  db.users.push({id:'u_s1', role:'student', username:'student1', name:db.students[0].name, studentId:'s1', ownerId:T, pass:await hashPass('student1', '1234')});
  db.users.push({id:'u_s4', role:'student', username:'student2', name:db.students[3].name, studentId:'s4', ownerId:T, pass:await hashPass('student2', '1234')});
  seedPhase4(db, T);
  if (typeof seedSocial === 'function') seedSocial(db, T);
  if (typeof seedCourses === 'function') seedCourses(db, T);
  if (typeof seedSchools === 'function') await seedSchools(db, T, T2);
  if (typeof seedExams === 'function') seedExams(db);
  if (typeof seedLabs === 'function') seedLabs(db);
  db.activity.unshift({at:Date.now(), text:'تم إنشاء البيانات التجريبية للمنصة', by:'u_admin'});
  return db;
}

/* ---------- DB ---------- */
let DB = null;
const save = () => (typeof Cloud !== 'undefined' && Cloud.on) ? Cloud.schedule() : store.set(APP.key, JSON.stringify(DB));
function log(text, by) { DB.activity.unshift({at:Date.now(), text, by:by || (currentUser() || {}).id}); DB.activity = DB.activity.slice(0, 300); }
/* سجل زمني لكل تعديل: من، متى، ماذا، القيمة القديمة والجديدة */
function audit(entity, entityId, field, oldV, newV, label) {
  const u = currentUser();
  DB.audit.unshift({id:uid('a'), at:Date.now(), by:u ? u.id : null, byName:u ? u.name : '', teacherId:u && u.role === 'teacher' ? u.id : null, entity, entityId, field, old:oldV ?? null, new:newV ?? null, label});
  if (DB.audit.length > 5000) DB.audit.length = 5000;
}
async function loadDB() {
  if (typeof Cloud !== 'undefined' && Cloud.init()) { try { await Cloud.pull(); } catch (e) { DB = emptyDB(); toast('تعذّر الاتصال بقاعدة البيانات: ' + Cloud.err(e)); } return; }
  try { DB = JSON.parse(store.get(APP.key) || 'null'); } catch { DB = null; }
  if (!DB || DB.meta?.schema !== APP.schema || !DB.users?.length) { DB = await seed(); save(); }
  DB.settings = Object.assign(DEFAULT_SETTINGS(), DB.settings || {});
  for (const k of ['files','assignments','submissions','questions','tests','posts','comments','likes','messages','meetings']) DB[k] ||= [];
}

/* ---------- Session ---------- */
function session() { try { return JSON.parse(store.get(APP.sessKey) || 'null'); } catch { return null; } }
function currentUser() { if (typeof Cloud !== 'undefined' && Cloud.on) return DB && Cloud.uid ? DB.users.find(u => u.id === Cloud.uid) || null : null; const s = session(); return s && DB ? DB.users.find(u => u.id === s.userId) || null : null; }
async function logout() { if (typeof Cloud !== 'undefined' && Cloud.on) await Cloud.signOut(); store.del(APP.sessKey); location.hash = ''; route(); }

/* ---------- Scoped data access ---------- */
const Data = {
  classes(user) { return user.role === 'admin' ? DB.classes : DB.classes.filter(c => c.teacherId === user.id); },
  students(user) { return user.role === 'admin' ? DB.students : DB.students.filter(s => s.teacherId === user.id); },
  student(user, id) { return Data.students(user).find(s => s.id === id) || null; },
  cls(user, id) { return Data.classes(user).find(c => c.id === id) || null; },
  scheme(cls) { return DB.schemes.find(s => s.id === cls?.schemeId) || DB.schemes.find(s => s.teacherId === cls?.teacherId) || defaultScheme(null); },
  /* النسبة الموزونة حسب نظام درجات الفصل */
  studentPct(sid) {
    const st = DB.students.find(s => s.id === sid); if (!st) return null;
    const cls = DB.classes.find(c => c.id === st.classId); const sch = Data.scheme(cls);
    const exams = DB.exams.filter(e => e.classId === st.classId);
    let wSum = 0, tot = 0;
    for (const it of sch.items) {
      const ps = exams.filter(e => e.category === it.key).map(e => { const g = DB.grades.find(x => x.examId === e.id && x.studentId === sid); return g && g.score != null ? g.score / e.maxScore * 100 : null; }).filter(v => v != null);
      if (ps.length && it.weight > 0) { wSum += +it.weight; tot += avg(ps) * it.weight; }
    }
    return wSum ? tot / wSum : null;
  },
  examPct(sid) {
    return DB.grades.filter(g => g.studentId === sid).map(g => { const e = DB.exams.find(x => x.id === g.examId); return e ? {e, p:g.score / e.maxScore * 100, g} : null; }).filter(Boolean).sort((a, b) => a.e.date.localeCompare(b.e.date));
  },
  /* واجهة الطالب: بياناته هو فقط */
  studentScope(user) {
    if (!user || user.role !== 'student') throw new Error('forbidden');
    const st = DB.students.find(s => s.id === user.studentId); if (!st) return null;
    const cls = DB.classes.find(c => c.id === st.classId);
    return {st, cls, exams:DB.exams.filter(e => e.classId === st.classId), grades:DB.grades.filter(g => g.studentId === st.id),
      att:DB.daily.filter(a => a.studentId === st.id), hw:(DB.assignments || []).filter(a => a.classId === st.classId).map(a => { const s = (DB.submissions || []).find(x => x.assignmentId === a.id && x.studentId === st.id); return {id:a.id, title:a.title, due:a.due, mine:s ? {status:s.score != null ? 'graded' : 'submitted'} : null}; }),
      notes:DB.notifications.filter(n => n.to === 'all' && n.by === st.teacherId || n.to === st.classId || n.to === st.id), pct:Data.studentPct(st.id), scheme:Data.scheme(cls)};
  },
};
const level = p => p == null ? '—' : p >= 90 ? 'ممتاز' : p >= 75 ? 'جيد جدًا' : p >= 60 ? 'جيد' : p >= 50 ? 'مقبول' : 'يحتاج دعمًا إضافيًا';

/* ---------- Router ---------- */
const PAGES = {};   // name → {roles, render(user, arg)}
const HOME = {admin:'admin', teacher:'teacher', student:'student'};
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function route() {
  const raw = location.hash.slice(1); const [name, ...rest] = raw.split('-'); const arg = rest.join('-');
  const user = currentUser(); const page = PAGES[name];
  if (page && page.roles) {
    if (!user) return go('login');
    if (!page.roles.includes(user.role)) return go(HOME[user.role]);
  }
  if ((name === 'login' || name === 'register') && user) return go(HOME[user.role]);
  window.scrollTo(0, 0);
  (page || PAGES.landing).render(user, arg);
  try { const on = document.querySelector('.nav a.on'); const bar = on && on.parentElement; if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft += on.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - on.clientWidth) / 2; } catch (e) {}   // أظهر القائمة الحالية في شريط الجوال
}
window.addEventListener('hashchange', () => { document.querySelectorAll('body > .modal').forEach(m => m.remove()); route(); });   // أغلق أي نافذة مفتوحة عند الانتقال لصفحة أخرى

/* ---------- Shell ---------- */
function brand() { return `<div class="brand">${I.logo}<div class="bt"><b>HABIB <span>EDU</span></b><small>حبيب إديو</small></div></div>`; }
const NAV = {
  teacher:[['teacher','الرئيسية',I.home],['classes','الفصول',I.class],['students','الطلاب',I.users],['followup','المتابعة اليومية',I.list],['grades','الدرجات',I.grade],['assign','الواجبات',I.hw],['library','المكتبة',I.file],['bank','بنك الأسئلة',I.exam],['tests','الاختبارات',I.flag],['log','سجل التعديلات',I.hist]],
  admin:[['admin','الإدارة',I.shield],['subs','الاشتراكات',I.card],['teacher','لوحة المعلم',I.home],['classes','الفصول',I.class],['students','الطلاب',I.users],['followup','المتابعة',I.list],['grades','الدرجات',I.grade],['assign','الواجبات',I.hw],['library','المكتبة',I.file],['bank','الأسئلة',I.exam],['tests','الاختبارات',I.flag],['log','السجل',I.hist]],
  student:[['student','الرئيسية',I.home],['shw','واجباتي',I.hw],['sfiles','ملفات المادة',I.file]],
};
function shell(user, active, inner) {
  const roleLabel = {admin:'المدير الرئيسي', teacher:'معلم', student:'طالب'}[user.role];
  const nav = NAV[user.role];
  const st = subStatus(user);
  let banner = '';
  if (user.role === 'teacher' && !st.owner) {
    if (!st.active) banner = `<div class="banner red"><span><b>${esc(st.reason)}</b> – يمكنك عرض بياناتك فقط حتى التجديد.</span><span>${esc(DB.settings.paymentInfo)}</span></div>`;
    else if (st.left <= 5) banner = `<div class="banner gold"><span>باقتك «${esc(planOf(user).name)}» تنتهي خلال ${nn(st.left,'يوم')} (${fmtDateY(st.until)}).</span><span>${esc(DB.settings.paymentInfo)}</span></div>`;
  }
  return `<header class="appbar">${brand()}<div class="who">${typeof Cloud !== 'undefined' && Cloud.on ? '<span id="cloudBadge" class="tag c-teal">☁︎ محفوظ في السحابة</span>' : ''}<div class="avatar">${esc(initials(user.name))}</div><div class="nm">${esc(user.name)}<small>${roleLabel}</small></div><button class="btn btn-ghost btn-sm" onclick="logout()" title="تسجيل الخروج">${I.out}<span>خروج</span></button></div></header>
  ${nav.length ? `<nav class="nav"><div class="in">${nav.map(([h, t, ic]) => `<a href="#${h}" class="${h === active ? 'on' : ''}">${ic}${t}</a>`).join('')}</div></nav>` : ''}
  <main class="wrap">${banner}${inner}<p class="copyright">© <b>HABIB EDU</b> v${APP.version} – جميع الحقوق محفوظة لـ <b>Mr. Habib Ouda – حبيب عودة</b></p></main>`;
}
function statCard(icon, cls, val, label) { return `<div class="card stat"><div class="si ${cls}">${icon}</div><div><b>${val}</b><span>${label}</span></div></div>`; }
function classOptions(user, sel, withAll) { return (withAll ? `<option value="">كل الفصول</option>` : '') + Data.classes(user).map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(c.section)} · ${esc(c.subject)}</option>`).join(''); }
function printPage() { try { window.print(); } catch { toast('الطباعة غير متاحة في هذه المعاينة – افتح المنصة من رابطها المستضاف.'); } }
function downloadFile(name, text, type) {
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  catch { toast('التنزيل غير متاح هنا.'); }
}
const UI = {sel:{}};   // يتذكر الفصل المختار بين الصفحات

try { console.info('%cHABIB EDU%c © Mr. Habib Ouda – حبيب عودة. جميع الحقوق محفوظة. يُمنع نسخ الكود أو إعادة استخدامه دون إذن.', 'font-weight:bold;color:#0B1F4B;font-size:14px', 'color:#555'); } catch {}
