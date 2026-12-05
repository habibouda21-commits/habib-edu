
;/* ==== core.js ==== */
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

;/* ==== cloud.js ==== */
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

;/* ==== public.js ==== */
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

;/* ==== teacher.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
const STAT = {present:['حاضر','c-teal'], absent:['غائب','c-red'], late:['متأخر','c-amber']};
const pickClass = (user, wanted) => { const cs = Data.classes(user); return cs.find(c => c.id === wanted) || cs.find(c => c.id === UI.sel.cls) || cs[0] || null; };

/* =================== Dashboard =================== */
PAGES.teacher = {roles:['teacher','admin'], render(user) {
  const classes = Data.classes(user), cIds = new Set(classes.map(c => c.id));
  const students = Data.students(user), sIds = new Set(students.map(s => s.id));
  const att = DB.daily.filter(a => sIds.has(a.studentId));
  let day = today(), isToday = true;
  if (!att.some(a => a.date === day)) { const ds = [...new Set(att.map(a => a.date))].sort(); day = ds[ds.length - 1] || today(); isToday = false; }
  const cnt = st => att.filter(a => a.date === day && a.status === st).length;
  const upcoming = DB.exams.filter(e => cIds.has(e.classId) && e.date >= today()).sort((a, b) => a.date.localeCompare(b.date));
  const toGrade = (DB.submissions || []).filter(s => s.score == null && DB.assignments.some(a => a.id === s.assignmentId && cIds.has(a.classId))).length;
  const follow = followList(students, att);
  const clsAvg = classes.map(c => ({c, v:avg(students.filter(s => s.classId === c.id).map(s => Data.studentPct(s.id)).filter(v => v != null))}));
  const cName = id => (DB.classes.find(x => x.id === id) || {}).section || '';
  const acts = DB.activity.filter(a => user.role === 'admin' || a.by === user.id).slice(0, 6);
  const quick = [[I.addUser,'إضافة طالب','students','add'],[I.check,'تسجيل حضور','followup'],[I.grade,'رصد درجات','grades'],[I.exam,'إنشاء اختبار','grades','exam'],[I.file,'إضافة ملف','library'],[I.note,'تسجيل ملاحظة','followup']];
  const inner = `
  <div class="page-h"><div><h1>${new Date().getHours() < 12 ? 'صباح الخير' : 'مساء الخير'}، ${esc(user.name)} 👋</h1><p>${fmtDate(today())} · ${classes.length} فصول · ${nn(students.length,'طالب')}</p></div></div>
  <div class="grid g4">
    ${statCard(I.users,'c-navy',students.length,'إجمالي الطلاب')}${statCard(I.class,'c-gold',classes.length,'عدد الفصول')}
    ${statCard(I.check,'c-teal',cnt('present'),'حاضرون ' + (isToday ? 'اليوم' : ''))}${statCard(I.x,'c-red',cnt('absent'),'غائبون ' + (isToday ? 'اليوم' : ''))}
    ${statCard(I.clock,'c-amber',cnt('late'),'متأخرون ' + (isToday ? 'اليوم' : ''))}${statCard(I.exam,'c-navy',upcoming.length,'اختبارات قادمة')}
    ${statCard(I.hw,'c-gold',toGrade,'واجبات للتصحيح')}${statCard(I.flag,'c-red',follow.length,'طلاب يحتاجون متابعة')}
  </div>
  ${!isToday && att.length ? `<div class="note" style="margin-top:14px">لم يُسجَّل حضور اليوم بعد – الأرقام من آخر يوم مسجَّل (${fmtDate(day)}). <a href="#followup">سجّل حضور اليوم</a></div>` : ''}
  ${!classes.length ? `<div class="note" style="margin-top:14px">ابدأ بإنشاء أول فصل من صفحة <a href="#classes">الفصول</a>، ثم أضف طلابك أو استوردهم من Excel.</div>` : ''}
  <div class="quick">${quick.map(([ic, t, to, x], i) => `<button class="qa" data-i="${i}">${ic}${t}</button>`).join('')}</div>
  <div class="grid g2">
    <div class="card"><h3>متوسط كل فصل <span class="c">موزون حسب نظام الدرجات</span></h3>
      ${clsAvg.length ? `<div class="bars">${clsAvg.map(({c, v}) => `<div class="bar-row"><span>${esc(c.section)} · ${esc(c.subject)}</span><div class="bar"><i style="width:${v == null ? 0 : Math.round(v)}%"></i></div><b>${pct(v)}</b></div>`).join('')}</div>` : '<p class="empty">لا توجد فصول بعد.</p>'}</div>
    <div class="card"><h3>الاختبارات القادمة <span class="c">${upcoming.length}</span></h3>
      ${upcoming.length ? `<ul class="list">${upcoming.slice(0, 6).map(e => `<li><div>${esc(e.title)}<div class="meta">${esc(cName(e.classId))} · من ${e.maxScore}</div></div><span class="tag c-navy">${fmtDate(e.date)}</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد اختبارات قادمة.</p>'}</div>
    <div class="card"><h3>طلاب يحتاجون متابعة <span class="c">بناءً على البيانات المسجّلة</span></h3>
      ${follow.length ? `<ul class="list">${follow.map(({s, reasons}) => `<li><div><a class="lnk" href="#profile-${s.id}">${esc(s.name)}</a><div class="meta">${esc(cName(s.classId))} · رقم ${esc(s.schoolNo)}</div></div><span class="tag c-amber">${esc(reasons.join(' · '))}</span></li>`).join('')}</ul>` : '<p class="empty">لا يوجد طلاب يحتاجون متابعة حاليًا 🎉</p>'}</div>
    <div class="card"><h3>آخر الأنشطة</h3>${acts.length ? `<ul class="list">${acts.map(a => `<li><span>${esc(a.text)}</span><span class="meta">${fmtTime(a.at)}</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد أنشطة.</p>'}</div>
  </div>`;
  $('#app').innerHTML = shell(user, 'teacher', inner);
  $$('.qa').forEach(b => b.onclick = () => { const [, t, to, x] = quick[b.dataset.i]; if (!to) return toast(`«${t}» ضمن المرحلة الرابعة (المكتبة).`); UI.pending = x || null; go(to); });
}};
function followList(students, att) {
  return students.map(s => {
    const p = Data.studentPct(s.id), mine = att.filter(x => x.studentId === s.id);
    const abs = mine.filter(x => x.status === 'absent').length, miss = mine.filter(x => x.hw === 'missing').length;
    const r = []; if (p != null && p < 60) r.push('المتوسط ' + pct(p)); if (abs >= 2) r.push(abs + ' أيام غياب'); if (miss >= 3) r.push(miss + ' واجبات ناقصة');
    return {s, reasons:r};
  }).filter(x => x.reasons.length);
}

/* =================== Classes =================== */
PAGES.classes = {roles:['teacher','admin'], render(user) {
  const classes = Data.classes(user); const p = planOf(user);
  const inner = `
  <div class="page-h"><div><h1>الفصول الدراسية</h1><p>${classes.length} فصول${p.maxClasses !== Infinity && user.role === 'teacher' ? ` · باقتك تسمح بـ ${p.maxClasses}` : ''}</p></div>
    <div class="cta"><button class="btn btn-line" id="bsch">أنظمة الدرجات</button><button class="btn btn-teal" id="badd">+ فصل جديد</button></div></div>
  ${classes.length ? `<div class="grid g3">${classes.map(c => {
    const st = DB.students.filter(s => s.classId === c.id); const v = avg(st.map(s => Data.studentPct(s.id)).filter(x => x != null));
    return `<div class="ccard"><div class="top"><div><h4>${esc(c.section)}</h4><div class="meta">${esc(c.grade)} · ${esc(c.subject)}</div><div class="meta">${esc(c.term)} · ${esc(c.year)}</div></div><span class="tag c-teal">${pct(v)}</span></div>
      <div class="meta">${nn(st.length,'طالب')} · نظام: ${esc(Data.scheme(c).name)}</div>
      <div class="acts"><a class="btn btn-line btn-sm" href="#followup" data-c="${c.id}">المتابعة</a><a class="btn btn-line btn-sm" href="#grades" data-c="${c.id}">الدرجات</a><a class="btn btn-line btn-sm" href="#students" data-c="${c.id}">الطلاب</a><button class="btn btn-line btn-sm" data-edit="${c.id}">تعديل</button><button class="btn btn-red btn-sm" data-del="${c.id}">حذف</button></div></div>`; }).join('')}</div>`
    : '<div class="card empty">لا توجد فصول بعد. اضغط «فصل جديد» للبدء.</div>'}`;
  $('#app').innerHTML = shell(user, 'classes', inner);
  $$('[data-c]').forEach(a => a.addEventListener('click', () => { UI.sel.cls = a.dataset.c; }));
  $('#badd').onclick = () => editClass(user, null);
  $('#bsch').onclick = () => editSchemes(user);
  $$('[data-edit]').forEach(b => b.onclick = () => editClass(user, Data.cls(user, b.dataset.edit)));
  $$('[data-del]').forEach(b => b.onclick = async () => {
    const c = Data.cls(user, b.dataset.del); if (!c || !guardWrite(user)) return;
    if (DB.students.some(s => s.classId === c.id)) return toast('انقل طلاب الفصل أو احذفهم أولًا، ثم احذف الفصل.');
    if (!await confirmAction(`حذف فصل «${c.section}» وكل اختباراته ودرجاته وسجلات متابعته؟`)) return;
    const ex = new Set(DB.exams.filter(e => e.classId === c.id).map(e => e.id));
    DB.grades = DB.grades.filter(g => !ex.has(g.examId)); DB.exams = DB.exams.filter(e => e.classId !== c.id);
    DB.daily = DB.daily.filter(d => d.classId !== c.id); DB.classes = DB.classes.filter(x => x.id !== c.id);
    audit('class', c.id, 'delete', c.section, null, `حذف فصل ${c.section}`); log(`حذف فصل ${c.section}`); save(); route();
  });
}};
async function editClass(user, c) {
  if (!guardWrite(user)) return; if (!c && user.role === 'teacher' && !checkLimit(user, 'classes')) return;
  const owner = c ? c.teacherId : (user.role === 'admin' ? (DB.users.find(u => u.username === 'teacher') || user).id : user.id);
  const schemes = DB.schemes.filter(s => s.teacherId === owner);
  const v = await formDialog(c ? 'تعديل الفصل' : 'فصل جديد', [
    {k:'grade', label:'الصف', value:c?.grade || 'الصف العاشر', required:true},
    {k:'section', label:'اسم/رقم الفصل', value:c?.section || '', required:true, attrs:'placeholder="مثال: 10/1"'},
    {k:'subject', label:'المادة', value:c?.subject || 'كيمياء', required:true},
    {k:'term', label:'الفصل الدراسي', type:'select', value:c?.term || 'الفصل الدراسي الأول', options:[['الفصل الدراسي الأول','الفصل الدراسي الأول'],['الفصل الدراسي الثاني','الفصل الدراسي الثاني']]},
    {k:'year', label:'العام الدراسي', value:c?.year || '2026/2027', required:true},
    {k:'schemeId', label:'نظام الدرجات', type:'select', value:c?.schemeId, options:schemes.map(s => [s.id, s.name])},
  ]);
  if (!v) return;
  if (c) { Object.assign(c, v); audit('class', c.id, 'edit', null, v.section, `تعديل فصل ${v.section}`); log(`تعديل فصل ${v.section}`); }
  else { if (!schemes.length) { const s = defaultScheme(owner); DB.schemes.push(s); v.schemeId = s.id; } DB.classes.push({id:uid('c'), teacherId:owner, ...v}); log(`إنشاء فصل ${v.section}`); }
  save(); toast('تم الحفظ ✔'); route();
}
/* محرر أنظمة الدرجات: بنود وأوزان لكل مادة */
function editSchemes(user) {
  const owner = user.role === 'admin' ? (DB.users.find(u => u.username === 'teacher') || user).id : user.id;
  const list = DB.schemes.filter(s => s.teacherId === owner);
  let cur = JSON.parse(JSON.stringify(list[0] || defaultScheme(owner)));
  const o = document.createElement('div'); o.className = 'modal'; document.body.appendChild(o);
  const draw = () => {
    const total = cur.items.reduce((n, i) => n + (+i.weight || 0), 0);
    o.innerHTML = `<div class="mbox wide"><h3>أنظمة الدرجات</h3>
      <label class="fl">النظام</label><select class="inp" id="ssel">${list.map(s => `<option value="${s.id}" ${s.id === cur.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}<option value="__new" ${list.some(s => s.id === cur.id) ? '' : 'selected'}>+ نظام جديد…</option></select>
      <label class="fl">اسم النظام</label><input class="inp" id="sname" value="${esc(cur.name)}">
      <label class="fl">البنود والأوزان (المجموع ${total}٪)</label>
      ${cur.items.map((it, i) => `<div class="toolbar" style="margin-bottom:6px"><input class="inp" data-n="${i}" value="${esc(it.name)}"><input class="inp" style="flex:0 0 80px" type="number" min="0" max="100" data-w="${i}" value="${it.weight}"><button class="btn btn-red btn-sm" data-rm="${i}">×</button></div>`).join('')}
      <button class="btn btn-line btn-sm" id="sadd">+ بند</button>
      <p class="empty">النسبة النهائية للطالب = متوسط كل بند × وزنه. البنود التي لا توجد بها درجات تُستبعد ويُعاد توزيع الأوزان.</p>
      <div id="serr" class="err hidden"></div>
      <div class="cta" style="margin-top:12px"><button class="btn btn-teal" id="ssave">حفظ</button><button class="btn btn-line" id="sclose">إغلاق</button></div></div>`;
    o.querySelector('#ssel').onchange = e => { cur = e.target.value === '__new' ? {...defaultScheme(owner), name:'نظام جديد'} : JSON.parse(JSON.stringify(list.find(s => s.id === e.target.value))); draw(); };
    const sync = () => { cur.name = o.querySelector('#sname').value; o.querySelectorAll('[data-n]').forEach(x => cur.items[x.dataset.n].name = x.value); o.querySelectorAll('[data-w]').forEach(x => cur.items[x.dataset.w].weight = +x.value || 0); };
    o.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { sync(); const it = cur.items[b.dataset.rm]; if (DB.exams.some(e => e.category === it.key && DB.classes.find(c => c.id === e.classId && c.schemeId === cur.id))) return toast('يوجد تقييمات على هذا البند؛ لا يمكن حذفه.'); cur.items.splice(b.dataset.rm, 1); draw(); });
    o.querySelector('#sadd').onclick = () => { sync(); cur.items.push({key:uid('k'), name:'بند جديد', weight:10}); draw(); };
    o.querySelector('#sclose').onclick = () => { o.remove(); route(); };
    o.querySelector('#ssave').onclick = () => {
      sync(); if (!guardWrite(user)) return;
      const t = cur.items.reduce((n, i) => n + i.weight, 0), err = o.querySelector('#serr');
      if (!cur.items.length || t !== 100) { err.textContent = 'مجموع الأوزان يجب أن يساوي 100٪ (الآن ' + t + '٪).'; err.classList.remove('hidden'); return; }
      const i = DB.schemes.findIndex(s => s.id === cur.id); if (i >= 0) DB.schemes[i] = cur; else { DB.schemes.push(cur); list.push(cur); }
      audit('scheme', cur.id, 'edit', null, cur.items.map(x => x.name + ' ' + x.weight + '%').join('، '), `تعديل نظام الدرجات «${cur.name}»`); save(); toast('تم حفظ نظام الدرجات ✔'); draw();
    };
  };
  draw();
}

/* =================== Students =================== */
PAGES.students = {roles:['teacher','admin'], render(user) {
  const cls = UI.sel.studentsCls ?? UI.sel.cls ?? ''; const q = UI.sel.q || '';
  const all = Data.students(user);
  const list = all.filter(s => (!cls || s.classId === cls) && (!q || s.name.includes(q) || s.schoolNo.includes(q))).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  const cName = id => (DB.classes.find(x => x.id === id) || {}).section || '—';
  const absN = id => DB.daily.filter(d => d.studentId === id && d.status === 'absent').length;
  const inner = `
  <div class="page-h"><div><h1>الطلاب</h1><p>${nn(all.length,'طالب')}${planOf(user).maxStudents !== Infinity && user.role === 'teacher' ? ` · باقتك تسمح بـ ${planOf(user).maxStudents}` : ''}</p></div>
    <div class="cta"><button class="btn btn-line" id="bexp">تصدير CSV</button><button class="btn btn-line" id="bimp">استيراد Excel / CSV</button><button class="btn btn-teal" id="badd">+ طالب</button></div></div>
  <div class="toolbar"><input class="inp" id="q" placeholder="ابحث بالاسم أو الرقم المدرسي" value="${esc(q)}"><select class="inp" id="fc">${classOptions(user, cls, true)}</select></div>
  <div class="card"><div class="tbl"><table class="t"><thead><tr><th>الاسم</th><th>الرقم</th><th>الفصل</th><th class="c">النسبة</th><th class="c">غياب</th><th></th></tr></thead><tbody>
  ${list.map(s => `<tr><td><a class="lnk" href="#profile-${s.id}">${esc(s.name)}</a></td><td>${esc(s.schoolNo)}</td><td>${esc(cName(s.classId))}</td><td class="c">${pct(Data.studentPct(s.id))}</td><td class="c">${absN(s.id)}</td>
    <td style="white-space:nowrap"><button class="btn btn-line btn-sm" data-edit="${s.id}">تعديل</button> <button class="btn btn-line btn-sm" data-move="${s.id}">نقل</button> <button class="btn btn-red btn-sm" data-del="${s.id}">حذف</button></td></tr>`).join('')}
  </tbody></table></div>${list.length ? '' : '<p class="empty">لا يوجد طلاب مطابقون.</p>'}</div>`;
  $('#app').innerHTML = shell(user, 'students', inner);
  $('#q').oninput = e => { UI.sel.q = e.target.value; clearTimeout(UI.qt); UI.qt = setTimeout(() => { route(); const i = $('#q'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 250); };
  $('#fc').onchange = e => { UI.sel.studentsCls = e.target.value; route(); };
  $('#badd').onclick = () => editStudent(user, null);
  $('#bimp').onclick = () => importStudents(user);
  $('#bexp').onclick = () => { const rows = [['الاسم','الرقم المدرسي','الفصل','النسبة']].concat(list.map(s => [s.name, s.schoolNo, cName(s.classId), Math.round(Data.studentPct(s.id) ?? 0)])); downloadFile(`students-${today()}.csv`, '﻿' + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv'); };
  $$('[data-edit]').forEach(b => b.onclick = () => editStudent(user, Data.student(user, b.dataset.edit)));
  $$('[data-move]').forEach(b => b.onclick = () => moveStudent(user, Data.student(user, b.dataset.move)));
  $$('[data-del]').forEach(b => b.onclick = () => deleteStudent(user, Data.student(user, b.dataset.del)));
  if (UI.pending === 'add') { UI.pending = null; editStudent(user, null); }
}};
async function editStudent(user, s) {
  if (!guardWrite(user)) return;
  const classes = Data.classes(user); if (!classes.length) return toast('أنشئ فصلًا أولًا من صفحة الفصول.');
  if (!s && user.role === 'teacher' && !checkLimit(user, 'students')) return;
  const v = await formDialog(s ? 'تعديل بيانات الطالب' : 'إضافة طالب', [
    {k:'name', label:'الاسم الكامل', value:s?.name, required:true},
    {k:'schoolNo', label:'الرقم المدرسي', value:s?.schoolNo, required:true, attrs:'dir="ltr"'},
    {k:'classId', label:'الفصل', type:'select', value:s?.classId || UI.sel.studentsCls || UI.sel.cls, options:classes.map(c => [c.id, c.section + ' · ' + c.subject])},
    {k:'phone', label:'هاتف ولي الأمر (اختياري)', value:s?.phone, attrs:'dir="ltr" inputmode="tel"'},
  ], 'حفظ', v => DB.students.some(x => x.id !== s?.id && x.teacherId === (s?.teacherId || DB.classes.find(c => c.id === v.classId).teacherId) && x.schoolNo === v.schoolNo) ? 'هذا الرقم المدرسي مسجّل لطالب آخر.' : null);
  if (!v) return;
  if (s) { for (const k of ['name','schoolNo','classId','phone']) if (s[k] !== v[k]) audit('student', s.id, k, s[k], v[k], `تعديل بيانات ${v.name}`); Object.assign(s, v); log(`تعديل بيانات الطالب ${v.name}`); }
  else { const teacherId = DB.classes.find(c => c.id === v.classId).teacherId; const n = {id:uid('s'), teacherId, note:'', ...v}; DB.students.push(n); audit('student', n.id, 'create', null, v.name, `إضافة طالب ${v.name}`); log(`إضافة طالب ${v.name}`); }
  save(); toast('تم الحفظ ✔'); route();
}
async function moveStudent(user, s) {
  if (!s || !guardWrite(user)) return;
  const v = await formDialog(`نقل ${s.name}`, [{k:'classId', label:'إلى الفصل', type:'select', value:s.classId, options:DB.classes.filter(c => c.teacherId === s.teacherId).map(c => [c.id, c.section + ' · ' + c.subject])}], 'نقل');
  if (!v || v.classId === s.classId) return;
  const from = DB.classes.find(c => c.id === s.classId)?.section, to = DB.classes.find(c => c.id === v.classId)?.section;
  audit('student', s.id, 'classId', from, to, `نقل ${s.name}`); s.classId = v.classId; log(`نقل ${s.name} من ${from} إلى ${to}`); save(); toast('تم النقل ✔'); route();
}
async function deleteStudent(user, s) {
  if (!s || !guardWrite(user)) return;
  if (!await confirmAction(`حذف الطالب «${s.name}» وكل درجاته وسجلات متابعته وحسابه؟ لا يمكن التراجع.`)) return;
  DB.grades = DB.grades.filter(g => g.studentId !== s.id); DB.daily = DB.daily.filter(d => d.studentId !== s.id);
  DB.users = DB.users.filter(u => u.studentId !== s.id); DB.students = DB.students.filter(x => x.id !== s.id);
  audit('student', s.id, 'delete', s.name, null, `حذف طالب ${s.name}`); log(`حذف الطالب ${s.name}`); save(); toast('تم الحذف'); go('students');
}

/* ---------- Import from Excel / CSV ---------- */
function parseCSV(text) {
  text = text.replace(/^﻿/, ''); const first = text.split(/\r?\n/)[0] || '';
  const d = [',', ';', '\t'].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) { const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true; else if (ch === d) { row.push(f); f = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += ch; }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim()));
}
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
/* قارئ xlsx مدمج بدون مكتبات (يعمل بدون إنترنت) */
async function readXlsx(buf) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf); let eocd = -1;
  for (let i = u8.length - 22; i >= 0; i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('not zip');
  const files = {}; let p = dv.getUint32(eocd + 16, true); const n = dv.getUint16(eocd + 10, true);
  for (let k = 0; k < n; k++) {
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl)); files[name] = {method, csize, off}; p += 46 + nl + el + cl;
  }
  const read = async name => { const f = files[name]; if (!f) return null;
    const start = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true), data = u8.subarray(start, start + f.csize);
    if (f.method === 0) return new TextDecoder().decode(data);
    const st = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')); return await new Response(st).text(); };
  const xml = t => new DOMParser().parseFromString(t, 'application/xml');
  const ss = []; const sst = await read('xl/sharedStrings.xml');
  if (sst) for (const si of xml(sst).getElementsByTagName('si')) ss.push([...si.getElementsByTagName('t')].map(t => t.textContent).join(''));
  const sheetName = Object.keys(files).filter(f => /^xl\/worksheets\/sheet\d+\.xml$/.test(f)).sort()[0];
  const doc = xml(await read(sheetName)); const rows = [];
  const col = ref => { let c = 0; for (const ch of ref.replace(/\d+/g, '')) c = c * 26 + ch.charCodeAt(0) - 64; return c - 1; };
  for (const r of doc.getElementsByTagName('row')) { const row = [];
    for (const c of r.getElementsByTagName('c')) { const t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0]?.textContent ?? '';
      row[col(c.getAttribute('r') || 'A1')] = t === 's' ? ss[+v] : t === 'inlineStr' ? [...c.getElementsByTagName('t')].map(x => x.textContent).join('') : v; }
    rows.push([...row].map(x => x ?? '')); }
  return rows.filter(r => r.some(c => String(c).trim()));
}
async function readRows(file) {
  if (/\.csv$|\.txt$/i.test(file.name)) return parseCSV(await file.text());
  if (/\.xlsx$/i.test(file.name)) { try { return await readXlsx(await file.arrayBuffer()); } catch (e) { /* fall back to SheetJS */ } }
  if (!window.XLSX) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
  const wb = XLSX.read(await file.arrayBuffer(), {type:'array'});
  return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header:1, raw:false, defval:''}).filter(r => r.some(c => String(c).trim()));
}
function mapRows(rows) {
  const h = (rows[0] || []).map(x => String(x).trim());
  let ni = h.findIndex(x => /اسم|name/i.test(x)), di = h.findIndex(x => /رقم|مدني|number|no\b|id/i.test(x)), start = 1;
  if (ni < 0) { start = 0; ni = 0; di = 1; const r0 = rows[0] || []; if (/^\d+$/.test(String(r0[0]).trim()) && r0.length > 1) { ni = 1; di = 0; } }
  return rows.slice(start).map(r => ({name:String(r[ni] ?? '').trim().replace(/\s+/g, ' '), schoolNo:String(r[di] ?? '').trim()})).filter(x => x.name);
}
function importStudents(user) {
  if (!guardWrite(user)) return; const classes = Data.classes(user); if (!classes.length) return toast('أنشئ فصلًا أولًا.');
  const o = document.createElement('div'); o.className = 'modal'; document.body.appendChild(o);
  o.innerHTML = `<div class="mbox wide"><h3>استيراد الطلاب من Excel أو CSV</h3>
    <p class="empty">الملف يحتوي عمود «الاسم» وعمود «الرقم المدرسي» (الصف الأول عناوين). بدون عناوين: العمود الأول الاسم والثاني الرقم.</p>
    <label class="fl">إلى الفصل</label><select class="inp" id="ic">${classOptions(user, UI.sel.studentsCls || UI.sel.cls)}</select>
    <label class="fl">الملف</label><div class="drop"><input type="file" id="if" accept=".csv,.xlsx,.xls,.txt" class="inp"></div>
    <div id="ipv"></div><div id="ierr" class="err hidden"></div>
    <div class="cta" style="margin-top:12px"><button class="btn btn-teal" id="iok" disabled>استيراد</button><button class="btn btn-line" id="ix">إلغاء</button></div></div>`;
  let items = [];
  o.querySelector('#ix').onclick = () => o.remove();
  o.querySelector('#if').onchange = async e => {
    const f = e.target.files[0], err = o.querySelector('#ierr'); err.classList.add('hidden'); if (!f) return;
    try { items = mapRows(await readRows(f)); } catch { err.textContent = 'تعذّرت قراءة الملف. جرّب حفظه بصيغة CSV (UTF-8).'; err.classList.remove('hidden'); return; }
    const owner = DB.classes.find(c => c.id === o.querySelector('#ic').value).teacherId;
    const nos = new Set(DB.students.filter(s => s.teacherId === owner).map(s => s.schoolNo));
    items.forEach(it => it.dup = !!it.schoolNo && nos.has(it.schoolNo));
    const ok = items.filter(i => !i.dup);
    o.querySelector('#ipv').innerHTML = `<p style="margin:10px 0"><b>${ok.length}</b> طالب جاهز للاستيراد${items.length - ok.length ? ` · <span style="color:var(--red)">${items.length - ok.length} مكرر سيتم تجاهله</span>` : ''}</p>
      <div class="tbl" style="max-height:220px;overflow:auto"><table class="t"><tr><th>الاسم</th><th>الرقم</th><th></th></tr>${items.slice(0, 100).map(i => `<tr><td>${esc(i.name)}</td><td>${esc(i.schoolNo) || '—'}</td><td>${i.dup ? '<span class="tag c-red">مكرر</span>' : ''}</td></tr>`).join('')}</table></div>`;
    o.querySelector('#iok').disabled = !ok.length;
  };
  o.querySelector('#iok').onclick = () => {
    const cid = o.querySelector('#ic').value, owner = DB.classes.find(c => c.id === cid).teacherId; const ok = items.filter(i => !i.dup);
    const ownerUser = DB.users.find(u => u.id === owner);
    if (ownerUser && !checkLimit(ownerUser, 'students', ok.length)) return;
    let n = 0; for (const it of ok) { DB.students.push({id:uid('s'), teacherId:owner, name:it.name, schoolNo:it.schoolNo || String(Date.now()).slice(-6) + n, classId:cid, phone:'', note:''}); n++; }
    audit('student', cid, 'import', null, n, `استيراد ${nn(n,'طالب')} إلى ${DB.classes.find(c => c.id === cid).section}`); log(`استيراد ${nn(n,'طالب')}`); save(); o.remove(); toast(`تم استيراد ${nn(n,'طالب')} ✔`); route();
  };
}

/* =================== Student profile =================== */
PAGES.profile = {roles:['teacher','admin'], render(user, id) {
  const s = Data.student(user, id); if (!s) return go('students');
  const c = DB.classes.find(x => x.id === s.classId), sch = Data.scheme(c);
  const d = DB.daily.filter(x => x.studentId === s.id).sort((a, b) => b.date.localeCompare(a.date));
  const n = k => d.filter(x => x.status === k).length;
  const rate = d.length ? (n('present') + n('late')) / d.length * 100 : null;
  const p = Data.studentPct(s.id), ex = Data.examPct(s.id);
  const exams = DB.exams.filter(e => e.classId === s.classId && e.date <= today()).sort((a, b) => a.date.localeCompare(b.date));
  const cat = it => avg(exams.filter(e => e.category === it.key).map(e => { const g = DB.grades.find(x => x.examId === e.id && x.studentId === s.id); return g ? g.score / e.maxScore * 100 : null; }).filter(v => v != null));
  const here = d.filter(x => x.status !== 'absent');
  const notes = d.filter(x => x.beh || x.aca);
  const acct = DB.users.find(u => u.studentId === s.id);
  const W = 600, H = 150, pts = ex.map((x, i) => [ex.length === 1 ? W / 2 : 20 + i * (W - 40) / (ex.length - 1), H - 15 - x.p / 100 * (H - 30)]);
  const inner = `
  <div class="page-h"><div><h1>${esc(s.name)}</h1><p>${esc(c?.grade || '')} · ${esc(c?.section || '')} · ${esc(c?.subject || '')} · الرقم المدرسي ${esc(s.schoolNo)}</p></div>
    <div class="cta acts"><button class="btn btn-line" id="bpr">طباعة / PDF</button><button class="btn btn-line" id="bed">تعديل</button><button class="btn btn-line" id="bacc">${acct ? '🔗 رابط دخول جديد' : '🔗 إنشاء رابط دخول للطالب'}</button></div></div>
  <div class="grid g4">${statCard(I.grade,'c-teal',pct(p),'النسبة الموزونة · ' + level(p))}${statCard(I.check,'c-navy',pct(rate),'نسبة الحضور')}${statCard(I.x,'c-red',n('absent'),'أيام الغياب')}${statCard(I.clock,'c-amber',n('late'),'مرات التأخير')}</div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h3>الدرجات في جميع الاختبارات</h3>${exams.length ? `<div class="tbl"><table class="t"><thead><tr><th>التقييم</th><th>البند</th><th class="c">الدرجة</th><th class="c">النسبة</th></tr></thead><tbody>${exams.map(e => { const g = DB.grades.find(x => x.examId === e.id && x.studentId === s.id); return `<tr><td>${esc(e.title)}<div class="meta">${fmtDate(e.date)}</div></td><td>${esc((sch.items.find(i => i.key === e.category) || {}).name || '—')}</td><td class="c">${g ? g.score + ' / ' + e.maxScore : '—'}</td><td class="c">${g ? pct(g.score / e.maxScore * 100) : '—'}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="empty">لا توجد تقييمات.</p>'}</div>
    <div class="card"><h3>حسب بنود نظام الدرجات</h3><div class="bars">${sch.items.map(it => { const v = cat(it); return `<div class="bar-row"><span>${esc(it.name)} <small class="meta">${it.weight}٪</small></span><div class="bar"><i style="width:${v == null ? 0 : Math.round(v)}%"></i></div><b>${pct(v)}</b></div>`; }).join('')}</div></div>
    <div class="card"><h3>سجل التطور خلال العام</h3>${ex.length ? `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line x1="0" x2="${W}" y1="${H - 15 - .6 * (H - 30)}" y2="${H - 15 - .6 * (H - 30)}" stroke="#FCA5A5" stroke-dasharray="4 4"/><polyline fill="none" stroke="#14B8A6" stroke-width="3" points="${pts.map(q => q.join(',')).join(' ')}" vector-effect="non-scaling-stroke"/>${pts.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#0B1F4B"/>`).join('')}</svg><p class="meta">كل نقطة اختبار مرتّبة زمنيًا · الخط الأحمر = 60٪</p>` : '<p class="empty">لا توجد بيانات كافية.</p>'}</div>
    <div class="card"><h3>المتابعة الصفية <span class="c">${nn(d.length,'يوم')} مسجّل</span></h3><dl class="kv">
      <dt>المشاركة (مجموع النقاط)</dt><dd>${here.reduce((t, x) => t + (+x.part || 0), 0)}</dd>
      <dt>إحضار الكتاب</dt><dd>${here.filter(x => x.book).length} / ${here.filter(x => x.book != null).length}</dd>
      <dt>الدفتر</dt><dd>${here.filter(x => x.notebook).length} / ${here.filter(x => x.notebook != null).length}</dd>
      <dt>الواجبات المنجزة</dt><dd>${here.filter(x => x.hw === 'done').length} · ناقص ${here.filter(x => x.hw === 'missing').length}</dd>
      <dt>الأنشطة</dt><dd>${here.filter(x => x.activity).length}</dd>
      <dt>مستوى التحصيل</dt><dd>${level(p)}</dd></dl></div>
    <div class="card"><h3>السلوك والملاحظات الأكاديمية</h3>${notes.length ? `<ul class="list">${notes.map(x => `<li><div>${x.beh ? `<span class="tag c-amber">سلوك</span> ${esc(x.beh)}` : ''}${x.beh && x.aca ? '<br>' : ''}${x.aca ? `<span class="tag c-navy">أكاديمي</span> ${esc(x.aca)}` : ''}</div><span class="meta">${fmtDate(x.date)}</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد ملاحظات.</p>'}</div>
    <div class="card"><h3>ملاحظات المعلم</h3><textarea class="inp" id="tnote" rows="4" placeholder="ملاحظات عامة عن الطالب…">${esc(s.note)}</textarea><button class="btn btn-teal btn-sm" id="bnote" style="margin-top:8px">حفظ الملاحظة</button></div>
    <div class="card"><h3>سجل الحضور</h3><ul class="list">${d.slice(0, 10).map(x => `<li><span>${fmtDate(x.date)}</span><span class="tag ${STAT[x.status][1]}">${STAT[x.status][0]}</span></li>`).join('') || '<li class="empty">لا يوجد</li>'}</ul></div>
  </div>`;
  $('#app').innerHTML = shell(user, 'students', inner);
  $('#bpr').onclick = printPage;
  $('#bed').onclick = () => editStudent(user, s);
  $('#bnote').onclick = () => { if (!guardWrite(user)) return; const v = $('#tnote').value.trim(); if (v !== s.note) { audit('student', s.id, 'note', s.note, v, `ملاحظة المعلم – ${s.name}`); s.note = v; save(); } toast('تم حفظ الملاحظة ✔'); };
  $('#bacc').onclick = async () => {
    if (Cloud.on) return cloudStudentAccount(s, !!acct);
    if (!guardWrite(user)) return;
    if (acct && !await confirmAction(`إنشاء رابط دخول جديد لـ ${s.name}؟ الرابط القديم سيتوقف فورًا.`)) return;
    const {username, password} = await studentAccess(s, !!acct); log(`${acct ? 'رابط دخول جديد' : 'إنشاء حساب'} للطالب ${s.name}`); save();
    await showStudentAccess(s, username, password); route();
  };
}};

/* =================== Daily follow-up =================== */
PAGES.followup = {roles:['teacher','admin'], render(user) {
  const c = pickClass(user); if (!c) { $('#app').innerHTML = shell(user, 'followup', '<div class="card empty">أنشئ فصلًا وأضف طلابًا أولًا.</div>'); return; }
  UI.sel.cls = c.id; const date = UI.sel.date || today();
  const sts = DB.students.filter(s => s.classId === c.id).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  const rec = sid => DB.daily.find(d => d.studentId === sid && d.date === date);
  const cnt = k => sts.filter(s => rec(s.id)?.status === k).length;
  const ro = !canWrite(user);
  const row = s => { const r = rec(s.id) || {}; const on = (k, v) => r[k] === v ? 'on' : ''; const off = r.status === 'absent';
    return `<div class="frow" data-s="${s.id}"><div class="h"><div class="nm"><a class="lnk" href="#profile-${s.id}">${esc(s.name)}</a><small>${esc(s.schoolNo)}</small></div>
      <div class="seg"><button class="p ${on('status','present')}" data-k="status" data-v="present">حاضر</button><button class="l ${on('status','late')}" data-k="status" data-v="late">متأخر</button><button class="a ${on('status','absent')}" data-k="status" data-v="absent">غائب</button></div></div>
      <div class="ctl" ${off ? 'style="opacity:.45;pointer-events:none"' : ''}>
        <span class="step"><button data-part="-1">−</button><b title="المشاركة">${r.part || 0}</b><button data-part="1">+</button></span><span class="meta">مشاركة</span>
        <button class="chip ${r.book === true ? 'on' : r.book === false ? 'bad' : ''}" data-t="book">الكتاب</button>
        <button class="chip ${r.notebook === true ? 'on' : r.notebook === false ? 'bad' : ''}" data-t="notebook">الدفتر</button>
        <button class="chip ${r.hw === 'done' ? 'on' : r.hw === 'missing' ? 'bad' : ''}" data-t="hw">الواجب</button>
        <button class="chip ${r.activity === true ? 'on' : r.activity === false ? 'bad' : ''}" data-t="activity">النشاط</button>
      </div>
      <div class="notes"><input class="inp" data-note="beh" placeholder="ملاحظة سلوكية" value="${esc(r.beh)}"><input class="inp" data-note="aca" placeholder="ملاحظة أكاديمية" value="${esc(r.aca)}"></div></div>`; };
  const inner = `
  <div class="page-h"><div><h1>المتابعة اليومية</h1><p>اضغط على الحالة أمام كل طالب – الحفظ تلقائي. الأزرار: ضغطة = ✓ ، ضغطتان = ✗ ، ثالثة = فارغ.</p></div></div>
  <div class="toolbar"><select class="inp" id="fc">${classOptions(user, c.id)}</select><input class="inp" type="date" id="fd" value="${date}" max="${today()}" style="flex:0 1 170px"><button class="btn btn-line" id="ball" ${ro ? 'disabled' : ''}>الكل حاضر</button></div>
  <div class="pill-sum"><span class="tag c-teal">حاضر ${cnt('present')}</span><span class="tag c-amber">متأخر ${cnt('late')}</span><span class="tag c-red">غائب ${cnt('absent')}</span><span class="tag c-navy">لم يُسجَّل ${sts.length - cnt('present') - cnt('late') - cnt('absent')}</span><span class="meta">${fmtDateY(date)}</span></div>
  <div class="flist">${sts.map(row).join('') || '<div class="card empty">لا يوجد طلاب في هذا الفصل.</div>'}</div>`;
  $('#app').innerHTML = shell(user, 'followup', inner);
  $('#fc').onchange = e => { UI.sel.cls = e.target.value; route(); };
  $('#fd').onchange = e => { UI.sel.date = e.target.value || today(); route(); };
  const upsert = (sid, patch) => {
    if (!guardWrite(user)) return false;
    const st = DB.students.find(x => x.id === sid); let r = rec(sid);
    if (!r) { r = {id:uid('d'), studentId:sid, classId:c.id, date, status:'present', part:0, book:null, notebook:null, hw:null, activity:null, beh:'', aca:''}; DB.daily.push(r); }
    const L = {status:'الحضور', part:'المشاركة', book:'الكتاب', notebook:'الدفتر', hw:'الواجب', activity:'النشاط', beh:'ملاحظة سلوكية', aca:'ملاحظة أكاديمية'};
    for (const [k, v] of Object.entries(patch)) if (r[k] !== v) { audit('daily', r.id, k, r[k], v, `${L[k]} – ${st.name} – ${date}`); r[k] = v; }
    r.by = user.id; r.at = Date.now(); save(); return true;
  };
  $('#ball').onclick = () => { if (!guardWrite(user)) return; sts.forEach(s => { if (!rec(s.id)) upsert(s.id, {status:'present'}); }); log(`تسجيل حضور ${c.section} – ${date}`); save(); route(); };
  $$('.frow').forEach(el => {
    const sid = el.dataset.s;
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (upsert(sid, {status:b.dataset.v})) route(); });
    el.querySelectorAll('[data-part]').forEach(b => b.onclick = () => { const r = rec(sid); if (upsert(sid, {part:Math.max(0, Math.min(10, (r?.part || 0) + +b.dataset.part))})) route(); });
    el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const k = b.dataset.t, r = rec(sid) || {}; const cyc = k === 'hw' ? [null, 'done', 'missing'] : [null, true, false]; const nx = cyc[(cyc.indexOf(r[k] ?? null) + 1) % 3]; if (upsert(sid, {[k]:nx})) route(); });
    el.querySelectorAll('[data-note]').forEach(i => i.onchange = () => { if (upsert(sid, {[i.dataset.note]:i.value.trim()})) toast('تم حفظ الملاحظة ✔'); });
  });
}};

/* =================== Grades =================== */
PAGES.grades = {roles:['teacher','admin'], render(user) {
  const c = pickClass(user); if (!c) { $('#app').innerHTML = shell(user, 'grades', '<div class="card empty">أنشئ فصلًا أولًا.</div>'); return; }
  UI.sel.cls = c.id; const sch = Data.scheme(c);
  const sts = DB.students.filter(s => s.classId === c.id).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  const exams = DB.exams.filter(e => e.classId === c.id).sort((a, b) => a.date.localeCompare(b.date));
  const g = (eid, sid) => DB.grades.find(x => x.examId === eid && x.studentId === sid);
  const catName = k => (sch.items.find(i => i.key === k) || {}).name || '—';
  const inner = `
  <div class="page-h"><div><h1>رصد الدرجات</h1><p>نظام الدرجات: ${esc(sch.name)} (${sch.items.map(i => esc(i.name) + ' ' + i.weight + '٪').join(' · ')})</p></div>
    <div class="cta"><button class="btn btn-line" id="bsch">نظام الدرجات</button><button class="btn btn-teal" id="bex">+ تقييم جديد</button></div></div>
  <div class="toolbar"><select class="inp" id="fc">${classOptions(user, c.id)}</select><span class="meta">اكتب الدرجة واضغط Enter أو انتقل للخانة التالية – الحفظ تلقائي وكل تعديل يُسجَّل.</span></div>
  <div class="card"><div class="tbl"><table class="t"><thead><tr><th class="sticky-col">الطالب</th>${exams.map(e => `<th class="c"><button class="lnk" data-ex="${e.id}" title="تعديل التقييم">${esc(e.title)}</button><div class="meta">${esc(catName(e.category))} · من ${e.maxScore}</div></th>`).join('')}<th class="c">النسبة الموزونة</th></tr></thead><tbody>
  ${sts.map(s => `<tr><td class="sticky-col"><a class="lnk" href="#profile-${s.id}">${esc(s.name)}</a></td>${exams.map(e => { const x = g(e.id, s.id); return `<td class="c"><input class="ginp" inputmode="decimal" data-e="${e.id}" data-s="${s.id}" value="${x ? x.score : ''}" aria-label="${esc(s.name)} – ${esc(e.title)}" ${canWrite(user) ? '' : 'readonly'}></td>`; }).join('')}<td class="c" data-pct="${s.id}"><b>${pct(Data.studentPct(s.id))}</b></td></tr>`).join('')}
  </tbody></table></div>${!exams.length ? '<p class="empty">لا توجد تقييمات. أضف تقييمًا جديدًا.</p>' : ''}${!sts.length ? '<p class="empty">لا يوجد طلاب في هذا الفصل.</p>' : ''}</div>`;
  $('#app').innerHTML = shell(user, 'grades', inner);
  $('#fc').onchange = e => { UI.sel.cls = e.target.value; route(); };
  $('#bsch').onclick = () => editSchemes(user);
  $('#bex').onclick = () => editExam(user, c, null);
  $$('[data-ex]').forEach(b => b.onclick = () => editExam(user, c, DB.exams.find(e => e.id === b.dataset.ex)));
  if (UI.pending === 'exam') { UI.pending = null; editExam(user, c, null); }
  $$('.ginp').forEach(inp => {
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const all = $$('.ginp'); const i = all.indexOf(inp); const cols = exams.length; (all[i + cols] || all[i + 1])?.focus(); } };
    inp.onchange = () => {
      if (!guardWrite(user)) { inp.value = g(inp.dataset.e, inp.dataset.s)?.score ?? ''; return; }
      const e = DB.exams.find(x => x.id === inp.dataset.e), s = DB.students.find(x => x.id === inp.dataset.s), v = num(inp.value), old = g(e.id, s.id);
      inp.classList.remove('bad', 'saved');
      if (v != null && (isNaN(v) || v < 0 || v > e.maxScore)) { inp.classList.add('bad'); toast(`الدرجة يجب أن تكون بين 0 و ${e.maxScore}`); return; }
      if (v == null) { if (old) { DB.grades = DB.grades.filter(x => x !== old); audit('grade', old.id, 'score', old.score, null, `حذف درجة «${e.title}» – ${s.name}`); } }
      else if (!old) { const n = {id:uid('g'), examId:e.id, studentId:s.id, score:v, at:Date.now(), by:user.id}; DB.grades.push(n); audit('grade', n.id, 'score', null, v, `رصد «${e.title}» – ${s.name}`); }
      else if (old.score !== v) { audit('grade', old.id, 'score', old.score, v, `تعديل «${e.title}» – ${s.name}`); old.score = v; old.at = Date.now(); old.by = user.id; }
      save(); inp.value = v ?? ''; inp.classList.add('saved'); $(`[data-pct="${s.id}"]`).innerHTML = `<b>${pct(Data.studentPct(s.id))}</b>`;
    };
  });
}};
async function editExam(user, c, e) {
  if (!guardWrite(user)) return; const sch = Data.scheme(c);
  const pr = formDialog(e ? 'تعديل التقييم' : 'تقييم جديد', [
    {k:'title', label:'العنوان', value:e?.title, required:true, attrs:'placeholder="مثال: اختبار قصير ٣"'},
    {k:'category', label:'البند في نظام الدرجات', type:'select', value:e?.category, options:sch.items.map(i => [i.key, `${i.name} (${i.weight}٪)`])},
    {k:'maxScore', label:'الدرجة العظمى', type:'number', value:e?.maxScore ?? 10, required:true, attrs:'min="0.5" step="0.5"'},
    {k:'date', label:'التاريخ', type:'date', value:e?.date || today(), required:true},
    ...(e ? [{type:'html', html:`<p style="margin-top:12px"><button type="button" class="btn btn-red btn-sm" id="delex">حذف هذا التقييم ودرجاته</button></p>`}] : []),
  ], 'حفظ', v => { const m = num(v.maxScore); if (!(m > 0)) return 'الدرجة العظمى غير صحيحة.'; if (e && DB.grades.some(g => g.examId === e.id && g.score > m)) return 'توجد درجات مرصودة أعلى من هذه الدرجة العظمى.'; return null; });
  const del = document.getElementById('delex');
  if (del && e) del.onclick = async () => {
    del.closest('.modal').remove();
    if (!await confirmAction(`حذف «${e.title}» وكل درجاته؟`)) return;
    DB.grades = DB.grades.filter(g => g.examId !== e.id); DB.exams = DB.exams.filter(x => x.id !== e.id);
    audit('exam', e.id, 'delete', e.title, null, `حذف التقييم «${e.title}»`); log(`حذف التقييم «${e.title}»`); save(); route();
  };
  const v = await pr;
  if (!v) return;
  v.maxScore = num(v.maxScore);
  if (e) { for (const k of ['title','category','maxScore','date']) if (e[k] !== v[k]) audit('exam', e.id, k, e[k], v[k], `تعديل التقييم «${v.title}»`); Object.assign(e, v); }
  else { const n = {id:uid('e'), classId:c.id, ...v}; DB.exams.push(n); audit('exam', n.id, 'create', null, v.title, `إنشاء تقييم «${v.title}» – ${c.section}`); log(`إنشاء تقييم «${v.title}» – ${c.section}`); }
  save(); toast('تم الحفظ ✔'); route();
}
/* =================== Audit log =================== */
PAGES.log = {roles:['teacher','admin'], render(user) {
  const f = UI.sel.logF || '', q = UI.sel.logQ || '';
  const mine = DB.audit.filter(a => user.role === 'admin' || a.by === user.id);
  const list = mine.filter(a => (!f || a.entity === f) && (!q || (a.label || '').includes(q))).slice(0, 300);
  const show = v => v === null || v === undefined || v === '' ? '—' : v === true ? '✓' : v === false ? '✗' : ({present:'حاضر', absent:'غائب', late:'متأخر', done:'منجز', missing:'ناقص'}[v] || String(v));
  const inner = `
  <div class="page-h"><div><h1>سجل التعديلات</h1><p>كل رصد أو تعديل يُسجَّل بالوقت والقيمة القديمة والجديدة · ${mine.length} عملية</p></div></div>
  <div class="toolbar"><input class="inp" id="lq" placeholder="ابحث باسم طالب أو تقييم" value="${esc(q)}"><select class="inp" id="lf"><option value="">كل الأنواع</option>${[['grade','الدرجات'],['daily','المتابعة اليومية'],['exam','التقييمات'],['student','الطلاب'],['class','الفصول'],['scheme','أنظمة الدرجات']].map(([k, t]) => `<option value="${k}" ${k === f ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
  <div class="card"><div class="tbl"><table class="t"><thead><tr><th>الوقت</th><th>العملية</th><th class="c">قبل</th><th class="c">بعد</th><th>بواسطة</th></tr></thead><tbody>
  ${list.map(a => `<tr><td style="white-space:nowrap">${fmtTime(a.at)}</td><td>${esc(a.label)}</td><td class="c">${esc(show(a.old))}</td><td class="c"><b>${esc(show(a.new))}</b></td><td class="meta">${esc(a.byName)}</td></tr>`).join('')}
  </tbody></table></div>${list.length ? '' : '<p class="empty">لا توجد عمليات مسجّلة بعد.</p>'}</div>`;
  $('#app').innerHTML = shell(user, 'log', inner);
  $('#lf').onchange = e => { UI.sel.logF = e.target.value; route(); };
  $('#lq').onchange = e => { UI.sel.logQ = e.target.value.trim(); route(); };
}};

;/* ==== files.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB EDU – تخزين الملفات
   السحابة: Supabase Storage (حاوية خاصة files) بروابط مؤقتة.
   المحلي: IndexedDB داخل المتصفح (للتجربة فقط).
   ========================================================= */
const FILE_MAX = 25 * 1024 * 1024;
const FILE_ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.webp,.txt,.csv';
const FILE_TYPES = ['كتاب الطالب','كتاب المعلم','خطة دراسية','توزيع المنهج','اختبار سابق','مذكرة','ورقة عمل','عرض تقديمي','صورة','أخرى'];
const Files = {
  _db: null,
  idb() {
    if (this._db) return this._db;
    this._db = new Promise((res, rej) => { const r = indexedDB.open('habibedu-files', 1); r.onupgradeneeded = () => r.result.createObjectStore('blobs'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    return this._db;
  },
  async tx(mode, fn) { const db = await this.idb(); return new Promise((res, rej) => { const t = db.transaction('blobs', mode); const q = fn(t.objectStore('blobs')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); },
  path(kind, teacherId, studentId) { const id = crypto.randomUUID(); if (kind === 'submission' || currentUser()?.role === 'student') return `${teacherId}/sub/${studentId}/${id}`; return `${teacherId}/${{library:'lib', assignment:'asg', post:'post', message:'msg'}[kind] || 'asg'}/${id}`; },
  async put(path, file) {
    if (Cloud.on) { const {error} = await Cloud.sb.storage.from('files').upload(path, file, {contentType:file.type || 'application/octet-stream', upsert:false}); if (error) throw error; return; }
    await this.tx('readwrite', s => s.put(file, path));
  },
  async url(path) {
    if (Cloud.on) { const {data, error} = await Cloud.sb.storage.from('files').createSignedUrl(path, 3600); if (error) throw error; return data.signedUrl; }
    const b = await this.tx('readonly', s => s.get(path)); if (!b) throw new Error('الملف غير موجود على هذا الجهاز'); return URL.createObjectURL(b);
  },
  async del(path) {
    try { if (Cloud.on) await Cloud.sb.storage.from('files').remove([path]); else await this.tx('readwrite', s => s.delete(path)); } catch {}
  },
  /* upload a list of File objects → returns file records (already pushed to DB.files) */
  async upload(list, rec) {
    const out = [];
    for (const f of list) {
      if (f.size > FILE_MAX) { toast(`«${f.name}» أكبر من 25 ميجابايت`); continue; }
      const path = this.path(rec.kind, rec.teacherId, rec.studentId);
      await this.put(path, f);
      const r = {id:uid('f'), name:f.name, size:f.size, mime:f.type, path, at:Date.now(), meta:{}, shared:false, classId:null, assignmentId:null, studentId:null, ...rec};
      DB.files.push(r); out.push(r);
    }
    return out;
  },
  async open(id) {
    const f = DB.files.find(x => x.id === id); if (!f) return;
    try { const u = await this.url(f.path); const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; if (!Cloud.on) a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); }
    catch (e) { toast('تعذّر فتح الملف: ' + (e.message || e)); }
  },
  async remove(id) { const f = DB.files.find(x => x.id === id); if (!f) return; await this.del(f.path); DB.files = DB.files.filter(x => x.id !== id); },
};
const fsize = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' م.ب' : Math.max(1, Math.round(n / 1024)) + ' ك.ب';
const ficon = m => /pdf/.test(m) ? '📕' : /word|document/.test(m) ? '📘' : /sheet|excel|csv/.test(m) ? '📗' : /presentation|powerpoint/.test(m) ? '📙' : /image/.test(m) ? '🖼️' : '📄';
function fileChips(ids, removable) {
  const fs = (ids || []).map(id => DB.files.find(f => f.id === id)).filter(Boolean);
  return fs.map(f => `<span class="chip" style="display:inline-flex;gap:6px;align-items:center"><button class="lnk" data-open="${f.id}">${ficon(f.mime)} ${esc(f.name)}</button><small class="meta">${fsize(f.size)}</small>${removable ? `<button class="lnk" data-rmf="${f.id}" title="حذف">×</button>` : ''}</span>`).join(' ');
}
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) { e.preventDefault(); Files.open(b.dataset.open); } });

;/* ==== phase4.js ==== */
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

;/* ==== social.js ==== */
'use strict';
/* =========================================================
   HABIB EDU – الفصل الافتراضي (مميزات شبيهة بـ Teams)
   منشورات الفصل · المحادثات · الحصص المباشرة · التقويم · الإشعارات
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
Object.assign(I, {
  chat: sv('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  video: sv('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-4v12l-6-4z"/>'),
  cal: sv('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
  bell: sv('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
  mega: sv('<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/>'),
  heart: sv('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'),
  clip: sv('<path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>'),
  send: sv('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>'),
});
/* القوائم */
(() => {
  const S = [['stream','منشورات الفصل',I.mega],['chat','المحادثات',I.chat],['live','الحصص المباشرة',I.video],['calendar','التقويم',I.cal]];
  NAV.teacher.splice(1, 0, ...S);
  NAV.admin.splice(NAV.admin.findIndex(n => n[0] === 'teacher') + 1, 0, ...S);
  NAV.student.splice(1, 0, S[0], S[1]); NAV.student.push(S[2], S[3]);
})();

const SOCIAL = ['posts','comments','likes','messages','meetings'];
const snip = (t, n = 70) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n) + '…' : t; };
const SOC = {
  student: u => u && u.role === 'student' ? DB.students.find(s => s.id === u.studentId) : null,
  classes(u) { if (u.role === 'student') { const s = SOC.student(u); return DB.classes.filter(c => c.id === s?.classId); } return Data.classes(u); },
  pick(u) { const cs = SOC.classes(u); const c = cs.find(x => x.id === UI.sel.cls) || cs[0] || null; if (c && u.role !== 'student') UI.sel.cls = c.id; return c; },
  canMod: (u, teacherId) => u.role === 'admin' || (u.role === 'teacher' && u.id === teacherId),
  seenKey: u => 'habibedu.seen.' + u.id,
  seen: u => +store.get(SOC.seenKey(u)) || 0,
  reads(u) { try { return JSON.parse(store.get('habibedu.read.' + u.id) || '{}'); } catch { return {}; } },
  markRead(u, k) { const m = SOC.reads(u); m[k] = Date.now(); store.set('habibedu.read.' + u.id, JSON.stringify(m)); },
};
const threadKey = m => m.classId ? 'g_' + m.classId : 's_' + m.studentId;

/* ---------- آخر المستجدات (الجرس) ---------- */
function feed(u) {
  const out = [], mine = id => id === u.id; const cls = new Set(SOC.classes(u).map(c => c.id));
  const cn = id => DB.classes.find(c => c.id === id)?.section || '';
  const asg = id => DB.assignments.find(a => a.id === id);
  DB.posts.filter(p => cls.has(p.classId) && !mine(p.authorId)).forEach(p => out.push({at:p.at, ic:I.mega, href:'stream', text:`${p.kind === 'announce' ? 'إعلان' : 'منشور'} جديد – ${cn(p.classId)}: ${snip(p.text) || '📎 مرفق'}`}));
  DB.comments.filter(c => !mine(c.authorId)).forEach(c => { const p = DB.posts.find(x => x.id === c.postId); if (p && cls.has(p.classId)) out.push({at:c.at, ic:I.chat, href:'stream', text:`${c.authorName || ''} علّق: ${snip(c.text)}`}); });
  DB.messages.filter(m => !mine(m.senderId)).forEach(m => out.push({at:m.at, ic:I.chat, href:'chat-' + threadKey(m), text:`${m.senderName || ''}${m.classId ? ' في محادثة ' + cn(m.classId) : ''}: ${snip(m.text) || '📎 ملف'}`}));
  DB.meetings.filter(m => cls.has(m.classId)).forEach(m => out.push({at:m.at, ic:I.video, href:'live', text:`حصة مباشرة: ${m.title} – ${fmtTime(m.start)}`}));
  if (u.role === 'student') {
    const st = SOC.student(u);
    DB.assignments.filter(a => a.classId === st?.classId).forEach(a => out.push({at:a.at, ic:I.hw, href:'shw', text:`واجب جديد: ${a.title}`}));
    DB.submissions.filter(s => s.studentId === st?.id && s.gradedAt).forEach(s => out.push({at:s.gradedAt, ic:I.grade, href:'shw', text:`تم تصحيح «${asg(s.assignmentId)?.title || 'واجب'}»: ${s.score} / ${asg(s.assignmentId)?.maxScore ?? ''}`}));
  } else {
    DB.submissions.filter(s => cls.has(asg(s.assignmentId)?.classId)).forEach(s => out.push({at:s.at, ic:I.hw, href:'assign-' + s.assignmentId, text:`${DB.students.find(x => x.id === s.studentId)?.name || 'طالب'} سلّم «${asg(s.assignmentId)?.title || ''}»`}));
  }
  return out.filter(x => x.at).sort((a, b) => b.at - a.at).slice(0, 80);
}
const bellCount = u => { const s = SOC.seen(u); return feed(u).filter(x => x.at > s).length; };

/* ---------- المحادثات: الخيوط ---------- */
function threads(u) {
  const T = [], R = SOC.reads(u);
  const last = k => DB.messages.filter(m => threadKey(m) === k).sort((a, b) => b.at - a.at)[0];
  const unread = k => DB.messages.filter(m => threadKey(m) === k && m.senderId !== u.id && m.at > (R[k] || 0)).length;
  const add = (k, title, sub, teacherId, extra = {}) => { const l = last(k); T.push({key:k, title, sub, teacherId, last:l, at:l?.at || 0, unread:unread(k), ...extra}); };
  if (u.role === 'student') {
    const st = SOC.student(u); const c = DB.classes.find(x => x.id === st?.classId); if (!st || !c) return T;
    add('g_' + c.id, 'محادثة الفصل ' + c.section, c.subject, c.teacherId, {group:true, cls:c});
    add('s_' + st.id, 'المعلم', 'محادثة خاصة مع معلمك', st.teacherId, {student:st});
  } else {
    SOC.classes(u).forEach(c => add('g_' + c.id, 'محادثة الفصل ' + c.section, c.subject, c.teacherId, {group:true, cls:c}));
    const cids = new Set(SOC.classes(u).map(c => c.id));
    DB.students.filter(s => cids.has(s.classId)).forEach(s => add('s_' + s.id, s.name, DB.classes.find(c => c.id === s.classId)?.section || '', s.teacherId, {student:s}));
  }
  return T;
}
const chatUnread = u => threads(u).reduce((n, t) => n + t.unread, 0);

/* ---------- شارات القائمة والجرس ---------- */
const _shell = shell;
shell = function (user, active, inner) {
  let h = _shell(user, active, inner);
  const n = bellCount(user), cu = chatUnread(user);
  h = h.replace('<div class="avatar">', `<a href="#inbox" class="bell" title="الإشعارات">${I.bell}<span id="bellN" class="nb ${n ? '' : 'hidden'}">${n > 99 ? '99+' : n}</span></a><div class="avatar">`);
  h = h.replace(/(<a href="#chat"[^>]*>[\s\S]*?المحادثات)<\/a>/, `$1<span id="chatN" class="nb ${cu ? '' : 'hidden'}">${cu}</span></a>`);
  return h;
};
function refreshBadges() {
  const u = currentUser(); if (!u) return;
  const n = bellCount(u), cu = chatUnread(u), b = $('#bellN'), c = $('#chatN');
  if (b) { b.textContent = n > 99 ? '99+' : n; b.classList.toggle('hidden', !n); }
  if (c) { c.textContent = cu; c.classList.toggle('hidden', !cu); }
}

/* =================== الإشعارات =================== */
PAGES.inbox = {roles:['teacher','admin','student'], render(user) {
  const s = SOC.seen(user), items = feed(user);
  const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
  const inner = `<div class="page-h"><div><h1>الإشعارات</h1><p>آخر المستجدات في فصولك</p></div>
    ${perm === 'default' ? '<button class="btn btn-line" id="bnot">تفعيل تنبيهات المتصفح</button>' : ''}</div>
  <div class="card"><ul class="list feed">${items.map(x => `<li class="${x.at > s ? 'new' : ''}"><a href="#${x.href}"><span class="fi">${x.ic}</span><span>${esc(x.text)}<small class="meta">${fmtTime(x.at)}</small></span></a></li>`).join('') || '<li class="empty">لا توجد إشعارات بعد.</li>'}</ul></div>`;
  $('#app').innerHTML = shell(user, 'inbox', inner);
  store.set(SOC.seenKey(user), String(Date.now())); setTimeout(refreshBadges, 50);
  const b = $('#bnot'); if (b) b.onclick = async () => { try { await Notification.requestPermission(); } catch {} route(); };
}};

/* =================== منشورات الفصل =================== */
PAGES.stream = {roles:['teacher','admin','student'], render(user) {
  const c = SOC.pick(user);
  if (!c) { $('#app').innerHTML = shell(user, 'stream', '<div class="card empty">لا يوجد فصل بعد.</div>'); return; }
  const mod = SOC.canMod(user, c.teacherId);
  const posts = DB.posts.filter(p => p.classId === c.id).sort((a, b) => (!!b.pinned - !!a.pinned) || b.at - a.at);
  const likes = p => DB.likes.filter(l => l.postId === p.id), comms = p => DB.comments.filter(x => x.postId === p.id).sort((a, b) => a.at - b.at);
  const card = p => { const L = likes(p), liked = L.some(l => l.userId === user.id), C = comms(p);
    return `<div class="card post ${p.kind === 'announce' ? 'ann' : ''}" data-p="${p.id}">
      <div class="ph"><div class="avatar sm">${avInner(avatarSrc(p.authorId), p.authorName)}</div><div class="who2"><b>${esc(p.authorName || '')}</b><small class="meta">${fmtTime(p.at)}</small></div>
        <div class="tags">${p.pinned ? '<span class="tag c-gold">📌 مثبّت</span>' : ''}${p.kind === 'announce' ? '<span class="tag c-red">📢 إعلان</span>' : ''}</div></div>
      ${p.text ? `<div class="pt">${esc(p.text)}</div>` : ''}${(p.fileIds || []).length ? `<div style="margin-top:8px">${fileChips(p.fileIds)}</div>` : ''}
      <div class="pa"><button class="lnk ${liked ? 'liked' : ''}" data-like>${I.heart} ${L.length || ''}</button><span class="meta">${nn(C.length,'تعليق')}</span>
        ${mod ? `<span style="flex:1"></span><button class="lnk" data-pin>${p.pinned ? 'إلغاء التثبيت' : 'تثبيت'}</button><button class="lnk" data-coff>${p.commentsOff ? 'فتح التعليقات' : 'قفل التعليقات'}</button><button class="lnk red" data-delp>حذف</button>` : ''}</div>
      <div class="cms">${C.map(x => `<div class="cm"><div class="avatar xs">${avInner(avatarSrc(x.authorId), x.authorName)}</div><div class="cb"><b>${esc(x.authorName || '')}</b> <small class="meta">${fmtTime(x.at)}</small><div>${esc(x.text)}</div></div>${mod || x.authorId === user.id ? `<button class="lnk red" data-delc="${x.id}" title="حذف">×</button>` : ''}</div>`).join('')}
        ${p.commentsOff && !mod ? '<p class="meta">التعليقات مغلقة على هذا المنشور.</p>' : `<form class="cf" data-cf><input class="inp" maxlength="2000" placeholder="اكتب تعليقًا…"><button class="btn btn-teal btn-sm">${I.send}</button></form>`}</div></div>`; };
  const inner = `<div class="page-h"><div><h1>منشورات الفصل</h1><p>${esc(c.section)} · ${esc(c.subject)} – إعلانات ونقاشات الفصل في مكان واحد</p></div></div>
  ${user.role !== 'student' ? `<div class="toolbar"><select class="inp" id="fc">${classOptions(user, c.id)}</select></div>` : ''}
  ${mod ? `<div class="card composer"><textarea class="inp" id="ptxt" rows="3" maxlength="5000" placeholder="اكتب منشورًا أو إعلانًا لطلاب ${esc(c.section)}…">${esc(UI.postDraft || '')}</textarea>
    <div class="toolbar" style="margin-top:8px"><select class="inp" id="pkind" style="max-width:150px"><option value="post">منشور</option><option value="announce">📢 إعلان مهم</option></select>
    <label class="btn btn-line btn-sm fileb">${I.clip} مرفقات<input type="file" id="pfiles" multiple accept="${FILE_ACCEPT}" hidden></label><span class="meta" id="pfn"></span>
    <label class="meta"><input type="checkbox" id="poff"> بدون تعليقات</label><span style="flex:1"></span><button class="btn btn-teal" id="ppub">نشر</button></div></div>` : ''}
  <div class="stream">${posts.map(card).join('') || '<div class="card empty">لا توجد منشورات بعد.</div>'}</div>`;
  $('#app').innerHTML = shell(user, 'stream', inner);
  const fc = $('#fc'); if (fc) fc.onchange = e => { UI.sel.cls = e.target.value; route(); };
  if (mod) {
    $('#ptxt').oninput = e => { UI.postDraft = e.target.value; };
    $('#pfiles').onchange = e => { $('#pfn').textContent = e.target.files.length ? e.target.files.length + ' ملف' : ''; };
    $('#ppub').onclick = async () => {
      if (!guardWrite(user)) return; const txt = $('#ptxt').value.trim(), fl = [...$('#pfiles').files];
      if (!txt && !fl.length) return toast('اكتب نص المنشور أو أرفق ملفًا.');
      const b = $('#ppub'); b.disabled = true; b.textContent = 'جاري النشر…';
      try {
        const fs = fl.length ? await Files.upload(fl, {kind:'post', teacherId:c.teacherId, classId:c.id, shared:true}) : [];
        DB.posts.push({id:uid('p'), teacherId:c.teacherId, classId:c.id, authorId:user.id, authorName:user.name, kind:$('#pkind').value, text:txt, fileIds:fs.map(f => f.id), pinned:false, commentsOff:$('#poff').checked, at:Date.now()});
        UI.postDraft = ''; save(); toast('تم النشر ✔'); route();
      } catch (e) { b.disabled = false; b.textContent = 'نشر'; toast('تعذّر النشر: ' + (e.message || e)); }
    };
  }
  $$('[data-p]').forEach(el => {
    const p = DB.posts.find(x => x.id === el.dataset.p);
    el.querySelector('[data-like]').onclick = () => { const l = DB.likes.find(x => x.postId === p.id && x.userId === user.id); if (l) DB.likes = DB.likes.filter(x => x !== l); else DB.likes.push({id:uid('l'), postId:p.id, teacherId:p.teacherId, userId:user.id, at:Date.now()}); save(); route(); };
    const f = el.querySelector('[data-cf]'); if (f) f.onsubmit = e => { e.preventDefault(); const t = f.querySelector('input').value.trim(); if (!t) return; DB.comments.push({id:uid('cm'), postId:p.id, teacherId:p.teacherId, authorId:user.id, authorName:user.name, text:t, at:Date.now()}); save(); route(); };
    el.querySelectorAll('[data-delc]').forEach(b => b.onclick = async () => { if (!await confirmAction('حذف هذا التعليق؟')) return; DB.comments = DB.comments.filter(x => x.id !== b.dataset.delc); save(); route(); });
    if (!mod) return;
    el.querySelector('[data-pin]').onclick = () => { if (!guardWrite(user)) return; p.pinned = !p.pinned; save(); route(); };
    el.querySelector('[data-coff]').onclick = () => { if (!guardWrite(user)) return; p.commentsOff = !p.commentsOff; save(); route(); };
    el.querySelector('[data-delp]').onclick = async () => {
      if (!guardWrite(user) || !await confirmAction('حذف المنشور وتعليقاته ومرفقاته؟')) return;
      for (const id of p.fileIds || []) await Files.remove(id);
      DB.comments = DB.comments.filter(x => x.postId !== p.id); DB.likes = DB.likes.filter(x => x.postId !== p.id); DB.posts = DB.posts.filter(x => x !== p); save(); route();
    };
  });
}};

/* =================== المحادثات =================== */
PAGES.chat = {roles:['teacher','admin','student'], render(user, key) {
  const T = threads(user); const t = T.find(x => x.key === key);
  const q = UI.chatQ || '';
  const list = T.filter(x => x.group || x.at || x.unread || (q && x.title.includes(q)) || user.role === 'student')
    .sort((a, b) => (!!b.group - !!a.group) || b.at - a.at);
  const side = `<div class="card tl ${t ? 'hide-m' : ''}">${user.role !== 'student' ? `<input class="inp" id="cq" placeholder="ابحث عن طالب لبدء محادثة…" value="${esc(q)}" style="margin-bottom:8px">` : ''}
    <ul class="list th">${list.map(x => `<li class="${x.key === key ? 'on' : ''}"><a href="#chat-${x.key}"><div class="avatar sm ${x.group ? 'grp' : ''}">${x.group ? I.users : avInner(user.role === 'student' ? avatarSrc(x.teacherId) : studentAvatar(x.student.id), x.title)}</div><div class="tx"><b>${esc(x.title)}</b><small class="meta">${x.last ? esc(snip((x.last.senderId === user.id ? 'أنت: ' : '') + (x.last.text || '📎 ملف'), 40)) : esc(x.sub)}</small></div>${x.unread ? `<span class="nb">${x.unread}</span>` : ''}</a></li>`).join('') || '<li class="empty">لا توجد محادثات.</li>'}</ul></div>`;
  let main = `<div class="card cv empty hide-m">اختر محادثة من القائمة.</div>`;
  if (t) {
    const msgs = DB.messages.filter(m => threadKey(m) === t.key).sort((a, b) => a.at - b.at);
    const mod = SOC.canMod(user, t.teacherId);
    const locked = t.group && user.role === 'student' && t.cls.chatOpen === false;
    const canFile = !(t.group && user.role === 'student');
    let day = '';
    const bubbles = msgs.map(m => { const d = new Date(m.at).toDateString(); const sep = d !== day ? `<div class="dsep">${new Date(m.at).toLocaleDateString('ar-EG', {weekday:'long', day:'numeric', month:'long'})}</div>` : ''; day = d;
      const me = m.senderId === user.id;
      return `${sep}<div class="msg ${me ? 'me' : ''}">${t.group && !me ? `<b class="sn">${esc(m.senderName || '')}</b>` : ''}${m.text ? `<div>${esc(m.text)}</div>` : ''}${(m.fileIds || []).length ? `<div>${fileChips(m.fileIds)}</div>` : ''}<small>${new Date(m.at).toLocaleTimeString('ar-EG', {hour:'2-digit', minute:'2-digit'})}${me || mod ? ` · <button class="lnk" data-delm="${m.id}">حذف</button>` : ''}</small></div>`; }).join('');
    main = `<div class="card cv"><div class="ch"><a class="btn btn-line btn-sm show-m" href="#chat">رجوع</a><div><b>${esc(t.title)}</b><small class="meta">${esc(t.sub)}</small></div>
      ${t.group && mod ? `<label class="meta" style="margin-inline-start:auto"><input type="checkbox" id="copen" ${t.cls.chatOpen !== false ? 'checked' : ''}> السماح للطلاب بالكتابة</label>` : ''}</div>
      <div class="ml" id="ml">${bubbles || '<p class="empty">ابدأ المحادثة…</p>'}</div>
      ${locked ? '<p class="meta" style="text-align:center;padding:10px">أغلق المعلم الكتابة في محادثة الفصل – يمكنك مراسلة المعلم في المحادثة الخاصة.</p>' : `<form class="mf" id="mf">${canFile ? `<label class="btn btn-line btn-sm fileb" title="إرفاق ملف">${I.clip}<input type="file" id="mfile" multiple accept="${FILE_ACCEPT}" hidden></label>` : ''}<textarea class="inp" id="mtxt" rows="1" maxlength="4000" placeholder="اكتب رسالة…">${esc((UI.draft || {})[t.key] || '')}</textarea><button class="btn btn-teal" id="msend">${I.send}</button></form><div class="meta" id="mfn" style="padding:0 6px"></div>`}</div>`;
  }
  $('#app').innerHTML = shell(user, 'chat', `<div class="page-h"><div><h1>المحادثات</h1><p>${user.role === 'student' ? 'محادثة الفصل ومحادثة خاصة مع معلمك' : 'محادثة جماعية لكل فصل، ومحادثة خاصة مع كل طالب'}</p></div></div><div class="chatwrap ${t ? 'open' : ''}">${side}${main}</div>`);
  const cq = $('#cq'); if (cq) cq.oninput = e => { UI.chatQ = e.target.value.trim(); clearTimeout(UI.cqT); UI.cqT = setTimeout(() => { route(); const n = $('#cq'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 300); };
  if (!t) return;
  SOC.markRead(user, t.key); refreshBadges();
  const ml = $('#ml'); ml.scrollTop = ml.scrollHeight;
  $$('[data-delm]').forEach(b => b.onclick = async () => { if (!await confirmAction('حذف هذه الرسالة؟')) return; DB.messages = DB.messages.filter(m => m.id !== b.dataset.delm); save(); route(); });
  const co = $('#copen'); if (co) co.onchange = () => { if (!guardWrite(user)) return; t.cls.chatOpen = co.checked; save(); toast(co.checked ? 'يمكن للطلاب الكتابة الآن' : 'تم قفل الكتابة للطلاب'); };
  const f = $('#mf'); if (!f) return;
  const tx = $('#mtxt'); tx.focus();
  tx.oninput = () => { (UI.draft ||= {})[t.key] = tx.value; tx.style.height = 'auto'; tx.style.height = Math.min(tx.scrollHeight, 140) + 'px'; };
  tx.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(pointer:fine)').matches) { e.preventDefault(); f.requestSubmit(); } };
  const mfile = $('#mfile'); if (mfile) mfile.onchange = () => { $('#mfn').textContent = mfile.files.length ? '📎 ' + [...mfile.files].map(x => x.name).join('، ') : ''; };
  f.onsubmit = async e => {
    e.preventDefault(); const txt = tx.value.trim(), fl = mfile ? [...mfile.files] : [];
    if (!txt && !fl.length) return;
    if (user.role !== 'student' && !guardWrite(user)) return;
    const b = $('#msend'); b.disabled = true;
    try {
      const st = t.student; const base = {kind:'message', teacherId:t.teacherId, classId:t.group ? t.cls.id : null, studentId:st ? st.id : null, shared:true};
      const fs = fl.length ? await Files.upload(fl, base) : [];
      DB.messages.push({id:uid('m'), teacherId:t.teacherId, classId:t.group ? t.cls.id : null, studentId:t.group ? null : st.id, senderId:user.id, senderName:user.name, text:txt, fileIds:fs.map(x => x.id), at:Date.now()});
      if (UI.draft) delete UI.draft[t.key]; save(); route();
    } catch (err) { b.disabled = false; toast('تعذّر الإرسال: ' + (err.message || err)); }
  };
}};

/* =================== الحصص المباشرة =================== */
const jitsiUrl = () => 'https://meet.jit.si/HabibEdu-' + crypto.randomUUID().replace(/-/g, '').slice(0, 14);
const roomUrl = id => (location.protocol === 'https:' ? location.origin + location.pathname : 'https://habib-edu.local/') + '#room-' + id;
const joinHref = m => m.provider === 'inapp' ? '#room-' + m.id : m.url;
const mState = m => { const now = Date.now(), end = m.start + m.duration * 60e3; return now > end ? 'done' : now >= m.start - 10 * 60e3 ? 'live' : 'soon'; };
PAGES.live = {roles:['teacher','admin','student'], render(user) {
  const cls = SOC.classes(user), cids = new Set(cls.map(c => c.id)); const c = SOC.pick(user);
  const all = DB.meetings.filter(m => cids.has(m.classId));
  const up = all.filter(m => mState(m) !== 'done').sort((a, b) => a.start - b.start), past = all.filter(m => mState(m) === 'done').sort((a, b) => b.start - a.start).slice(0, 10);
  const cn = id => DB.classes.find(x => x.id === id)?.section || '';
  const row = m => { const s = mState(m), mod = SOC.canMod(user, m.teacherId);
    return `<div class="ccard mt ${s}"><div class="top"><div><h4>${esc(m.title)}</h4><div class="meta">${esc(cn(m.classId))} · ${fmtTime(m.start)} · ${nn(m.duration,'دقيقة')}</div></div>${s === 'live' ? '<span class="tag c-red">● الآن</span>' : s === 'soon' ? '<span class="tag c-navy">قادمة</span>' : '<span class="tag">انتهت</span>'}</div>
      <div class="acts">${s !== 'done' ? (s === 'live' || mod ? `<a class="btn btn-teal btn-sm" href="${esc(joinHref(m))}" ${m.provider === 'inapp' ? '' : 'target="_blank" rel="noopener"'}>${mod ? 'ابدأ الحصة' : 'انضم الآن'}</a>${m.provider === 'inapp' ? '<span class="tag c-teal">داخل المنصة</span>' : '<span class="tag">رابط خارجي</span>'}` : '<span class="meta">يتاح الدخول قبل الموعد بـ 10 دقائق</span>') : ''}
      ${mod ? `<button class="btn btn-line btn-sm" data-cp="${m.id}">نسخ الرابط</button><button class="btn btn-red btn-sm" data-delm="${m.id}">حذف</button>` : ''}</div></div>`; };
  const mod = c && SOC.canMod(user, c.teacherId);
  const inner = `<div class="page-h"><div><h1>الحصص المباشرة</h1><p>فصل مباشر داخل المنصة: صوت وفيديو وسبورة ذكية ومشاركة الشاشة وتحكم كامل في الطلاب – أو ضع رابط Teams / Zoom / Meet</p></div>
    ${mod ? '<div class="cta"><button class="btn btn-teal" id="bnow">● ابدأ حصة الآن</button><button class="btn btn-line" id="bsch">جدولة حصة</button></div>' : ''}</div>
  ${user.role !== 'student' && cls.length > 1 ? `<div class="toolbar"><select class="inp" id="fc">${classOptions(user, c?.id)}</select><span class="meta">«ابدأ الآن» يُنشئ حصة لهذا الفصل</span></div>` : ''}
  <h3 class="sec">القادمة والجارية</h3><div class="grid g3">${up.map(row).join('') || '<div class="card empty">لا توجد حصص قادمة.</div>'}</div>
  ${past.length ? `<h3 class="sec">السابقة</h3><div class="grid g3">${past.map(row).join('')}</div>` : ''}
  ${mod ? '<p class="meta" style="margin-top:12px">نصيحة: لعرض PowerPoint على السبورة احفظه PDF (ملف ← حفظ باسم ← PDF)، أو شارك شاشتك من الكمبيوتر لعرضه بالحركات.</p>' : ''}`;
  $('#app').innerHTML = shell(user, 'live', inner);
  const fc = $('#fc'); if (fc) fc.onchange = e => { UI.sel.cls = e.target.value; route(); };
  $$('[data-cp]').forEach(b => b.onclick = async () => { const m = DB.meetings.find(x => x.id === b.dataset.cp); const link = m.provider === 'inapp' ? roomUrl(m.id) : m.url; try { await navigator.clipboard.writeText(link); toast('تم نسخ الرابط ✔'); } catch { prompt('انسخ الرابط:', link); } });
  $$('[data-delm]').forEach(b => b.onclick = async () => { if (!await confirmAction('حذف هذه الحصة؟')) return; DB.meetings = DB.meetings.filter(x => x.id !== b.dataset.delm); save(); route(); });
  if (!mod) return;
  $('#bnow').onclick = () => {
    if (!guardWrite(user)) return; const id = uid('mt');
    DB.meetings.push({id, teacherId:c.teacherId, classId:c.id, title:'حصة مباشرة – ' + c.subject, start:Date.now(), duration:60, url:roomUrl(id), provider:'inapp', at:Date.now()});
    save(); toast('بدأت الحصة – أبلغنا طلابك تلقائيًا ✔'); go('room-' + id);
  };
  $('#bsch').onclick = async () => {
    if (!guardWrite(user)) return; const d = addDays(1);
    const v = await formDialog('جدولة حصة مباشرة', [
      {k:'title', label:'عنوان الحصة', value:'حصة مراجعة – ' + c.subject, required:true},
      {k:'cls', label:'الفصل', type:'select', value:c.id, options:cls.map(x => [x.id, x.section + ' · ' + x.subject])},
      {k:'date', label:'التاريخ', type:'date', value:isoDate(d), required:true}, {k:'time', label:'الوقت', type:'time', value:'19:00', required:true},
      {k:'duration', label:'المدة (دقيقة)', type:'number', value:45, attrs:'min="10" max="240"'},
      {k:'kind', label:'مكان الحصة', type:'select', value:'inapp', options:[['inapp', 'داخل المنصة (سبورة ذكية وتحكم كامل)'], ['link', 'رابط خارجي (Teams / Zoom / Meet)']]},
      {k:'url', label:'الرابط الخارجي (فقط إن اخترت رابط خارجي)', value:''},
    ], 'حفظ', v => v.kind === 'link' && !/^https:\/\//i.test(v.url) ? 'الصق رابط الاجتماع (يبدأ بـ https://)' : null);
    if (!v) return; const cc = DB.classes.find(x => x.id === v.cls);
    DB.meetings.push({id:uid('mt'), teacherId:cc.teacherId, classId:cc.id, title:v.title, start:new Date(v.date + 'T' + v.time).getTime(), duration:Math.max(10, +v.duration || 45), url:v.kind === 'link' ? v.url : 'https://habib-edu.app/room', provider:v.kind === 'link' ? 'external' : 'inapp', at:Date.now()}); const nm = DB.meetings[DB.meetings.length - 1]; if (nm.provider === 'inapp') nm.url = roomUrl(nm.id);
    save(); toast('تمت جدولة الحصة وأُبلغ الطلاب ✔'); route();
  };
}};

/* =================== التقويم =================== */
function calEvents(u) {
  const cids = new Set(SOC.classes(u).map(c => c.id)), cn = id => DB.classes.find(c => c.id === id)?.section || '', E = [];
  const st = SOC.student(u);
  DB.exams.filter(e => cids.has(e.classId) && !DB.assignments.some(a => a.examId === e.id)).forEach(e => E.push({date:e.date, kind:'exam', title:e.title, cls:cn(e.classId), href:u.role === 'student' ? 'student' : 'grades'}));
  DB.assignments.filter(a => cids.has(a.classId) && a.due).forEach(a => E.push({date:a.due, kind:'hw', title:'تسليم: ' + a.title, cls:cn(a.classId), href:u.role === 'student' ? 'shw' : 'assign-' + a.id}));
  DB.meetings.filter(m => cids.has(m.classId)).forEach(m => E.push({date:isoDate(new Date(m.start)), time:new Date(m.start).toLocaleTimeString('ar-EG', {hour:'2-digit', minute:'2-digit'}), kind:'live', title:m.title, cls:cn(m.classId), href:'live'}));
  return E.sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
}
PAGES.calendar = {roles:['teacher','admin','student'], render(user) {
  const now = new Date(); const ym = UI.calM || isoDate(now).slice(0, 7); const [Y, M] = ym.split('-').map(Number);
  const first = new Date(Y, M - 1, 1), days = new Date(Y, M, 0).getDate(), lead = first.getDay();
  const E = calEvents(user).filter(e => e.date.startsWith(ym)); const sel = UI.calD && UI.calD.startsWith(ym) ? UI.calD : null;
  const KL = {exam:'اختبار', hw:'واجب', live:'حصة مباشرة'};
  const cells = []; for (let i = 0; i < lead; i++) cells.push('<div class="cd x"></div>');
  for (let d = 1; d <= days; d++) { const ds = `${ym}-${String(d).padStart(2, '0')}`, ev = E.filter(e => e.date === ds);
    cells.push(`<button class="cd ${ds === today() ? 'td' : ''} ${ds === sel ? 'sel' : ''}" data-d="${ds}"><span class="n">${d}</span>${ev.slice(0, 3).map(e => `<i class="ev ${e.kind}">${esc(snip(e.title, 18))}</i>`).join('')}${ev.length > 3 ? `<i class="more">+${ev.length - 3}</i>` : ''}</button>`); }
  const agenda = (sel ? E.filter(e => e.date === sel) : E);
  const mname = first.toLocaleDateString('ar-EG', {month:'long', year:'numeric'});
  const inner = `<div class="page-h"><div><h1>التقويم</h1><p>الاختبارات ومواعيد تسليم الواجبات والحصص المباشرة</p></div></div>
  <div class="card"><div class="calh"><button class="btn btn-line btn-sm" id="cprev">→</button><b>${mname}</b><button class="btn btn-line btn-sm" id="cnext">←</button><button class="btn btn-line btn-sm" id="ctoday">اليوم</button></div>
    <div class="cal"><div class="wd">الأحد</div><div class="wd">الاثنين</div><div class="wd">الثلاثاء</div><div class="wd">الأربعاء</div><div class="wd">الخميس</div><div class="wd">الجمعة</div><div class="wd">السبت</div>${cells.join('')}</div>
    <div class="legend"><span><i class="ev exam"></i>اختبار</span><span><i class="ev hw"></i>واجب</span><span><i class="ev live"></i>حصة مباشرة</span></div></div>
  <div class="card" style="margin-top:14px"><h3>${sel ? fmtDate(sel) : 'كل مواعيد ' + mname} ${sel ? '<button class="lnk" id="call">عرض الشهر كله</button>' : ''}</h3>
    <ul class="list">${agenda.map(e => `<li><a href="#${e.href}" class="ag"><i class="ev ${e.kind}"></i><span><b>${esc(e.title)}</b><small class="meta">${KL[e.kind]} · ${esc(e.cls)}${sel ? '' : ' · ' + fmtDate(e.date)}${e.time ? ' · ' + e.time : ''}</small></span></a></li>`).join('') || '<li class="empty">لا توجد مواعيد.</li>'}</ul></div>`;
  $('#app').innerHTML = shell(user, 'calendar', inner);
  const shift = n => { const d = new Date(Y, M - 1 + n, 1); UI.calM = isoDate(d).slice(0, 7); UI.calD = null; route(); };
  $('#cprev').onclick = () => shift(-1); $('#cnext').onclick = () => shift(1); $('#ctoday').onclick = () => { UI.calM = null; UI.calD = today(); route(); };
  const ca = $('#call'); if (ca) ca.onclick = () => { UI.calD = null; route(); };
  $$('[data-d]').forEach(b => b.onclick = () => { UI.calD = b.dataset.d === UI.calD ? null : b.dataset.d; route(); });
}};

/* =================== التحديث اللحظي (السحابة) =================== */
const LIVE_PAGES = ['stream','chat','live','calendar','inbox','student','teacher'];
SOC.onLive = function (fresh) {
  refreshBadges();
  const u = currentUser(); if (!u) return;
  if (fresh && fresh.length && document.hidden && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
    const x = fresh[0]; try { new Notification('HABIB EDU', {body:x.text, icon:'icon-192.png', tag:'habibedu'}); } catch {}
  }
  const name = location.hash.slice(1).split('-')[0]; if (!LIVE_PAGES.includes(name)) return;
  const a = document.activeElement, typing = a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.id !== 'mtxt' && a.value;
  if (typing || document.querySelector('.modal')) return;
  if (name === 'chat') { const keep = $('#mtxt') && document.activeElement === $('#mtxt'); route(); if (keep && $('#mtxt')) $('#mtxt').focus(); }
  else { const y = window.scrollY; route(); window.scrollTo(0, y); }
};
if (typeof Cloud !== 'undefined') {
  Cloud.refreshSocial = async function () {
    if (!Cloud.on || !Cloud.uid) return;
    if (Cloud.busy || Cloud.status !== 'synced') { clearTimeout(Cloud.rsT); Cloud.rsT = setTimeout(Cloud.refreshSocial, 900); return; }
    const u = currentUser(); const before = u ? Math.max(SOC.seen(u), ...feed(u).map(x => x.at), 0) : 0;
    const tabs = [...SOCIAL, 'files', 'submissions', 'assignments'];
    try {
      const res = await Promise.all(tabs.map(t => Cloud.sb.from(t).select('*').limit(10000)));
      if (Cloud.busy || Cloud.status !== 'synced') { Cloud.rsT = setTimeout(Cloud.refreshSocial, 900); return; }
      tabs.forEach((t, i) => { if (res[i].error) return; DB[t] = res[i].data.map(MAP[t].from); Cloud.snap[t] = new Map(DB[t].map(x => [String(x.id), JSON.stringify(MAP[t].to(x))])); });
      SOC.onLive(u ? feed(u).filter(x => x.at > before) : []);
    } catch {}
  };
  Cloud.live = function () {
    if (!Cloud.on || !Cloud.uid || Cloud.ch) return;
    let t; const kick = () => { clearTimeout(t); t = setTimeout(Cloud.refreshSocial, 500); };
    Cloud.ch = Cloud.sb.channel('habib-live-' + Cloud.uid);
    SOCIAL.forEach(tb => Cloud.ch.on('postgres_changes', {event:'*', schema:'public', table:tb}, kick));
    Cloud.ch.subscribe();
  };
  const _pull = Cloud.pull;
  Cloud.pull = async function () {
    await _pull.apply(this, arguments);
    if (Cloud.uid) Cloud.live(); else if (Cloud.ch) { try { Cloud.sb.removeChannel(Cloud.ch); } catch {} Cloud.ch = null; }
  };
  setInterval(() => { if (Cloud.on && Cloud.uid && !document.hidden) Cloud.refreshSocial(); }, 45000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Cloud.on && Cloud.uid) Cloud.refreshSocial(); });
}

/* بيانات تجريبية للوضع المحلي */
function seedSocial(db, T) {
  const h = 3600e3, now = Date.now(), tn = db.users.find(u => u.id === T)?.name || 'المعلم';
  db.posts.push({id:'p1', teacherId:T, classId:'c1', authorId:T, authorName:tn, kind:'announce', text:'أهلًا بكم في صفحة الفصل 👋\nهنا ستجدون الإعلانات والمنشورات المهمة، ويمكنكم التعليق والسؤال.', fileIds:[], pinned:true, commentsOff:false, at:now - 30 * h});
  db.posts.push({id:'p2', teacherId:T, classId:'c1', authorId:T, authorName:tn, kind:'post', text:'سؤال للنقاش: لماذا تتشابه عناصر المجموعة الواحدة في خواصها الكيميائية؟', fileIds:[], pinned:false, commentsOff:false, at:now - 5 * h});
  db.comments.push({id:'cm1', postId:'p2', teacherId:T, authorId:'u_s1', authorName:db.students[0]?.name || 'طالب', text:'لأن لها نفس عدد إلكترونات التكافؤ.', at:now - 4 * h});
  db.likes.push({id:'l1', postId:'p1', teacherId:T, userId:'u_s1', at:now - 20 * h});
  db.messages.push({id:'m1', teacherId:T, classId:'c1', studentId:null, senderId:T, senderName:tn, text:'تذكير: الحصة المباشرة اليوم الساعة 7 مساءً.', fileIds:[], at:now - 3 * h});
  db.messages.push({id:'m2', teacherId:T, classId:null, studentId:'s1', senderId:'u_s1', senderName:db.students[0]?.name || 'طالب', text:'أستاذ، هل الواجب على صفحة 34 فقط؟', fileIds:[], at:now - 2 * h});
  const st = new Date(); st.setHours(19, 0, 0, 0);
  db.meetings.push({id:'mt1', teacherId:T, classId:'c1', title:'حصة مراجعة مباشرة – الوحدة الأولى', start:st.getTime() + 24 * h, duration:45, url:'https://meet.jit.si/HabibEdu-demo-room', provider:'jitsi', at:now - h});
}

;/* ==== profile.js ==== */
'use strict';
/* =========================================================
   HABIB EDU – الملف الشخصي: الصورة، الاسم، بيانات المدرسة، كلمة المرور
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
I.user = sv('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>');
I.cam = sv('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>');
NAV.teacher.push(['me','ملفي الشخصي',I.user]); NAV.admin.push(['me','ملفي',I.user]); NAV.student.push(['me','ملفي',I.user]);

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
  return _shellP(user, active, inner).replace(/<div class="avatar">([^<]*)<\/div>/, () => `<a href="#me" class="avatar" title="ملفي الشخصي">${avInner(user.avatar, user.name)}</a>`);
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

PAGES.me = {roles:['teacher','admin','student'], render(user) {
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
  $('#app').innerHTML = shell(user, 'me', inner);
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

;/* ==== room.js ==== */
'use strict';
/* =========================================================
   HABIB EDU – الفصل المباشر داخل المنصة
   صوت وفيديو المعلم · مشاركة الشاشة · سبورة ذكية · تحكم كامل للمعلم
   الاتصال مباشر بين الأجهزة (WebRTC) والإشارات عبر Supabase Realtime (قناة خاصة)
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
const PDFJS_BASE = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/';
const BW = 1600, BH = 900;                     // أبعاد السبورة المنطقية (16:9)
const COLORS = ['#0F172A', '#DC2626', '#2563EB', '#16A34A', '#D97706', '#7C3AED', '#DB2777', '#FFFFFF'];
const BGS = {white:'أبيض', grid:'مربعات', lines:'مسطّر', dark:'سبورة خضراء'};
let ROOM = null;
Object.assign(I, {
  mic: sv('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/>'),
  micoff: sv('<path d="M1 1l22 22M9 9v3a3 3 0 0 0 5.1 2.1M15 9.3V5a3 3 0 0 0-5.9-.6"/><path d="M17 16.9A7 7 0 0 1 5 12v-2M19 10v2a7 7 0 0 1-.1 1.2M12 19v3"/>'),
  cam: I.cam || sv('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
  screen: sv('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  hand: sv('<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8a8 8 0 0 0 16 0v-3a2 2 0 0 0-4 0"/>'),
  pen: sv('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  board: sv('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M6 21l2-4M18 21l-2-4M7 8l3 3 4-4 3 3"/>'),
  leave: sv('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
});

/* ---------- الإشارات: Supabase (قناة خاصة) أو BroadcastChannel محليًا ---------- */
class Signal {
  constructor(mid, onMsg) {
    this.onMsg = onMsg;
    if (Cloud.on) {
      this.ready = (async () => {
        const {data:{session}} = await Cloud.sb.auth.getSession();
        try { await Cloud.sb.realtime.setAuth(session?.access_token); } catch {}
        this.ch = Cloud.sb.channel('room:' + mid, {config:{private:true, broadcast:{self:false}}});
        this.ch.on('broadcast', {event:'s'}, ({payload}) => this.onMsg(payload));
        await new Promise((res, rej) => this.ch.subscribe((st, err) => { if (st === 'SUBSCRIBED') res(); else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') rej(err || new Error(st)); }));
      })();
    } else {
      this.bc = new BroadcastChannel('habib-room-' + mid); this.bc.onmessage = e => this.onMsg(e.data); this.ready = Promise.resolve();
    }
  }
  send(m) { try { if (this.ch) this.ch.send({type:'broadcast', event:'s', payload:m}); else this.bc.postMessage(m); } catch {} }
  close() { try { if (this.ch) Cloud.sb.removeChannel(this.ch); if (this.bc) this.bc.close(); } catch {} }
}
async function iceServers() {
  const list = [{urls:['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302']}];
  const t = DB.settings.turnUrl;
  if (t && /^https:\/\//.test(t)) { try { const r = await fetch(t); const j = await r.json(); if (Array.isArray(j)) list.push(...j); } catch {} }
  return list;
}
const iceDone = (pc, ms = 2500) => new Promise(res => { if (pc.iceGatheringState === 'complete') return res(); const t = setTimeout(res, ms); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); res(); } }); });
const rid = () => Math.random().toString(36).slice(2, 10);

/* ---------- السبورة: الملفات والخلفيات ---------- */
const BoardFiles = {
  urls:{}, imgs:{}, pdfs:{}, pages:{},
  async url(path) { if (this.urls[path]) return this.urls[path]; let u; if (Cloud.on) { const {data, error} = await Cloud.sb.storage.from('files').createSignedUrl(path, 6 * 3600); if (error) throw error; u = data.signedUrl; } else u = await Files.url(path); return (this.urls[path] = u); },
  img(path) { if (this.imgs[path]) return this.imgs[path]; const im = new Image(); im.crossOrigin = 'anonymous'; this.imgs[path] = im; this.url(path).then(u => { im.onload = () => Board.redraw(); im.src = u; }).catch(() => {}); return im; },
  async pdfjs() { if (this._lib) return this._lib; const lib = await import(PDFJS_BASE + 'pdf.min.mjs'); try { const code = await (await fetch(PDFJS_BASE + 'pdf.worker.min.mjs')).text(); lib.GlobalWorkerOptions.workerPort = new Worker(URL.createObjectURL(new Blob([code], {type:'text/javascript'})), {type:'module'}); } catch { lib.GlobalWorkerOptions.workerSrc = PDFJS_BASE + 'pdf.worker.min.mjs'; } return (this._lib = lib); },
  async pdf(path) { if (this.pdfs[path]) return this.pdfs[path]; this.pdfs[path] = (async () => { const lib = await this.pdfjs(); const u = await this.url(path); return lib.getDocument({url:u}).promise; })(); return this.pdfs[path]; },
  page(path, n) {   // canvas مصيّر لصفحة PDF (يُرسم عند الجاهزية)
    const k = path + '#' + n; if (this.pages[k]) return this.pages[k].canvas;
    const c = document.createElement('canvas'); this.pages[k] = {canvas:c, ready:false};
    this.pdf(path).then(async doc => { const pg = await doc.getPage(n); const v = pg.getViewport({scale:1}); const sc = Math.min(2400 / v.width, 1600 / v.height); const vp = pg.getViewport({scale:sc}); c.width = vp.width; c.height = vp.height; await pg.render({canvasContext:c.getContext('2d'), viewport:vp}).promise; this.pages[k].ready = true; Board.redraw(); }).catch(e => { this.pages[k].err = e; Board.redraw(); });
    return c;
  },
};

/* ---------- السبورة الذكية ---------- */
const Board = {
  pages:[], cur:0, tool:'pen', color:'#0F172A', width:4, live:{}, laser:null, undo:[], redo:[], cv:null, ctx:null, drawing:null,
  init(state) { this.pages = state?.pages?.length ? state.pages : [{id:rid(), bg:{type:'white'}, items:[]}]; this.cur = state?.cur || 0; this.live = {}; },
  page() { return this.pages[this.cur] || this.pages[0]; },
  state() { return {pages:this.pages, cur:this.cur}; },
  mount(cv) {
    this.cv = cv; this.ctx = cv.getContext('2d');
    const fit = () => { const box = cv.parentElement; if (!box) return; const w = box.clientWidth, h = box.clientHeight || w * 9 / 16; let cw = w, ch = w * 9 / 16; if (ch > h) { ch = h; cw = h * 16 / 9; } const dpr = Math.min(2, devicePixelRatio || 1); cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); this.redraw(); };
    this.fit = fit; fit(); new ResizeObserver(fit).observe(cv.parentElement);
    cv.addEventListener('pointerdown', e => this.down(e)); cv.addEventListener('pointermove', e => this.move(e)); ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => cv.addEventListener(t, e => this.up(e)));
  },
  xy(e) { const r = this.cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * BW * 10) / 10, Math.round((e.clientY - r.top) / r.height * BH * 10) / 10]; },
  canDraw() { return ROOM && (ROOM.host || ROOM.perm.draw); },
  /* ---- الرسم بالمؤشر ---- */
  down(e) {
    if (!this.canDraw()) return; const p = this.xy(e); e.preventDefault(); this.cv.setPointerCapture(e.pointerId);
    const T = this.tool;
    if (T === 'text') return this.addText(p);
    if (T === 'laser') { this.drawing = {t:'laser'}; return this.sendLaser(p); }
    if (T === 'eraser') { this.drawing = {t:'eraser'}; return this.eraseAt(p); }
    const it = {id:rid(), t:T, c:this.color, w:T === 'hl' ? this.width * 4 : this.width, by:ROOM.me.id};
    if (T === 'pen' || T === 'hl') it.pts = [p]; else { it.a = p; it.b = p; }
    this.drawing = it; this.live[it.id] = it; this.lastSent = 0; this.sentN = 0; this.redraw();
  },
  move(e) {
    const d = this.drawing; if (!d) { if (this.tool === 'laser' && ROOM?.host && e.buttons) this.sendLaser(this.xy(e)); return; }
    const p = this.xy(e);
    if (d.t === 'laser') return this.sendLaser(p);
    if (d.t === 'eraser') return this.eraseAt(p);
    if (d.pts) { const l = d.pts[d.pts.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 2) return; d.pts.push(p); } else d.b = p;
    this.redraw();
    const now = performance.now(); if (now - this.lastSent > 60) { this.lastSent = now; const pts = d.pts ? d.pts.slice(this.sentN) : null; if (d.pts) this.sentN = d.pts.length; Room.op({op:'live', page:this.page().id, item:d.pts ? {...d, pts:undefined} : d, pts}); }
  },
  up() {
    const d = this.drawing; this.drawing = null; if (!d || d.t === 'laser' || d.t === 'eraser') return;
    delete this.live[d.id];
    if (d.pts && d.pts.length < 2) d.pts.push([d.pts[0][0] + .5, d.pts[0][1] + .5]);
    Room.op({op:'add', page:this.page().id, item:d}, true);
  },
  async addText(p) {
    const v = await formDialog('كتابة نص على السبورة', [{k:'t', label:'النص', type:'textarea', required:true}, {k:'s', label:'حجم الخط', type:'select', value:'40', options:[['28', 'صغير'], ['40', 'متوسط'], ['60', 'كبير'], ['90', 'كبير جدًا']]}], 'إضافة');
    if (!v) return; Room.op({op:'add', page:this.page().id, item:{id:rid(), t:'text', c:this.color, s:+v.s, x:p[0], y:p[1], txt:v.t.slice(0, 500), by:ROOM.me.id}}, true);
  },
  eraseAt(p) {
    const pg = this.page(); const hit = pg.items.filter(it => (ROOM.host || it.by === ROOM.me.id) && this.hit(it, p)).map(it => it.id);
    if (hit.length) Room.op({op:'del', page:pg.id, ids:hit}, true);
  },
  hit(it, [x, y]) {
    const R = 14 + (it.w || 0);
    if (it.pts) return it.pts.some(q => Math.hypot(q[0] - x, q[1] - y) < R);
    if (it.a) { const [x1, y1] = it.a, [x2, y2] = it.b; if (it.t === 'line' || it.t === 'arrow') { const L = Math.hypot(x2 - x1, y2 - y1) || 1; const tt = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / (L * L))); return Math.hypot(x - (x1 + tt * (x2 - x1)), y - (y1 + tt * (y2 - y1))) < R; } return x >= Math.min(x1, x2) - R && x <= Math.max(x1, x2) + R && y >= Math.min(y1, y2) - R && y <= Math.max(y1, y2) + R; }
    if (it.t === 'text') { const w = it.s * .55 * Math.min(it.txt.length, 40); return x <= it.x + 10 && x >= it.x - w && y >= it.y - 10 && y <= it.y + it.s * 1.4 * (it.txt.split('\n').length); }
    if (it.t === 'img') return x >= it.x && x <= it.x + it.w && y >= it.y && y <= it.y + it.h;
    return false;
  },
  sendLaser(p) { const now = performance.now(); this.laser = {x:p[0], y:p[1], at:Date.now()}; this.redraw(); if (now - (this.lsT || 0) > 40) { this.lsT = now; Room.op({op:'laser', x:p[0], y:p[1]}); } },
  /* ---- تطبيق العمليات (محليًا أو القادمة من الشبكة) ---- */
  apply(o, mine) {
    const pg = o.page ? this.pages.find(x => x.id === o.page) : null;
    switch (o.op) {
      case 'live': { const it = this.live[o.item.id] || (this.live[o.item.id] = {...o.item, pts:o.item.t === 'pen' || o.item.t === 'hl' ? [] : undefined}); if (o.pts) it.pts.push(...o.pts); else Object.assign(it, o.item); it.page = o.page; break; }
      case 'add': if (pg && !pg.items.some(x => x.id === o.item.id)) pg.items.push(o.item); delete this.live[o.item.id]; if (mine) { this.undo.push({op:'add', page:o.page, item:o.item}); this.redo = []; } break;
      case 'del': if (pg) { const gone = pg.items.filter(x => o.ids.includes(x.id)); pg.items = pg.items.filter(x => !o.ids.includes(x.id)); if (mine && gone.length) { this.undo.push({op:'del', page:o.page, items:gone}); this.redo = []; } } break;
      case 'clear': if (pg) pg.items = []; break;
      case 'bg': if (pg) pg.bg = o.bg; break;
      case 'pages': this.pages.splice(o.at ?? this.pages.length, 0, ...o.pages); break;
      case 'delpage': if (this.pages.length > 1) { this.pages = this.pages.filter(x => x.id !== o.id); this.cur = Math.min(this.cur, this.pages.length - 1); } break;
      case 'goto': this.cur = Math.max(0, Math.min(this.pages.length - 1, o.cur)); break;
      case 'laser': this.laser = {x:o.x, y:o.y, at:Date.now()}; setTimeout(() => this.redraw(), 1300); break;
      case 'state': this.init(o.state); break;
    }
    if (o.op !== 'laser') Room.persist();
    this.redraw(); if (['pages', 'delpage', 'goto', 'state', 'bg'].includes(o.op)) Room.paintBar();
  },
  doUndo() { const u = this.undo.pop(); if (!u) return; if (u.op === 'add') { Room.op({op:'del', page:u.page, ids:[u.item.id]}); this.redo.push(u); } else { u.items.forEach(it => Room.op({op:'add', page:u.page, item:it})); this.redo.push(u); } },
  doRedo() { const u = this.redo.pop(); if (!u) return; if (u.op === 'add') Room.op({op:'add', page:u.page, item:u.item}); else Room.op({op:'del', page:u.page, ids:u.items.map(i => i.id)}); this.undo.push(u); },
  /* ---- الرسم على الشاشة ---- */
  redraw() {
    const cv = this.cv, x = this.ctx; if (!cv || !x || !cv.isConnected) return; const s = cv.width / BW, pg = this.page(); if (!pg) return;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
    const bg = pg.bg || {type:'white'};
    x.fillStyle = bg.type === 'dark' ? '#1E3A2F' : '#FFFFFF'; x.fillRect(0, 0, cv.width, cv.height);
    x.setTransform(s, 0, 0, s, 0, 0);
    if (bg.type === 'grid' || bg.type === 'lines') { x.strokeStyle = '#DBEAFE'; x.lineWidth = 1.2; x.beginPath(); for (let y = 45; y < BH; y += 45) { x.moveTo(0, y); x.lineTo(BW, y); } if (bg.type === 'grid') for (let X = 45; X < BW; X += 45) { x.moveTo(X, 0); x.lineTo(X, BH); } x.stroke(); }
    if (bg.type === 'pdf' || bg.type === 'img') {
      const src = bg.type === 'pdf' ? BoardFiles.page(bg.path, bg.n) : BoardFiles.img(bg.path);
      const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
      if (w && h && (bg.type === 'img' ? src.complete : BoardFiles.pages[bg.path + '#' + bg.n]?.ready)) { const k = Math.min(BW / w, BH / h); x.drawImage(src, (BW - w * k) / 2, (BH - h * k) / 2, w * k, h * k); }
      else { x.fillStyle = '#64748B'; x.font = '32px Cairo'; x.textAlign = 'center'; x.fillText(BoardFiles.pages[bg.path + '#' + bg.n]?.err ? 'تعذّر تحميل الملف' : 'جاري تحميل الصفحة…', BW / 2, BH / 2); }
    }
    for (const it of pg.items) this.item(x, it);
    for (const it of Object.values(this.live)) if (!it.page || it.page === pg.id) this.item(x, it);
    if (this.laser && Date.now() - this.laser.at < 1200) { x.fillStyle = 'rgba(239,68,68,.85)'; x.shadowColor = '#EF4444'; x.shadowBlur = 18; x.beginPath(); x.arc(this.laser.x, this.laser.y, 9, 0, 7); x.fill(); x.shadowBlur = 0; }
  },
  item(x, it) {
    x.save(); x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = it.c || '#0F172A'; x.lineWidth = it.w || 4;
    if (it.t === 'hl') x.globalAlpha = .35;
    if (it.pts && it.pts.length) { const P = it.pts; x.beginPath(); x.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) x.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); const l = P[P.length - 1]; x.lineTo(l[0], l[1]); x.stroke(); }
    else if (it.a) {
      const [x1, y1] = it.a, [x2, y2] = it.b; x.beginPath();
      if (it.t === 'line' || it.t === 'arrow') { x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); if (it.t === 'arrow') { const an = Math.atan2(y2 - y1, x2 - x1), L = 14 + it.w * 3; x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - L * Math.cos(an - .45), y2 - L * Math.sin(an - .45)); x.lineTo(x2 - L * Math.cos(an + .45), y2 - L * Math.sin(an + .45)); x.closePath(); x.fill(); } }
      else if (it.t === 'rect') { x.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)); }
      else if (it.t === 'ellipse') { x.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2 || 1, Math.abs(y2 - y1) / 2 || 1, 0, 0, 7); x.stroke(); }
    }
    else if (it.t === 'text') { x.font = `700 ${it.s}px Cairo, sans-serif`; x.direction = 'rtl'; x.textAlign = 'right'; x.textBaseline = 'top'; it.txt.split('\n').forEach((ln, i) => x.fillText(ln, it.x, it.y + i * it.s * 1.35)); }
    else if (it.t === 'img') { const im = BoardFiles.img(it.path); if (im.complete && im.naturalWidth) x.drawImage(im, it.x, it.y, it.w, it.h); else { x.strokeStyle = '#CBD5E1'; x.setLineDash([8, 8]); x.strokeRect(it.x, it.y, it.w, it.h); } }
    x.restore();
  },
  png() { return this.cv.toDataURL('image/png'); },
};

/* ---------- الفصل المباشر ---------- */
const Room = {
  /* إنشاء الغرفة */
  async open(user, m) {
    const host = SOC.canMod(user, m.teacherId);
    ROOM = {mid:m.id, m, me:user, host, peers:new Map(), sig:null, local:{mic:null, cam:null, screen:null}, chat:[], perm:{mic:false, draw:false, chat:true}, hand:false, locked:false, chatOff:false, banned:new Set(), speaker:null, view:'board', seen:new Map(), hostPresent:false, ended:false, panel:innerWidth > 900 ? 'people' : null};
    const saved = host ? (() => { try { return JSON.parse(localStorage.getItem('habibedu.board.' + m.id) || 'null'); } catch { return null; } })() : null;
    Board.init(saved); Board.undo = []; Board.redo = [];
    this.render();
    ROOM.ice = await iceServers();
    ROOM.sig = new Signal(m.id, msg => this.onSig(msg).catch(e => console.warn(e)));
    try { await ROOM.sig.ready; } catch (e) { this.status('تعذّر الاتصال بخادم الإشارات: ' + (e?.message || e)); return; }
    if (host) {
      this.status('أنت في الحصة – بانتظار الطلاب'); ROOM.sig.send({t:'host', from:user.id});
      ROOM.hb = setInterval(() => ROOM && ROOM.sig.send({t:'host', from:user.id}), 20000);
    } else {
      this.status('جاري الاتصال بالمعلم…'); this.hello(); ROOM.hb = setInterval(() => { if (ROOM && !this.hostPeer()?.connected) this.hello(); }, 7000);
    }
  },
  hello() { const st = SOC.student(ROOM.me); ROOM.sig.send({t:'hello', from:ROOM.me.id, name:ROOM.me.name, sid:st?.id || null}); },
  hostPeer() { return [...ROOM.peers.values()][0]; },
  status(t) { const e = $('#rmst'); if (e) e.textContent = t; },
  persist() { if (!ROOM?.host) return; clearTimeout(ROOM.psT); ROOM.psT = setTimeout(() => { try { localStorage.setItem('habibedu.board.' + ROOM.mid, JSON.stringify(Board.state())); } catch {} }, 600); },

  /* رسائل الإشارة */
  async onSig(msg) {
    if (!ROOM || ROOM.ended || (msg.to && msg.to !== ROOM.me.id)) return;
    if (ROOM.host) {
      if (msg.t === 'hello') {
        if (ROOM.banned.has(msg.from)) return ROOM.sig.send({t:'deny', to:msg.from, why:'تم إخراجك من هذه الحصة.'});
        if (ROOM.locked && !ROOM.peers.has(msg.from)) return ROOM.sig.send({t:'deny', to:msg.from, why:'أغلق المعلم الدخول إلى الحصة.'});
        if (Cloud.on && msg.sid && !DB.students.some(s => s.id === msg.sid && s.classId === ROOM.m.classId)) return;
        const old = ROOM.peers.get(msg.from); if (old && old.pc.connectionState === 'connected') return;
        if (old) this.drop(msg.from, true);
        await this.addPeer(msg);
      } else if (msg.t === 'answer') { const p = ROOM.peers.get(msg.from); if (p && p.pc.signalingState === 'have-local-offer') await p.pc.setRemoteDescription(msg.sdp); }
    } else {
      if (msg.t === 'host') { ROOM.hostPresent = true; if (!this.hostPeer()?.connected) this.hello(); }
      else if (msg.t === 'offer') await this.acceptOffer(msg);
      else if (msg.t === 'deny') { this.status(msg.why); ROOM.ended = true; toast(msg.why); }
    }
  },

  /* المعلم: اتصال جديد بطالب */
  async addPeer(msg) {
    const pc = new RTCPeerConnection({iceServers:ROOM.ice});
    const p = {uid:msg.from, name:msg.name, sid:msg.sid, pc, dc:null, hand:false, mic:'off', draw:false, connected:false, at:Date.now(), audioEl:null, track:null};
    ROOM.peers.set(msg.from, p); if (msg.sid) ROOM.seen.set(msg.sid, {name:msg.name, at:Date.now()});
    p.tA = pc.addTransceiver(ROOM.local.mic || 'audio', {direction:'sendrecv'});
    p.tF = pc.addTransceiver('audio', {direction:'sendonly'});
    p.tV = pc.addTransceiver('video', {direction:'sendonly'});
    const vt = ROOM.local.screen || ROOM.local.cam; if (vt) p.tV.sender.replaceTrack(vt);
    if (ROOM.speaker && ROOM.speaker !== p.uid) { const sp = ROOM.peers.get(ROOM.speaker); if (sp?.track) p.tF.sender.replaceTrack(sp.track); }
    this.capVideo(p);
    pc.ontrack = e => { if (e.track.kind !== 'audio') return; p.track = e.track; const a = new Audio(); a.autoplay = true; a.srcObject = new MediaStream([e.track]); a.muted = p.mic !== 'on'; p.audioEl = a; a.play().catch(() => {}); if (ROOM.speaker === p.uid) this.setSpeaker(p.uid); };
    p.dc = pc.createDataChannel('ctl', {ordered:true});
    p.dc.onopen = () => { p.connected = true; this.sendTo(p, {t:'state', board:Board.state(), chat:ROOM.chat.slice(-50), perm:{mic:p.mic !== 'off', draw:p.draw, chat:!ROOM.chatOff}, view:ROOM.view, speaker:ROOM.speaker, title:ROOM.m.title}); this.paintPeople(); this.status(`متصل: ${nn(this.count(),'طالب')}`); };
    p.dc.onmessage = e => { try { this.fromStudent(p, JSON.parse(e.data)); } catch {} };
    pc.onconnectionstatechange = () => { const s = pc.connectionState; if (s === 'failed' || s === 'closed') this.drop(p.uid); if (s === 'connected') p.connected = true; this.paintPeople(); };
    await pc.setLocalDescription(); await iceDone(pc);
    ROOM.sig.send({t:'offer', to:p.uid, from:ROOM.me.id, sdp:pc.localDescription.toJSON()});
    this.paintPeople();
  },
  capVideo(p) { try { const ps = p.tV.sender.getParameters(); if (!ps.encodings?.length) return; ps.encodings[0].maxBitrate = ROOM.local.screen ? 900000 : 350000; ps.encodings[0].maxFramerate = ROOM.local.screen ? 8 : 20; p.tV.sender.setParameters(ps).catch(() => {}); } catch {} },
  drop(uid, silent) { const p = ROOM.peers.get(uid); if (!p) return; try { p.pc.close(); } catch {} if (p.audioEl) p.audioEl.srcObject = null; ROOM.peers.delete(uid); if (ROOM.speaker === uid) this.setSpeaker(null); if (!silent) { this.paintPeople(); this.status(`متصل: ${nn(this.count(),'طالب')}`); } },
  count() { return [...ROOM.peers.values()].filter(p => p.connected).length; },
  sendTo(p, m) { try { if (p.dc?.readyState === 'open') p.dc.send(JSON.stringify(m)); } catch {} },
  toAll(m, except) { for (const p of ROOM.peers.values()) if (p.uid !== except) this.sendTo(p, m); },

  /* المعلم: رسائل الطالب */
  fromStudent(p, m) {
    if (m.t === 'hand') { p.hand = !!m.v; this.paintPeople(); if (m.v) toast(`✋ ${p.name} يرفع يده`); }
    else if (m.t === 'chat') { if (ROOM.chatOff) return; const c = {from:p.uid, name:p.name, text:String(m.text).slice(0, 500), at:Date.now()}; ROOM.chat.push(c); this.toAll({t:'chat', c}); this.paintChat(); }
    else if (m.t === 'react') { const e = ['👍', '❤️', '👏', '😂', '❓', '✅'].includes(m.e) ? m.e : null; if (e) { this.toAll({t:'react', e, name:p.name}); this.floatReact(e, p.name); } }
    else if (m.t === 'op') { if (!p.draw) return; const o = m.o; if (!['live', 'add', 'del'].includes(o.op)) return; if (o.item) o.item.by = p.uid; if (o.op === 'del') { const pg = Board.pages.find(x => x.id === o.page); o.ids = (o.ids || []).filter(id => pg?.items.find(i => i.id === id)?.by === p.uid); } Board.apply(o); this.toAll({t:'op', o}, p.uid); }
    else if (m.t === 'micstate') { p.mic = p.mic === 'off' ? 'off' : (m.on ? 'on' : 'allowed'); if (p.audioEl) p.audioEl.muted = p.mic !== 'on'; this.paintPeople(); }
  },
  /* عمليات السبورة (من المعلم أو طالب مسموح له) */
  op(o, mine) {
    if (!ROOM) return;
    if (ROOM.host) { if (o.op !== 'laser' && o.op !== 'live') Board.apply(o, mine); this.toAll({t:'op', o}); }
    else { if (!ROOM.perm.draw) return; if (o.op === 'add' || o.op === 'del') Board.apply(o, mine); const hp = this.hostPeer(); if (hp) this.sendTo(hp, {t:'op', o}); }
  },

  /* الطالب: قبول عرض المعلم */
  async acceptOffer(msg) {
    const old = this.hostPeer(); if (old) { try { old.pc.close(); } catch {} ROOM.peers.clear(); }
    const pc = new RTCPeerConnection({iceServers:ROOM.ice});
    const p = {uid:msg.from, pc, dc:null, connected:false}; ROOM.peers.set(msg.from, p);
    pc.ontrack = e => {
      const i = pc.getTransceivers().indexOf(e.transceiver);
      if (e.track.kind === 'audio') { const a = $('#rma' + i) || Object.assign(document.createElement('audio'), {id:'rma' + i, autoplay:true}); a.srcObject = new MediaStream([e.track]); if (!a.isConnected) document.body.appendChild(a); a.play().catch(() => this.needTap()); }
      else { ROOM.vtrack = e.track; this.attachVideo(); }
    };
    pc.ondatachannel = e => { p.dc = e.channel; p.dc.onopen = () => { p.connected = true; this.status('متصل بالحصة ✔'); this.paintBar(); }; p.dc.onmessage = ev => { try { this.fromHost(JSON.parse(ev.data)); } catch {} }; p.dc.onclose = () => { p.connected = false; if (ROOM && !ROOM.ended) { this.status('انقطع الاتصال – جاري إعادة المحاولة…'); this.hello(); } }; };
    pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') { this.status('تعذّر الاتصال المباشر – جاري إعادة المحاولة…'); setTimeout(() => ROOM && this.hello(), 3000); } };
    await pc.setRemoteDescription(msg.sdp);
    const tr = pc.getTransceivers(); if (tr[0]) tr[0].direction = 'sendrecv';
    if (ROOM.local.mic && tr[0]) tr[0].sender.replaceTrack(ROOM.local.mic);
    await pc.setLocalDescription(); await iceDone(pc);
    ROOM.sig.send({t:'answer', to:msg.from, from:ROOM.me.id, sdp:pc.localDescription.toJSON()});
  },
  needTap() { const b = $('#rmtap'); if (b) b.classList.remove('hidden'); },
  attachVideo() { const v = $('#rmvid'); if (!v) return; if (ROOM.vtrack) { v.srcObject = new MediaStream([ROOM.vtrack]); v.play().catch(() => {}); } this.paintStage(); },
  /* الطالب: رسائل المعلم */
  fromHost(m) {
    if (m.t === 'state') { Board.init(m.board); Board.redraw(); ROOM.chat = m.chat || []; ROOM.perm = m.perm; ROOM.view = m.view; ROOM.speaker = m.speaker; this.paintBar(); this.paintChat(); this.paintStage(); }
    else if (m.t === 'op') Board.apply(m.o);
    else if (m.t === 'chat') { ROOM.chat.push(m.c); this.paintChat(); }
    else if (m.t === 'react') this.floatReact(m.e, m.name);
    else if (m.t === 'perm') { const was = ROOM.perm; ROOM.perm = {...ROOM.perm, ...m.perm}; if (!ROOM.perm.mic && ROOM.local.mic) this.micOff(); if (ROOM.perm.mic && !was.mic) toast('🎤 أعطاك المعلم الكلمة – اضغط زر المايك للتحدث'); if (ROOM.perm.draw && !was.draw) toast('✏️ يمكنك الآن الكتابة على السبورة'); if (!ROOM.perm.draw) Board.tool = 'pen'; this.paintBar(); }
    else if (m.t === 'view') { ROOM.view = m.view; this.paintStage(); }
    else if (m.t === 'speaker') { ROOM.speaker = m.uid; }
    else if (m.t === 'kick') { this.leave(true); toast('أخرجك المعلم من الحصة.'); go('live'); }
    else if (m.t === 'end') { this.leave(true); toast('انتهت الحصة – شكرًا لحضورك 🌟'); go('live'); }
  },

  /* ---------- أدوات المعلم ---------- */
  setPerm(uid, k, v) {
    const p = ROOM.peers.get(uid); if (!p) return;
    if (k === 'mic') { p.mic = v ? 'allowed' : 'off'; if (p.audioEl) p.audioEl.muted = true; if (v) { for (const q of ROOM.peers.values()) if (q !== p && q.mic !== 'off') { q.mic = 'off'; if (q.audioEl) q.audioEl.muted = true; this.sendTo(q, {t:'perm', perm:{mic:false}}); } this.setSpeaker(uid); p.hand = false; } else if (ROOM.speaker === uid) this.setSpeaker(null); }
    if (k === 'draw') p.draw = v;
    this.sendTo(p, {t:'perm', perm:{[k]:v}}); this.paintPeople();
  },
  setSpeaker(uid) {
    ROOM.speaker = uid; const sp = uid ? ROOM.peers.get(uid) : null;
    for (const p of ROOM.peers.values()) p.tF?.sender.replaceTrack(sp?.track && p.uid !== uid ? sp.track : null).catch(() => {});
    this.toAll({t:'speaker', uid});
  },
  muteAll() { for (const p of ROOM.peers.values()) if (p.mic !== 'off') { p.mic = 'off'; if (p.audioEl) p.audioEl.muted = true; this.sendTo(p, {t:'perm', perm:{mic:false}}); } this.setSpeaker(null); this.paintPeople(); toast('تم كتم جميع الطلاب'); },
  async kick(uid) { const p = ROOM.peers.get(uid); if (!p || !await confirmAction(`إخراج ${p.name} من الحصة؟ لن يستطيع العودة لهذه الحصة.`)) return; ROOM.banned.add(uid); this.sendTo(p, {t:'kick'}); setTimeout(() => this.drop(uid), 400); },
  async endClass() {
    if (!await confirmAction('إنهاء الحصة لجميع الطلاب؟')) return;
    this.toAll({t:'end'}); const m = DB.meetings.find(x => x.id === ROOM.mid);
    if (m && Date.now() < m.start + m.duration * 60e3) { m.duration = Math.max(5, Math.ceil((Date.now() - m.start) / 60e3)); save(); }
    setTimeout(() => { this.leave(true); go('live'); }, 300);
  },
  attendance() {
    const user = currentUser(); if (!guardWrite(user)) return;
    const date = today(); let n = 0;
    for (const [sid] of ROOM.seen) { const st = DB.students.find(s => s.id === sid); if (!st) continue; let r = DB.daily.find(d => d.studentId === sid && d.date === date); if (!r) { DB.daily.push({id:uid('d'), studentId:sid, classId:st.classId, date, status:'present', part:0, book:null, notebook:null, hw:null, activity:null, beh:'', aca:''}); n++; } else if (r.status !== 'present') { r.status = 'present'; n++; } }
    log(`تسجيل حضور الحصة المباشرة «${ROOM.m.title}» (${nn(ROOM.seen.size,'طالب')})`); save(); toast(`تم تسجيل حضور ${nn(ROOM.seen.size,'طالب')} ✔`);
  },
  /* ---------- الوسائط ---------- */
  async micOn() {
    if (!ROOM.host && !ROOM.perm.mic) return toast('انتظر حتى يعطيك المعلم الكلمة ✋');
    try { const s = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true, autoGainControl:true}}); ROOM.local.mic = s.getAudioTracks()[0]; }
    catch { return toast('لم يُسمح باستخدام الميكروفون – فعّله من إعدادات المتصفح.'); }
    for (const p of ROOM.peers.values()) { const t = ROOM.host ? p.tA : p.pc.getTransceivers()[0]; t?.sender.replaceTrack(ROOM.local.mic).catch(() => {}); }
    if (!ROOM.host) { const hp = this.hostPeer(); if (hp) this.sendTo(hp, {t:'micstate', on:true}); }
    this.paintBar();
  },
  micOff() {
    if (ROOM.local.mic) { ROOM.local.mic.stop(); ROOM.local.mic = null; }
    for (const p of ROOM.peers.values()) { const t = ROOM.host ? p.tA : p.pc.getTransceivers()[0]; t?.sender.replaceTrack(null).catch(() => {}); }
    if (!ROOM.host) { const hp = this.hostPeer(); if (hp) this.sendTo(hp, {t:'micstate', on:false}); }
    this.paintBar();
  },
  async camToggle() {
    if (ROOM.local.cam) { ROOM.local.cam.stop(); ROOM.local.cam = null; }
    else { try { const s = await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640}, height:{ideal:360}, frameRate:{ideal:20}}}); ROOM.local.cam = s.getVideoTracks()[0]; } catch { return toast('لم يُسمح باستخدام الكاميرا.'); } }
    if (!ROOM.local.screen) this.pushVideo(ROOM.local.cam);
    this.paintBar();
  },
  async screenToggle() {
    if (ROOM.local.screen) { ROOM.local.screen.stop(); ROOM.local.screen = null; this.pushVideo(ROOM.local.cam); this.setView('board'); }
    else {
      if (!navigator.mediaDevices?.getDisplayMedia) return toast('مشاركة الشاشة متاحة من متصفح الكمبيوتر فقط.');
      try { const s = await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:8, max:12}}, audio:false}); ROOM.local.screen = s.getVideoTracks()[0]; ROOM.local.screen.contentHint = 'detail'; ROOM.local.screen.onended = () => { if (ROOM?.local.screen) this.screenToggle(); }; } catch { return; }
      this.pushVideo(ROOM.local.screen); this.setView('screen');
    }
    this.paintBar();
  },
  pushVideo(track) { for (const p of ROOM.peers.values()) { p.tV?.sender.replaceTrack(track || null).catch(() => {}); this.capVideo(p); } const v = $('#rmvid'); if (v) { v.srcObject = track ? new MediaStream([track]) : null; v.muted = true; v.play().catch(() => {}); } this.paintStage(); },
  setView(v) { ROOM.view = v; this.toAll({t:'view', view:v}); this.paintStage(); },

  /* ---------- رفع ملفات على السبورة ---------- */
  async upload(fl) {
    const f = fl[0]; if (!f) return; const user = currentUser();
    if (/\.(pptx?|ppsx?)$/i.test(f.name) || /powerpoint|presentation/.test(f.type)) {
      return formDialog('عرض PowerPoint على السبورة', [{type:'html', html:'<p style="line-height:1.9">المتصفح لا يعرض ملفات PowerPoint مباشرة. لديك طريقتان:</p><ol style="margin:8px 22px;line-height:2"><li><b>للكتابة فوق الشرائح:</b> افتح العرض في PowerPoint ← <b>ملف ← حفظ باسم ← PDF</b> ثم ارفع ملف PDF هنا، فتصبح كل شريحة صفحة على السبورة.</li><li><b>للعرض بالحركات والانتقالات:</b> شغّل العرض على الكمبيوتر واضغط زر <b>مشاركة الشاشة</b>.</li></ol>'}], 'فهمت');
    }
    const isPdf = /pdf/.test(f.type) || /\.pdf$/i.test(f.name), isImg = /^image\//.test(f.type);
    if (!isPdf && !isImg) return toast('الملفات المدعومة على السبورة: PDF والصور.');
    if (f.size > FILE_MAX) return toast('الحد الأقصى 25 ميجابايت.');
    try {
      toast('جاري رفع الملف…');
      const [rec] = await Files.upload([f], {kind:'post', teacherId:ROOM.m.teacherId, classId:ROOM.m.classId, shared:true, meta:{type:'سبورة', room:ROOM.mid}});
      save(); await this.synced();
      if (isImg) {
        const im = new Image(); im.src = URL.createObjectURL(f); await im.decode().catch(() => {});
        const k = Math.min(BW * .6 / (im.naturalWidth || 800), BH * .7 / (im.naturalHeight || 600)), w = (im.naturalWidth || 800) * k, h = (im.naturalHeight || 600) * k;
        this.op({op:'add', page:Board.page().id, item:{id:rid(), t:'img', path:rec.path, x:(BW - w) / 2, y:(BH - h) / 2, w, h, by:user.id}}, true);
      } else {
        const doc = await BoardFiles.pdf(rec.path); const n = Math.min(doc.numPages, 80);
        const pages = Array.from({length:n}, (_, i) => ({id:rid(), bg:{type:'pdf', path:rec.path, n:i + 1, name:f.name}, items:[]}));
        const at = Board.cur + 1; this.op({op:'pages', at, pages}); this.op({op:'goto', cur:at});
        toast(`تمت إضافة ${nn(n,'صفحة')} من «${f.name}» ✔`);
      }
    } catch (e) { toast('تعذّر رفع الملف: ' + (Cloud.on ? Cloud.err(e) : e.message || e)); }
  },
  synced() { return new Promise(res => { if (!Cloud.on) return res(); let n = 0; const t = setInterval(() => { if ((Cloud.status === 'synced' && !Cloud.timer && !Cloud.busy) || ++n > 60) { clearInterval(t); res(); } }, 250); }); },

  /* ---------- الخروج ---------- */
  leave(silent) {
    if (!ROOM) return; const R = ROOM; ROOM = null; R.ended = true;
    clearInterval(R.hb); try { localStorage.setItem('habibedu.board.' + R.mid, JSON.stringify(Board.state())); } catch {}
    for (const t of [R.local.mic, R.local.cam, R.local.screen]) try { t?.stop(); } catch {}
    for (const p of R.peers.values()) { try { p.pc.close(); } catch {} if (p.audioEl) p.audioEl.srcObject = null; }
    $$('audio[id^="rma"]').forEach(a => a.remove());
    R.sig?.close(); document.body.classList.remove('in-room');
  },

  /* ---------- الواجهة ---------- */
  render() {
    const R = ROOM, h = R.host, cls = DB.classes.find(c => c.id === R.m.classId);
    document.body.classList.add('in-room');
    $('#app').innerHTML = `<div class="room">
      <div class="rtop"><button class="btn btn-ghost btn-sm" id="rmback" title="خروج">${I.leave}</button><div class="rt"><b>${esc(R.m.title)}</b><small id="rmst">جاري التحضير…</small></div><span class="tag c-red live-dot">● مباشر</span><span id="rmtime" class="rmtime"></span></div>
      <div class="rbody"><div class="stage" id="stage">
          <div class="bwrap" id="bwrap"><canvas id="bcv"></canvas></div>
          <video id="rmvid" class="rmvid hidden" playsinline autoplay muted></video>
          <button class="btn btn-gold hidden" id="rmtap">اضغط لتشغيل الصوت 🔊</button>
          <div id="reacts" class="reacts"></div>
        </div>
        <div class="btools" id="btools"></div>
        <aside class="rside ${R.panel ? '' : 'hidden'}" id="rside"><div class="tabs"><button data-pn="people" class="${R.panel === 'people' ? 'on' : ''}">المشاركون</button><button data-pn="chat" class="${R.panel === 'chat' ? 'on' : ''}">الدردشة</button></div><div id="rpanel"></div></aside>
      </div>
      <div class="rbar" id="rbar"></div></div>`;
    Board.mount($('#bcv'));
    $('#rmback').onclick = async () => { if (h ? await confirmAction('مغادرة الحصة؟ (الطلاب سيبقون متصلين بانتظار عودتك – لإنهاء الحصة للجميع استخدم «إنهاء الحصة»)') : true) { this.leave(); go('live'); } };
    $('#rmtap').onclick = () => { $$('audio[id^="rma"]').forEach(a => a.play().catch(() => {})); $('#rmtap').classList.add('hidden'); };
    $$('[data-pn]').forEach(b => b.onclick = () => { R.panel = b.dataset.pn; $$('[data-pn]').forEach(x => x.classList.toggle('on', x === b)); this.paintSide(); });
    const t0 = R.m.start; clearInterval(R.tT); R.tT = setInterval(() => { const e = $('#rmtime'); if (!e || !ROOM) return clearInterval(R.tT); const s = Math.max(0, Math.floor((Date.now() - t0) / 1000)); e.textContent = `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000);
    this.paintBar(); this.paintSide(); this.paintStage();
  },
  paintStage() {
    const v = $('#rmvid'), bw = $('#bwrap'); if (!v || !ROOM) return;
    const hasV = ROOM.host ? !!(ROOM.local.screen || ROOM.local.cam) : !!(ROOM.vtrack && ROOM.vtrack.readyState === 'live' && !ROOM.vtrack.muted);
    const screen = ROOM.view === 'screen';
    v.classList.toggle('hidden', !hasV && !screen); v.classList.toggle('full', screen); bw.classList.toggle('hidden', screen);
    if (!ROOM.host && ROOM.vtrack) { ROOM.vtrack.onunmute = () => this.paintStage(); ROOM.vtrack.onmute = () => this.paintStage(); }
    Board.fit?.();
  },
  paintBar() {
    const R = ROOM; if (!R || !$('#rbar')) return; const h = R.host, canDraw = h || R.perm.draw;
    const btn = (id, ic, t, on, cls = '') => `<button class="rb ${on ? 'on' : ''} ${cls}" id="${id}" title="${t}">${ic}<span>${t}</span></button>`;
    $('#rbar').innerHTML = [
      h || R.perm.mic ? btn('bmic', R.local.mic ? I.mic : I.micoff, R.local.mic ? 'كتم المايك' : 'فتح المايك', !!R.local.mic, R.local.mic ? '' : 'off') : '',
      h ? btn('bcam', I.cam, R.local.cam ? 'إيقاف الكاميرا' : 'الكاميرا', !!R.local.cam) : '',
      h ? btn('bscr', I.screen, R.local.screen ? 'إيقاف المشاركة' : 'مشاركة الشاشة', !!R.local.screen) : '',
      h && R.local.screen ? btn('bview', I.board, R.view === 'screen' ? 'عرض السبورة' : 'عرض الشاشة', false) : '',
      !h ? btn('bhand', I.hand, R.hand ? 'إنزال اليد' : 'رفع اليد', R.hand) : '',
      !h ? `<div class="rx">${['👍', '❤️', '👏', '😂', '❓'].map(e => `<button data-rx="${e}">${e}</button>`).join('')}</div>` : '',
      btn('bside', I.users, 'المشاركون والدردشة', !!R.panel),
      h ? btn('bend', I.leave, 'إنهاء الحصة', false, 'danger') : btn('bleave', I.leave, 'مغادرة', false, 'danger'),
    ].join('');
    const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
    on('bmic', () => R.local.mic ? this.micOff() : this.micOn()); on('bcam', () => this.camToggle()); on('bscr', () => this.screenToggle());
    on('bview', () => this.setView(R.view === 'screen' ? 'board' : 'screen'));
    on('bhand', () => { R.hand = !R.hand; const hp = this.hostPeer(); if (hp) this.sendTo(hp, {t:'hand', v:R.hand}); this.paintBar(); });
    on('bside', () => { R.panel = R.panel ? null : 'people'; $('#rside').classList.toggle('hidden', !R.panel); this.paintSide(); this.paintBar(); setTimeout(() => Board.fit(), 50); });
    on('bend', () => this.endClass()); on('bleave', () => { this.leave(); go('live'); });
    $$('[data-rx]').forEach(b => b.onclick = () => { const hp = this.hostPeer(); if (hp) this.sendTo(hp, {t:'react', e:b.dataset.rx}); this.floatReact(b.dataset.rx, 'أنت'); });
    /* أدوات السبورة */
    const T = $('#btools'); if (!canDraw) { T.innerHTML = `<span class="meta">صفحة ${Board.cur + 1} / ${Board.pages.length}</span>`; return; }
    const tools = [['pen', '✏️', 'قلم'], ['hl', '🖍️', 'هايلايتر'], ['eraser', '🧽', 'ممحاة'], ['line', '╱', 'خط'], ['arrow', '➜', 'سهم'], ['rect', '▭', 'مستطيل'], ['ellipse', '◯', 'دائرة'], ['text', 'T', 'نص'], ...(h ? [['laser', '🔴', 'مؤشر ليزر']] : [])];
    T.innerHTML = `<div class="tg">${tools.map(([k, ic, t]) => `<button class="tb ${Board.tool === k ? 'on' : ''}" data-tool="${k}" title="${t}">${ic}</button>`).join('')}</div>
      <div class="tg">${COLORS.map(c => `<button class="sw ${Board.color === c ? 'on' : ''}" data-col="${c}" style="background:${c}" title="لون"></button>`).join('')}</div>
      <div class="tg">${[2, 4, 8, 14].map(w => `<button class="tb ${Board.width === w ? 'on' : ''}" data-w="${w}" title="السُمك"><i style="width:${w + 2}px;height:${w + 2}px"></i></button>`).join('')}</div>
      <div class="tg"><button class="tb" id="bun" title="تراجع">↶</button><button class="tb" id="bre" title="إعادة">↷</button>${h ? '<button class="tb" id="bclr" title="مسح الصفحة">🗑️</button>' : ''}</div>
      ${h ? `<div class="tg"><button class="tb" id="bprev" title="الصفحة السابقة">→</button><span class="pg">${Board.cur + 1} / ${Board.pages.length}</span><button class="tb" id="bnext" title="الصفحة التالية">←</button><button class="tb" id="badd" title="صفحة جديدة">＋</button>${Board.pages.length > 1 ? '<button class="tb" id="bdelp" title="حذف الصفحة">✖</button>' : ''}</div>
      <div class="tg"><select class="inp sm" id="bbg">${Object.entries(BGS).map(([k, t]) => `<option value="${k}" ${Board.page().bg?.type === k ? 'selected' : ''}>${t}</option>`).join('')}${['pdf', 'img'].includes(Board.page().bg?.type) ? '<option selected>ملف</option>' : ''}</select>
        <label class="tb up" title="رفع PDF / صورة / PowerPoint">📎<input type="file" id="bfile" accept=".pdf,image/*,.ppt,.pptx,.pps,.ppsx" hidden></label><button class="tb" id="bpng" title="حفظ الصفحة كصورة">💾</button></div>` : `<span class="pg">${Board.cur + 1} / ${Board.pages.length}</span>`}`;
    $$('[data-tool]').forEach(b => b.onclick = () => { Board.tool = b.dataset.tool; this.paintBar(); });
    $$('[data-col]').forEach(b => b.onclick = () => { Board.color = b.dataset.col; if (Board.tool === 'eraser' || Board.tool === 'laser') Board.tool = 'pen'; this.paintBar(); });
    $$('[data-w]').forEach(b => b.onclick = () => { Board.width = +b.dataset.w; this.paintBar(); });
    on('bun', () => Board.doUndo()); on('bre', () => Board.doRedo());
    on('bclr', async () => { if (await confirmAction('مسح كل ما على هذه الصفحة؟')) { this.op({op:'clear', page:Board.page().id}); Board.undo = []; } });
    on('bprev', () => this.op({op:'goto', cur:Board.cur - 1})); on('bnext', () => this.op({op:'goto', cur:Board.cur + 1}));
    on('badd', () => { const at = Board.cur + 1; this.op({op:'pages', at, pages:[{id:rid(), bg:{type:Board.page().bg?.type in BGS ? Board.page().bg.type : 'white'}, items:[]}]}); this.op({op:'goto', cur:at}); });
    on('bdelp', async () => { if (await confirmAction('حذف هذه الصفحة من السبورة؟')) this.op({op:'delpage', id:Board.page().id}); });
    const bg = $('#bbg'); if (bg) bg.onchange = () => { if (bg.value in BGS) this.op({op:'bg', page:Board.page().id, bg:{type:bg.value}}); };
    const bf = $('#bfile'); if (bf) bf.onchange = () => { this.upload([...bf.files]); bf.value = ''; };
    on('bpng', () => { const a = document.createElement('a'); a.href = Board.png(); a.download = `سبورة-${Board.cur + 1}.png`; a.click(); });
  },
  paintSide() { if (!ROOM?.panel) return; ROOM.panel === 'chat' ? this.paintChat() : this.paintPeople(); },
  paintPeople() {
    const R = ROOM; if (!R || R.panel !== 'people' || !$('#rpanel')) return;
    if (!R.host) { $('#rpanel').innerHTML = `<p class="meta" style="padding:8px">${R.peers.size && this.hostPeer()?.connected ? '✅ أنت متصل بالمعلم' : 'بانتظار المعلم…'}</p><p class="meta" style="padding:0 8px">${R.perm.mic ? '🎤 مسموح لك بالتحدث' : '🔇 المايك مغلق – ارفع يدك لطلب الكلمة'}<br>${R.perm.draw ? '✏️ مسموح لك بالكتابة على السبورة' : ''}</p>`; return; }
    const list = [...R.peers.values()].sort((a, b) => (b.hand - a.hand) || a.name.localeCompare(b.name, 'ar'));
    const cls = DB.classes.find(c => c.id === R.m.classId), total = DB.students.filter(s => s.classId === R.m.classId).length;
    $('#rpanel').innerHTML = `<div class="ptools"><button class="btn btn-line btn-sm" id="pmute">🔇 كتم الجميع</button><button class="btn btn-line btn-sm" id="plock">${R.locked ? '🔓 فتح الدخول' : '🔒 قفل الدخول'}</button><button class="btn btn-line btn-sm" id="pchat">${R.chatOff ? '💬 تفعيل الدردشة' : '🚫 إيقاف الدردشة'}</button><button class="btn btn-teal btn-sm" id="patt">✔ تسجيل الحضور</button></div>
      <p class="meta" style="margin:6px 4px">${this.count()} متصل من ${nn(total,'طالب',1)} في ${esc(cls?.section || '')}</p>
      <ul class="plist">${list.map(p => `<li data-u="${p.uid}"><div class="avatar xs">${avInner(studentAvatar(p.sid), p.name)}</div><div class="pn"><b>${p.hand ? '✋ ' : ''}${esc(p.name)}</b><small class="meta">${p.connected ? (p.mic === 'on' ? '🎤 يتحدث' : p.mic === 'allowed' ? '🎤 مسموح' : 'متصل') : 'جاري الاتصال…'}${p.draw ? ' · ✏️' : ''}</small></div>
        <div class="pa"><button class="ib ${p.mic !== 'off' ? 'on' : ''}" data-mic title="${p.mic !== 'off' ? 'سحب الكلمة' : 'إعطاء الكلمة'}">${p.mic !== 'off' ? I.mic : I.micoff}</button><button class="ib ${p.draw ? 'on' : ''}" data-draw title="${p.draw ? 'منع الكتابة' : 'السماح بالكتابة على السبورة'}">${I.pen}</button><button class="ib red" data-kick title="إخراج">✖</button></div></li>`).join('') || '<li class="empty">لم ينضم أحد بعد. أرسل للطلاب: «الحصص المباشرة ← انضم».</li>'}</ul>`;
    $('#pmute').onclick = () => this.muteAll();
    $('#plock').onclick = () => { R.locked = !R.locked; toast(R.locked ? 'تم قفل الدخول للحصة' : 'تم فتح الدخول'); this.paintPeople(); };
    $('#pchat').onclick = () => { R.chatOff = !R.chatOff; for (const p of R.peers.values()) this.sendTo(p, {t:'perm', perm:{chat:!R.chatOff}}); this.paintPeople(); };
    $('#patt').onclick = () => this.attendance();
    $$('.plist [data-u]').forEach(li => { const uid = li.dataset.u, p = R.peers.get(uid); li.querySelector('[data-mic]').onclick = () => this.setPerm(uid, 'mic', p.mic === 'off'); li.querySelector('[data-draw]').onclick = () => this.setPerm(uid, 'draw', !p.draw); li.querySelector('[data-kick]').onclick = () => this.kick(uid); });
  },
  paintChat() {
    const R = ROOM; if (!R || R.panel !== 'chat' || !$('#rpanel')) return;
    const can = R.host || R.perm.chat !== false;
    $('#rpanel').innerHTML = `<div class="rchat" id="rchat">${R.chat.map(c => `<div class="msg ${c.from === R.me.id ? 'me' : ''}"><b class="sn">${esc(c.name)}</b><div>${esc(c.text)}</div></div>`).join('') || '<p class="empty">لا رسائل بعد.</p>'}</div>
      ${can ? '<form class="cf" id="rcf"><input class="inp" maxlength="500" placeholder="اكتب رسالة للحصة…"><button class="btn btn-teal btn-sm">' + I.send + '</button></form>' : '<p class="meta" style="padding:8px">أوقف المعلم الدردشة.</p>'}`;
    const box = $('#rchat'); box.scrollTop = box.scrollHeight;
    const f = $('#rcf'); if (f) f.onsubmit = e => { e.preventDefault(); const i = f.querySelector('input'), t = i.value.trim(); if (!t) return; i.value = '';
      if (R.host) { const c = {from:R.me.id, name:R.me.name, text:t, at:Date.now()}; R.chat.push(c); this.toAll({t:'chat', c}); this.paintChat(); }
      else { const hp = this.hostPeer(); if (hp) this.sendTo(hp, {t:'chat', text:t}); } };
  },
  floatReact(e, name) { const box = $('#reacts'); if (!box) return; const d = document.createElement('div'); d.className = 'rxf'; d.innerHTML = `${e}<small>${esc(name || '')}</small>`; d.style.insetInlineStart = (10 + Math.random() * 60) + '%'; box.appendChild(d); setTimeout(() => d.remove(), 2600); },
};

/* الصفحة */
PAGES.room = {roles:['teacher','admin','student'], render(user, id) {
  const m = DB.meetings.find(x => x.id === id);
  if (!m || !SOC.classes(user).some(c => c.id === m.classId)) { toast('الحصة غير موجودة.'); return go('live'); }
  if (ROOM && ROOM.mid === id) return;
  if (ROOM) Room.leave();
  if (!window.RTCPeerConnection) { toast('متصفحك لا يدعم الحصص المباشرة – استخدم Chrome أو Safari حديثًا.'); return go('live'); }
  Room.open(user, m);
}};
window.addEventListener('hashchange', () => { if (ROOM && location.hash !== '#room-' + ROOM.mid) Room.leave(); });
window.addEventListener('beforeunload', () => { if (ROOM) Room.leave(true); });

;/* ==== join.js ==== */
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

;/* ==== site.js ==== */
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


;/* ==== courses.js ==== */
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

;/* ==== schools.js ==== */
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

;/* ==== exams.js ==== */
'use strict';
/* =========================================================
   HABIB EDU – مركز الاختبارات الإلكترونية · غرفة الحصة الذكية
   الاختبار: يستلم الطالب الأسئلة بلا إجابات، ويُصحَّح الموضوعي على الخادم، والمقالي يصححه المعلم.
   الحصة: بدء/إنهاء، حضور وتأخر ومشاركة وسلوك، موضوع وتحضير وملفات وواجب، وسجل الحصص – حفظ تلقائي.
   © Mr. Habib Ouda – حبيب عودة
   ========================================================= */
Object.assign(I, {
  timer: sv('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>'),
  board: sv('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
});
const SRES = {none:'لا تظهر للطالب', score:'الدرجة فقط', answers:'الدرجة والإجابات النموذجية'};

/* ---------- البيانات ---------- */
{ const f = MAP.tests.from, t = MAP.tests.to;
  MAP.tests.from = r => ({...f(r), online:!!r.online, opensAt:r.opens_at || null, closesAt:r.closes_at || null, maxAttempts:r.max_attempts || 1, shuffle:r.shuffle !== false, showResult:r.show_result || 'score'});
  MAP.tests.to = x => ({...t(x), online:!!x.online, opens_at:x.opensAt || null, closes_at:x.closesAt || null, max_attempts:x.maxAttempts || 1, shuffle:x.shuffle !== false, show_result:x.showResult || 'score'}); }
Object.assign(MAP, {
  attempts:{from:r => ({id:r.id, testId:r.test_id, studentId:r.student_id, teacherId:r.teacher_id, startedAt:Date.parse(r.started_at), deadline:Date.parse(r.deadline), submittedAt:r.submitted_at ? Date.parse(r.submitted_at) : null, paper:r.paper || [], answers:r.answers || {}, marks:r.marks || {}, score:r.score == null ? null : +r.score, maxScore:+r.max_score || 0, status:r.status}),
    to:x => ({id:x.id, test_id:x.testId, student_id:x.studentId, teacher_id:x.teacherId, started_at:new Date(x.startedAt).toISOString(), deadline:new Date(x.deadline).toISOString(), submitted_at:x.submittedAt ? new Date(x.submittedAt).toISOString() : null, paper:x.paper, answers:x.answers, marks:x.marks, score:x.score, max_score:x.maxScore, status:x.status})},
  class_sessions:{local:'sessions', from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, date:r.date, startedAt:Date.parse(r.started_at), endedAt:r.ended_at ? Date.parse(r.ended_at) : null, topic:r.topic || '', prep:r.prep || '', homework:r.homework || '', notes:r.notes || '', fileIds:r.file_ids || []}),
    to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId, date:x.date, started_at:new Date(x.startedAt).toISOString(), ended_at:x.endedAt ? new Date(x.endedAt).toISOString() : null, topic:x.topic || '', prep:x.prep || '', homework:x.homework || '', notes:x.notes || '', file_ids:x.fileIds || []})},
});
PUSH_ORDER.push('attempts', 'class_sessions');
const _loadX = loadDB;
loadDB = async function () { await _loadX.apply(this, arguments); DB.attempts ||= []; DB.sessions ||= []; };
const _pullX = Cloud.pull;
Cloud.pull = async function () {
  await _pullX.apply(this, arguments);
  const names = ['attempts', 'class_sessions'];
  if (Cloud.uid) {
    const res = await Promise.all(names.map(t => Cloud.sb.from(t).select('*').limit(10000).then(r => r.error ? [] : r.data)));
    names.forEach((t, i) => { const L = MAP[t].local || t; DB[L] = res[i].map(MAP[t].from); Cloud.snap[t] = new Map(DB[L].map(x => [String(x.id), JSON.stringify(MAP[t].to(x))])); });
  } else { DB.attempts ||= []; DB.sessions ||= []; }
};

/* ---------- محرك الاختبار: الخادم في السحابة، ومحاكاة مطابقة في الوضع التجريبي ---------- */
const norm = x => String(x || '').trim().toLowerCase().replace(/[ًٌٍَُِّْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ');
const autoOk = (q, v) => { if (v == null || String(v).trim() === '') return false;
  if (q.type === 'mcq') return String(v).trim() === String(q.answer || '').trim();
  if (q.type === 'tf') return String(v).trim().toUpperCase() === String(q.answer || '').trim().toUpperCase();
  return String(q.answer || '').split(/\s*[|/،,]\s*/).some(a => norm(a) && norm(a) === norm(v)); };
const AUTO = new Set(['mcq', 'tf', 'fill']);
const shuf = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const XLocal = {
  st: () => DB.students.find(s => s.id === currentUser()?.studentId),
  tests() { const st = this.st(); if (!st) return [];
    return DB.tests.filter(t => t.online && t.classId === st.classId).map(t => { const my = DB.attempts.filter(a => a.testId === t.id && a.studentId === st.id).sort((a, b) => b.startedAt - a.startedAt);
      const open = my.find(a => a.status === 'open' && a.deadline > Date.now()), g = my.filter(a => a.status === 'graded');
      return {id:t.id, title:t.title, duration:t.duration, opens_at:t.opensAt, closes_at:t.closesAt, max_attempts:t.maxAttempts || 1, items:t.items.length, total:t.items.reduce((s, i) => s + (+i.points || 0), 0),
        used:my.length, open_attempt:open?.id || null, best:t.showResult === 'none' || !g.length ? null : Math.max(...g.map(a => a.score)), last_status:my[0]?.status || null, show_result:t.showResult, instructions:t.instructions}; }); },
  start(tid) {
    const st = this.st(), t = DB.tests.find(x => x.id === tid && x.online && x.classId === st?.classId); if (!t) throw new Error('الاختبار غير متاح');
    let a = DB.attempts.find(x => x.testId === t.id && x.studentId === st.id && x.status === 'open' && x.deadline > Date.now());
    if (!a) {
      if (t.opensAt && Date.now() < Date.parse(t.opensAt)) throw new Error('لم يبدأ وقت الاختبار بعد');
      if (t.closesAt && Date.now() > Date.parse(t.closesAt)) throw new Error('انتهى وقت الاختبار');
      if (DB.attempts.filter(x => x.testId === t.id && x.studentId === st.id).length >= (t.maxAttempts || 1)) throw new Error('استنفدت عدد المحاولات المسموح');
      let items = t.items.filter(i => DB.questions.some(q => q.id === i.qid)); if (t.shuffle !== false) items = shuf(items);
      const paper = items.map(i => { const q = DB.questions.find(x => x.id === i.qid), o = (q.options || []).map((_, k) => k); return {qid:i.qid, points:+i.points, order:q.type === 'mcq' && t.shuffle !== false ? shuf(o) : o}; });
      a = {id:uid('at'), testId:t.id, studentId:st.id, teacherId:t.teacherId, startedAt:Date.now(), deadline:Math.min(Date.now() + t.duration * 60000, t.closesAt ? Date.parse(t.closesAt) : Infinity), submittedAt:null, paper, answers:{}, marks:{}, score:null, maxScore:paper.reduce((s, p) => s + p.points, 0), status:'open'};
      DB.attempts.push(a); save();
    }
    return {id:a.id, title:t.title, instructions:t.instructions, deadline:new Date(a.deadline).toISOString(), answers:a.answers,
      items:a.paper.map(p => { const q = DB.questions.find(x => x.id === p.qid); return {qid:q.id, type:q.type, text:q.text, points:p.points, options:p.order.map(o => ({i:String(o + 1), t:q.options[o]}))}; })};
  },
  own(aid) { const a = DB.attempts.find(x => x.id === aid && x.studentId === this.st()?.id); if (!a) throw new Error('المحاولة غير متاحة'); return a; },
  save(aid, ans) { const a = this.own(aid); if (a.status !== 'open') throw new Error('المحاولة غير متاحة'); if (Date.now() > a.deadline + 60000) throw new Error('انتهى وقت الاختبار'); a.answers = ans; save(); return a.deadline; },
  submit(aid, ans) {
    const a = this.own(aid); if (a.status !== 'open') throw new Error('تم تسليم هذه المحاولة من قبل');
    const t = DB.tests.find(x => x.id === a.testId); if (Date.now() <= a.deadline + 60000) a.answers = ans;
    let total = 0, manual = false; a.marks = {};
    for (const p of a.paper) { const q = DB.questions.find(x => x.id === p.qid), v = a.answers[p.qid];
      if (AUTO.has(q.type)) { const ok = autoOk(q, v); a.marks[p.qid] = ok ? p.points : 0; total += ok ? p.points : 0; }
      else if (v == null || String(v).trim() === '') a.marks[p.qid] = 0; else manual = true; }
    Object.assign(a, {score:total, submittedAt:Date.now(), status:manual ? 'submitted' : 'graded'}); save();
    return {status:a.status, score:t.showResult === 'none' ? null : total, max:a.maxScore, pending:manual,
      review:t.showResult === 'answers' && !manual ? a.paper.map(p => { const q = DB.questions.find(x => x.id === p.qid); return {qid:q.id, answer:q.answer, steps:q.steps, mark:a.marks[p.qid]}; }) : null};
  },
};
const rpc = async (n, args) => { const {data, error} = await Cloud.sb.rpc(n, args); if (error) throw new Error(error.message); return data; };
const XAPI = {
  tests: () => Cloud.on ? rpc('my_tests') : Promise.resolve(XLocal.tests()),
  start: id => Cloud.on ? rpc('start_attempt', {p_test:id}) : Promise.resolve().then(() => XLocal.start(id)),
  save: (aid, ans) => Cloud.on ? rpc('save_attempt', {p_attempt:aid, p_answers:ans}) : Promise.resolve().then(() => XLocal.save(aid, ans)),
  submit: (aid, ans) => Cloud.on ? rpc('submit_attempt', {p_attempt:aid, p_answers:ans}) : Promise.resolve().then(() => XLocal.submit(aid, ans)),
};

/* ---------- القوائم ---------- */
NAV.student.push(['sexams', 'اختباراتي', I.exam]);
NAV_GROUPS.student.find(g => g[0] === 'study')[3].splice(1, 0, 'sexams');
NAV.teacher.push(['lessons', 'الحصص', I.board]);
NAV.admin.push(['lessons', 'الحصص', I.board]);
NAV_GROUPS.teacher.find(g => g[0] === 'teach')[3].unshift('lessons');
NAV_GROUPS.admin.find(g => g[0] === 'teach')[3].unshift('lessons');
const dtLocal = iso => { if (!iso) return ''; const d = new Date(iso), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
const fmtDT = iso => iso ? new Date(iso).toLocaleString('ar-EG', {day:'numeric', month:'short', hour:'numeric', minute:'2-digit'}) : '';

/* ---------- المعلم: النشر الإلكتروني داخل صفحة بناء الاختبار ---------- */
const _tb = testBuilder;
testBuilder = function (user, id) {
  _tb.apply(this, arguments);
  const t = DB.tests.find(x => x.id === id); if (!t || !$('#tt')) return;
  const at = DB.attempts.filter(a => a.testId === t.id), pend = at.filter(a => a.status === 'submitted').length;
  const card = document.createElement('div'); card.className = 'card online-card'; card.style.marginTop = '14px';
  card.innerHTML = `<div class="oh"><h3>🌐 الاختبار الإلكتروني</h3><span class="tag ${t.online ? 'c-teal' : 'c-navy'}">${t.online ? 'منشور للطلاب' : 'غير منشور'}</span>${at.length ? `<a class="btn btn-teal btn-sm" href="#results-${t.id}">النتائج والتحليل (${at.length})${pend ? ` · ${pend} للتصحيح` : ''}</a>` : ''}</div>
    <p class="meta">يحل الطلاب الاختبار على المنصة بمؤقت. الاختيار من متعدد وصح وخطأ وأكمل تُصحَّح تلقائيًا على الخادم، ولا تصل الإجابات النموذجية للطالب؛ والأسئلة المقالية تصلك لتصحيحها.</p>
    <div class="fgrid2">
      <div><label class="fl">الحالة</label><select class="inp" id="on_on"><option value="0" ${!t.online ? 'selected' : ''}>غير منشور</option><option value="1" ${t.online ? 'selected' : ''}>منشور لطلاب الفصل</option></select></div>
      <div><label class="fl">عدد المحاولات</label><select class="inp" id="on_ma">${[1, 2, 3, 4, 5].map(n => `<option ${n === (t.maxAttempts || 1) ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div><label class="fl">يفتح في (اختياري)</label><input class="inp" type="datetime-local" id="on_op" value="${dtLocal(t.opensAt)}"></div>
      <div><label class="fl">يغلق في (اختياري)</label><input class="inp" type="datetime-local" id="on_cl" value="${dtLocal(t.closesAt)}"></div>
      <div><label class="fl">خلط ترتيب الأسئلة والخيارات</label><select class="inp" id="on_sh"><option value="1" ${t.shuffle !== false ? 'selected' : ''}>نعم – لكل طالب ترتيب مختلف</option><option value="0" ${t.shuffle === false ? 'selected' : ''}>لا</option></select></div>
      <div><label class="fl">النتيجة بعد التسليم</label><select class="inp" id="on_sr">${Object.entries(SRES).map(([k, v]) => `<option value="${k}" ${(t.showResult || 'score') === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
    </div><div id="on_err" class="err hidden"></div>`;
  const anchor = $('.toolbar'); anchor.parentNode.insertBefore(card, anchor);
  const tb = $('.toolbar'); if (tb) [0, 1].forEach(sv => { const b = document.createElement('button'); b.className = 'btn btn-line btn-sm'; b.textContent = sv ? 'Word محلول' : 'Word'; b.onclick = () => printTest(t, 0, !!sv, true); tb.appendChild(b); });
  const put = () => {
    if (!guardWrite(user)) return;
    const on = $('#on_on').value === '1', err = m => { $('#on_err').textContent = m; $('#on_err').classList.remove('hidden'); $('#on_on').value = '0'; };
    if (on && !t.classId) return err('اختر الفصل أولًا من أعلى الصفحة.');
    if (on && !t.items.length) return err('أضف أسئلة للاختبار أولًا.');
    const op = $('#on_op').value, cl = $('#on_cl').value;
    if (op && cl && new Date(cl) <= new Date(op)) return err('موعد الإغلاق يجب أن يكون بعد موعد الفتح.');
    Object.assign(t, {online:on, maxAttempts:+$('#on_ma').value, opensAt:op ? new Date(op).toISOString() : null, closesAt:cl ? new Date(cl).toISOString() : null, shuffle:$('#on_sh').value === '1', showResult:$('#on_sr').value});
    if (on) { const c = DB.classes.find(x => x.id === t.classId); DB.notifications.push({id:uid('n'), to:t.classId, text:`اختبار إلكتروني جديد: «${t.title}» – من صفحة «اختباراتي»`, at:Date.now(), by:t.teacherId}); log(`نشر اختبار «${t.title}» إلكترونيًا – ${c?.section || ''}`); }
    save(); route();
  };
  ['#on_on', '#on_ma', '#on_op', '#on_cl', '#on_sh', '#on_sr'].forEach(s => $(s).onchange = put);
};

/* ---------- المعلم: النتائج والتصحيح والتحليل ---------- */
PAGES.results = {roles:['teacher', 'admin'], render(user, id) {
  const t = DB.tests.find(x => x.id === id && (user.role === 'admin' || x.teacherId === user.id)); if (!t) return go('tests');
  const c = DB.classes.find(x => x.id === t.classId), sts = DB.students.filter(s => s.classId === t.classId).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  const at = DB.attempts.filter(a => a.testId === t.id), best = sid => at.filter(a => a.studentId === sid).sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || b.startedAt - a.startedAt)[0];
  const graded = at.filter(a => a.status === 'graded'), pend = at.filter(a => a.status === 'submitted');
  const pcts = sts.map(s => best(s.id)).filter(a => a && a.status === 'graded' && a.maxScore).map(a => a.score / a.maxScore * 100);
  const tab = UI.sel.rtab2 || 'st';
  const ST = {open:['جارٍ الحل', 'c-gold'], submitted:['بانتظار التصحيح', 'c-amber'], graded:['مصحح', 'c-teal']};
  // تحليل الأسئلة: نسبة الدرجة المحققة لكل سؤال في المحاولات المصححة
  const qs = t.items.map(i => DB.questions.find(q => q.id === i.qid)).filter(Boolean).map(q => {
    const rs = graded.filter(a => a.paper.some(p => p.qid === q.id)).map(a => { const p = a.paper.find(x => x.qid === q.id); return p.points ? (+a.marks[q.id] || 0) / p.points * 100 : 0; });
    return {q, n:rs.length, pct:rs.length ? avg(rs) : null};
  });
  const units = {}; qs.filter(x => x.pct != null).forEach(x => { const k = x.q.lesson || x.q.unit || 'غير مصنف'; (units[k] ||= []).push(x.pct); });
  const stHtml = `<div class="tbl"><table class="t"><thead><tr><th>الطالب</th><th>الحالة</th><th class="c">الدرجة</th><th>التسليم</th><th></th></tr></thead><tbody>${sts.map(s => { const a = best(s.id), n = at.filter(x => x.studentId === s.id).length;
    return `<tr><td><b>${esc(s.name)}</b>${n > 1 ? `<div class="meta">${n} محاولات</div>` : ''}</td><td>${a ? `<span class="tag ${ST[a.status][1]}">${ST[a.status][0]}</span>` : '<span class="meta">لم يبدأ</span>'}</td>
      <td class="c">${a && a.score != null ? `<b>${+a.score.toFixed(2)}</b> / ${a.maxScore}` : '—'}</td><td class="meta">${a?.submittedAt ? fmtTime(a.submittedAt) : ''}</td>
      <td>${a && a.status !== 'open' ? `<div class="acts"><button class="btn ${a.status === 'submitted' ? 'btn-teal' : 'btn-line'} btn-sm" data-rv="${a.id}">${a.status === 'submitted' ? 'تصحيح' : 'مراجعة'}</button><button class="ib" data-del="${a.id}" title="حذف المحاولة (يسمح بإعادة الاختبار)">${I.x}</button></div>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
  const anHtml = `${qs.some(x => x.n) ? `<h4 class="sh">الأسئلة من الأصعب إلى الأسهل</h4><div class="hbars">${[...qs].sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101)).map((x, k) => `<div class="hb qa"><span class="hn" title="${esc(x.q.text)}">${esc(x.q.text.slice(0, 60))}${x.q.text.length > 60 ? '…' : ''}</span><div class="ht"><i class="${x.pct == null ? '' : x.pct < 50 ? 'bad' : x.pct < 75 ? 'mid' : 'good'}" style="width:${x.pct == null ? 0 : Math.max(3, x.pct)}%"></i></div><b>${x.pct == null ? '—' : Math.round(x.pct) + '٪'}</b></div>`).join('')}</div>
    ${qs.filter(x => x.pct != null && x.pct < 50).length ? `<div class="banner red" style="margin-top:12px"><span>⚠ أسئلة أخفق فيها معظم الطلاب: ${qs.filter(x => x.pct != null && x.pct < 50).length} – تحتاج إعادة شرح.</span></div>` : ''}
    ${Object.keys(units).length > 1 ? `<h4 class="sh" style="margin-top:16px">حسب الدرس / الوحدة</h4>${Charts.bars(Object.entries(units).map(([k, v]) => ({name:k, v:avg(v)})).sort((a, b) => a.v - b.v))}` : ''}`
    : '<p class="empty">يظهر التحليل بعد تصحيح المحاولات.</p>'}`;
  const inner = `<div class="page-h"><div><a class="meta" href="#tests-${t.id}">← الاختبار</a><h1>نتائج: ${esc(t.title)}</h1><p>${esc(c?.section || '')} · ${nn(t.items.length,'سؤال')} · ${nn(t.duration,'دقيقة')}</p></div><div class="cta"><button class="btn btn-gold" id="rgb" ${graded.length ? '' : 'disabled'}>رصد في الدرجات</button></div></div>
  <div class="grid g4" style="margin-bottom:14px">${statCard(I.users, 'c-navy', `${new Set(at.filter(a => a.status !== 'open').map(a => a.studentId)).size} / ${sts.length}`, 'سلّموا')}${statCard(I.grade, 'c-teal', pcts.length ? Math.round(avg(pcts)) + '٪' : '—', 'المتوسط')}${statCard(I.check, 'c-gold', pcts.length ? Math.round(Math.max(...pcts)) + '٪ / ' + Math.round(Math.min(...pcts)) + '٪' : '—', 'الأعلى / الأدنى')}${statCard(I.exam, pend.length ? 'c-red' : 'c-navy', pend.length, 'بانتظار التصحيح')}</div>
  <div class="tabs"><button data-t="st" class="${tab === 'st' ? 'on' : ''}">الطلاب</button><button data-t="an" class="${tab === 'an' ? 'on' : ''}">تحليل الأسئلة</button></div>
  <div class="card">${tab === 'st' ? stHtml : anHtml}</div>`;
  $('#app').innerHTML = shell(user, 'tests', inner);
  const re = () => PAGES.results.render(user, id);
  $$('[data-t]').forEach(b => b.onclick = () => { UI.sel.rtab2 = b.dataset.t; re(); });
  $$('[data-rv]').forEach(b => b.onclick = () => reviewAttempt(user, DB.attempts.find(a => a.id === b.dataset.rv), re));
  $$('[data-del]').forEach(b => b.onclick = async () => { if (!guardWrite(user) || !await confirmAction('حذف هذه المحاولة؟ يستطيع الطالب إعادة الاختبار بعدها.')) return; DB.attempts = DB.attempts.filter(a => a.id !== b.dataset.del); save(); re(); });
  $('#rgb').onclick = async () => {
    if (!guardWrite(user)) return; const sc = Data.scheme ? Data.scheme(c) : null, cats = (sc?.items || DB.schemes.find(s => s.teacherId === t.teacherId)?.items || []);
    const ex0 = DB.exams.find(e => e.classId === t.classId && e.title === t.title);
    const v = await formDialog('رصد الدرجات في سجل الدرجات', [{k:'cat', label:'نوع التقييم', type:'select', value:ex0?.category || cats[0]?.key, options:cats.map(x => [x.key, x.name])}, {k:'date', label:'التاريخ', type:'date', value:ex0?.date || isoDate(new Date())}], ex0 ? 'تحديث الرصد' : 'رصد');
    if (!v) return; const max = t.items.reduce((s, i) => s + (+i.points || 0), 0);
    let ex = ex0; if (!ex) { ex = {id:uid('e'), classId:t.classId, title:t.title, date:v.date, maxScore:max, category:v.cat}; DB.exams.push(ex); } else Object.assign(ex, {date:v.date, category:v.cat, maxScore:max});
    let n = 0; for (const s of sts) { const a = best(s.id); if (!a || a.status !== 'graded') continue; const sc2 = Math.round(a.score / (a.maxScore || max) * max * 2) / 2;
      let g = DB.grades.find(x => x.examId === ex.id && x.studentId === s.id); if (g) g.score = sc2; else DB.grades.push({id:uid('g'), examId:ex.id, studentId:s.id, score:sc2, at:Date.now(), by:user.id}); n++; }
    log(`رصد نتائج «${t.title}» (${nn(n,'طالب')})`); save(); toast(`تم رصد ${nn(n,'درجة')} في سجل الدرجات ✔`);
  };
}};
function reviewAttempt(user, a, done) {
  const s = DB.students.find(x => x.id === a.studentId), rows = a.paper.map((p, k) => { const q = DB.questions.find(x => x.id === p.qid); if (!q) return '';
    const v = a.answers[p.qid], opt = i => q.options?.[+i - 1] ?? i, shown = v == null || v === '' ? '<span class="meta">— لم يُجب —</span>' : esc(q.type === 'mcq' ? opt(v) : q.type === 'tf' ? (v === 'T' ? 'صح' : 'خطأ') : v).replace(/\n/g, '<br>');
    const key = q.type === 'mcq' ? opt(q.answer) : q.type === 'tf' ? (q.answer === 'T' ? 'صح' : 'خطأ') : q.answer || '';
    return `<div class="rvq"><div class="h"><b>${k + 1}.</b> ${esc(q.text).replace(/\n/g, '<br>')} <span class="tag c-navy">${QT[q.type]}</span></div>
      <div class="rva"><span class="meta">إجابة الطالب:</span> ${shown}</div><div class="rvk"><span class="meta">النموذجية:</span> ${esc(key).replace(/\n/g, '<br>')}</div>
      <label class="rvm">الدرجة <input class="ginp" type="number" min="0" max="${p.points}" step="0.5" data-mk="${p.qid}" value="${a.marks[p.qid] ?? ''}" ${AUTO.has(q.type) ? '' : 'style="border-color:var(--gold)"'}> / ${p.points}</label></div>`; }).join('');
  const o = document.createElement('div'); o.className = 'modal'; document.body.appendChild(o);
  o.innerHTML = `<div class="mbox wide" style="max-width:760px"><h3>${esc(s?.name || '')} – ${a.score != null ? +a.score.toFixed(2) : '—'} / ${a.maxScore}</h3><div class="rvl">${rows}</div><div class="cta" style="margin-top:14px"><button class="btn btn-teal" id="rvok">حفظ التصحيح</button><button class="btn btn-line" id="rvx">إغلاق</button></div></div>`;
  o.querySelector('#rvx').onclick = () => o.remove();
  o.querySelector('#rvok').onclick = () => {
    if (!guardWrite(user)) return; const mk = {}; let bad = false;
    o.querySelectorAll('[data-mk]').forEach(i => { const p = a.paper.find(x => x.qid === i.dataset.mk); if (i.value === '') { bad = true; return; } const v = Math.max(0, Math.min(p.points, num(i.value))); mk[i.dataset.mk] = v; });
    if (bad) return toast('أدخل درجة لكل سؤال (المظللة بالذهبي تحتاج تصحيحك).');
    Object.assign(a, {marks:mk, score:Object.values(mk).reduce((x, y) => x + y, 0), status:'graded'});
    DB.notifications.push({id:uid('n'), to:a.studentId, text:`تم تصحيح اختبارك «${DB.tests.find(x => x.id === a.testId)?.title || ''}»`, at:Date.now(), by:a.teacherId});
    log(`تصحيح اختبار ${s?.name || ''}`); save(); o.remove(); done();
  };
}

/* ---------- الطالب: اختباراتي ---------- */
PAGES.sexams = {roles:['student'], render(user) {
  $('#app').innerHTML = shell(user, 'sexams', `<div class="page-h"><div><h1>اختباراتي</h1><p>الاختبارات الإلكترونية من معلمك. الوقت يبدأ من لحظة الضغط على «ابدأ».</p></div></div><div id="xl"><div class="spin"></div></div>`);
  XAPI.tests().then(list => {
    const now = Date.now(), card = t => {
      const notYet = t.opens_at && now < Date.parse(t.opens_at), over = t.closes_at && now > Date.parse(t.closes_at), left = (t.max_attempts || 1) - (t.used || 0);
      const st = t.open_attempt ? ['جارٍ – أكمل الحل', 'c-gold'] : notYet ? ['لم يبدأ بعد', 'c-navy'] : over ? ['انتهى', 'c-red'] : left <= 0 ? [t.last_status === 'submitted' ? 'بانتظار التصحيح' : 'تم التسليم', 'c-teal'] : ['متاح الآن', 'c-teal'];
      const can = t.open_attempt || (!notYet && !over && left > 0);
      return `<div class="card xcard"><div class="h"><h3>${esc(t.title)}</h3><span class="tag ${st[1]}">${st[0]}</span></div>
        <p class="meta">${nn(t.items,'سؤال')} · ${nn(t.total,'درجة')} · ${nn(t.duration,'دقيقة')} · المحاولات ${t.used}/${t.max_attempts}</p>
        ${t.opens_at || t.closes_at ? `<p class="meta">${t.opens_at ? 'يفتح ' + fmtDT(t.opens_at) : ''}${t.opens_at && t.closes_at ? ' · ' : ''}${t.closes_at ? 'يغلق ' + fmtDT(t.closes_at) : ''}</p>` : ''}
        ${t.best != null ? `<p>أفضل درجة: <b>${+(+t.best).toFixed(2)}</b> / ${t.total}</p>` : ''}
        ${can ? `<button class="btn ${t.open_attempt ? 'btn-gold' : 'btn-teal'}" data-go="${t.id}" data-open="${t.open_attempt ? 1 : 0}">${t.open_attempt ? 'متابعة الاختبار' : 'ابدأ الاختبار'}</button>` : ''}</div>`; };
    $('#xl').innerHTML = list.length ? `<div class="grid g2">${list.map(card).join('')}</div>` : '<div class="card"><p class="empty">لا توجد اختبارات إلكترونية حاليًا.</p></div>';
    $$('[data-go]').forEach(b => b.onclick = async () => { const t = list.find(x => x.id === b.dataset.go);
      if (b.dataset.open !== '1' && !await confirmAction(`بدء «${t.title}»؟ لديك ${nn(t.duration,'دقيقة')} تبدأ الآن${(t.max_attempts || 1) - t.used === 1 ? '، وهذه محاولتك الوحيدة' : ''}.`)) return;
      go('exam-' + t.id); });
  }).catch(e => { $('#xl').innerHTML = `<div class="card"><p class="err">${esc(e.message)}</p></div>`; });
}};

/* ---------- الطالب: شاشة الاختبار ---------- */
let XRUN = null;
window.addEventListener('hashchange', () => { if (XRUN && !location.hash.startsWith('#exam-')) { clearInterval(XRUN.tick); clearTimeout(XRUN.deb); XRUN = null; } });
PAGES.exam = {roles:['student'], render(user, tid) {
  if (XRUN) { clearInterval(XRUN.tick); clearTimeout(XRUN.deb); XRUN = null; }
  $('#app').innerHTML = shell(user, 'sexams', '<div id="xm"><div class="spin"></div></div>');
  XAPI.start(tid).then(P => {
    const key = 'habibedu.exam.' + P.id; let ans = {...(P.answers || {})};
    try { Object.assign(ans, JSON.parse(localStorage.getItem(key) || '{}')); } catch {}
    const run = XRUN = {id:P.id, deadline:Date.parse(P.deadline), busy:false};
    const q = (it, k) => { const v = ans[it.qid] ?? '';
      const body = it.type === 'mcq' ? `<div class="xop">${it.options.map(o => `<label class="${String(v) === o.i ? 'on' : ''}"><input type="radio" name="q_${it.qid}" value="${o.i}" ${String(v) === o.i ? 'checked' : ''}><span>${esc(o.t)}</span></label>`).join('')}</div>`
        : it.type === 'tf' ? `<div class="xop tf">${[['T', 'صح ✓'], ['F', 'خطأ ✗']].map(([x, l]) => `<label class="${v === x ? 'on' : ''}"><input type="radio" name="q_${it.qid}" value="${x}" ${v === x ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>`
        : it.type === 'fill' ? `<input class="inp" name="q_${it.qid}" value="${esc(v)}" placeholder="اكتب الإجابة" autocomplete="off">`
        : `<textarea class="inp" name="q_${it.qid}" rows="${it.type === 'essay' || it.type === 'calc' ? 5 : 3}" placeholder="${it.type === 'calc' ? 'اكتب خطوات الحل والناتج' : 'اكتب إجابتك'}">${esc(v)}</textarea>`;
      return `<div class="card xq" id="xq_${k}"><div class="h"><b>السؤال ${k + 1}</b><span class="meta">${nn(+it.points,'درجة')} · ${QT[it.type] || ''}</span></div><div class="qt">${esc(it.text).replace(/\n/g, '<br>')}</div>${body}</div>`; };
    $('#xm').innerHTML = `<div class="xbar"><div><b>${esc(P.title)}</b><div class="meta" id="xsv">محفوظ</div></div><div class="xtime" id="xt">${I.timer}<span>--:--</span></div><div class="meta" id="xpr"></div><button class="btn btn-gold btn-sm" id="xsub">تسليم</button></div>
      ${P.instructions ? `<div class="card" style="margin-bottom:12px"><b>تعليمات:</b> ${esc(P.instructions)}</div>` : ''}
      ${P.items.map(q).join('')}
      <div class="cta" style="justify-content:center;margin:18px 0"><button class="btn btn-gold" id="xsub2">تسليم الاختبار</button></div>`;
    const prog = () => { const n = P.items.filter(it => String(ans[it.qid] ?? '').trim() !== '').length; $('#xpr').textContent = `أجبت ${n} من ${P.items.length}`; };
    const persist = () => { try { localStorage.setItem(key, JSON.stringify(ans)); } catch {} $('#xsv').textContent = 'جاري الحفظ…'; clearTimeout(run.deb);
      run.deb = setTimeout(() => XAPI.save(run.id, ans).then(() => { if ($('#xsv')) $('#xsv').textContent = 'محفوظ ✓'; }).catch(e => { if ($('#xsv')) $('#xsv').textContent = 'لم يُحفظ على الخادم – إجاباتك محفوظة على جهازك'; }), 1200); };
    $('#xm').addEventListener('input', e => { const n = e.target.name; if (!n || !n.startsWith('q_')) return; ans[n.slice(2)] = e.target.value;
      if (e.target.type === 'radio') e.target.closest('.xop').querySelectorAll('label').forEach(l => l.classList.toggle('on', l.contains(e.target))); prog(); persist(); });
    const submit = async auto => {
      if (run.busy) return; if (!auto && !await confirmAction(`تسليم الاختبار الآن؟ ${P.items.filter(it => String(ans[it.qid] ?? '').trim() === '').length ? 'هناك أسئلة بلا إجابة.' : ''} لا يمكن التعديل بعد التسليم.`)) return;
      run.busy = true; clearInterval(run.tick); clearTimeout(run.deb); $$('#xsub,#xsub2').forEach(b => b.disabled = true);
      try { const r = await XAPI.submit(run.id, ans); try { localStorage.removeItem(key); } catch {} XRUN = null; showResult(P, r, auto); }
      catch (e) { run.busy = false; $$('#xsub,#xsub2').forEach(b => b.disabled = false); toast('تعذّر التسليم: ' + e.message + ' – حاول مرة أخرى.'); }
    };
    $('#xsub').onclick = () => submit(false); $('#xsub2').onclick = () => submit(false);
    const tickF = () => { const ms = run.deadline - Date.now(), el = $('#xt span'); if (!el) return;
      if (ms <= 0) { el.textContent = '00:00'; return submit(true); }
      const m = Math.floor(ms / 60000), s = Math.floor(ms % 60000 / 1000); el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; $('#xt').classList.toggle('low', ms < 120000); };
    run.tick = setInterval(tickF, 500); tickF(); prog();
  }).catch(e => { $('#xm').innerHTML = `<div class="card" style="text-align:center"><p class="err">${esc(e.message)}</p><a class="btn btn-line" href="#sexams">رجوع</a></div>`; });
}};
function showResult(P, r, auto) {
  const rev = r.review ? Object.fromEntries(r.review.map(x => [x.qid, x])) : null;
  $('#xm').innerHTML = `<div class="card xres"><div class="okc">✓</div><h2>${auto ? 'انتهى الوقت وتم تسليم إجاباتك تلقائيًا' : 'تم تسليم الاختبار'}</h2>
    ${r.score != null ? `<p class="xsc"><b>${+(+r.score).toFixed(2)}</b> / ${r.max}</p>${r.pending ? '<p class="meta">هذه درجة الأسئلة الموضوعية فقط؛ باقي الأسئلة يصححها المعلم وتصلك النتيجة النهائية بإشعار.</p>' : ''}` : '<p class="meta">ستظهر النتيجة بعد مراجعة المعلم.</p>'}
    ${rev ? `<div class="rvl" style="text-align:start;margin-top:14px">${P.items.map((it, k) => { const x = rev[it.qid] || {}, okv = +x.mark >= +it.points, key = it.type === 'mcq' ? (it.options.find(o => o.i === String(x.answer))?.t ?? x.answer) : it.type === 'tf' ? (x.answer === 'T' ? 'صح' : 'خطأ') : x.answer;
      return `<div class="rvq ${okv ? 'ok' : 'no'}"><div class="h"><b>${k + 1}.</b> ${esc(it.text)}</div><div class="rvk"><span class="meta">الإجابة الصحيحة:</span> ${esc(key || '')}</div>${x.steps ? `<div class="meta">${esc(x.steps).replace(/\n/g, '<br>')}</div>` : ''}</div>`; }).join('')}</div>` : ''}
    <a class="btn btn-teal" href="#sexams" style="margin-top:14px">العودة لاختباراتي</a></div>`;
}

/* ---------- الجدول الدراسي + غرفة الحصة الذكية ---------- */
Object.assign(MAP, {
  timetable:{from:r => ({id:r.id, teacherId:r.teacher_id, day:r.day, period:r.period, classId:r.class_id || null, starts:r.starts || '', ends:r.ends || '', room:r.room || ''}),
    to:x => ({id:x.id, teacher_id:x.teacherId, day:x.day, period:x.period, class_id:x.classId || null, starts:x.starts || '', ends:x.ends || '', room:x.room || ''})},
});
PUSH_ORDER.push('timetable');
{ const f = MAP.class_sessions.from, t = MAP.class_sessions.to;
  MAP.class_sessions.from = r => ({...f(r), period:r.period ?? null}); MAP.class_sessions.to = x => ({...t(x), period:x.period ?? null}); }
const _loadT = loadDB; loadDB = async function () { await _loadT.apply(this, arguments); DB.timetable ||= []; };
const _pullT = Cloud.pull;
Cloud.pull = async function () { await _pullT.apply(this, arguments);
  if (Cloud.uid) { const {data, error} = await Cloud.sb.from('timetable').select('*').limit(5000); DB.timetable = error ? (DB.timetable || []) : data.map(MAP.timetable.from); Cloud.snap.timetable = new Map(DB.timetable.map(x => [String(x.id), JSON.stringify(MAP.timetable.to(x))])); }
  else DB.timetable ||= []; };
const DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
const TT_TPL = 9; // صفوف مواعيد الحصص (day = 9)
const DEF_PERIODS = [['07:30', '08:15'], ['08:20', '09:05'], ['09:10', '09:55'], ['10:15', '11:00'], ['11:05', '11:50'], ['11:55', '12:40'], ['12:45', '13:30']];
const ttOwner = user => user.role === 'admin' ? (UI.sel.ttT || user.id) : user.id;
const periodsOf = tid => { const p = DB.timetable.filter(x => x.teacherId === tid && x.day === TT_TPL).sort((a, b) => a.period - b.period);
  return p.length ? p.map(x => ({n:x.period, s:x.starts, e:x.ends, row:x})) : DEF_PERIODS.map(([s, e], i) => ({n:i + 1, s, e, row:null})); };
const hm = s => { const [h, m] = String(s || '0:0').split(':').map(Number); return h * 60 + (m || 0); };
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
function slotsOn(tid, day) { const P = periodsOf(tid);
  return DB.timetable.filter(x => x.teacherId === tid && x.day === day && x.classId).map(x => { const p = P.find(y => y.n === x.period) || {}; return {...x, s:x.starts || p.s || '', e:x.ends || p.e || ''}; })
    .filter(x => DB.classes.some(c => c.id === x.classId)).sort((a, b) => a.period - b.period); }
function nowNext(user) { const d = new Date().getDay(), sl = slotsOn(user.role === 'admin' ? user.id : user.id, d), m = nowMin();
  return {now:sl.find(x => x.s && hm(x.s) - 5 <= m && m <= hm(x.e)), next:sl.find(x => x.s && hm(x.s) - 5 > m), all:sl}; }
function ensureTpl(tid) { if (DB.timetable.some(x => x.teacherId === tid && x.day === TT_TPL)) return;
  DEF_PERIODS.forEach(([s, e], i) => DB.timetable.push({id:uid('tt'), teacherId:tid, day:TT_TPL, period:i + 1, classId:null, starts:s, ends:e, room:''})); }

let LRUN = null, LTIMER = null;
window.addEventListener('hashchange', () => { if (LRUN && !location.hash.startsWith('#lesson-')) { clearInterval(LRUN); LRUN = null; } });
const openSession = cid => DB.sessions.find(s => s.classId === cid && !s.endedAt);
const dur = (a, b) => { const m = Math.round(((b || Date.now()) - a) / 60000); return m < 60 ? `${nn(m,'دقيقة')}` : `${Math.floor(m / 60)} س ${m % 60} د`; };
const BEH_POS = ['مشارك متميز', 'منضبط ومنتبه', 'متعاون مع زملائه', 'إجابة متميزة', 'أحضر أدواته كاملة'];
const BEH_NEG = ['كثير الحديث', 'لم يُحضر الكتاب', 'لم يحل الواجب', 'استخدام الهاتف', 'نوم أثناء الحصة', 'خروج بدون إذن', 'عدم الانتباه'];
const behList = r => String(r.beh || '').split('، ').map(x => x.trim()).filter(Boolean);
function dailyUpsert(user, c, sid, patch, date = today()) {
  if (!guardWrite(user)) return null;
  let r = DB.daily.find(d => d.studentId === sid && d.date === date);
  if (!r) { r = {id:uid('d'), studentId:sid, classId:c.id, date, status:'present', part:0, book:null, notebook:null, hw:null, activity:null, beh:'', aca:''}; DB.daily.push(r); }
  const st = DB.students.find(x => x.id === sid), L = {status:'الحضور', part:'المشاركة', beh:'ملاحظة سلوكية', aca:'ملاحظة أكاديمية'};
  for (const [k, v] of Object.entries(patch)) if (r[k] !== v) { audit('daily', r.id, k, r[k], v, `${L[k] || k} – ${st?.name || ''} – ${date}`); r[k] = v; }
  r.by = user.id; r.at = Date.now(); save(); return r;
}
const startBtn = (c, slot) => { const o = openSession(c.id); return `<a class="btn ${o ? 'btn-gold' : 'btn-teal'}" href="#lesson-${c.id}${slot ? '~' + slot.period : ''}">${o ? '● متابعة' : '▶ ابدأ'} ${esc(c.section)}${slot ? `<small>الحصة ${slot.period}${slot.s ? ' · ' + slot.s : ''}</small>` : `<small>${esc(c.subject)}</small>`}</a>`; };

PAGES.lessons = {roles:['teacher', 'admin'], render(user) {
  const cls = Data.classes(user), tab = UI.sel.lstab || 'today', tid = ttOwner(user), nwn = nowNext(user);
  const list = DB.sessions.filter(s => user.role === 'admin' || s.teacherId === user.id).sort((a, b) => b.startedAt - a.startedAt).slice(0, 80);
  const cnt = (s, k) => DB.daily.filter(d => d.classId === s.classId && d.date === s.date && d.status === k).length;
  const cname = id => DB.classes.find(c => c.id === id)?.section || '';
  const todayHtml = `${nwn.now ? `<div class="card lnow"><span class="tag c-gold">الحصة الآن</span><h2>${esc(cname(nwn.now.classId))} – الحصة ${nwn.now.period}</h2><p class="meta">${nwn.now.s} – ${nwn.now.e}${nwn.now.room ? ' · ' + esc(nwn.now.room) : ''}</p>${startBtn(DB.classes.find(c => c.id === nwn.now.classId), nwn.now)}</div>` : ''}
    <div class="card"><h3>حصص اليوم – ${DAYS[new Date().getDay()] || 'عطلة'}</h3>${nwn.all.length ? `<div class="lday">${nwn.all.map(x => { const c = DB.classes.find(y => y.id === x.classId), done = DB.sessions.some(s => s.classId === x.classId && s.date === today() && s.endedAt && (s.period == null || s.period === x.period));
      return `<div class="lslot ${nwn.now === x ? 'now' : ''} ${done ? 'done' : ''}"><b>${x.period}</b><div><b>${esc(c.section)}</b><div class="meta">${x.s} – ${x.e}${x.room ? ' · ' + esc(x.room) : ''}</div></div>${done ? '<span class="tag c-teal">تمت ✓</span>' : startBtn(c, x)}</div>`; }).join('')}</div>`
      : `<p class="empty">لا توجد حصص في جدولك اليوم. <a href="#" data-lt2="tt">أضف حصصك للجدول</a></p>`}</div>
    <div class="card" style="margin-top:14px"><h3>حصة خارج الجدول</h3>${cls.length ? `<div class="lstart">${cls.map(c => startBtn(c)).join('')}</div>` : '<p class="empty">أنشئ فصلًا أولًا.</p>'}</div>`;
  const P = periodsOf(tid), tcls = DB.classes.filter(c => c.teacherId === tid);
  const ttHtml = `<p class="meta">اضغط أي خانة لإضافة حصة أو تعديلها، واضغط رقم الحصة لتعديل مواعيدها. يظهر لك في الرئيسية «الحصة الآن» تلقائيًا.</p>
    <div class="tbl"><table class="t tt"><thead><tr><th>الحصة</th>${DAYS.map(d => `<th>${d}</th>`).join('')}</tr></thead><tbody>${P.map(p => `<tr><th><button class="ttp" data-pe="${p.n}"><b>${p.n}</b><small>${p.s}–${p.e}</small></button></th>${DAYS.map((_, d) => {
      const x = DB.timetable.find(y => y.teacherId === tid && y.day === d && y.period === p.n && y.classId), c = x && DB.classes.find(y => y.id === x.classId);
      return `<td><button class="ttc ${c ? 'on' : ''}" data-tc="${d}|${p.n}">${c ? `<b>${esc(c.section)}</b>${x.room ? `<small>${esc(x.room)}</small>` : ''}` : '+'}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="cta" style="margin-top:10px"><button class="btn btn-line btn-sm" id="ttadd">+ حصة إضافية في اليوم</button>${P.length > 1 ? '<button class="btn btn-line btn-sm" id="ttdel">حذف آخر حصة</button>' : ''}</div>`;
  const logHtml = list.length ? `<div class="tbl"><table class="t"><thead><tr><th>التاريخ</th><th>الفصل</th><th>الموضوع</th><th class="c">المدة</th><th class="c">حضور / تأخر / غياب</th><th></th></tr></thead><tbody>${list.map(s => `<tr><td>${fmtDateY(s.date)}${s.period ? `<div class="meta">الحصة ${s.period}</div>` : ''}</td><td>${esc(cname(s.classId))}</td><td>${esc(s.topic || '—')}</td><td class="c">${s.endedAt ? dur(s.startedAt, s.endedAt) : '<span class="tag c-gold">جارية</span>'}</td><td class="c">${cnt(s, 'present')} / ${cnt(s, 'late')} / ${cnt(s, 'absent')}</td><td><button class="btn btn-line btn-sm" data-sv="${s.id}">التفاصيل</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">لا توجد حصص مسجلة بعد.</p>';
  $('#app').innerHTML = shell(user, 'lessons', `<div class="page-h"><div><h1>الحصص</h1><p>الحصة داخل الفصل: كل الطلاب أمامك، غياب وتأخر ومشاركة وسلوك بلمسة، والتحضير والعروض والملفات في نفس الشاشة. للحصة الأونلاين استخدم «الحصص المباشرة».</p></div></div>
    <div class="tabs">${[['today', 'اليوم'], ['tt', 'جدولي الأسبوعي'], ['log', 'سجل الحصص']].map(([k, n]) => `<button data-lt2="${k}" class="${tab === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    ${tab === 'tt' ? `<div class="card">${ttHtml}</div>` : tab === 'log' ? `<div class="card">${logHtml}</div>` : todayHtml}`);
  $$('[data-lt2]').forEach(b => b.onclick = e => { e.preventDefault(); UI.sel.lstab = b.dataset.lt2; route(); });
  $$('[data-sv]').forEach(b => b.onclick = () => sessionDetail(DB.sessions.find(x => x.id === b.dataset.sv)));
  if (tab !== 'tt') return;
  $$('[data-tc]').forEach(b => b.onclick = async () => {
    if (!guardWrite(user)) return; const [d, n] = b.dataset.tc.split('|').map(Number);
    const x = DB.timetable.find(y => y.teacherId === tid && y.day === d && y.period === n && y.classId);
    const v = await formDialog(`${DAYS[d]} – الحصة ${n}`, [{k:'cls', label:'الفصل', type:'select', value:x?.classId || '', options:[['', '— فارغة —'], ...tcls.map(c => [c.id, `${c.section} – ${c.subject}`])]}, {k:'room', label:'المكان (اختياري)', value:x?.room || '', attrs:'maxlength="40" placeholder="مثال: مختبر الكيمياء"'}], 'حفظ');
    if (!v) return;
    if (!v.cls) DB.timetable = DB.timetable.filter(y => y !== x);
    else if (x) Object.assign(x, {classId:v.cls, room:v.room.trim()});
    else { ensureTpl(tid); DB.timetable.push({id:uid('tt'), teacherId:tid, day:d, period:n, classId:v.cls, starts:'', ends:'', room:v.room.trim()}); }
    save(); route(); });
  $$('[data-pe]').forEach(b => b.onclick = async () => {
    if (!guardWrite(user)) return; const n = +b.dataset.pe, p = P.find(x => x.n === n);
    const v = await formDialog(`مواعيد الحصة ${n}`, [{k:'s', label:'تبدأ', type:'time', value:p.s}, {k:'e', label:'تنتهي', type:'time', value:p.e}], 'حفظ', v => !v.s || !v.e ? 'أدخل الموعدين' : hm(v.e) <= hm(v.s) ? 'موعد النهاية يجب أن يكون بعد البداية' : '');
    if (!v) return; ensureTpl(tid); const r = DB.timetable.find(x => x.teacherId === tid && x.day === TT_TPL && x.period === n); Object.assign(r, {starts:v.s, ends:v.e}); save(); route(); });
  $('#ttadd').onclick = () => { if (!guardWrite(user)) return; ensureTpl(tid); const last = periodsOf(tid).slice(-1)[0], s = last.e || '13:30', e = String(Math.floor((hm(s) + 45) / 60)).padStart(2, '0') + ':' + String((hm(s) + 45) % 60).padStart(2, '0');
    DB.timetable.push({id:uid('tt'), teacherId:tid, day:TT_TPL, period:last.n + 1, classId:null, starts:s, ends:e, room:''}); save(); route(); };
  $('#ttdel') && ($('#ttdel').onclick = async () => { const last = periodsOf(tid).slice(-1)[0]; const used = DB.timetable.filter(x => x.teacherId === tid && x.day !== TT_TPL && x.period === last.n).length;
    if (!guardWrite(user) || !await confirmAction(`حذف الحصة ${last.n}${used ? ` (مستخدمة في ${nn(used,'يوم')})` : ''} من الجدول؟`)) return; ensureTpl(tid);
    DB.timetable = DB.timetable.filter(x => !(x.teacherId === tid && x.period === last.n)); save(); route(); });
}};
function sessionDetail(s) { const c = DB.classes.find(x => x.id === s.classId), o = document.createElement('div'); o.className = 'modal'; document.body.appendChild(o);
  const recs = DB.daily.filter(d => d.classId === s.classId && d.date === s.date), nm = id => DB.students.find(x => x.id === id)?.name || '';
  const ab = recs.filter(d => d.status === 'absent').map(d => nm(d.studentId)), lt = recs.filter(d => d.status === 'late').map(d => nm(d.studentId)), bh = recs.filter(d => d.beh).map(d => `${nm(d.studentId)}: ${d.beh}`);
  o.innerHTML = `<div class="mbox wide"><h3>${esc(c?.section || '')} – ${fmtDateY(s.date)}${s.period ? ' – الحصة ' + s.period : ''}</h3><p class="meta">${new Date(s.startedAt).toLocaleTimeString('ar-EG', {hour:'numeric', minute:'2-digit'})}${s.endedAt ? ' – ' + new Date(s.endedAt).toLocaleTimeString('ar-EG', {hour:'numeric', minute:'2-digit'}) : ''}</p>
    ${[['الموضوع', s.topic], ['التحضير', s.prep], ['الواجب', s.homework], ['ملاحظات', s.notes], ['الغائبون', ab.join('، ')], ['المتأخرون', lt.join('، ')], ['السلوك', bh.join('\n')]].filter(x => x[1]).map(([k, v]) => `<h4 class="sh">${k}</h4><p style="white-space:pre-line">${esc(v)}</p>`).join('')}
    ${s.fileIds?.length ? `<h4 class="sh">الملفات</h4>${fileChips(s.fileIds)}` : ''}<div class="cta" style="margin-top:14px"><button class="btn btn-line" data-x>إغلاق</button></div></div>`;
  o.querySelector('[data-x]').onclick = () => o.remove(); }

/* عرض ملف على الشاشة: PDF وصور داخل المنصة · PowerPoint/Word عبر عارض Office (في السحابة) */
async function presentFile(id) {
  const f = DB.files.find(x => x.id === id); if (!f) return;
  let u; try { u = await Files.url(f.path); } catch (e) { return toast('تعذّر فتح الملف: ' + (e.message || e)); }
  const office = /presentation|powerpoint|word|document|sheet|excel|\.pptx?$|\.docx?$|\.xlsx?$/i.test(f.mime + ' ' + f.name), img = /^image\//.test(f.mime), pdf = /pdf/.test(f.mime) || /\.pdf$/i.test(f.name), vid = /^video\//.test(f.mime);
  if (office && !Cloud.on) { toast('عرض PowerPoint داخل المنصة يعمل بعد الربط بالسحابة – سيُفتح الملف الآن'); return Files.open(id); }
  if (!office && !img && !pdf && !vid) return Files.open(id);
  const src = office ? 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(u) : u;
  const o = document.createElement('div'); o.className = 'lview'; document.body.appendChild(o);
  o.innerHTML = `<div class="lvbar"><b>${ficon(f.mime)} ${esc(f.name)}</b><button class="btn btn-line btn-sm" data-fs>ملء الشاشة</button><button class="btn btn-line btn-sm" data-dl>فتح في تطبيق</button><button class="btn btn-red btn-sm" data-x>إغلاق ✕</button></div>
    <div class="lvbody">${img ? `<img src="${u}" alt="">` : vid ? `<video src="${u}" controls></video>` : `<iframe src="${src}" allowfullscreen></iframe>`}</div>`;
  o.querySelector('[data-x]').onclick = () => { if (document.fullscreenElement) document.exitFullscreen?.(); o.remove(); };
  o.querySelector('[data-fs]').onclick = () => o.requestFullscreen?.().catch(() => {});
  o.querySelector('[data-dl]').onclick = () => Files.open(id);
}
function overlay(html, cls = '') { const o = document.createElement('div'); o.className = 'modal ' + cls; o.innerHTML = `<div class="mbox ltool">${html}</div>`; document.body.appendChild(o); o.onclick = e => { if (e.target === o) o.remove(); }; return o; }

PAGES.lesson = {roles:['teacher', 'admin'], render(user, arg) {
  const [cid, per] = decodeURIComponent(String(arg || '')).split('~'); const period = per ? +per : null;
  const c = Data.classes(user).find(x => x.id === cid); if (!c) return go('lessons');
  const s = openSession(c.id);
  if (!s) {
    const prev = DB.sessions.filter(x => x.classId === c.id).sort((a, b) => b.startedAt - a.startedAt)[0];
    const files = DB.files.filter(f => f.kind === 'library' && f.teacherId === c.teacherId).sort((a, b) => b.at - a.at);
    $('#app').innerHTML = shell(user, 'lessons', `<div class="page-h"><div><a class="meta" href="#lessons">← الحصص</a><h1>حصة جديدة – ${esc(c.section)}${period ? ` · الحصة ${period}` : ''}</h1><p>${esc(c.subject)} · ${DB.students.filter(x => x.classId === c.id).length} طالب${prev ? ` · آخر حصة: ${esc(prev.topic || '—')} (${fmtDateY(prev.date)})` : ''}</p></div></div>
      <div class="card lsform"><label class="fl" for="ls_t">موضوع الدرس</label><input class="inp" id="ls_t" maxlength="200" placeholder="مثال: التوزيع الإلكتروني للعناصر">
      <label class="fl" for="ls_p">التحضير (يظهر لك أثناء الحصة)</label><textarea class="inp" id="ls_p" rows="5" placeholder="الأهداف، خطوات الشرح، الأسئلة…">${prev && !prev.homework && prev.prep ? '' : ''}</textarea>
      <label class="fl">العروض والملفات (PowerPoint، PDF، صور، فيديو)</label>
      <div class="cta" style="margin-bottom:8px"><label class="btn btn-line btn-sm" style="cursor:pointer">⬆ رفع ملف جديد<input type="file" id="ls_up" multiple accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,image/*,video/mp4" hidden></label></div>
      ${files.length ? `<div class="lsfiles">${files.map(f => `<label><input type="checkbox" value="${f.id}"> ${ficon(f.mime)} ${esc(f.name)}</label>`).join('')}</div>` : '<p class="meta">لا توجد ملفات في مكتبتك بعد – ارفع ملف العرض من هنا.</p>'}
      <div class="cta" style="margin-top:16px"><button class="btn btn-teal" id="ls_go">▶ بدء الحصة</button></div>
      <p class="meta" style="margin-top:8px">عند البدء يُسجَّل كل الطلاب «حاضر» لليوم، ثم المس بطاقة الغائب أو المتأخر.</p></div>`);
    const keep = {t:'', p:''};
    $('#ls_up').onchange = async e => { if (!guardWrite(user)) return; keep.t = $('#ls_t').value; keep.p = $('#ls_p').value; const picked = [...e.target.files]; if (!picked.length) return;
      toast('جاري رفع الملفات…'); try { const done = await Files.upload(picked, {kind:'library', teacherId:c.teacherId, meta:{subject:c.subject}}); save(); UI.sel.lsPick = [...(UI.sel.lsPick || []), ...done.map(f => f.id)]; PAGES.lesson.render(user, arg); $('#ls_t').value = keep.t; $('#ls_p').value = keep.p; toast(`تم رفع ${nn(done.length,'ملف')} ✔`); } catch (err) { toast('تعذّر الرفع: ' + (err.message || err)); } };
    (UI.sel.lsPick || []).forEach(id => { const i = $(`.lsfiles input[value="${id}"]`); if (i) i.checked = true; });
    $('#ls_go').onclick = () => {
      if (!guardWrite(user)) return;
      const ns = {id:uid('cs'), teacherId:c.teacherId, classId:c.id, date:today(), period, startedAt:Date.now(), endedAt:null, topic:$('#ls_t').value.trim(), prep:$('#ls_p').value, homework:'', notes:'', fileIds:$$('.lsfiles input:checked').map(i => i.value)};
      DB.sessions.push(ns); UI.sel.lsPick = [];
      DB.students.filter(x => x.classId === c.id).forEach(st => { if (!DB.daily.some(d => d.studentId === st.id && d.date === ns.date)) dailyUpsert(user, c, st.id, {status:'present'}); });
      log(`بدء حصة ${c.section}${ns.topic ? ' – ' + ns.topic : ''}`); save(); PAGES.lesson.render(user, cid);
    };
    return;
  }
  const sts = DB.students.filter(x => x.classId === c.id).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  const rec = sid => DB.daily.find(d => d.studentId === sid && d.date === s.date) || {};
  const tab = UI.sel.ltab || 'prep';
  const tile = st => { const r = rec(st.id), k = r.status || 'none', b = behList(r), neg = b.some(x => !BEH_POS.includes(x)), pos = b.filter(x => BEH_POS.includes(x)).length;
    return `<div class="lt ${k}" data-s="${st.id}"><button class="lnm" data-cy="${st.id}"><b>${esc(st.name.split(' ').slice(0, 2).join(' '))}</b><span>${{present:'حاضر', late:'متأخر', absent:'غائب', none:'—'}[k]}</span></button>
      <div class="lbtns"><button data-pt="${st.id}" title="مشاركة" ${k === 'absent' ? 'disabled' : ''}>＋<b>${r.part || 0}</b></button><button data-bh="${st.id}" title="السلوك" class="${neg ? 'neg' : pos ? 'pos' : ''}" ${k === 'absent' ? 'disabled' : ''}>${neg ? '⚑' : pos ? '★' : '⚑'}${b.length ? `<b>${b.length}</b>` : ''}</button></div></div>`; };
  const cnt = k => sts.filter(x => rec(x.id).status === k).length;
  const panel = {prep:`<textarea class="inp lsa" data-f="prep" rows="12" placeholder="التحضير">${esc(s.prep)}</textarea>`,
    files:`${s.fileIds.length ? `<div class="lfl">${s.fileIds.map(id => DB.files.find(f => f.id === id)).filter(Boolean).map(f => `<div class="lfr"><span>${ficon(f.mime)} ${esc(f.name)}</span><button class="btn btn-teal btn-sm" data-pv="${f.id}">عرض</button><button class="ib" data-rmf="${f.id}" title="إزالة من الحصة">${I.x}</button></div>`).join('')}</div>` : '<p class="empty">لا توجد ملفات لهذه الحصة.</p>'}
      <div class="cta" style="margin-top:8px"><label class="btn btn-line btn-sm" style="cursor:pointer">⬆ رفع ملف<input type="file" id="lf_up" multiple accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,image/*,video/mp4" hidden></label><button class="btn btn-line btn-sm" id="lf_lib">من المكتبة</button></div>`,
    hw:`<textarea class="inp lsa" data-f="homework" rows="6" placeholder="الواجب المطلوب">${esc(s.homework)}</textarea><button class="btn btn-line btn-sm" id="ls_hw" style="margin-top:8px">نشر كواجب على المنصة</button>`,
    notes:`<textarea class="inp lsa" data-f="notes" rows="8" placeholder="ملاحظات عن الحصة">${esc(s.notes)}</textarea>`}[tab];
  $('#app').innerHTML = shell(user, 'lessons', `<div class="lbar"><div><b>${esc(c.section)}</b>${s.period ? `<span class="meta">ح${s.period}</span>` : ''} · <input class="inp ltopic" data-f="topic" value="${esc(s.topic)}" placeholder="موضوع الدرس" maxlength="200"></div>
      <div class="ltime">${I.timer}<span id="ltm">${dur(s.startedAt)}</span></div>
      <div class="lsum"><span class="tag c-teal" title="حاضر">${cnt('present')}</span><span class="tag c-amber" title="متأخر">${cnt('late')}</span><span class="tag c-red" title="غائب">${cnt('absent')}</span></div>
      <button class="btn btn-red btn-sm" id="ls_end">إنهاء الحصة</button></div>
    <div class="ltools"><button class="btn btn-line btn-sm" id="lt_all">✓ الكل حاضر</button><button class="btn btn-line btn-sm" id="lt_rnd">🎲 طالب عشوائي</button><button class="btn btn-line btn-sm" id="lt_tmr">⏱ مؤقت نشاط</button>${s.fileIds.length ? `<button class="btn btn-teal btn-sm" data-pv="${s.fileIds[0]}">🖥 اعرض: ${esc((DB.files.find(f => f.id === s.fileIds[0])?.name || '').slice(0, 24))}</button>` : ''}</div>
    <div class="lroom"><div class="lgrid">${sts.map(tile).join('') || '<p class="empty">لا يوجد طلاب.</p>'}</div>
      <aside class="card lpanel"><div class="tabs">${[['prep', 'التحضير'], ['files', `العروض والملفات${s.fileIds.length ? ' (' + s.fileIds.length + ')' : ''}`], ['hw', 'الواجب'], ['notes', 'ملاحظات']].map(([k, n]) => `<button data-lt="${k}" class="${tab === k ? 'on' : ''}">${n}</button>`).join('')}</div>${panel}</aside></div>
    <p class="meta" style="margin-top:10px">المس اسم الطالب: حاضر ← غائب ← متأخر · ＋ مشاركة · ⚑ السلوك. كل شيء يُحفظ تلقائيًا في المتابعة اليومية.</p>`);
  const re = () => { const y = window.scrollY; PAGES.lesson.render(user, cid); window.scrollTo(0, y); };
  if (LRUN) clearInterval(LRUN); LRUN = setInterval(() => { const e = $('#ltm'); if (e) e.textContent = dur(s.startedAt); }, 30000);
  $$('[data-cy]').forEach(b => b.onclick = () => { const k = rec(b.dataset.cy).status; dailyUpsert(user, c, b.dataset.cy, {status:{present:'absent', absent:'late', late:'present'}[k] || 'present'}); re(); });
  $$('[data-pt]').forEach(b => b.onclick = () => { dailyUpsert(user, c, b.dataset.pt, {part:Math.min(10, (rec(b.dataset.pt).part || 0) + 1)}); re(); });
  $$('[data-bh]').forEach(b => b.onclick = () => behPicker(user, c, sts.find(x => x.id === b.dataset.bh), rec, re));
  $$('[data-lt]').forEach(b => b.onclick = () => { UI.sel.ltab = b.dataset.lt; re(); });
  $$('[data-pv]').forEach(b => b.onclick = () => presentFile(b.dataset.pv));
  $$('[data-rmf]').forEach(b => b.onclick = () => { if (!guardWrite(user)) return; s.fileIds = s.fileIds.filter(x => x !== b.dataset.rmf); save(); re(); });
  $('#lf_up') && ($('#lf_up').onchange = async e => { if (!guardWrite(user)) return; const picked = [...e.target.files]; if (!picked.length) return; toast('جاري رفع الملفات…');
    try { const done = await Files.upload(picked, {kind:'library', teacherId:c.teacherId, meta:{subject:c.subject}}); s.fileIds = [...s.fileIds, ...done.map(f => f.id)]; save(); re(); toast(`تم رفع ${nn(done.length,'ملف')} ✔`); } catch (err) { toast('تعذّر الرفع: ' + (err.message || err)); } });
  $('#lf_lib') && ($('#lf_lib').onclick = () => { const fs = DB.files.filter(f => f.kind === 'library' && f.teacherId === c.teacherId && !s.fileIds.includes(f.id)).sort((a, b) => b.at - a.at);
    const o = overlay(`<h3>إضافة من المكتبة</h3>${fs.length ? `<div class="lsfiles">${fs.map(f => `<label><input type="checkbox" value="${f.id}"> ${ficon(f.mime)} ${esc(f.name)}</label>`).join('')}</div>` : '<p class="empty">لا توجد ملفات أخرى في المكتبة.</p>'}<div class="cta" style="margin-top:12px"><button class="btn btn-teal" data-ok>إضافة</button><button class="btn btn-line" data-x>إلغاء</button></div>`);
    o.querySelector('[data-x]').onclick = () => o.remove();
    o.querySelector('[data-ok]').onclick = () => { if (!guardWrite(user)) return; s.fileIds = [...s.fileIds, ...[...o.querySelectorAll('input:checked')].map(i => i.value)]; save(); o.remove(); re(); }; });
  let deb; $$('[data-f]').forEach(i => i.oninput = () => { if (!canWrite(user)) return; s[i.dataset.f] = i.value; clearTimeout(deb); deb = setTimeout(save, 800); });
  $('#ls_hw') && ($('#ls_hw').onclick = () => { if (!guardWrite(user)) return; if (!s.homework.trim()) return toast('اكتب الواجب أولًا.');
    DB.assignments.push({id:uid('as'), teacherId:c.teacherId, classId:c.id, title:`واجب: ${s.topic || c.section}`, body:s.homework, due:isoDate(addDays(2)), maxScore:10, examId:null, fileIds:[], at:Date.now()});
    log(`نشر واجب من الحصة – ${c.section}`); save(); toast('تم نشر الواجب للطلاب ✔ (موعد التسليم بعد يومين – عدّله من «الواجبات»)'); });
  $('#lt_all').onclick = async () => { const n = sts.filter(x => rec(x.id).status !== 'present').length; if (!n) return toast('كل الطلاب حاضرون');
    if (!await confirmAction(`تسجيل كل الطلاب «حاضر»؟ (سيتغير ${n})`)) return; sts.forEach(x => { if (rec(x.id).status !== 'present') dailyUpsert(user, c, x.id, {status:'present'}); }); re(); };
  $('#lt_rnd').onclick = () => { const pool = sts.filter(x => rec(x.id).status !== 'absent'); if (!pool.length) return;
    const o = overlay('<div class="lrnd"><span class="meta">الطالب المختار</span><h1 id="rn">…</h1><div class="cta" style="justify-content:center"><button class="btn btn-teal" data-pt1>＋ مشاركة</button><button class="btn btn-line" data-again>غيره</button><button class="btn btn-line" data-x>إغلاق</button></div></div>');
    let pick; const spin = () => { let i = 0; const iv = setInterval(() => { pick = pool[Math.floor(Math.random() * pool.length)]; o.querySelector('#rn').textContent = pick.name.split(' ').slice(0, 2).join(' '); if (++i > 12) clearInterval(iv); }, 70); };
    spin(); o.querySelector('[data-again]').onclick = spin; o.querySelector('[data-x]').onclick = () => { o.remove(); re(); };
    o.querySelector('[data-pt1]').onclick = () => { dailyUpsert(user, c, pick.id, {part:Math.min(10, (rec(pick.id).part || 0) + 1)}); toast('＋ مشاركة لـ ' + pick.name.split(' ')[0]); }; };
  $('#lt_tmr').onclick = () => { const o = overlay('<div class="lrnd"><span class="meta">مؤقت النشاط</span><h1 id="tmv">--:--</h1><div class="cta" style="justify-content:center">' + [1, 2, 3, 5, 10].map(m => `<button class="btn btn-line btn-sm" data-m="${m}">${m} د</button>`).join('') + '</div><div class="cta" style="justify-content:center;margin-top:8px"><button class="btn btn-line" data-x>إغلاق</button></div></div>');
    const stop = () => { clearInterval(LTIMER); LTIMER = null; };
    o.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { stop(); const end = Date.now() + b.dataset.m * 60000, el = o.querySelector('#tmv');
      const tk = () => { const ms = end - Date.now(); if (ms <= 0) { el.textContent = 'انتهى الوقت ⏰'; el.classList.add('done'); try { navigator.vibrate?.(400); } catch {} return stop(); } el.textContent = `${String(Math.floor(ms / 60000)).padStart(2, '0')}:${String(Math.floor(ms % 60000 / 1000)).padStart(2, '0')}`; };
      tk(); LTIMER = setInterval(tk, 250); });
    o.querySelector('[data-x]').onclick = () => { stop(); o.remove(); }; };
  $('#ls_end').onclick = async () => { if (!guardWrite(user) || !await confirmAction(`إنهاء الحصة؟ الحضور ${cnt('present')} · تأخر ${cnt('late')} · غياب ${cnt('absent')}`)) return;
    s.endedAt = Date.now(); log(`إنهاء حصة ${c.section} (${dur(s.startedAt, s.endedAt)})`); save(); toast('تم حفظ الحصة في السجل ✔'); go('lessons'); };
}};
function behPicker(user, c, st, rec, re) {
  const r = rec(st.id), cur = new Set(behList(r));
  const chip = (t, k) => `<button class="bchip ${k} ${cur.has(t) ? 'on' : ''}" data-b="${esc(t)}">${t}</button>`;
  const o = overlay(`<h3>${esc(st.name)}</h3><h4 class="sh">إيجابي</h4><div class="bchips">${BEH_POS.map(t => chip(t, 'pos')).join('')}</div><h4 class="sh">يحتاج متابعة</h4><div class="bchips">${BEH_NEG.map(t => chip(t, 'neg')).join('')}</div>
    <label class="fl" for="bh_c">ملاحظة أخرى</label><input class="inp" id="bh_c" maxlength="120" value="${esc([...cur].filter(x => !BEH_POS.includes(x) && !BEH_NEG.includes(x)).join('، '))}">
    <label class="fl" for="bh_a">ملاحظة أكاديمية</label><input class="inp" id="bh_a" maxlength="200" value="${esc(r.aca || '')}">
    <div class="cta" style="margin-top:12px"><button class="btn btn-teal" data-ok>حفظ</button><button class="btn btn-line" data-x>إلغاء</button></div>`);
  o.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { b.classList.toggle('on'); });
  o.querySelector('[data-x]').onclick = () => o.remove();
  o.querySelector('[data-ok]').onclick = () => { const sel = [...o.querySelectorAll('[data-b].on')].map(b => b.dataset.b), other = o.querySelector('#bh_c').value.split('،').map(x => x.trim()).filter(Boolean);
    dailyUpsert(user, c, st.id, {beh:[...sel, ...other].join('، ').slice(0, 300), aca:o.querySelector('#bh_a').value.trim()}); o.remove(); re(); };
}
/* الرئيسية: الحصة الآن والتالية + بدء سريع */
const _tHome = PAGES.teacher.render;
PAGES.teacher.render = function (user) {
  _tHome.apply(this, arguments);
  const cls = Data.classes(user); const ph = $('.page-h'); if (!cls.length || !ph) return;
  const nwn = nowNext(user), cn = id => DB.classes.find(c => c.id === id);
  const d = document.createElement('div'); d.className = 'card lquick';
  d.innerHTML = nwn.now || nwn.next ? `<div class="lqn">${nwn.now ? `<span class="tag c-gold">الآن</span><b>${esc(cn(nwn.now.classId).section)} – الحصة ${nwn.now.period}</b>${startBtn(cn(nwn.now.classId), nwn.now)}` : `<span class="tag c-navy">التالية ${nwn.next.s}</span><b>${esc(cn(nwn.next.classId).section)} – الحصة ${nwn.next.period}</b>${startBtn(cn(nwn.next.classId), nwn.next)}`}</div><a class="meta" href="#lessons">جدول اليوم ←</a>`
    : `<b>${I.board} ابدأ حصة:</b>${cls.map(c => { const o = openSession(c.id); return `<a class="btn ${o ? 'btn-gold' : 'btn-line'} btn-sm" href="#lesson-${c.id}">${o ? '● ' : ''}${esc(c.section)}</a>`; }).join('')}<a class="meta" href="#lessons" onclick="UI.sel.lstab='tt'">أضف جدولك ←</a>`;
  ph.after(d);
};

/* ---------- بيانات تجريبية (الوضع المحلي فقط) ---------- */
function seedExams(db) {
  const t = db.tests.find(x => x.id === 't1'); if (t) Object.assign(t, {online:true, maxAttempts:2, shuffle:true, showResult:'answers', opensAt:null, closesAt:null});
  db.attempts = []; db.sessions = []; db.timetable = [];
  const T = db.users.find(u => u.username === 'teacher')?.id, cs = db.classes.filter(c => c.teacherId === T).slice(0, 3); if (!T || !cs.length) return;
  DEF_PERIODS.forEach(([s, e], i) => db.timetable.push({id:uid('tt'), teacherId:T, day:TT_TPL, period:i + 1, classId:null, starts:s, ends:e, room:''}));
  [[0, 1, 0], [0, 3, 1], [1, 2, 2], [2, 1, 0], [3, 4, 1], [4, 2, 2], [1, 5, 0]].forEach(([d, p, k]) => cs[k] && db.timetable.push({id:uid('tt'), teacherId:T, day:d, period:p, classId:cs[k].id, starts:'', ends:'', room:k === 0 ? 'مختبر الكيمياء' : ''}));
}

;/* ==== labengine.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   محرك المحاكاة العلمية – HABIB EDU Virtual Science Labs
   دوال حسابية خالصة ومنفصلة عن الواجهة، قابلة للاختبار.
   الافتراضات: محاليل مثالية (التركيز بدل النشاطية)، 25°C (Kw = 1.0×10⁻¹⁴)،
   أجسام نقطية بلا مقاومة هواء (إلا إذا ذُكر)، عدسات رقيقة، أسلاك ومصادر مثالية.
   ========================================================= */
const LabEngine = (() => {
  const Kw = 1e-14, F = 96485, R = 8.314, G0 = 9.81;
  const round = (x, d = 3) => Number.isFinite(x) ? +(+x).toFixed(d) : x;
  const sig = (x, s = 3) => Number.isFinite(x) && x !== 0 ? +(+x).toPrecision(s) : x;

  /* ---------- الكيمياء: المحاليل ---------- */
  const SOLUTES = {
    NaCl:{name:'كلوريد الصوديوم', formula:'NaCl', M:58.44, hazard:'آمن نسبيًا'},
    NaOH:{name:'هيدروكسيد الصوديوم', formula:'NaOH', M:40.00, hazard:'مادة كاوية – تحرق الجلد والعين'},
    CuSO4:{name:'كبريتات النحاس المائية', formula:'CuSO₄·5H₂O', M:249.69, hazard:'ضارة إذا ابتُلعت – مهيجة'},
    KMnO4:{name:'برمنجنات البوتاسيوم', formula:'KMnO₄', M:158.03, hazard:'مؤكسدة قوية – تلطخ الجلد'},
    C6H12O6:{name:'الجلوكوز', formula:'C₆H₁₂O₆', M:180.16, hazard:'آمن'},
  };
  const moles = (mass_g, Mm) => mass_g / Mm;                       // n = m / M
  const molarity = (n, V_L) => n / V_L;                             // M = n / V
  const massFor = (Mol, V_L, Mm) => Mol * V_L * Mm;                 // m = M × V × Mm
  const dilutionV1 = (M1, M2, V2) => M2 * V2 / M1;                  // M1V1 = M2V2
  const dilutionM2 = (M1, V1, V2) => M1 * V1 / V2;

  /* ---------- الكيمياء: الأحماض والقواعد والمعايرة ----------
     حل دقيق لمعادلة توازن الشحنات: [H⁺] + [Na⁺] = [OH⁻] + Cₐ·α(H⁺)
     حيث α = 1 للحمض القوي، و Ka/(Ka+[H⁺]) للحمض الضعيف أحادي البروتون. */
  const ACIDS = {
    HCl:{name:'حمض الهيدروكلوريك', formula:'HCl', strong:true, Ka:Infinity, anion:'Cl⁻'},
    HNO3:{name:'حمض النيتريك', formula:'HNO₃', strong:true, Ka:Infinity, anion:'NO₃⁻'},
    CH3COOH:{name:'حمض الإيثانويك (الخليك)', formula:'CH₃COOH', strong:false, Ka:1.8e-5, anion:'CH₃COO⁻'},
    HCOOH:{name:'حمض الميثانويك (الفورميك)', formula:'HCOOH', strong:false, Ka:1.8e-4, anion:'HCOO⁻'},
  };
  function solveH(Ca, Ka, Nb) {           // Ca: تركيز الحمض الكلي، Nb: تركيز Na⁺ (M)
    const f = lh => { const h = 10 ** lh; const a = Ka === Infinity ? 1 : Ka / (Ka + h); return h + Nb - Kw / h - Ca * a; };
    let lo = -15, hi = 1;
    for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (f(mid) > 0) hi = mid; else lo = mid; }
    return 10 ** ((lo + hi) / 2);
  }
  const pH = h => -Math.log10(h);
  function titrationPH(acid, Ca, Va_mL, Cb, Vb_mL) {
    const Vt = (Va_mL + Vb_mL) / 1000, A = ACIDS[acid];
    return pH(solveH(Ca * Va_mL / 1000 / Vt, A.Ka, Cb * Vb_mL / 1000 / Vt));
  }
  const equivalenceVolume = (Ca, Va_mL, Cb) => Ca * Va_mL / Cb;     // nₐ = n_b
  function titrationCurve(acid, Ca, Va, Cb, Vmax, step = 0.1) {
    const pts = []; for (let v = 0; v <= Vmax + 1e-9; v += step) pts.push([round(v, 2), titrationPH(acid, Ca, Va, Cb, v)]); return pts;
  }
  const INDICATORS = {
    phenolphthalein:{name:'الفينولفثالين', from:8.2, to:10.0, c1:'rgba(255,255,255,0)', c2:'#e83e8c'},
    methylOrange:{name:'الميثيل البرتقالي', from:3.1, to:4.4, c1:'#e03131', c2:'#f59f00'},
    bromothymolBlue:{name:'أزرق البروموثيمول', from:6.0, to:7.6, c1:'#f2c400', c2:'#1c7ed6'},
  };
  function indicatorMix(ind, p) { const I = INDICATORS[ind]; return Math.max(0, Math.min(1, (p - I.from) / (I.to - I.from))); }

  /* ---------- الكيمياء الكهربائية: الخلية الجلفانية ----------
     معادلة نرنست عند 25°C: E = E° − (0.0592/n)·log Q */
  const ELECTRODES = {
    Mg:{name:'الماغنسيوم', ion:'Mg²⁺', z:2, E0:-2.37},
    Zn:{name:'الخارصين', ion:'Zn²⁺', z:2, E0:-0.76},
    Fe:{name:'الحديد', ion:'Fe²⁺', z:2, E0:-0.44},
    Ni:{name:'النيكل', ion:'Ni²⁺', z:2, E0:-0.25},
    Pb:{name:'الرصاص', ion:'Pb²⁺', z:2, E0:-0.13},
    Cu:{name:'النحاس', ion:'Cu²⁺', z:2, E0:0.34},
    Ag:{name:'الفضة', ion:'Ag⁺', z:1, E0:0.80},
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
  function galvanic(m1, c1, m2, c2) {
    if (m1 === m2) return null;
    let [an, ca, cAn, cCa] = ELECTRODES[m1].E0 <= ELECTRODES[m2].E0 ? [m1, m2, c1, c2] : [m2, m1, c2, c1];
    const A = ELECTRODES[an], C = ELECTRODES[ca], n = lcm(A.z, C.z), kA = n / A.z, kC = n / C.z;
    const E0 = C.E0 - A.E0, Q = cAn ** kA / cCa ** kC, E = E0 - 0.0592 / n * Math.log10(Q);
    const co = k => k === 1 ? '' : k;
    return {anode:an, cathode:ca, n, E0:round(E0, 3), E:round(E, 3), Q:sig(Q), dG:round(-n * F * E / 1000, 1),
      equation:`${co(kA)}${an}(s) + ${co(kC)}${C.ion}(aq) → ${co(kA)}${A.ion}(aq) + ${co(kC)}${ca}(s)`,
      anodeHalf:`${an} → ${A.ion} + ${A.z}e⁻`, cathodeHalf:`${C.ion} + ${C.z}e⁻ → ${ca}`, spontaneous:E > 0};
  }

  /* ---------- الفيزياء: الدوائر الكهربائية (قانون أوم) ---------- */
  const ohmI = (V, R) => V / R;                                     // I = V / R
  const seriesR = rs => rs.reduce((a, b) => a + b, 0);              // R = R1 + R2 + …
  const parallelR = rs => 1 / rs.reduce((a, b) => a + 1 / b, 0);   // 1/R = Σ 1/Ri
  function circuit(V, rs, mode, rInt = 0) {
    const Req = mode === 'series' ? seriesR(rs) : parallelR(rs), I = V / (Req + rInt), Vt = I * Req;
    const branches = rs.map(r => mode === 'series' ? {R:r, I, V:I * r, P:I * I * r} : {R:r, I:Vt / r, V:Vt, P:Vt * Vt / r});
    return {Req, I, Vt, P:Vt * I, branches};
  }

  /* ---------- الفيزياء: البندول البسيط ----------
     θ'' = −(g/L)·sinθ − b·θ'  (تكامل عددي RK4)، والزمن الدوري النظري للزوايا الصغيرة T₀ = 2π√(L/g) */
  const pendulumT0 = (L, g = G0) => 2 * Math.PI * Math.sqrt(L / g);
  const pendulumTLarge = (L, th0, g = G0) => pendulumT0(L, g) * (1 + th0 ** 2 / 16 + 11 * th0 ** 4 / 3072);
  function pendulumStep(s, dt, L, g = G0, b = 0) {
    const f = (th, w) => [w, -(g / L) * Math.sin(th) - b * w];
    const [a1, b1] = f(s.th, s.w), [a2, b2] = f(s.th + a1 * dt / 2, s.w + b1 * dt / 2), [a3, b3] = f(s.th + a2 * dt / 2, s.w + b2 * dt / 2), [a4, b4] = f(s.th + a3 * dt, s.w + b3 * dt);
    return {th:s.th + dt / 6 * (a1 + 2 * a2 + 2 * a3 + a4), w:s.w + dt / 6 * (b1 + 2 * b2 + 2 * b3 + b4), t:s.t + dt};
  }
  function pendulumMeasureT(L, th0, g = G0) {   // زمن دوري «مقيس» من المحاكاة: الزمن بين عبورين متتاليين لوضع الاتزان في الاتجاه نفسه
    let s = {th:th0, w:0, t:0}, cross = [], dt = 0.0005;
    while (cross.length < 3 && s.t < 60) { const p = s; s = pendulumStep(s, dt, L, g); if (p.th > 0 && s.th <= 0) cross.push(p.t + dt * p.th / (p.th - s.th)); }
    return cross.length >= 2 ? cross[1] - cross[0] : NaN;
  }

  /* ---------- الفيزياء: المقذوفات (بلا مقاومة هواء) ---------- */
  function projectile(v0, angDeg, h0 = 0, g = G0) {
    const a = angDeg * Math.PI / 180, vx = v0 * Math.cos(a), vy = v0 * Math.sin(a);
    const T = (vy + Math.sqrt(vy * vy + 2 * g * h0)) / g, H = h0 + vy * vy / (2 * g), Rg = vx * T;
    return {vx, vy, T, H, R:Rg, at:t => ({x:vx * t, y:h0 + vy * t - g * t * t / 2})};
  }

  /* ---------- الفيزياء: العدسات الرقيقة ----------
     1/f = 1/dₒ + 1/dᵢ (اصطلاح: البعد الحقيقي موجب، f سالب للعدسة المفرقة)، التكبير m = −dᵢ/dₒ */
  function thinLens(f, dO) {
    if (Math.abs(dO - f) < 1e-9) return {di:Infinity, m:Infinity, real:null, upright:null, atInfinity:true};
    const di = 1 / (1 / f - 1 / dO), m = -di / dO;
    return {di, m, real:di > 0, upright:m > 0, enlarged:Math.abs(m) > 1, atInfinity:false};
  }

  /* ---------- نيوتن الثاني والاحتكاك على مستوى مائل ---------- */
  function incline(mass, angDeg, mu, Fapp = 0, g = G0) {
    const a = angDeg * Math.PI / 180, W = mass * g, N = W * Math.cos(a), along = W * Math.sin(a) + Fapp, fsMax = mu * N;
    if (Math.abs(along) <= fsMax) return {N, fr:-along, net:0, acc:0, moves:false};
    const fr = -Math.sign(along) * fsMax, net = along + fr;
    return {N, fr, net, acc:net / mass, moves:true};
  }

  return {Kw, F, R, G0, round, sig, SOLUTES, moles, molarity, massFor, dilutionV1, dilutionM2, ACIDS, solveH, pH, titrationPH, equivalenceVolume, titrationCurve,
    INDICATORS, indicatorMix, ELECTRODES, galvanic, ohmI, seriesR, parallelR, circuit, pendulumT0, pendulumTLarge, pendulumStep, pendulumMeasureT, projectile, thinLens, incline};
})();
if (typeof module !== 'undefined') module.exports = LabEngine;

;/* ==== labengine2.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   محرك المحاكاة العلمية – الدفعة الثانية (دوال خالصة قابلة للاختبار)
   الافتراضات: محاليل مثالية مخففة، غازات مثالية، P = 1 atm ما لم يُذكر.
   ========================================================= */
(function (root) {
  const LE0 = typeof LabEngine !== 'undefined' ? LabEngine : (typeof require !== 'undefined' ? require('./labengine.js') : null);
  const Kw = 1e-14, F = 96485, R = 8.314, G0 = 9.81;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const bisect = (f, lo, hi, n = 200) => { for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };

  /* ---------- الرقم الهيدروجيني لمحلول منفرد ----------
     حمض: [H⁺] = Cα + Kw/[H⁺] (حل عددي دقيق) · قاعدة: الحل نفسه لـ [OH⁻] ثم pH = 14 − pOH */
  const PH_SUBST = {
    HCl:{name:'حمض الهيدروكلوريك', formula:'HCl', kind:'acid', K:Infinity},
    CH3COOH:{name:'حمض الإيثانويك', formula:'CH₃COOH', kind:'acid', K:1.8e-5},
    HF:{name:'حمض الهيدروفلوريك', formula:'HF', kind:'acid', K:6.8e-4},
    NaOH:{name:'هيدروكسيد الصوديوم', formula:'NaOH', kind:'base', K:Infinity},
    NH3:{name:'الأمونيا', formula:'NH₃', kind:'base', K:1.8e-5},
    NaCl:{name:'كلوريد الصوديوم (ملح متعادل)', formula:'NaCl', kind:'neutral', K:0},
  };
  function ionConc(C, K) {   // يعيد تركيز الأيون الناتج (H⁺ للحمض أو OH⁻ للقاعدة) بحل توازن الشحنات
    const f = lx => { const x = 10 ** lx; const a = K === Infinity ? 1 : K / (K + x); return x - Kw / x - C * a; };
    return 10 ** bisect(f, -15, 1.5);
  }
  function solutionPH(id, C) {
    const S = PH_SUBST[id]; if (!S || S.kind === 'neutral' || C <= 0) return {pH:7, H:1e-7, OH:1e-7, alpha:0};
    const x = ionConc(C, S.K), other = Kw / x, alpha = S.K === Infinity ? 1 : S.K / (S.K + x);
    return S.kind === 'acid' ? {pH:-Math.log10(x), H:x, OH:other, alpha} : {pH:14 + Math.log10(x), H:other, OH:x, alpha};
  }
  // ألوان الكاشف العام (تقريبية) حسب pH
  const UNIVERSAL = ['#d0021b', '#e8451f', '#f26b1d', '#f8941d', '#fbb917', '#f5d90a', '#c8d82a', '#7cc242', '#2ea84a', '#1a9c8c', '#1b7fc4', '#2a5db0', '#3c3d98', '#5b2c8e', '#6b1f7a'];
  const universalColor = p => UNIVERSAL[clamp(Math.round(p), 0, 14)];

  /* ---------- سرعة التفاعل: تفكك فوق أكسيد الهيدروجين 2H₂O₂ → 2H₂O + O₂ ----------
     رتبة أولى: [H₂O₂] = C₀e^(−kt) · k = A·e^(−Ea/RT)·(عامل المساحة السطحية للحفاز) */
  const CATALYSTS = {
    none:{name:'بدون حفاز', Ea:75000, s:1},
    lumps:{name:'MnO₂ قطع كبيرة', Ea:58000, s:0.15},
    powder:{name:'MnO₂ مسحوق ناعم', Ea:58000, s:1},
  };
  const RATE_A = 2.9e8;
  const rateK = (TC, cat) => { const c = CATALYSTS[cat]; return RATE_A * c.s * Math.exp(-c.Ea / (R * (TC + 273.15))); };
  const molarGasVolume = (TC, P_atm = 1) => 0.082057 * (TC + 273.15) / P_atm * 1000;   // mL/mol
  function o2Volume(C0, V_mL, TC, cat, t) {       // حجم O₂ (mL) المتجمع بعد زمن t (s)
    const n0 = C0 * V_mL / 1000, k = rateK(TC, cat);
    return n0 / 2 * (1 - Math.exp(-k * t)) * molarGasVolume(TC);
  }
  const initialRate = (C0, V_mL, TC, cat) => C0 * V_mL / 1000 / 2 * rateK(TC, cat) * molarGasVolume(TC);   // mL/s عند t = 0
  const halfLife = (TC, cat) => Math.LN2 / rateK(TC, cat);

  /* ---------- الاتزان: N₂O₄(g) ⇌ 2NO₂(g)  ΔH° = +57.2 kJ ----------
     Kc(298) = 4.6×10⁻³ · فانت هوف: ln(K₂/K₁) = −ΔH/R (1/T₂ − 1/T₁) */
  const EQ_DH = 57200, EQ_K298 = 4.6e-3;
  const eqK = TC => EQ_K298 * Math.exp(-EQ_DH / R * (1 / (TC + 273.15) - 1 / 298.15));
  function eqSolve(N, V_L, TC) {   // N: مولات «مكافئ N₂O₄» الكلية = n(N₂O₄) + n(NO₂)/2
    const K = eqK(TC), b = K * V_L / 2, x = (-b + Math.sqrt(b * b + 4 * K * V_L * N)) / 2;   // x = n(NO₂)
    const nA = N - x / 2, P = (nA + x) * 0.082057 * (TC + 273.15) / V_L;
    return {K, nNO2:x, nN2O4:nA, cNO2:x / V_L, cN2O4:nA / V_L, P};
  }
  const eqQ = (nNO2, nN2O4, V_L) => (nNO2 / V_L) ** 2 / (nN2O4 / V_L);

  /* ---------- الكالوريمتري وقانون هس ----------
     q = m·c·ΔT (c = 4.18 J/g·°C، كثافة المحلول ≈ 1 g/mL) · ΔH = −q / n */
  const C_WATER = 4.18;
  const THERMO = {
    naoh_s:{name:'إذابة NaOH الصلب في الماء', eq:'NaOH(s) → Na⁺(aq) + OH⁻(aq)', dH:-44.5, solid:'NaOH', Ms:40.00},
    nh4no3:{name:'إذابة نترات الأمونيوم', eq:'NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)', dH:25.7, solid:'NH4NO3', Ms:80.04},
    neut:{name:'تعادل HCl مع NaOH (محلولان)', eq:'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)', dH:-57.1},
    naoh_hcl:{name:'NaOH الصلب مع محلول HCl', eq:'NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l)', dH:-101.6, solid:'NaOH', Ms:40.00},
    cacl2:{name:'إذابة كلوريد الكالسيوم', eq:'CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq)', dH:-82.8, solid:'CaCl2', Ms:110.98},
  };
  // n: مولات المادة المحددة، m: كتلة المحلول (g)، Ccal: السعة الحرارية للمسعر (J/°C)
  const calorimeterDT = (dH_kJ, n, m_g, Ccal = 0) => -dH_kJ * 1000 * n / (m_g * C_WATER + Ccal);
  const enthalpyFromDT = (dT, n, m_g, Ccal = 0) => -(m_g * C_WATER + Ccal) * dT / n / 1000;   // kJ/mol
  // منحنى الحرارة مع الزمن: ارتفاع أُسّي ثم فقد بطيء لحرارة الوسط (قانون نيوتن للتبريد)
  function tempAt(t, Ti, dT, tau = 8, loss = 0.004, Troom = Ti) { if (t <= 0) return Ti; const rise = dT * (1 - Math.exp(-t / tau)); return Troom + (Ti - Troom) + rise * Math.exp(-loss * Math.max(0, t - tau * 3)); }

  /* ---------- التحليل الكهربائي (فاراداي) ----------  m = I·t·M ÷ (n·F) */
  const ELYSIS = {
    cu_plate:{name:'CuSO₄(aq) بأقطاب نحاس (طلاء)', cat:'Cu²⁺ + 2e⁻ → Cu(s)', an:'Cu(s) → Cu²⁺ + 2e⁻', prodC:{f:'Cu', M:63.55, z:2, gas:false}, prodA:{f:'Cu', M:63.55, z:2, gas:false, loss:true}, col:'#3d8bfd', temp:25},
    cu_inert:{name:'CuSO₄(aq) بأقطاب خاملة (جرافيت)', cat:'Cu²⁺ + 2e⁻ → Cu(s)', an:'2H₂O → O₂(g) + 4H⁺ + 4e⁻', prodC:{f:'Cu', M:63.55, z:2, gas:false}, prodA:{f:'O₂', z:4, gas:true}, col:'#3d8bfd', temp:25},
    nacl_aq:{name:'محلول NaCl المركز (محلول ملحي)', cat:'2H₂O + 2e⁻ → H₂(g) + 2OH⁻', an:'2Cl⁻ → Cl₂(g) + 2e⁻', prodC:{f:'H₂', z:2, gas:true}, prodA:{f:'Cl₂', z:2, gas:true}, col:'#e9f2fb', temp:25},
    downs:{name:'خلية داون: NaCl مصهور (+CaCl₂) عند 600°C', cat:'Na⁺ + e⁻ → Na(l)', an:'2Cl⁻ → Cl₂(g) + 2e⁻', prodC:{f:'Na', M:22.99, z:1, gas:false}, prodA:{f:'Cl₂', z:2, gas:true}, col:'#f7d9a8', temp:600},
  };
  const faradayMoles = (I, t, z) => I * t / (z * F);
  const faradayMass = (I, t, M, z) => faradayMoles(I, t, z) * M;
  const gasVolume = (I, t, z, TC = 25) => faradayMoles(I, t, z) * molarGasVolume(TC);   // mL

  /* ---------- الخواص الجامعة ----------  ΔTb = i·Kb·m · ΔTf = i·Kf·m · P = χ(مذيب)·P° */
  const COLL_SOLUTES = {
    glucose:{name:'الجلوكوز', formula:'C₆H₁₂O₆', M:180.16, i:1},
    urea:{name:'اليوريا', formula:'CO(NH₂)₂', M:60.06, i:1},
    NaCl:{name:'كلوريد الصوديوم', formula:'NaCl', M:58.44, i:2},
    CaCl2:{name:'كلوريد الكالسيوم', formula:'CaCl₂', M:110.98, i:3},
  };
  const WATER = {Kb:0.512, Kf:1.86, Tb:100, Tf:0, M:18.015, P0_25:23.76};
  function colligative(sol, mass_g, water_g) {
    const S = COLL_SOLUTES[sol], n = mass_g / S.M, m = n / (water_g / 1000), nw = water_g / WATER.M, ni = S.i * n;
    const dTb = S.i * WATER.Kb * m, dTf = S.i * WATER.Kf * m, xw = nw / (nw + ni);
    return {n, m, dTb, dTf, Tb:WATER.Tb + dTb, Tf:WATER.Tf - dTf, xw, P:xw * WATER.P0_25, dP:(1 - xw) * WATER.P0_25};
  }

  /* ---------- نظرية VSEPR والتهجين ---------- (إحداثيات اتجاهات الروابط ووحدات الأزواج الحرة) */
  const S3 = Math.sqrt(3), tet = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(c => c / S3));
  const rot = (v, ax, a) => { const [x, y, z] = v, c = Math.cos(a), s = Math.sin(a); return ax === 'y' ? [x * c + z * s, y, -x * s + z * c] : ax === 'x' ? [x, y * c - z * s, y * s + z * c] : [x * c - y * s, x * s + y * c, z]; };
  const bent = (deg) => { const h = deg / 2 * Math.PI / 180; return [[Math.sin(h), -Math.cos(h), 0], [-Math.sin(h), -Math.cos(h), 0]]; };
  const pyr = (deg) => { // ثلاث روابط بزاوية deg بينها حول محور y السالب
    const a = deg * Math.PI / 180, cosb = Math.sqrt((1 + 2 * Math.cos(a)) / 3), sinb = Math.sqrt(1 - cosb * cosb);
    return [0, 1, 2].map(i => { const p = i * 2 * Math.PI / 3; return [sinb * Math.cos(p), -cosb, sinb * Math.sin(p)]; }); };
  const MOLECULES = {
    CO2:{f:'CO₂', center:'C', lig:'O', bonds:[[1, 0, 0], [-1, 0, 0]], order:2, lp:[], shape:'خطي', angle:180, hyb:'sp', polar:false, dom:2},
    BeCl2:{f:'BeCl₂', center:'Be', lig:'Cl', bonds:[[1, 0, 0], [-1, 0, 0]], lp:[], shape:'خطي', angle:180, hyb:'sp', polar:false, dom:2},
    BF3:{f:'BF₃', center:'B', lig:'F', bonds:[0, 1, 2].map(i => [Math.cos(i * 2 * Math.PI / 3), Math.sin(i * 2 * Math.PI / 3), 0]), lp:[], shape:'مثلث مستوٍ', angle:120, hyb:'sp²', polar:false, dom:3},
    SO2:{f:'SO₂', center:'S', lig:'O', bonds:bent(119), lp:[[0, 1, 0]], shape:'منحنٍ (زاوي)', angle:119, hyb:'sp²', polar:true, dom:3},
    CH4:{f:'CH₄', center:'C', lig:'H', bonds:tet, lp:[], shape:'رباعي الأوجه', angle:109.5, hyb:'sp³', polar:false, dom:4},
    NH3:{f:'NH₃', center:'N', lig:'H', bonds:pyr(107), lp:[[0, 1, 0]], shape:'هرم ثلاثي', angle:107, hyb:'sp³', polar:true, dom:4},
    H2O:{f:'H₂O', center:'O', lig:'H', bonds:bent(104.5), lp:[[0, 0.6, 0.8], [0, 0.6, -0.8]], shape:'منحنٍ (زاوي)', angle:104.5, hyb:'sp³', polar:true, dom:4},
    PCl5:{f:'PCl₅', center:'P', lig:'Cl', bonds:[[0, 1, 0], [0, -1, 0], ...[0, 1, 2].map(i => [Math.cos(i * 2 * Math.PI / 3), 0, Math.sin(i * 2 * Math.PI / 3)])], lp:[], shape:'ثنائي الهرم الثلاثي', angle:'90° و 120°', hyb:'sp³d', polar:false, dom:5},
    SF6:{f:'SF₆', center:'S', lig:'F', bonds:[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], lp:[], shape:'ثماني الأوجه', angle:90, hyb:'sp³d²', polar:false, dom:6},
  };
  const ATOM_STYLE = {C:['#4a4f57', 0.34], O:['#e03131', 0.32], H:['#f1f3f5', 0.22], N:['#3b5bdb', 0.33], B:['#f4a261', 0.32], Be:['#a9e34b', 0.3], F:['#74c69d', 0.3], Cl:['#2f9e44', 0.36], S:['#fcc419', 0.38], P:['#f76707', 0.38]};
  const angleBetween = (a, b) => Math.acos(clamp((a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / Math.hypot(...a) / Math.hypot(...b), -1, 1)) * 180 / Math.PI;

  /* ---------- قوانين نيوتن والاحتكاك على مستوى مائل (معاملان: سكوني وحركي) ---------- */
  const SURFACES = {wood:{name:'خشب على خشب', mus:0.5, muk:0.3}, rubber:{name:'مطاط على خرسانة', mus:0.9, muk:0.7}, steel:{name:'فولاذ على فولاذ', mus:0.74, muk:0.57}, ice:{name:'جليد على جليد', mus:0.1, muk:0.03}, none:{name:'سطح عديم الاحتكاك', mus:0, muk:0}};
  function inclineForces(m, angDeg, surf, Fapp = 0, g = G0) {   // Fapp موجبة إلى أعلى المستوى
    const S = SURFACES[surf], a = angDeg * Math.PI / 180, W = m * g, N = W * Math.cos(a), Wpar = W * Math.sin(a), drive = Fapp - Wpar;   // + نحو الأعلى
    if (Math.abs(drive) <= S.mus * N + 1e-12) return {W, N, Wpar, fr:-drive, net:0, acc:0, moves:false, dir:0};
    const dir = Math.sign(drive), fr = -dir * S.muk * N, net = drive + fr;
    return {W, N, Wpar, fr, net, acc:net / m, moves:true, dir};
  }
  const criticalAngle = surf => Math.atan(SURFACES[surf].mus) * 180 / Math.PI;

  /* ---------- السقوط الحر والحركة المعجّلة ---------- (مع مقاومة هواء تربيعية اختيارية F = ½ρCdAv²) */
  function fallSim(h0, m, drag = false, dt = 0.002, g = G0) {
    const k = drag ? 0.5 * 1.2 * 0.47 * Math.PI * 0.05 ** 2 : 0, pts = []; let y = h0, v = 0, t = 0;
    while (y > 0 && t < 60) { pts.push([t, y, v]); const a = g - k / m * v * v; v += a * dt; y -= v * dt; t += dt; }
    const tHit = t - dt + (pts.length ? pts[pts.length - 1][1] / Math.max(v, 1e-9) : 0);
    return {tHit:Math.min(t, tHit), vHit:v, pts, vTerm:k ? Math.sqrt(m * g / k) : Infinity};
  }
  const freeFallTime = (h, g = G0) => Math.sqrt(2 * h / g);
  const kinematics = (x0, v0, a, t) => ({x:x0 + v0 * t + a * t * t / 2, v:v0 + a * t});

  /* ---------- حفظ الزخم والتصادمات ---------- e: معامل الارتداد (1 مرن، 0 عديم المرونة) */
  function collide(m1, v1, m2, v2, e) {
    const p = m1 * v1 + m2 * v2, M = m1 + m2;
    const u1 = (p + m2 * e * (v2 - v1)) / M, u2 = (p + m1 * e * (v1 - v2)) / M;
    const KE = (m1 * v1 * v1 + m2 * v2 * v2) / 2, KE2 = (m1 * u1 * u1 + m2 * u2 * u2) / 2;
    return {u1, u2, p, p2:m1 * u1 + m2 * u2, KE, KE2, lost:KE - KE2};
  }

  /* ---------- الانعكاس والانكسار (سنل) ---------- */
  const MEDIA = {air:{name:'هواء', n:1.00}, water:{name:'ماء', n:1.33}, oil:{name:'زيت', n:1.47}, glass:{name:'زجاج', n:1.50}, diamond:{name:'ألماس', n:2.42}};
  function snell(n1, n2, th1Deg) {
    const s = n1 * Math.sin(th1Deg * Math.PI / 180) / n2, crit = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
    if (s > 1) return {tir:true, th2:null, crit, refl:th1Deg};
    return {tir:false, th2:Math.asin(s) * 180 / Math.PI, crit, refl:th1Deg};
  }

  /* ---------- الموجات الموقوفة على وتر ----------  v = √(T/μ) · fₙ = n·v ÷ 2L */
  const waveSpeed = (T, mu) => Math.sqrt(T / mu);
  const harmonic = (n, T, mu, L) => n * waveSpeed(T, mu) / (2 * L);
  function stringResponse(f, T, mu, L, Q = 60) {   // سعة نسبية لوتر مُدار طرفاه مثبتان (نموذج رنين بمعامل جودة Q)
    const f1 = harmonic(1, T, mu, L), r = f / f1, n = Math.max(1, Math.round(r)), d = (r - n) * Q;
    return {f1, n, amp:1 / Math.sqrt(1 + d * d), lambda:waveSpeed(T, mu) / f};
  }

  /* ---------- الحث الكهرومغناطيسي: مغناطيس (ثنائي قطب) يتحرك على محور ملف ----------
     Φ(z) = μ₀·m·a² ÷ (2(a² + z²)^{3/2}) · ε = −N·dΦ/dt = −N·(dΦ/dz)·v */
  const MU0 = 4e-7 * Math.PI;
  const dipoleFlux = (mdip, a, z) => MU0 * mdip * a * a / (2 * (a * a + z * z) ** 1.5);
  const dFluxDz = (mdip, a, z) => -1.5 * MU0 * mdip * a * a * 2 * z / (2 * (a * a + z * z) ** 2.5);
  const inducedEMF = (N, mdip, a, z, v) => -N * dFluxDz(mdip, a, z) * v;

  const API = {PH_SUBST, ionConc, solutionPH, universalColor, CATALYSTS, rateK, molarGasVolume, o2Volume, initialRate, halfLife,
    EQ_DH, EQ_K298, eqK, eqSolve, eqQ, C_WATER, THERMO, calorimeterDT, enthalpyFromDT, tempAt, ELYSIS, faradayMoles, faradayMass, gasVolume,
    COLL_SOLUTES, WATER, colligative, MOLECULES, ATOM_STYLE, angleBetween, rot, SURFACES, inclineForces, criticalAngle, fallSim, freeFallTime, kinematics,
    collide, MEDIA, snell, waveSpeed, harmonic, stringResponse, MU0, dipoleFlux, dFluxDz, inducedEMF};
  if (LE0) Object.assign(LE0, API);
  if (typeof module !== 'undefined') module.exports = Object.assign(LE0 || {}, API);
})(typeof window !== 'undefined' ? window : globalThis);

;/* ==== labs.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB EDU – Virtual Science Labs · المختبرات الافتراضية
   الحسابات كلها من LabEngine (labengine.js) – هذا الملف للواجهة فقط.
   ========================================================= */
const LE = LabEngine;
Object.assign(I, {flask:sv('<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7.5 15h9"/>')});

/* ---------- البيانات ---------- */
Object.assign(MAP, {
  lab_assignments:{local:'labAssign', from:r => ({id:r.id, teacherId:r.teacher_id, classId:r.class_id, expId:r.exp_id, due:r.due || '', points:+r.points || 10, note:r.note || '', at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, teacher_id:x.teacherId, class_id:x.classId, exp_id:x.expId, due:x.due || null, points:x.points, note:x.note || '', created_at:new Date(x.at).toISOString()})},
  lab_runs:{local:'labRuns', from:r => ({id:r.id, studentId:r.student_id, teacherId:r.teacher_id, assignmentId:r.assignment_id || null, expId:r.exp_id, data:r.data || {}, score:+r.score || 0, maxScore:+r.max_score || 10, teacherScore:r.teacher_score == null ? null : +r.teacher_score, hints:r.hints || 0, at:Date.parse(r.created_at)}),
    to:x => ({id:x.id, student_id:x.studentId, teacher_id:x.teacherId, assignment_id:x.assignmentId || null, exp_id:x.expId, data:x.data, score:x.score, max_score:x.maxScore, teacher_score:x.teacherScore, hints:x.hints || 0, created_at:new Date(x.at).toISOString()})},
});
PUSH_ORDER.push('lab_assignments', 'lab_runs');
const _loadL = loadDB; loadDB = async function () { await _loadL.apply(this, arguments); DB.labAssign ||= []; DB.labRuns ||= []; };
const _pullL = Cloud.pull;
Cloud.pull = async function () { await _pullL.apply(this, arguments);
  if (!Cloud.uid) { DB.labAssign ||= []; DB.labRuns ||= []; return; }
  for (const t of ['lab_assignments', 'lab_runs']) { const L = MAP[t].local, {data, error} = await Cloud.sb.from(t).select('*').limit(10000);
    DB[L] = error ? [] : data.map(MAP[t].from); Cloud.snap[t] = new Map(DB[L].map(x => [String(x.id), JSON.stringify(MAP[t].to(x))])); } };

/* ---------- أدوات رسم ---------- */
const fx = (x, d = 2) => Number.isFinite(x) ? (+x).toFixed(d) : '—';
function plot(cv, series, o = {}) {   // series: [{pts:[[x,y]], color, line, dots}]
  const c = cv.getContext('2d'), W = cv.width = cv.clientWidth * devicePixelRatio, H = cv.height = cv.clientHeight * devicePixelRatio, k = devicePixelRatio;
  const all = series.flatMap(s => s.pts); c.clearRect(0, 0, W, H);
  let [x0, x1] = o.x || [Math.min(0, ...all.map(p => p[0])), Math.max(1e-9, ...all.map(p => p[0]))], [y0, y1] = o.y || [Math.min(0, ...all.map(p => p[1])), Math.max(1e-9, ...all.map(p => p[1]))];
  if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
  const L = 46 * k, B = 30 * k, X = x => L + (x - x0) / (x1 - x0) * (W - L - 10 * k), Y = y => H - B - (y - y0) / (y1 - y0) * (H - B - 10 * k);
  const css = getComputedStyle(document.body), ink = css.getPropertyValue('--muted') || '#667';
  c.direction = 'ltr'; c.textAlign = 'left'; c.strokeStyle = 'rgba(128,128,128,.25)'; c.fillStyle = ink; c.font = `${11 * k}px Cairo, sans-serif`; c.lineWidth = k;
  for (let i = 0; i <= 5; i++) { const xv = x0 + (x1 - x0) * i / 5, yv = y0 + (y1 - y0) * i / 5;
    c.beginPath(); c.moveTo(X(xv), Y(y0)); c.lineTo(X(xv), Y(y1)); c.stroke(); c.fillText(+xv.toPrecision(3), X(xv) - 8 * k, H - 12 * k);
    c.beginPath(); c.moveTo(X(x0), Y(yv)); c.lineTo(X(x1), Y(yv)); c.stroke(); c.fillText(+yv.toPrecision(3), 4 * k, Y(yv) + 4 * k); }
  if (o.xl) c.fillText(o.xl, W - c.measureText(o.xl).width - 6 * k, H - 1 * k); if (o.yl) c.fillText(o.yl, L + 4 * k, 12 * k);
  for (const s of series) { c.strokeStyle = c.fillStyle = s.color || '#0f9b8e'; c.lineWidth = (s.w || 2) * k;
    if (s.line !== false && s.pts.length > 1) { c.beginPath(); s.pts.forEach((p, i) => i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1]))); c.setLineDash(s.dash ? [6 * k, 4 * k] : []); c.stroke(); c.setLineDash([]); }
    if (s.dots) s.pts.forEach(p => { c.beginPath(); c.arc(X(p[0]), Y(p[1]), 4 * k, 0, 7); c.fill(); }); }
}
const labFit = pts => { const n = pts.length; if (n < 2) return null; const sx = pts.reduce((a, p) => a + p[0], 0), sy = pts.reduce((a, p) => a + p[1], 0), sxx = pts.reduce((a, p) => a + p[0] * p[0], 0), sxy = pts.reduce((a, p) => a + p[0] * p[1], 0);
  const m = (n * sxy - sx * sy) / (n * sxx - sx * sx); return {m, b:(sy - m * sx) / n}; };
const labFitO = pts => pts.length ? pts.reduce((a, p) => a + p[0] * p[1], 0) / pts.reduce((a, p) => a + p[0] * p[0], 0) : null;

/* ---------- سجل التجارب (قابل للتوسعة بالمناهج: country/grade/unit/lesson) ---------- */
const SAFE_VIRTUAL = 'هذه محاكاة تعليمية افتراضية وليست تعليمات للتنفيذ في المنزل. أي تجربة حقيقية تُجرى في مختبر المدرسة تحت إشراف المعلم وبأدوات الوقاية.';
const EXPS = [];
const exp = o => EXPS.push({country:'KW', ...o});

/* 1) تحضير محلول قياسي */
exp({id:'prep', subject:'chem', grade:'10', unit:'المحاليل', lesson:'التركيز المولاري وتحضير المحاليل', title:'تحضير محلول قياسي وحساب المولارية', icon:'⚗️', minRec:2,
  objectives:['حساب كتلة المذاب اللازمة لتحضير محلول بتركيز معلوم.', 'تطبيق العلاقة M = n / V.', 'تقدير نسبة الخطأ بين التركيز المطلوب والفعلي.'],
  concepts:['المول', 'الكتلة المولية', 'التركيز المولاري', 'الدورق الحجمي'],
  safety:['ارتدِ النظارة والقفازات، فبعض المواد كاوية أو مهيجة.', 'لا تلمس المواد الصلبة بيدك؛ استخدم الملعقة.', 'أكمل الحجم حتى علامة الدورق الحجمي ونظرك في مستوى العلامة.'],
  tools:[['الميزان الحساس', 'يقيس الكتلة لأقرب 0.01 g. صفّره قبل الوزن.'], ['الدورق الحجمي', 'يعطي حجمًا دقيقًا عند العلامة (100 أو 250 أو 500 mL).'], ['الكأس والقمع', 'للإذابة ثم النقل إلى الدورق.']],
  hints:['ابدأ بحساب عدد المولات: n = M × V (الحجم باللتر).', 'حوّل المولات إلى كتلة: m = n × الكتلة المولية.', 'مثال: 0.1 M من NaCl في 250 mL ⇒ n = 0.025 mol ⇒ m ≈ 1.46 g.'],
  questions:[{q:'كم جرامًا من NaOH (M = 40 g/mol) يلزم لتحضير 500 mL من محلول 0.2 M؟', o:['2.0 g', '4.0 g', '8.0 g', '0.4 g'], a:1},
    {q:'إذا زادت الكتلة الموزونة عن المطلوب فإن التركيز الفعلي:', o:['يقل', 'لا يتغير', 'يزيد', 'يصبح صفرًا'], a:2},
    {q:'لماذا نستخدم الدورق الحجمي بدل الكأس؟', o:['لأنه أرخص', 'لأن حجمه دقيق عند العلامة', 'لأنه يذيب أسرع', 'لأنه يتحمل الحرارة'], a:1}],
  init:() => ({solute:'NaCl', target:0.1, V:250, mass:0, done:false}),
  view(st) { const S = LE.SOLUTES[st.solute], col = {CuSO4:'40,110,220', KMnO4:'130,30,140'}[st.solute] || '200,220,255', Mreal = st.done ? LE.molarity(LE.moles(st.mass, S.M), st.V / 1000) : 0;
    return `<div class="lx2"><div><label class="fl">المادة المذابة</label><select class="inp" data-k="solute">${Object.entries(LE.SOLUTES).map(([k, v]) => `<option value="${k}" ${k === st.solute ? 'selected' : ''}>${v.name} – ${v.formula} (${v.M} g/mol)</option>`).join('')}</select>
      <div class="lwarn">⚠ ${S.hazard}</div>
      <label class="fl">التركيز المطلوب (M)</label><input class="inp" type="number" step="0.01" min="0.01" max="2" data-k="target" value="${st.target}">
      <label class="fl">الدورق الحجمي</label><div class="seg">${[100, 250, 500].map(v => `<button data-v="V:${v}" class="${st.V === v ? 'on' : ''}">${v} mL</button>`).join('')}</div>
      <label class="fl">الوزن على الميزان</label><div class="seg">${[-1, -0.1, -0.01, 0.01, 0.1, 1].map(d => `<button data-add="${d}">${d > 0 ? '+' : ''}${d} g</button>`).join('')}</div>
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal btn-sm" data-act="dissolve" ${st.mass <= 0 ? 'disabled' : ''}>إذابة وإكمال حتى العلامة</button><button class="btn btn-line btn-sm" data-act="reset">إعادة</button></div></div>
      <div class="lbench"><svg viewBox="0 0 320 230"><rect x="20" y="150" width="130" height="50" rx="8" fill="var(--hover)" stroke="var(--line)"/><rect x="40" y="160" width="90" height="26" rx="4" fill="#102a1f"/><text x="85" y="179" fill="#7CFFB2" font-size="16" text-anchor="middle" font-family="monospace">${st.mass.toFixed(2)} g</text><rect x="35" y="138" width="100" height="10" rx="3" fill="var(--line)"/>
        ${st.mass > 0 && !st.done ? `<ellipse cx="85" cy="133" rx="${Math.min(30, 6 + st.mass * 3)}" ry="${Math.min(8, 2 + st.mass)}" fill="${st.solute === 'CuSO4' ? '#3d8bfd' : st.solute === 'KMnO4' ? '#6f1d78' : '#eee'}" stroke="#999"/>` : ''}
        <path d="M228 40h24v60l40 90a12 12 0 0 1-11 17h-82a12 12 0 0 1-11-17l40-90z" fill="${st.done ? `rgba(${col},${Math.min(.85, .12 + Mreal * (st.solute === 'NaCl' || st.solute === 'C6H12O6' ? .1 : 2))})` : 'none'}" stroke="var(--ink)" stroke-width="2"/><line x1="226" y1="62" x2="254" y2="62" stroke="var(--red)" stroke-width="2"/><text x="240" y="30" font-size="11" text-anchor="middle" fill="var(--muted)">${st.V} mL</text></svg>
      <div class="lread">${st.done ? `<bdi dir="ltr">n = ${fx(st.mass, 2)} ÷ ${S.M} = <b>${fx(LE.moles(st.mass, S.M), 4)} mol</b></bdi><br><bdi dir="ltr">M = n ÷ V = ${fx(LE.moles(st.mass, S.M), 4)} ÷ ${st.V / 1000} = <b>${fx(Mreal, 4)} M</b></bdi>` : 'زِن المادة ثم اضغط «إذابة».'}</div></div></div>`; },
  act(st, a, ctx) {
    if (a.k) { st[a.k] = a.k === 'target' ? Math.max(0.01, Math.min(2, +a.v || 0.1)) : a.v; st.done = false; }
    if (a.v && a.v.startsWith?.('V:')) { st.V = +a.v.slice(2); st.done = false; }
    if (a.add) { st.mass = Math.max(0, Math.round((st.mass + +a.add) * 100) / 100); st.done = false; }
    if (a.act === 'reset') Object.assign(st, this.init(), {solute:st.solute, target:st.target});
    if (a.act === 'dissolve') { const S = LE.SOLUTES[st.solute], need = LE.massFor(st.target, st.V / 1000, S.M), M = LE.molarity(LE.moles(st.mass, S.M), st.V / 1000), err = (M - st.target) / st.target * 100;
      st.done = true; ctx.record({'المادة':S.formula, 'الكتلة (g)':st.mass.toFixed(2), 'الحجم (mL)':st.V, 'n (mol)':LE.moles(st.mass, S.M).toFixed(4), 'M الفعلي':M.toFixed(4), 'M المطلوب':st.target, 'الخطأ %':err.toFixed(1)});
      if (Math.abs(err) > 5) ctx.warn(`التركيز الناتج ${M.toFixed(3)} M بعيد عن المطلوب (${err > 0 ? '+' : ''}${err.toFixed(1)}٪). راجع: n = M × V ثم m = n × ${S.M}.`);
      else ctx.ok(`ممتاز! الخطأ ${err.toFixed(1)}٪ فقط. الكتلة النظرية = ${need.toFixed(2)} g.`); }
  },
  explain:st => { const S = LE.SOLUTES[st.solute]; return `لتحضير ${st.V} mL من ${S.formula} بتركيز ${st.target} M: عدد المولات المطلوبة n = M × V = ${st.target} × ${st.V / 1000} = ${(st.target * st.V / 1000).toFixed(4)} mol، وهذا يعني كتلة m = n × M = ${LE.massFor(st.target, st.V / 1000, S.M).toFixed(2)} g. الدورق الحجمي يضمن أن الحجم النهائي للمحلول (وليس الماء المضاف) هو ${st.V} mL.`; },
  equations:['n = m ÷ M', 'M = n ÷ V(L)', 'm = M × V × الكتلة المولية']});

/* 2) التخفيف */
exp({id:'dil', subject:'chem', grade:'10', unit:'المحاليل', lesson:'تخفيف المحاليل', title:'تخفيف محلول: M₁V₁ = M₂V₂', icon:'🧪', minRec:2,
  objectives:['حساب حجم المحلول المركز اللازم للتخفيف.', 'إدراك أن عدد مولات المذاب ثابت أثناء التخفيف.'], concepts:['المحلول الأم', 'الماصة', 'التخفيف'],
  safety:['استخدم مضخة الماصة ولا تسحب بالفم أبدًا.', 'أضف المحلول المركز إلى الماء وليس العكس عند الأحماض المركزة.'],
  tools:[['الماصة المدرجة', 'تنقل حجمًا دقيقًا من المحلول الأم.'], ['الدورق الحجمي', 'يُكمل فيه الحجم بالماء المقطر حتى العلامة.']],
  hints:['عدد المولات قبل التخفيف = عدد المولات بعده.', 'V₁ = M₂ × V₂ ÷ M₁.', 'مثال: من 1.0 M إلى 0.1 M في 100 mL ⇒ V₁ = 10 mL.'],
  questions:[{q:'لتحضير 250 mL من 0.2 M من محلول 1.0 M نحتاج:', o:['20 mL', '50 mL', '25 mL', '200 mL'], a:1}, {q:'عند تخفيف محلول، أي كمية تبقى ثابتة؟', o:['التركيز', 'الحجم', 'عدد مولات المذاب', 'الكثافة'], a:2}, {q:'لون محلول كبريتات النحاس بعد التخفيف يصبح:', o:['أغمق', 'أفتح', 'بلا تغيير', 'أحمر'], a:1}],
  init:() => ({M1:1.0, target:0.1, V2:100, V1:0, done:false}),
  view(st) { const M2 = st.done ? LE.dilutionM2(st.M1, st.V1, st.V2) : 0, a = m => Math.min(.9, .08 + m * .8);
    return `<div class="lx2"><div><p class="meta">المحلول الأم: كبريتات النحاس CuSO₄ بتركيز <b>${st.M1} M</b></p>
      <label class="fl">التركيز المطلوب M₂ (M)</label><input class="inp" type="number" step="0.01" min="0.01" max="0.9" data-k="target" value="${st.target}">
      <label class="fl">الدورق الحجمي V₂</label><div class="seg">${[50, 100, 250].map(v => `<button data-v="V2:${v}" class="${st.V2 === v ? 'on' : ''}">${v} mL</button>`).join('')}</div>
      <label class="fl">الحجم المسحوب بالماصة V₁: <b>${st.V1.toFixed(1)} mL</b></label><input type="range" min="0" max="${st.V2}" step="0.5" value="${st.V1}" data-k="V1" class="lrange">
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal btn-sm" data-act="mix" ${st.V1 <= 0 ? 'disabled' : ''}>انقل وأكمل بالماء حتى العلامة</button><button class="btn btn-line btn-sm" data-act="reset">إعادة</button></div></div>
      <div class="lbench"><svg viewBox="0 0 320 220"><path d="M40 60h70v120a10 10 0 0 1-10 10H50a10 10 0 0 1-10-10z" fill="rgba(40,110,220,${a(st.M1)})" stroke="var(--ink)" stroke-width="2"/><text x="75" y="210" text-anchor="middle" font-size="12" fill="var(--muted)">${st.M1} M</text>
        <rect x="140" y="20" width="8" height="120" fill="rgba(40,110,220,${st.V1 ? a(st.M1) : 0})" stroke="var(--ink)"/><text x="144" y="155" text-anchor="middle" font-size="11" fill="var(--muted)">${st.V1.toFixed(1)}</text>
        <path d="M228 40h24v60l40 90a12 12 0 0 1-11 17h-82a12 12 0 0 1-11-17l40-90z" fill="${st.done ? `rgba(40,110,220,${a(M2)})` : 'none'}" stroke="var(--ink)" stroke-width="2"/><line x1="226" y1="62" x2="254" y2="62" stroke="var(--red)" stroke-width="2"/></svg>
      <div class="lread">${st.done ? `<bdi dir="ltr">M₂ = M₁V₁ ÷ V₂ = ${st.M1} × ${st.V1} ÷ ${st.V2} = <b>${fx(M2, 4)} M</b></bdi>` : 'اسحب الحجم بالماصة ثم انقله.'}</div></div></div>`; },
  act(st, a, ctx) {
    if (a.k === 'target') { st.target = Math.max(0.01, Math.min(0.9, +a.v || 0.1)); st.done = false; }
    if (a.k === 'V1') { st.V1 = +a.v; st.done = false; }
    if (a.v?.startsWith?.('V2:')) { st.V2 = +a.v.slice(3); st.V1 = Math.min(st.V1, st.V2); st.done = false; }
    if (a.act === 'reset') Object.assign(st, this.init(), {target:st.target});
    if (a.act === 'mix') { const M2 = LE.dilutionM2(st.M1, st.V1, st.V2), err = (M2 - st.target) / st.target * 100, need = LE.dilutionV1(st.M1, st.target, st.V2); st.done = true;
      ctx.record({'M₁':st.M1, 'V₁ (mL)':st.V1, 'V₂ (mL)':st.V2, 'M₂ الناتج':M2.toFixed(4), 'M₂ المطلوب':st.target, 'الخطأ %':err.toFixed(1)});
      Math.abs(err) > 5 ? ctx.warn(`الحجم الصحيح V₁ = ${st.target} × ${st.V2} ÷ ${st.M1}. حاول مرة أخرى.`) : ctx.ok(`صحيح! V₁ النظري = ${need.toFixed(1)} mL.`); }
  },
  explain:st => `عدد مولات CuSO₄ في الماصة = ${st.M1} × ${(st.V1 / 1000).toFixed(4)} = ${(st.M1 * st.V1 / 1000).toFixed(5)} mol، وهي نفسها تتوزع في ${st.V2} mL؛ لذلك يقل التركيز ويفتح اللون (شدة اللون تتناسب تقريبًا مع التركيز – قانون بير-لامبرت).`,
  equations:['M₁V₁ = M₂V₂', 'V₁ = M₂V₂ ÷ M₁']});

/* 3) المعايرة الحمضية القاعدية */
exp({id:'titr', subject:'chem', grade:'11', unit:'الأحماض والقواعد', lesson:'المعايرة', title:'معايرة حمض بقاعدة ومنحنى المعايرة', icon:'💧', minRec:1,
  objectives:['تحديد تركيز حمض مجهول بالمعايرة.', 'رسم منحنى pH وتحديد نقطة التكافؤ.', 'اختيار الدليل المناسب حسب نوع الحمض.'], concepts:['نقطة التكافؤ', 'نقطة النهاية', 'الدليل', 'الحمض الضعيف و Ka'],
  safety:['هيدروكسيد الصوديوم كاوٍ: النظارة إلزامية.', 'املأ السحاحة تحت مستوى العين وباستخدام قمع.', 'اغسل أي رذاذ على الجلد بالماء فورًا.'],
  tools:[['السحاحة', 'تضيف القاعدة بدقة 0.05 mL (قطرة).'], ['الماصة', 'تنقل 25.0 mL من الحمض إلى الدورق المخروطي.'], ['مقياس pH', 'يقرأ الرقم الهيدروجيني لحظيًا.'], ['الدليل', 'يتغير لونه في مدى pH معيّن.']],
  hints:['أضف القاعدة بسرعة في البداية ثم قطرة قطرة عندما يبدأ اللون يتغير.', 'عند التكافؤ: عدد مولات الحمض = عدد مولات القاعدة ⇒ Cₐ = C_b·V_b ÷ Vₐ.', 'للحمض الضعيف تكون نقطة التكافؤ فوق 7؛ لذلك الفينولفثالين أنسب من الميثيل البرتقالي.'],
  questions:[{q:'عند منتصف المعايرة لحمض ضعيف بقاعدة قوية يكون:', o:['pH = 7', 'pH = pKa', 'pH = 14', '[H⁺] = 0'], a:1}, {q:'أنسب دليل لمعايرة CH₃COOH مع NaOH:', o:['الميثيل البرتقالي', 'الفينولفثالين', 'لا يحتاج دليلًا', 'أزرق البروموثيمول فقط'], a:1}, {q:'إذا استهلك 25 mL من حمض 20.0 mL من NaOH 0.1 M فإن تركيز الحمض:', o:['0.125 M', '0.08 M', '0.1 M', '0.05 M'], a:1}],
  init:() => ({acid:'HCl', Ca:+(0.06 + Math.random() * 0.08).toFixed(3), Va:25, Cb:0.1, Vb:0, ind:'phenolphthalein', pts:[[0, null]], end:null}),
  view(st) { const p = LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, st.Vb), I = LE.INDICATORS[st.ind], m = LE.indicatorMix(st.ind, p), A = LE.ACIDS[st.acid];
    const col = st.ind === 'phenolphthalein' ? `rgba(232,62,140,${m * .75})` : m < .5 ? I.c1 : I.c2;
    return `<div class="lx2"><div><label class="fl">الحمض في الدورق (25.0 mL – تركيزه مجهول)</label><select class="inp" data-k="acid" ${st.Vb ? 'disabled' : ''}>${Object.entries(LE.ACIDS).map(([k, v]) => `<option value="${k}" ${k === st.acid ? 'selected' : ''}>${v.name} ${v.formula}${v.strong ? ' (قوي)' : ` (ضعيف، Ka=${v.Ka})`}</option>`).join('')}</select>
      <label class="fl">الدليل</label><select class="inp" data-k="ind" ${st.Vb ? 'disabled' : ''}>${Object.entries(LE.INDICATORS).map(([k, v]) => `<option value="${k}" ${k === st.ind ? 'selected' : ''}>${v.name} (${v.from}–${v.to})</option>`).join('')}</select>
      <p class="meta">في السحاحة: NaOH بتركيز ${st.Cb} M</p>
      <div class="seg">${[[5, '+5 mL'], [1, '+1 mL'], [0.1, '+0.1 mL'], [0.05, 'قطرة']].map(([v, l]) => `<button data-add="${v}">${l}</button>`).join('')}</div>
      <div class="cta" style="margin-top:10px"><button class="btn btn-gold btn-sm" data-act="end" ${!st.Vb ? 'disabled' : ''}>سجّل نقطة النهاية</button><button class="btn btn-line btn-sm" data-act="reset">معايرة جديدة</button></div>
      ${st.end ? `<div class="lread">قرأت نقطة النهاية عند <b>${st.end.toFixed(2)} mL</b><br><bdi dir="ltr">Cₐ = C_b × V_b ÷ Vₐ = ${st.Cb} × ${st.end.toFixed(2)} ÷ ${st.Va} = <b>${(st.Cb * st.end / st.Va).toFixed(4)} M</b></bdi></div>` : ''}</div>
      <div class="lbench"><svg viewBox="0 0 320 250"><rect x="148" y="6" width="22" height="130" fill="rgba(200,220,255,.35)" stroke="var(--ink)"/><rect x="148" y="${6 + Math.min(130, st.Vb / 50 * 130)}" width="22" height="${130 - Math.min(130, st.Vb / 50 * 130)}" fill="rgba(200,220,255,.8)"/>
        ${[0, 10, 20, 30, 40, 50].map(v => `<line x1="148" x2="156" y1="${6 + v / 50 * 130}" y2="${6 + v / 50 * 130}" stroke="var(--ink)"/><text x="176" y="${10 + v / 50 * 130}" font-size="9" fill="var(--muted)">${v}</text>`).join('')}<path d="M156 136h6v20h-6z" fill="var(--ink)"/>
        <path d="M140 165h38v20l45 50a8 8 0 0 1-6 13H99a8 8 0 0 1-6-13l47-50z" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${Math.max(96, 124 - Math.min(40, (st.Va + st.Vb) * .45))} ${Math.max(200, 236 - (st.Va + st.Vb) * .45)}H${Math.min(222, 194 + Math.min(40, (st.Va + st.Vb) * .45))}l7 8a6 6 0 0 1-5 10H99a6 6 0 0 1-5-10z" fill="rgba(170,210,255,.45)"/><path d="M${Math.max(96, 124 - Math.min(40, (st.Va + st.Vb) * .45))} ${Math.max(200, 236 - (st.Va + st.Vb) * .45)}H${Math.min(222, 194 + Math.min(40, (st.Va + st.Vb) * .45))}l7 8a6 6 0 0 1-5 10H99a6 6 0 0 1-5-10z" fill="${col}"/><rect x="230" y="160" width="80" height="44" rx="6" fill="#102a1f"/><text x="270" y="179" text-anchor="middle" fill="#7CFFB2" font-size="11">pH</text><text x="270" y="198" text-anchor="middle" fill="#7CFFB2" font-size="16" font-family="monospace">${p.toFixed(2)}</text></svg>
      <div class="lread">V(NaOH) = <b>${st.Vb.toFixed(2)} mL</b></div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root, done) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = st.pts.filter(p => p[1] != null), s = [{pts, color:'#0f9b8e', dots:true, line:true}];
    if (done) { const Veq = LE.equivalenceVolume(st.Ca, st.Va, st.Cb); s.push({pts:LE.titrationCurve(st.acid, st.Ca, st.Va, st.Cb, Math.max(Veq * 2, 10), 0.1), color:'#c9a227', line:true, w:1.5, dash:true}); }
    plot(cv, s, {x:[0, Math.max(10, ...st.pts.map(p => p[0]), done ? LE.equivalenceVolume(st.Ca, st.Va, st.Cb) * 2 : 0)], y:[0, 14], xl:'V(NaOH) mL', yl:'pH'}); },
  act(st, a, ctx) {
    if (a.k === 'acid' || a.k === 'ind') { st[a.k] = a.v; st.pts = [[0, LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, 0)]];
      if (a.k === 'ind' && a.v === 'methylOrange' && !LE.ACIDS[st.acid].strong) ctx.warn('انتبه: الميثيل البرتقالي يتغير عند pH 3.1–4.4، بينما نقطة تكافؤ الحمض الضعيف فوق 7. هل هو الدليل المناسب؟'); }
    if (a.add) { if (!st.pts[0][1]) st.pts[0] = [0, LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, 0)]; st.Vb = Math.min(50, +(st.Vb + +a.add).toFixed(2)); st.pts.push([st.Vb, LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, st.Vb)]);
      const Veq = LE.equivalenceVolume(st.Ca, st.Va, st.Cb); if (st.Vb > Veq + 1.5 && !st.over) { st.over = true; ctx.warn('تجاوزت نقطة التكافؤ بكثير (pH ارتفع بشدة). في المعايرة الحقيقية تُعاد التجربة؛ اقترب بالقطرات المرة القادمة.'); } }
    if (a.act === 'reset') Object.assign(st, this.init(), {acid:st.acid, ind:st.ind});
    if (a.act === 'end') { st.end = st.Vb; const Veq = LE.equivalenceVolume(st.Ca, st.Va, st.Cb), Cm = st.Cb * st.Vb / st.Va, err = (Cm - st.Ca) / st.Ca * 100;
      ctx.record({'الحمض':LE.ACIDS[st.acid].formula, 'الدليل':LE.INDICATORS[st.ind].name, 'V(NaOH) mL':st.Vb.toFixed(2), 'Cₐ المحسوب (M)':Cm.toFixed(4), 'Cₐ الحقيقي (M)':st.Ca.toFixed(4), 'V التكافؤ النظري':Veq.toFixed(2), 'الخطأ %':err.toFixed(1)});
      st.reveal = true; Math.abs(err) <= 2 ? ctx.ok(`نقطة نهاية دقيقة! التكافؤ النظري عند ${Veq.toFixed(2)} mL.`) : ctx.warn(`الفرق ${err.toFixed(1)}٪. التكافؤ النظري عند ${Veq.toFixed(2)} mL – قارن منحناك بالمنحنى النظري (المنقّط).`); }
  },
  explain:st => { const A = LE.ACIDS[st.acid], p = LE.titrationPH(st.acid, st.Ca, st.Va, st.Cb, st.Vb);
    return `pH الحالي ${p.toFixed(2)}. ${A.strong ? `${A.formula} حمض قوي يتأين كليًا، فقبل التكافؤ يحدد الحمض المتبقي pH، وعند التكافؤ يكون المحلول ملح متعادل (pH = 7)، ثم يحدده الـOH⁻ الزائد.` : `${A.formula} حمض ضعيف (Ka = ${A.Ka})؛ قبل التكافؤ يتكون محلول منظم من ${A.formula}/${A.anion}، وعند منتصف المعايرة pH = pKa = ${(-Math.log10(A.Ka)).toFixed(2)}، وعند التكافؤ يتحلل الأيون ${A.anion} فيكون المحلول قاعديًا (pH > 7).`} الحساب يحل معادلة توازن الشحنات بدقة بافتراض محلول مثالي عند 25°C.`; },
  equations:['nₐ = n_b ⇒ CₐVₐ = C_bV_b', 'pH = −log[H⁺]', 'Ka = [H⁺][A⁻] ÷ [HA]', 'Kw = [H⁺][OH⁻] = 1.0×10⁻¹⁴']});

/* 4) الخلية الجلفانية */
exp({id:'cell', subject:'chem', grade:'12', unit:'الكيمياء الكهربائية', lesson:'الخلايا الجلفانية وجهود الاختزال', title:'الخلية الجلفانية ومعادلة نرنست', icon:'🔋', minRec:2,
  objectives:['تحديد المصعد والمهبط من جهود الاختزال القياسية.', 'حساب E°cell وكتابة المعادلة الموزونة.', 'تفسير أثر التركيز على جهد الخلية (نرنست).'], concepts:['الأكسدة والاختزال', 'القنطرة الملحية', 'جهد الاختزال القياسي', 'ΔG = −nFE'],
  safety:['أملاح النحاس والفضة سامة إذا ابتُلعت.', 'لا تلمس الأقطاب والمحاليل بيد مكشوفة.'],
  tools:[['الأقطاب الفلزية', 'شرائح من الفلزات تُغمس في محاليل أيوناتها.'], ['القنطرة الملحية', 'تُكمل الدائرة وتحافظ على تعادل الشحنات.'], ['الفولتميتر', 'يقيس فرق الجهد بين نصفي الخلية.']],
  hints:['الفلز ذو جهد الاختزال الأقل يتأكسد (المصعد).', 'E°cell = E°(المهبط) − E°(المصعد).', 'زيادة تركيز أيونات المهبط أو تقليل أيونات المصعد تزيد الجهد (Q يصغر).'],
  questions:[{q:'في خلية دانيال (Zn|Cu) يكون المصعد:', o:['النحاس', 'الخارصين', 'القنطرة الملحية', 'الفولتميتر'], a:1}, {q:'E° لخلية Zn|Cu يساوي:', o:['0.42 V', '1.10 V', '−1.10 V', '0.34 V'], a:1}, {q:'تتحرك الإلكترونات في السلك الخارجي من:', o:['المهبط إلى المصعد', 'المصعد إلى المهبط', 'القنطرة إلى المصعد', 'لا تتحرك'], a:1}],
  init:() => ({m1:'Zn', c1:1, m2:'Cu', c2:1}),
  view(st) { const r = LE.galvanic(st.m1, st.c1, st.m2, st.c2), E = LE.ELECTRODES, opts = s => Object.entries(E).map(([k, v]) => `<option value="${k}" ${k === s ? 'selected' : ''}>${v.name} ${k} (E° = ${v.E0} V)</option>`).join('');
    const left = r ? r.anode === st.m1 : true;
    return `<div class="lx2"><div><label class="fl">نصف الخلية الأول</label><select class="inp" data-k="m1">${opts(st.m1)}</select><label class="fl">[${E[st.m1].ion}] = ${st.c1} M</label><input type="range" class="lrange" min="-3" max="0.3" step="0.1" value="${Math.log10(st.c1)}" data-k="c1">
      <label class="fl">نصف الخلية الثاني</label><select class="inp" data-k="m2">${opts(st.m2)}</select><label class="fl">[${E[st.m2].ion}] = ${st.c2} M</label><input type="range" class="lrange" min="-3" max="0.3" step="0.1" value="${Math.log10(st.c2)}" data-k="c2">
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal btn-sm" data-act="rec" ${r ? '' : 'disabled'}>سجّل القراءة</button></div></div>
      <div class="lbench"><svg viewBox="0 0 320 220"><rect x="120" y="14" width="80" height="34" rx="6" fill="#102a1f"/><text x="160" y="37" text-anchor="middle" fill="#7CFFB2" font-size="16" font-family="monospace">${r ? r.E.toFixed(3) : '0.000'} V</text>
        <path d="M60 140V30h60M260 140V30h-60" fill="none" stroke="var(--ink)" stroke-width="2"/>${r ? `<g class="eflow ${left ? 'ltr' : 'rtl'}"><circle r="4" fill="#fab005"><animateMotion dur="1.6s" repeatCount="indefinite" path="${left ? 'M60 120 V30 H260 V120' : 'M260 120 V30 H60 V120'}"/></circle><circle r="4" fill="#fab005"><animateMotion dur="1.6s" begin=".8s" repeatCount="indefinite" path="${left ? 'M60 120 V30 H260 V120' : 'M260 120 V30 H60 V120'}"/></circle></g>` : ''}
        <path d="M20 110h80v90H20zM220 110h80v90h-80z" fill="rgba(80,150,255,.18)" stroke="var(--ink)"/><rect x="54" y="95" width="12" height="90" fill="#8d99ae"/><rect x="254" y="95" width="12" height="90" fill="${st.m2 === 'Cu' ? '#c87533' : st.m2 === 'Ag' ? '#ced4da' : '#8d99ae'}"/>
        <path d="M90 125v-20h140v20" fill="none" stroke="#e9c46a" stroke-width="10"/><text x="160" y="100" text-anchor="middle" font-size="10" fill="var(--muted)">قنطرة ملحية KNO₃</text>
        <text x="60" y="214" text-anchor="middle" font-size="11" fill="var(--ink)">${st.m1} | ${E[st.m1].ion}${r ? (r.anode === st.m1 ? ' (−) مصعد' : ' (+) مهبط') : ''}</text><text x="260" y="214" text-anchor="middle" font-size="11" fill="var(--ink)">${st.m2} | ${E[st.m2].ion}${r ? (r.anode === st.m2 ? ' (−) مصعد' : ' (+) مهبط') : ''}</text></svg>
      ${r ? `<div class="lread">المصعد (أكسدة): <bdi dir="ltr">${r.anodeHalf}</bdi><br>المهبط (اختزال): <bdi dir="ltr">${r.cathodeHalf}</bdi><br>المعادلة الكلية: <b dir="ltr">${r.equation}</b><br><bdi dir="ltr">E° = ${E[r.cathode].E0} − (${E[r.anode].E0}) = <b>${r.E0.toFixed(2)} V</b> · n = ${r.n} · Q = ${r.Q}</bdi><br><bdi dir="ltr">E = E° − (0.0592/${r.n}) log Q = <b>${r.E.toFixed(3)} V</b> · ΔG = −nFE = <b>${r.dG} kJ</b></bdi></div>` : '<div class="lread">اختر فلزين مختلفين.</div>'}</div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const r = LE.galvanic(st.m1, st.c1, st.m2, st.c2); if (!r) return;
    const pts = []; for (let lq = -4; lq <= 4.01; lq += 0.25) pts.push([lq, r.E0 - 0.0592 / r.n * lq]);
    plot(cv, [{pts, color:'#c9a227', w:1.5}, {pts:[[Math.log10(r.Q), r.E]], color:'#0f9b8e', dots:true, line:false}], {x:[-4, 4], xl:'log Q', yl:'E (V)'}); },
  act(st, a, ctx) {
    if (a.k === 'm1' || a.k === 'm2') { st[a.k] = a.v; if (st.m1 === st.m2) ctx.warn('نصفا خلية من الفلز نفسه بالتركيز نفسه لا يعطيان فرق جهد (E° = 0). اختر فلزين مختلفين.'); }
    if (a.k === 'c1' || a.k === 'c2') st[a.k] = +(10 ** +a.v).toPrecision(2);
    if (a.act === 'rec') { const r = LE.galvanic(st.m1, st.c1, st.m2, st.c2); ctx.record({'الخلية':`${r.anode}|${LE.ELECTRODES[r.anode].ion}||${LE.ELECTRODES[r.cathode].ion}|${r.cathode}`, 'تركيز المصعد':r.anode === st.m1 ? st.c1 : st.c2, 'تركيز المهبط':r.cathode === st.m1 ? st.c1 : st.c2, 'E° (V)':r.E0.toFixed(2), 'E (V)':r.E.toFixed(3), 'ΔG (kJ)':r.dG}); }
  },
  explain:st => { const r = LE.galvanic(st.m1, st.c1, st.m2, st.c2); if (!r) return 'الخلية تحتاج فلزين مختلفين.'; return `${LE.ELECTRODES[r.anode].name} أقل في جهد الاختزال (${LE.ELECTRODES[r.anode].E0} V) فيتأكسد ويفقد إلكترونات تنتقل عبر السلك إلى ${LE.ELECTRODES[r.cathode].name} حيث تختزل أيوناته. Q = ${r.Q}؛ ${r.Q < 1 ? 'Q أقل من 1 لذلك الجهد أكبر من E°.' : r.Q > 1 ? 'Q أكبر من 1 لذلك الجهد أقل من E°.' : 'Q = 1 لذلك E = E°.'} ΔG سالبة ⇒ التفاعل تلقائي. الحساب عند 25°C بافتراض تركيزات مثالية.`; },
  equations:['E°cell = E°cathode − E°anode', 'E = E° − (0.0592 ÷ n) log Q', 'ΔG = −nFE']});

/* 5) قانون أوم والدوائر */
exp({id:'ohm', subject:'phys', grade:'11', unit:'الكهرباء', lesson:'قانون أوم والتوصيل على التوالي والتوازي', title:'قانون أوم والدوائر الكهربائية', icon:'💡', minRec:3,
  objectives:['التحقق من قانون أوم V = IR.', 'حساب المقاومة المكافئة على التوالي والتوازي.', 'استنتاج المقاومة من ميل منحنى V–I.'], concepts:['فرق الجهد', 'شدة التيار', 'المقاومة', 'المقاومة المكافئة'],
  safety:['لا تلمس أطراف البطارية والأسلاك العارية.', 'يوصل الأميتر على التوالي والفولتميتر على التوازي.'],
  tools:[['البطارية', 'مصدر جهد يمكن تغييره من 1.5 إلى 24 V.'], ['المقاومات', 'قيمها قابلة للتغيير من 1 إلى 100 Ω.'], ['الأميتر', 'يقيس التيار (A) – يوصل على التوالي.'], ['الفولتميتر', 'يقيس فرق الجهد (V) – يوصل على التوازي.']],
  hints:['غيّر جهد البطارية وسجّل التيار في كل مرة.', 'ارسم V مقابل I؛ الميل يساوي المقاومة المكافئة.', 'في التوازي: 1/R = 1/R₁ + 1/R₂، والمكافئة أصغر من أصغر مقاومة.'],
  questions:[{q:'مقاومتان 6 Ω و 3 Ω على التوازي، المقاومة المكافئة:', o:['9 Ω', '2 Ω', '4.5 Ω', '0.5 Ω'], a:1}, {q:'في التوصيل على التوالي يكون ثابتًا في كل المقاومات:', o:['الجهد', 'التيار', 'القدرة', 'لا شيء'], a:1}, {q:'إذا تضاعف الجهد على مقاومة ثابتة فإن التيار:', o:['يتضاعف', 'يقل للنصف', 'لا يتغير', 'يصبح أربعة أضعاف'], a:0}],
  init:() => ({V:6, mode:'series', rs:[4, 8]}),
  view(st) { const c = LE.circuit(st.V, st.rs, st.mode), dur = Math.max(0.4, Math.min(6, 2 / c.I)).toFixed(2);
    const path = st.mode === 'series' ? 'M40 60 H280 V180 H40 Z' : 'M40 60 H280 V180 H40 Z';
    return `<div class="lx2"><div><label class="fl">التوصيل</label><div class="seg"><button data-v="mode:series" class="${st.mode === 'series' ? 'on' : ''}">توالي</button><button data-v="mode:parallel" class="${st.mode === 'parallel' ? 'on' : ''}">توازي</button></div>
      <label class="fl">جهد البطارية: <b>${st.V} V</b></label><input type="range" class="lrange" min="1.5" max="24" step="0.5" value="${st.V}" data-k="V">
      ${st.rs.map((r, i) => `<label class="fl">R${i + 1} = <b>${r} Ω</b></label><input type="range" class="lrange" min="1" max="100" step="1" value="${r}" data-k="r${i}">`).join('')}
      <div class="cta" style="margin-top:8px">${st.rs.length < 3 ? '<button class="btn btn-line btn-sm" data-act="add">+ مقاومة</button>' : ''}${st.rs.length > 1 ? '<button class="btn btn-line btn-sm" data-act="rm">− مقاومة</button>' : ''}<button class="btn btn-teal btn-sm" data-act="rec">سجّل القراءة</button></div></div>
      <div class="lbench"><svg viewBox="0 0 320 240"><path d="${path}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
        <rect x="30" y="100" width="20" height="40" fill="var(--card)"/><line x1="26" y1="112" x2="54" y2="112" stroke="var(--ink)" stroke-width="3"/><line x1="32" y1="126" x2="48" y2="126" stroke="var(--ink)" stroke-width="3"/><text x="62" y="124" font-size="11" fill="var(--muted)">${st.V} V</text>
        ${st.mode === 'series' ? st.rs.map((r, i) => { const x = 90 + i * 70; return `<rect x="${x}" y="50" width="44" height="20" rx="3" fill="#ffd8a8" stroke="var(--ink)"/><text x="${x + 22}" y="64" text-anchor="middle" font-size="10">${r}Ω</text><text x="${x + 22}" y="88" text-anchor="middle" font-size="9" fill="var(--muted)">${fx(c.branches[i].V)}V</text>`; }).join('')
          : `${st.rs.map((r, i) => { const y = 70 + i * 40; return `<path d="M130 60 V${y + 10} H150 M194 ${y + 10} H214 V60" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="150" y="${y}" width="44" height="20" rx="3" fill="#ffd8a8" stroke="var(--ink)"/><text x="172" y="${y + 14}" text-anchor="middle" font-size="10">${r}Ω</text><text x="236" y="${y + 14}" font-size="9" fill="var(--muted)">${fx(c.branches[i].I)} A</text>`; }).join('')}<rect x="128" y="56" width="90" height="8" fill="var(--card)"/>`}
        <circle cx="280" cy="120" r="18" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="280" y="125" text-anchor="middle" font-size="13" font-weight="bold">A</text>
        ${[0, 1, 2, 3].map(j => `<circle r="3.5" fill="#fab005"><animateMotion dur="${dur}s" begin="${(j * dur / 4).toFixed(2)}s" repeatCount="indefinite" path="M50 60 H280 V180 H40 V60 Z"/></circle>`).join('')}</svg>
      <div class="lmeters"><div class="meter"><span>الأميتر</span><b>${fx(c.I, 3)} A</b></div><div class="meter"><span>الفولتميتر (على البطارية)</span><b>${fx(c.Vt, 2)} V</b></div><div class="meter"><span>R المكافئة</span><b>${fx(c.Req, 2)} Ω</b></div><div class="meter"><span>القدرة</span><b>${fx(c.P, 2)} W</b></div></div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root, done, runRec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (runRec || []).map(r => [+r['I (A)'], +r['V (V)']]).filter(p => p.every(Number.isFinite)), k = labFitO(pts), mx = Math.max(0.5, ...pts.map(p => p[0]));
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [mx, k * mx]], color:'#c9a227', w:1.5, dash:true}] : [])], {x:[0, mx * 1.1], y:[0, Math.max(5, ...pts.map(p => p[1])) * 1.1], xl:'I (A)', yl:'V (V)'}); },
  act(st, a, ctx) {
    if (a.k === 'V') st.V = +a.v; if (a.k?.startsWith('r')) st.rs[+a.k.slice(1)] = +a.v;
    if (a.v?.startsWith?.('mode:')) st.mode = a.v.slice(5);
    if (a.act === 'add') st.rs.push(10); if (a.act === 'rm') st.rs.pop();
    if (a.act === 'rec') { const c = LE.circuit(st.V, st.rs, st.mode); ctx.record({'التوصيل':st.mode === 'series' ? 'توالي' : 'توازي', 'المقاومات (Ω)':st.rs.join(' ، '), 'V (V)':c.Vt.toFixed(2), 'I (A)':c.I.toFixed(4), 'R المكافئة (Ω)':c.Req.toFixed(2)});
      const rows = ctx.rows(), same = rows.filter(r => r['المقاومات (Ω)'] === st.rs.join(' ، ') && r['التوصيل'] === (st.mode === 'series' ? 'توالي' : 'توازي'));
      if (same.length >= 3) { const k = labFitO(same.map(r => [+r['I (A)'], +r['V (V)']])); ctx.ok(`ميل V–I من قراءاتك = ${k.toFixed(2)} Ω، والمقاومة المكافئة المحسوبة = ${c.Req.toFixed(2)} Ω.`); } }
  },
  explain:st => { const c = LE.circuit(st.V, st.rs, st.mode); return st.mode === 'series' ? `على التوالي يمر التيار نفسه (${fx(c.I, 3)} A) في كل المقاومات ويتوزع الجهد بنسبة المقاومات، والمكافئة = ${st.rs.join(' + ')} = ${fx(c.Req)} Ω.` : `على التوازي يكون الجهد نفسه (${fx(c.Vt)} V) على كل فرع ويتوزع التيار عكسيًا مع المقاومة؛ 1/R = ${st.rs.map(r => '1/' + r).join(' + ')} ⇒ R = ${fx(c.Req)} Ω. الأسلاك والبطارية مثالية في هذا النموذج.`; },
  equations:['V = I × R', 'R(توالي) = R₁ + R₂ + …', '1/R(توازي) = 1/R₁ + 1/R₂ + …', 'P = V × I']});

/* 6) البندول البسيط */
exp({id:'pend', subject:'phys', grade:'10', unit:'الحركة الدورية', lesson:'البندول البسيط', title:'البندول البسيط وقياس تسارع الجاذبية', icon:'⏱️', minRec:3,
  objectives:['قياس الزمن الدوري للبندول بالمؤقت.', 'إثبات أن T لا يعتمد على الكتلة ويتناسب مع √L.', 'حساب g من ميل منحنى T² مقابل L.'], concepts:['الزمن الدوري', 'السعة', 'تسارع الجاذبية', 'الحركة التوافقية'],
  safety:['ثبّت الحامل جيدًا وابتعد عن مسار الثقل.'],
  tools:[['الثقل والخيط', 'اسحب الثقل بالفأرة أو اللمس لتحديد زاوية البدء.'], ['ساعة الإيقاف', 'ابدأ وأوقف يدويًا وأنت تعد 10 اهتزازات – مثل المختبر الحقيقي.'], ['المسطرة', 'تحدد طول الخيط حتى مركز الثقل.']],
  hints:['قِس زمن 10 اهتزازات ثم اقسم على 10 لتقليل خطأ رد الفعل.', 'استخدم زاوية صغيرة (أقل من 15°) لتطبيق T = 2π√(L/g).', 'غيّر L وسجّل؛ ميل T² مقابل L = 4π²/g.'],
  questions:[{q:'إذا ضاعفنا كتلة الثقل فإن الزمن الدوري:', o:['يتضاعف', 'لا يتغير', 'يقل للنصف', 'يزيد √2 مرة'], a:1}, {q:'لزيادة الزمن الدوري إلى الضعف نجعل الطول:', o:['ضعفين', 'أربعة أضعاف', 'نصفه', 'لا يتغير'], a:1}, {q:'ميل منحنى T² مقابل L يساوي:', o:['g', '2π/g', '4π²/g', 'g/4π²'], a:2}],
  init:() => ({L:1, th0:10, g:9.81, run:false, sw:null, swT:0}),
  view(st) { const T0 = LE.pendulumT0(st.L, st.g);
    return `<div class="lx2"><div><label class="fl">طول الخيط L: <b>${st.L.toFixed(2)} m</b></label><input type="range" class="lrange" min="0.2" max="2" step="0.05" value="${st.L}" data-k="L">
      <label class="fl">زاوية البدء: <b>${st.th0}°</b> <span class="meta">(أو اسحب الثقل)</span></label><input type="range" class="lrange" min="2" max="80" step="1" value="${st.th0}" data-k="th0">
      <label class="fl">الكوكب</label><div class="seg">${[[9.81, 'الأرض'], [1.62, 'القمر'], [3.71, 'المريخ']].map(([g, n]) => `<button data-v="g:${g}" class="${st.g === g ? 'on' : ''}">${n}</button>`).join('')}</div>
      <div class="cta" style="margin-top:10px"><button class="btn ${st.run ? 'btn-line' : 'btn-teal'} btn-sm" data-act="go">${st.run ? '■ إيقاف البندول' : '▶ أطلق البندول'}</button></div>
      <div class="lsw"><div class="lswd" data-sw>${(st.swT || 0).toFixed(2)} s</div><button class="btn btn-gold btn-sm" data-act="sw" ${st.run ? '' : 'disabled'}>${st.sw ? '■ أوقف' : '▶ ابدأ'} ساعة الإيقاف</button><button class="btn btn-teal btn-sm" data-act="rec" ${st.swT && !st.sw ? '' : 'disabled'}>سجّل كزمن 10 اهتزازات</button></div></div>
      <div class="lbench"><canvas class="lcv" data-anim></canvas><div class="lread">T النظري (زوايا صغيرة): <bdi dir="ltr">2π√(L/g) = <b>${T0.toFixed(3)} s</b></bdi>${st.th0 > 15 ? `<br><span class="meta">عند ${st.th0}° يكون T الفعلي أكبر قليلًا ≈ ${LE.pendulumTLarge(st.L, st.th0 * Math.PI / 180, st.g).toFixed(3)} s</span>` : ''}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { const cv = root.querySelector('[data-anim]'); if (!cv) return; const key = `${st.L}|${st.g}`; if (!PSIM || PSIM.key !== key) PSIM = {key, s:{th:st.th0 * Math.PI / 180, w:0, t:0}};
    let s = PSIM.s, last = performance.now(), drag = false, raf;
    const geo = () => { const W = cv.width = cv.clientWidth * devicePixelRatio, H = cv.height = cv.clientHeight * devicePixelRatio; return {W, H, ox:W / 2, oy:14 * devicePixelRatio, Lp:(H - 50 * devicePixelRatio) * st.L / 2}; };
    let gm = geo();
    const draw = () => { const c = cv.getContext('2d'), {W, H, ox, oy, Lp} = gm, x = ox + Lp * Math.sin(s.th), y = oy + Lp * Math.cos(s.th), k = devicePixelRatio; c.clearRect(0, 0, W, H);
      c.fillStyle = '#8d99ae'; c.fillRect(ox - 40 * k, oy - 8 * k, 80 * k, 8 * k); c.strokeStyle = 'rgba(128,128,128,.35)'; c.setLineDash([4 * k, 4 * k]); c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox, oy + Lp + 20 * k); c.stroke(); c.setLineDash([]);
      c.strokeStyle = getComputedStyle(document.body).getPropertyValue('--ink') || '#123'; c.lineWidth = 2 * k; c.beginPath(); c.moveTo(ox, oy); c.lineTo(x, y); c.stroke();
      const gr = c.createRadialGradient(x - 5 * k, y - 5 * k, 2, x, y, 16 * k); gr.addColorStop(0, '#ffe066'); gr.addColorStop(1, '#c9a227'); c.fillStyle = gr; c.beginPath(); c.arc(x, y, 14 * k, 0, 7); c.fill();
      c.fillStyle = '#888'; c.font = `${11 * k}px Cairo`; c.fillText(`θ = ${(s.th * 180 / Math.PI).toFixed(1)}°`, 8 * k, H - 8 * k); };
    const loop = now => { const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!PSIM || PSIM.key !== `${st.L}|${st.g}`) { PSIM = {key:`${st.L}|${st.g}`, s:{th:st.th0 * Math.PI / 180, w:0, t:0}}; s = PSIM.s; gm = geo(); } if (st.run && !drag) { for (let i = 0; i < 20; i++) s = LE.pendulumStep(s, dt / 20, st.L, st.g); if (PSIM) PSIM.s = s; }
      if (st.sw) { st.swT = (performance.now() - st.sw) / 1000; const e = root.querySelector('[data-sw]'); if (e) e.textContent = st.swT.toFixed(2) + ' s'; }
      draw(); if (cv.isConnected) raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const pos = e => { const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return [(p.clientX - r.left) * devicePixelRatio, (p.clientY - r.top) * devicePixelRatio]; };
    const mv = e => { if (!drag) return; e.preventDefault(); const [x, y] = pos(e); s.th = Math.max(-1.4, Math.min(1.4, Math.atan2(x - gm.ox, y - gm.oy))); s.w = 0; if (PSIM) PSIM.s = s; st.th0 = Math.round(Math.abs(s.th) * 180 / Math.PI); };
    cv.addEventListener('pointerdown', e => { drag = true; cv.setPointerCapture(e.pointerId); mv(e); }); cv.addEventListener('pointermove', mv);
    cv.addEventListener('pointerup', () => { drag = false; st.run = true; ctx.save(); ctx.refresh(); });
    window.addEventListener('resize', () => gm = geo(), {once:true}); },
  draw(st, root, done, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).map(r => [+r['L (m)'], (+r['T (s)']) ** 2]).filter(p => p.every(Number.isFinite)), k = labFitO(pts), mx = Math.max(2, ...pts.map(p => p[0]));
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [mx, k * mx]], color:'#c9a227', w:1.5, dash:true}] : [])], {x:[0, mx], y:[0, Math.max(4, ...pts.map(p => p[1])) * 1.1], xl:'L (m)', yl:'T² (s²)'}); },
  act(st, a, ctx) {
    if (a.k === 'L') { st.L = +a.v; PSIM = null; } if (a.k === 'th0') { st.th0 = +a.v; PSIM = null; } if (a.v?.startsWith?.('g:')) st.g = +a.v.slice(2);
    if (a.act === 'go') st.run = !st.run;
    if (a.act === 'sw') { if (st.sw) { st.swT = (performance.now() - st.sw) / 1000; st.sw = null; } else { st.sw = performance.now(); st.swT = 0; } }
    if (a.act === 'rec') { const T = st.swT / 10, T0 = LE.pendulumT0(st.L, st.g), err = (T - T0) / T0 * 100;
      ctx.record({'L (m)':st.L.toFixed(2), 'θ₀ (°)':st.th0, 'زمن 10 اهتزازات (s)':st.swT.toFixed(2), 'T (s)':T.toFixed(3), 'T النظري (s)':T0.toFixed(3), 'الخطأ %':err.toFixed(1)}); st.swT = 0;
      Math.abs(err) > 8 ? ctx.warn(`قياسك يختلف ${err.toFixed(0)}٪ عن النظري. هل عددت 10 اهتزازات كاملة؟ (الاهتزازة = ذهاب وعودة)`) : ctx.ok('قياس جيد! سجّل أطوالًا أخرى لترسم T² مقابل L.');
      const pts = ctx.rows().map(r => [+r['L (m)'], (+r['T (s)']) ** 2]); if (new Set(pts.map(p => p[0])).size >= 3) { const k = labFitO(pts); ctx.ok(`الميل = ${k.toFixed(3)} s²/m ⇒ g = 4π² ÷ الميل = ${(4 * Math.PI ** 2 / k).toFixed(2)} m/s² (القيمة المستخدمة ${st.g}).`); } }
  },
  explain:st => `المحاكاة تحل المعادلة θ'' = −(g/L)·sinθ عدديًا (رونج-كوتا)، فهي دقيقة حتى للزوايا الكبيرة. العلاقة T = 2π√(L/g) تقريب للزوايا الصغيرة؛ عند ${st.th0}° يكون الفرق ${((LE.pendulumTLarge(st.L, st.th0 * Math.PI / 180, st.g) / LE.pendulumT0(st.L, st.g) - 1) * 100).toFixed(1)}٪. لا توجد كتلة في القانون؛ لذلك لا يتأثر الزمن الدوري بالكتلة. قياسك بالمؤقت يتضمن خطأ رد الفعل البشري مثل المختبر الحقيقي.`,
  equations:['T = 2π √(L ÷ g)', 'T² = (4π² ÷ g) × L', 'g = 4π² ÷ الميل']});

let PSIM = null;
/* 7) المقذوفات */
exp({id:'proj', subject:'phys', grade:'11', unit:'الحركة في بعدين', lesson:'المقذوفات', title:'حركة المقذوفات وتحدي إصابة الهدف', icon:'🎯', minRec:2,
  objectives:['تحليل السرعة إلى مركبتين أفقية ورأسية.', 'حساب المدى وأقصى ارتفاع وزمن التحليق.', 'استنتاج الزاوية التي تعطي أكبر مدى.'], concepts:['المركبة الأفقية', 'المركبة الرأسية', 'المدى', 'تسارع الجاذبية'],
  safety:['المحاكاة تهمل مقاومة الهواء – في الواقع يكون المدى أقل.'],
  tools:[['القاذف', 'اسحب فوهة القاذف لتغيير الزاوية، أو استخدم المنزلقات.'], ['شريط القياس', 'يقيس المدى الأفقي.'], ['الهدف', 'يظهر على مسافة عشوائية – احسب ثم أطلق.']],
  hints:['المدى على أرض مستوية: R = v₀² sin2θ ÷ g.', 'الزاويتان المتتامتان (30° و 60°) تعطيان المدى نفسه.', 'أكبر مدى عند 45° عندما يكون الإطلاق والهبوط في المستوى نفسه.'],
  questions:[{q:'عند إهمال مقاومة الهواء تبقى ثابتة طوال الحركة:', o:['السرعة الرأسية', 'السرعة الأفقية', 'الارتفاع', 'السرعة الكلية'], a:1}, {q:'أكبر مدى (إطلاق من الأرض) عند زاوية:', o:['30°', '45°', '60°', '90°'], a:1}, {q:'عند أقصى ارتفاع تكون السرعة الرأسية:', o:['أكبر ما يمكن', 'صفرًا', 'مساوية للأفقية', 'سالبة'], a:1}],
  init:() => ({v0:15, ang:40, h0:0, target:+(12 + Math.random() * 18).toFixed(1), shot:null, hits:0}),
  view(st) { const p = LE.projectile(st.v0, st.ang, st.h0);
    return `<div class="lx2"><div><label class="fl">السرعة الابتدائية v₀: <b>${st.v0} m/s</b></label><input type="range" class="lrange" min="5" max="30" step="0.5" value="${st.v0}" data-k="v0">
      <label class="fl">زاوية الإطلاق θ: <b>${st.ang}°</b></label><input type="range" class="lrange" min="0" max="90" step="1" value="${st.ang}" data-k="ang">
      <label class="fl">ارتفاع الإطلاق h₀: <b>${st.h0} m</b></label><input type="range" class="lrange" min="0" max="20" step="1" value="${st.h0}" data-k="h0">
      <p class="meta">🎯 الهدف على بعد <b>${st.target} m</b> – احسب أولًا ثم أطلق. الإصابات: ${st.hits}</p>
      <div class="cta"><button class="btn btn-teal btn-sm" data-act="fire">🚀 إطلاق</button><button class="btn btn-line btn-sm" data-act="newt">هدف جديد</button></div></div>
      <div class="lbench"><canvas class="lcv wide" data-anim></canvas>${st.shot ? `<div class="lread">المدى المقيس ≈ <b>${st.shot.Rm.toFixed(2)} m</b> · النظري R = <b>${p.R.toFixed(2)} m</b> · أقصى ارتفاع H = ${p.H.toFixed(2)} m · زمن التحليق = ${p.T.toFixed(2)} s</div>` : ''}</div></div>`; },
  mount(st, root, ctx) { const cv = root.querySelector('[data-anim]'); if (!cv) return; const k = devicePixelRatio; let raf, t0 = null, drag = false;
    const W = cv.width = cv.clientWidth * k, H = cv.height = cv.clientHeight * k, maxX = 50, sc = (W - 30 * k) / maxX, X = x => 20 * k + x * sc, Y = y => H - 22 * k - y * sc;
    const draw = (t, trail) => { const c = cv.getContext('2d'); c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(15,155,142,.12)'; c.fillRect(0, Y(0), W, H - Y(0)); c.fillStyle = '#888'; c.font = `${10 * k}px Cairo`;
      for (let m = 0; m <= maxX; m += 5) { c.fillRect(X(m), Y(0), 1, 6 * k); c.fillText(m, X(m) - 4 * k, Y(0) + 16 * k); }
      c.fillStyle = '#e03131'; c.fillRect(X(st.target) - 10 * k, Y(0) - 6 * k, 20 * k, 6 * k); c.fillText('🎯', X(st.target) - 7 * k, Y(0) - 10 * k);
      c.fillStyle = '#8d99ae'; c.fillRect(X(0) - 6 * k, Y(st.h0), 12 * k, Y(0) - Y(st.h0)); const a = st.ang * Math.PI / 180; c.strokeStyle = '#495057'; c.lineWidth = 7 * k; c.beginPath(); c.moveTo(X(0), Y(st.h0)); c.lineTo(X(0) + 26 * k * Math.cos(a), Y(st.h0) - 26 * k * Math.sin(a)); c.stroke();
      if (trail) { const p = LE.projectile(st.v0, st.ang, st.h0); c.strokeStyle = '#c9a227'; c.lineWidth = 2 * k; c.setLineDash([5 * k, 4 * k]); c.beginPath(); for (let s = 0; s <= Math.min(t, p.T); s += p.T / 80) { const q = p.at(s); s ? c.lineTo(X(q.x), Y(q.y)) : c.moveTo(X(q.x), Y(q.y)); } c.stroke(); c.setLineDash([]);
        const q = p.at(Math.min(t, p.T)); c.fillStyle = '#0f9b8e'; c.beginPath(); c.arc(X(q.x), Y(Math.max(0, q.y)), 6 * k, 0, 7); c.fill(); } };
    draw(st.shot ? 99 : 0, !!st.shot); let flying = false;
    root._redraw = () => { if (!flying) draw(st.shot ? 99 : 0, !!st.shot); };
    root._fire = () => { cancelAnimationFrame(raf); t0 = null; flying = true; const p = LE.projectile(st.v0, st.ang, st.h0); let lastQ = {x:0, y:st.h0}, tl = 0;
      const step = now => { if (t0 == null) t0 = now; const t = (now - t0) / 1000 * 1.5; tl = t; draw(t, true);
        if (t < p.T && cv.isConnected) raf = requestAnimationFrame(step);
        else { flying = false; const Rm = p.at(p.T).x; st.shot = {Rm}; const hit = Math.abs(Rm - st.target) <= 1; if (hit) st.hits++;
          ctx.record({'v₀ (m/s)':st.v0, 'θ (°)':st.ang, 'h₀ (m)':st.h0, 'المدى (m)':Rm.toFixed(2), 'H (m)':p.H.toFixed(2), 'زمن التحليق (s)':p.T.toFixed(2), 'الهدف (m)':st.target, 'إصابة':hit ? '✔' : '✘'});
          hit ? ctx.ok('إصابة مباشرة! 🎯') : ctx.warn(`سقط على بعد ${Rm.toFixed(1)} m والهدف ${st.target} m. ${Rm < st.target ? 'زِد' : 'قلّل'} المدى – استخدم R = v₀² sin2θ ÷ g.`); ctx.refresh(); } };
      raf = requestAnimationFrame(step); };
    const ang = e => { const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e, x = (p.clientX - r.left) * k - X(0), y = Y(st.h0) - (p.clientY - r.top) * k; st.ang = Math.max(0, Math.min(90, Math.round(Math.atan2(y, x) * 180 / Math.PI))); draw(0, false); };
    cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); if ((e.clientX - r.left) * k < W * 0.3) { drag = true; cv.setPointerCapture(e.pointerId); ang(e); } });
    cv.addEventListener('pointermove', e => drag && ang(e)); cv.addEventListener('pointerup', () => { if (drag) { drag = false; ctx.save(); ctx.refresh(); } }); },
  act(st, a, ctx, root) {
    if (a.k) { st[a.k] = +a.v; st.shot = null; }
    if (a.act === 'newt') { st.target = +(10 + Math.random() * 30).toFixed(1); st.shot = null; }
    if (a.act === 'fire') { return 'fire'; }
  },
  explain:st => { const p = LE.projectile(st.v0, st.ang, st.h0); return `المركبة الأفقية vₓ = ${p.vx.toFixed(2)} m/s ثابتة لعدم وجود قوة أفقية، والرأسية v_y = ${p.vy.toFixed(2)} m/s تتناقص بمعدل g = 9.81 m/s². زمن التحليق ${p.T.toFixed(2)} s والمدى = vₓ × t = ${p.R.toFixed(2)} m. النموذج يهمل مقاومة الهواء ودوران الجسم.`; },
  equations:['vₓ = v₀ cosθ', 'v_y = v₀ sinθ − g t', 'R = v₀² sin2θ ÷ g (h₀ = 0)', 'H = h₀ + v_y² ÷ 2g']});

/* 8) العدسات وتكوين الصور */
exp({id:'lens', subject:'phys', grade:'12', unit:'البصريات', lesson:'العدسات الرقيقة وتكوين الصور', title:'العدسات وتكوين الصور', icon:'🔍', minRec:3,
  objectives:['رسم الأشعة الرئيسية لتحديد موقع الصورة.', 'تطبيق قانون العدسات والتكبير.', 'تحديد صفات الصورة (حقيقية/تقديرية، معتدلة/مقلوبة، مكبرة/مصغرة).'], concepts:['البعد البؤري', 'بعد الجسم', 'بعد الصورة', 'التكبير'],
  safety:['لا تنظر إلى الشمس عبر عدسة أبدًا.'],
  tools:[['العدسة', 'لامّة (محدبة) أو مفرّقة (مقعرة) ببعد بؤري قابل للتغيير.'], ['الجسم (السهم)', 'اسحبه أفقيًا لتغيير بعده عن العدسة.'], ['الحاجز', 'تتكون عليه الصورة الحقيقية فقط.']],
  hints:['الشعاع الموازي للمحور ينكسر مارًا بالبؤرة.', 'الشعاع المار بالمركز البصري لا ينكسر.', 'جرّب وضع الجسم داخل البعد البؤري للعدسة اللامة – ماذا يحدث؟'],
  questions:[{q:'جسم على بعد 30 cm من عدسة لامة بعدها البؤري 10 cm، بعد الصورة:', o:['15 cm', '20 cm', '7.5 cm', '30 cm'], a:0}, {q:'عندما يوضع الجسم داخل البعد البؤري لعدسة لامة تكون الصورة:', o:['حقيقية مقلوبة', 'تقديرية معتدلة مكبرة', 'لا تتكون', 'حقيقية مصغرة'], a:1}, {q:'العدسة المفرقة تكوّن دائمًا صورة:', o:['حقيقية', 'تقديرية مصغرة معتدلة', 'مكبرة مقلوبة', 'في البؤرة'], a:1}],
  init:() => ({type:'conv', f:10, dO:25, h:4}),
  view(st) { const f = st.type === 'conv' ? st.f : -st.f, r = LE.thinLens(f, st.dO);
    return `<div class="lx2"><div><label class="fl">نوع العدسة</label><div class="seg"><button data-v="type:conv" class="${st.type === 'conv' ? 'on' : ''}">لامّة (محدبة)</button><button data-v="type:div" class="${st.type === 'div' ? 'on' : ''}">مفرّقة (مقعرة)</button></div>
      <label class="fl">البعد البؤري f: <b>${f} cm</b></label><input type="range" class="lrange" min="5" max="20" step="1" value="${st.f}" data-k="f">
      <label class="fl">بعد الجسم dₒ: <b>${st.dO} cm</b> <span class="meta">(أو اسحب السهم)</span></label><input type="range" class="lrange" min="2" max="60" step="0.5" value="${st.dO}" data-k="dO">
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal btn-sm" data-act="rec">سجّل القياس</button></div>
      <div class="lread">${r.atInfinity ? 'الجسم في البؤرة: الأشعة تخرج متوازية ولا تتكون صورة (في اللانهاية).' : `<bdi dir="ltr">1/dᵢ = 1/f − 1/dₒ ⇒ dᵢ = <b>${r.di.toFixed(2)} cm</b></bdi><br><bdi dir="ltr">m = −dᵢ/dₒ = <b>${r.m.toFixed(2)}</b></bdi><br>الصورة: <b>${r.real ? 'حقيقية' : 'تقديرية'} · ${r.upright ? 'معتدلة' : 'مقلوبة'} · ${r.enlarged ? 'مكبرة' : Math.abs(Math.abs(r.m) - 1) < 1e-6 ? 'بنفس الحجم' : 'مصغرة'}</b>`}</div></div>
      <div class="lbench"><svg viewBox="-66 -30 132 60" class="lsvg" data-lens>${lensSVG(st, f, r)}</svg></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { const sv = root.querySelector('[data-lens]'); if (!sv) return; let drag = false;
    const toX = e => { const pt = sv.createSVGPoint(), p = e.touches ? e.touches[0] : e; pt.x = p.clientX; pt.y = p.clientY; return pt.matrixTransform(sv.getScreenCTM().inverse()).x; };
    sv.addEventListener('pointerdown', e => { if (e.target.closest('[data-obj]')) { drag = true; sv.setPointerCapture(e.pointerId); } });
    sv.addEventListener('pointermove', e => { if (!drag) return; st.dO = Math.max(2, Math.min(60, Math.round(-toX(e) * 2) / 2)); const f = st.type === 'conv' ? st.f : -st.f; sv.innerHTML = lensSVG(st, f, LE.thinLens(f, st.dO)); });
    sv.addEventListener('pointerup', () => { if (drag) { drag = false; ctx.save(); ctx.refresh(); } }); },
  draw(st, root, done, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).filter(r => r['النوع'] === (st.type === 'conv' ? 'لامّة' : 'مفرّقة') && +r['f (cm)'] === st.f && Number.isFinite(+r['dᵢ (cm)'])).map(r => [1 / +r['dₒ (cm)'], 1 / +r['dᵢ (cm)']]), L = labFit(pts);
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(L ? [{pts:[[0, L.b], [0.5, L.m * 0.5 + L.b]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, 0.5], y:[-0.4, 0.4], xl:'1/dₒ', yl:'1/dᵢ'}); },
  act(st, a, ctx) {
    if (a.k) st[a.k] = +a.v; if (a.v?.startsWith?.('type:')) st.type = a.v.slice(5);
    if (a.act === 'rec') { const f = st.type === 'conv' ? st.f : -st.f, r = LE.thinLens(f, st.dO); if (r.atInfinity) return ctx.warn('لا توجد صورة عند وضع الجسم في البؤرة – غيّر موضعه.');
      ctx.record({'النوع':st.type === 'conv' ? 'لامّة' : 'مفرّقة', 'f (cm)':st.f, 'dₒ (cm)':st.dO, 'dᵢ (cm)':r.di.toFixed(2), 'التكبير':r.m.toFixed(2), 'الصفات':`${r.real ? 'حقيقية' : 'تقديرية'}، ${r.upright ? 'معتدلة' : 'مقلوبة'}`});
      const pts = ctx.rows().filter(x => x['النوع'] === (st.type === 'conv' ? 'لامّة' : 'مفرّقة') && +x['f (cm)'] === st.f).map(x => [1 / +x['dₒ (cm)'], 1 / +x['dᵢ (cm)']]); const L = labFit(pts);
      if (pts.length >= 3 && L) ctx.ok(`من قراءاتك: تقاطع منحنى 1/dᵢ مع 1/dₒ = ${L.b.toFixed(4)} ⇒ f = ${(1 / L.b).toFixed(1)} cm (الميل ≈ ${L.m.toFixed(2)}).`); }
  },
  explain:st => { const f = st.type === 'conv' ? st.f : -st.f, r = LE.thinLens(f, st.dO); if (r.atInfinity) return 'الأشعة الخارجة متوازية فلا تلتقي، لذلك لا تتكون صورة.';
    return st.type === 'conv' ? (st.dO > 2 * st.f ? 'الجسم أبعد من 2f ⇒ الصورة حقيقية مقلوبة مصغرة بين f و 2f (مثل الكاميرا).' : st.dO > st.f ? 'الجسم بين f و 2f ⇒ الصورة حقيقية مقلوبة مكبرة أبعد من 2f (مثل جهاز العرض).' : 'الجسم داخل البعد البؤري ⇒ الأشعة تتفرق بعد العدسة، وامتداداتها تلتقي في جهة الجسم فتكون الصورة تقديرية معتدلة مكبرة (مثل العدسة المكبرة).')
      : 'العدسة المفرقة تفرق الأشعة دائمًا، فتكون الصورة تقديرية معتدلة مصغرة في جهة الجسم. النموذج يفترض عدسة رقيقة وأشعة قريبة من المحور.'; },
  equations:['1/f = 1/dₒ + 1/dᵢ', 'm = −dᵢ ÷ dₒ = hᵢ ÷ hₒ']});
function lensSVG(st, f, r) {
  const s = 1, ox = -st.dO * s, h = st.h, F = f * s, line = (x1, y1, x2, y2, c, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width=".5" ${d ? 'stroke-dasharray="1.5 1"' : ''}/>`;
  let o = `<line x1="-70" y1="0" x2="70" y2="0" stroke="var(--muted)" stroke-width=".3"/>`;
  o += st.type === 'conv' ? `<path d="M0 -26 Q5 0 0 26 Q-5 0 0 -26" fill="rgba(100,180,255,.35)" stroke="#1c7ed6" stroke-width=".6"/>` : `<path d="M-3 -26 L3 -26 Q0 0 3 26 L-3 26 Q0 0 -3 -26" fill="rgba(100,180,255,.35)" stroke="#1c7ed6" stroke-width=".6"/>`;
  [F, -F, 2 * F, -2 * F].forEach((x, i) => { o += `<circle cx="${x}" cy="0" r=".9" fill="var(--ink)"/><text x="${x}" y="4" font-size="3" text-anchor="middle" fill="var(--muted)">${i < 2 ? 'F' : '2F'}</text>`; });
  o += `<g data-obj style="cursor:ew-resize"><line x1="${ox}" y1="0" x2="${ox}" y2="${-h}" stroke="#2f9e44" stroke-width="1.2"/><path d="M${ox - 1.6} ${-h + 2}L${ox} ${-h}L${ox + 1.6} ${-h + 2}" fill="none" stroke="#2f9e44" stroke-width="1"/><rect x="${ox - 4}" y="${-h - 3}" width="8" height="${h + 6}" fill="transparent"/></g>`;
  const ext = 70;
  // شعاع 1: موازٍ ثم عبر البؤرة (أو امتداده للمفرقة)
  o += line(ox, -h, 0, -h, '#e8590c');
  const slope1 = h / F; o += line(0, -h, ext, -h + slope1 * ext, '#e8590c');
  if (r.real === false && !r.atInfinity) o += line(0, -h, -ext, -h - slope1 * ext, '#e8590c', true);
  // شعاع 2: عبر المركز البصري
  const slope2 = -h / ox; o += line(ox, -h, ext, -h + slope2 * (ext - ox), '#7048e8');
  if (r.real === false && !r.atInfinity) o += line(ox, -h, -ext, -h + slope2 * (-ext - ox), '#7048e8', true);
  if (!r.atInfinity && Math.abs(r.di) < 140) { const xi = r.di, hi = -h * r.m * -1; o += `<line x1="${xi}" y1="0" x2="${xi}" y2="${hi}" stroke="${r.real ? '#c92a2a' : '#c92a2a'}" stroke-width="1.2" ${r.real ? '' : 'stroke-dasharray="1.5 1"'}/><circle cx="${xi}" cy="${hi}" r="1" fill="#c92a2a"/><text x="${xi}" y="${hi + (hi < 0 ? -2 : 5)}" font-size="3.2" text-anchor="middle" fill="#c92a2a">صورة</text>`; }
  return o;
}

/* ---------- المساعد العلمي الأساسي (بدون إنترنت) ---------- */
const LabAssistant = {
  name:'HABIB AI LAB ASSISTANT',
  intro:'مساعد تعليمي أساسي يعمل بدون إنترنت وبدون مفاتيح: يشرح الأدوات ويعطي تلميحات تدريجية ويكتشف الأخطاء الشائعة. يمكن ربطه بخدمة ذكاء اصطناعي لاحقًا بطريقة آمنة من الخادم.',
};

/* ---------- الصفحات ---------- */
const labStore = id => 'habibedu.lab.' + (currentUser()?.id || '') + '.' + id;
const labMe = () => DB.students.find(s => s.id === currentUser()?.studentId);
const runsOf = user => user.role === 'student' ? DB.labRuns.filter(r => r.studentId === user.studentId) : DB.labRuns.filter(r => user.role === 'admin' || r.teacherId === user.id);
const BADGES = [['first', '🧪 أول تجربة', rs => rs.length >= 1], ['five', '🔬 باحث نشيط (5 تجارب)', rs => rs.length >= 5], ['chem', '⚗️ كيميائي صغير', rs => new Set(rs.filter(r => EXPS.find(e => e.id === r.expId)?.subject === 'chem').map(r => r.expId)).size >= 3],
  ['phys', '⚛️ فيزيائي صغير', rs => new Set(rs.filter(r => EXPS.find(e => e.id === r.expId)?.subject === 'phys').map(r => r.expId)).size >= 3], ['perfect', '🏆 درجة كاملة', rs => rs.some(r => r.score >= r.maxScore)]];
NAV.teacher.push(['labs', 'المختبرات', I.flask]); NAV.admin.push(['labs', 'المختبرات', I.flask]); NAV.student.push(['labs', 'المختبرات', I.flask]);
NAV_GROUPS.teacher.find(g => g[0] === 'teach')[3].push('labs'); NAV_GROUPS.admin.find(g => g[0] === 'teach')[3].push('labs'); NAV_GROUPS.student.find(g => g[0] === 'study')[3].splice(1, 0, 'labs');

PAGES.labs = {roles:['teacher', 'admin', 'student'], render(user) {
  const tab = UI.sel.labTab || 'chem', stu = user.role === 'student', me = stu ? labMe() : null, rs = runsOf(user);
  const asg = stu ? DB.labAssign.filter(a => a.classId === me?.classId) : DB.labAssign.filter(a => user.role === 'admin' || a.teacherId === user.id);
  const card = e => { const done = stu && rs.some(r => r.expId === e.id);
    return `<a class="card lcard" href="#lab-${e.id}"><div class="lci">${e.icon}</div><div><b>${esc(e.title)}</b><div class="meta">${esc(e.lesson)}<span class="lgr">الصف ${e.grade}</span></div></div>${done ? '<span class="tag c-teal">✓</span>' : ''}</a>`; };
  const pts = rs.reduce((a, r) => a + (r.teacherScore ?? r.score), 0);
  const tabs = [['chem', '⚗️ مختبر الكيمياء'], ['phys', '⚛️ مختبر الفيزياء'], ['mine', stu ? '📒 تجاربي وإنجازاتي' : '📒 نتائج الطلاب'], ...(stu ? [] : [['teach', '🧑‍🏫 لوحة المعلم']])];
  let body = '';
  if (tab === 'chem' || tab === 'phys') { const g = UI.sel.labGrade || 'all', q = (UI.sel.labQ || '').trim(), all = EXPS.filter(e => e.subject === tab), grades = [...new Set(all.map(e => e.grade))].sort();
    const list = all.filter(e => (g === 'all' || e.grade === g) && (!q || (e.title + ' ' + e.unit + ' ' + e.lesson).includes(q))).sort((a, b) => a.grade.localeCompare(b.grade) || a.unit.localeCompare(b.unit, 'ar')), units = [...new Set(list.map(e => e.unit))];
    const soon = tab === 'chem' ? 'الخلايا الجلفانية المتقدمة وجهود الاختزال القياسية (موجودة جزئيًا ضمن تجربة الخلية الجلفانية)، التفاعلات العضوية الأساسية' : 'الشغل والطاقة، المجال الكهربائي والمغناطيسي، المحركات والمولدات، المرايا الكروية، التداخل والحيود، الصوت';
    body = `<div class="lfilter"><input class="inp" id="lq" placeholder="🔍 ابحث عن تجربة أو درس…" value="${esc(q)}">${[['all', 'كل الصفوف'], ...grades.map(x => [x, 'الصف ' + x])].map(([v, l]) => `<button class="chip ${g === v ? 'on' : ''}" data-lg="${v}">${l}</button>`).join('')}<span class="meta">${list.length} من ${nn(all.length,'تجربة',1)}</span></div>
      ${units.map(u => `<h4 class="lunit">${esc(u)}</h4><div class="grid g2">${list.filter(e => e.unit === u).map(card).join('')}</div>`).join('') || '<p class="empty">لا توجد تجارب مطابقة.</p>'}
      <p class="meta" style="margin-top:14px">🛠 قيد التطوير (غير متاحة بعد): ${soon}.</p>`; }
  else if (tab === 'mine' && stu) body = `<div class="grid g3" style="margin-bottom:14px">${statCard(I.flask, 'c-teal', rs.length, 'تجارب منجزة')}${statCard(I.grade, 'c-gold', fx(pts, 1), 'مجموع النقاط')}${statCard(I.check, 'c-navy', BADGES.filter(b => b[2](rs)).length + ' / ' + BADGES.length, 'الشارات')}</div>
    <div class="card"><h3>الشارات</h3><div class="lbadges">${BADGES.map(b => `<span class="lbadge ${b[2](rs) ? 'on' : ''}">${b[1]}</span>`).join('')}</div></div>
    <div class="card" style="margin-top:14px"><h3>تجاربي السابقة</h3>${runsTable(rs, user)}</div>`;
  else if (tab === 'mine') body = `<div class="card">${runsTable(rs, user)}</div>`;
  else body = teacherBoard(user, asg);
  const due = stu ? asg.filter(a => !rs.some(r => r.assignmentId === a.id)) : [];
  $('#app').innerHTML = shell(user, 'labs', `<div class="labhero"><div><h1>🔬 المختبرات الافتراضية <small>Virtual Science Labs</small></h1><p>تجارب تفاعلية بحسابات علمية حقيقية: غيّر المتغيرات، سجّل القياسات، ارسم المنحنيات، واكتب تقريرك.</p></div><div class="labmol" aria-hidden="true">${'<i></i>'.repeat(6)}</div></div>
    ${due.length ? `<div class="card ldue"><h3>📌 تجارب مطلوبة منك</h3>${due.map(a => { const e = EXPS.find(x => x.id === a.expId); return e ? `<a class="lslot" href="#lab-${e.id}~${a.id}"><b>${e.icon}</b><div><b>${esc(e.title)}</b><div class="meta">${a.due ? 'آخر موعد ' + fmtDateY(a.due) + ' · ' : ''}${nn(a.points,'درجة')}${a.note ? ' · ' + esc(a.note) : ''}</div></div><span class="btn btn-teal btn-sm">ابدأ</span></a>` : ''; }).join('')}</div>` : ''}
    <div class="tabs">${tabs.map(([k, n]) => `<button data-lb="${k}" class="${tab === k ? 'on' : ''}">${n}</button>`).join('')}</div>${body}
    <p class="meta" style="margin-top:14px">ℹ ${SAFE_VIRTUAL} النماذج الحسابية موضّحة في كل تجربة، والنتائج محسوبة من القوانين وليست قياسات معملية حقيقية.</p>`);
  $$('[data-lb]').forEach(b => b.onclick = () => { UI.sel.labTab = b.dataset.lb; route(); });
  $$('[data-lg]').forEach(b => b.onclick = () => { UI.sel.labGrade = b.dataset.lg; route(); });
  $('#lq') && ($('#lq').oninput = ev => { clearTimeout(UI.labQT); UI.labQT = setTimeout(() => { UI.sel.labQ = ev.target.value; route(); const i = $('#lq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); });
  $$('[data-rv]').forEach(b => b.onclick = () => labReport(DB.labRuns.find(r => r.id === b.dataset.rv), 'view'));
  $$('[data-pr]').forEach(b => b.onclick = () => labReport(DB.labRuns.find(r => r.id === b.dataset.pr), 'print'));
  $$('[data-cert]').forEach(b => b.onclick = () => labReport(DB.labRuns.find(r => r.id === b.dataset.cert), 'cert'));
  $$('[data-ts]').forEach(b => b.onclick = async () => { const r = DB.labRuns.find(x => x.id === b.dataset.ts); if (!guardWrite(user)) return;
    const v = await formDialog('درجة المعلم', [{k:'s', label:`الدرجة من ${r.maxScore} (التقدير الآلي ${fx(r.score, 1)})`, type:'number', value:r.teacherScore ?? r.score, attrs:`min="0" max="${r.maxScore}" step="0.1"`}], 'حفظ', v => +v.s < 0 || +v.s > r.maxScore ? 'خارج المدى' : '');
    if (!v) return; r.teacherScore = +v.s; log('تعديل درجة تجربة'); save(); route(); });
  $$('[data-rr]').forEach(b => b.onclick = async () => { if (!guardWrite(user) || !await confirmAction('إعادة تعيين التجربة لهذا الطالب؟ سيُحذف تقريره ويستطيع إعادتها.')) return; DB.labRuns = DB.labRuns.filter(r => r.id !== b.dataset.rr); save(); route(); });
  if (!stu && tab === 'teach') bindTeacherBoard(user);
}};
function runsTable(rs, user) {
  if (!rs.length) return '<p class="empty">لا توجد تجارب مسجلة بعد.</p>';
  const stu = user.role === 'student', name = id => DB.students.find(s => s.id === id)?.name || '—';
  return `<div class="tbl"><table class="t"><thead><tr>${stu ? '' : '<th>الطالب</th>'}<th>التجربة</th><th class="c">القياسات</th><th class="c">التلميحات</th><th class="c">الدرجة</th><th>التاريخ</th><th></th></tr></thead><tbody>${[...rs].sort((a, b) => b.at - a.at).map(r => { const e = EXPS.find(x => x.id === r.expId);
    return `<tr>${stu ? '' : `<td><b>${esc(name(r.studentId))}</b></td>`}<td>${e ? e.icon + ' ' + esc(e.title) : esc(r.expId)}</td><td class="c">${(r.data.rows || []).length}</td><td class="c">${r.hints || 0}</td><td class="c"><b>${fx(r.teacherScore ?? r.score, 1)}</b> / ${r.maxScore}${r.teacherScore != null ? ' <span class="meta">(المعلم)</span>' : ''}</td><td class="meta">${fmtTime(r.at)}</td>
      <td><div class="acts"><button class="btn btn-line btn-sm" data-rv="${r.id}">التقرير</button>${(r.teacherScore ?? r.score) >= 0.8 * r.maxScore ? `<button class="btn btn-line btn-sm" data-cert="${r.id}">🏅 شهادة</button>` : ''}${stu ? '' : `<button class="btn btn-line btn-sm" data-ts="${r.id}">الدرجة</button><button class="ib" data-rr="${r.id}" title="إعادة تعيين">${I.x}</button>`}</div></td></tr>`; }).join('')}</tbody></table></div>`;
}
function teacherBoard(user, asg) {
  const cls = Data.classes(user);
  return `<div class="card"><h3>تعيين تجربة لفصل</h3>${cls.length ? `<div class="fgrid2"><div><label class="fl">الفصل</label><select class="inp" id="la_c">${cls.map(c => `<option value="${c.id}">${esc(c.section)} – ${esc(c.subject)}</option>`).join('')}</select></div>
    <div><label class="fl">التجربة</label><select class="inp" id="la_e">${EXPS.map(e => `<option value="${e.id}">${e.icon} ${esc(e.title)} (الصف ${e.grade})</option>`).join('')}</select></div>
    <div><label class="fl">آخر موعد</label><input class="inp" type="date" id="la_d" value="${isoDate(addDays(7))}"></div><div><label class="fl">الدرجة</label><input class="inp" type="number" id="la_p" min="1" max="100" value="10"></div></div>
    <label class="fl">ملاحظة للطلاب (اختياري)</label><input class="inp" id="la_n" maxlength="200" placeholder="مثال: سجّل 3 قراءات على الأقل">
    <div class="cta" style="margin-top:10px"><button class="btn btn-teal" id="la_go">تعيين ونشر للطلاب</button></div>` : '<p class="empty">أنشئ فصلًا أولًا.</p>'}</div>
    <div class="card" style="margin-top:14px"><h3>التجارب المعيّنة</h3>${asg.length ? `<div class="tbl"><table class="t"><thead><tr><th>التجربة</th><th>الفصل</th><th>الموعد</th><th class="c">أنجزها</th><th class="c">المتوسط</th><th></th></tr></thead><tbody>${[...asg].sort((a, b) => b.at - a.at).map(a => { const e = EXPS.find(x => x.id === a.expId), c = DB.classes.find(x => x.id === a.classId), n = DB.students.filter(s => s.classId === a.classId).length, rr = DB.labRuns.filter(r => r.assignmentId === a.id);
      return `<tr><td>${e ? e.icon + ' ' + esc(e.title) : '—'}</td><td>${esc(c?.section || '')}</td><td>${a.due ? fmtDateY(a.due) : '—'}</td><td class="c">${rr.length} / ${n}</td><td class="c">${rr.length ? fx(avg(rr.map(r => (r.teacherScore ?? r.score) / r.maxScore * a.points)), 1) + ' / ' + a.points : '—'}</td><td><div class="acts"><button class="btn btn-line btn-sm" data-la="${a.id}">المتابعة</button><button class="ib" data-lad="${a.id}" title="حذف التعيين">${I.x}</button></div></td></tr>`; }).join('')}</tbody></table></div>` : '<p class="empty">لم تعيّن تجارب بعد.</p>'}</div><div id="la_view"></div>`;
}
function bindTeacherBoard(user) {
  $('#la_go') && ($('#la_go').onclick = () => { if (!guardWrite(user)) return; const c = DB.classes.find(x => x.id === $('#la_c').value), e = EXPS.find(x => x.id === $('#la_e').value);
    const a = {id:uid('la'), teacherId:c.teacherId, classId:c.id, expId:e.id, due:$('#la_d').value, points:Math.max(1, Math.min(100, +$('#la_p').value || 10)), note:$('#la_n').value.trim(), at:Date.now()};
    DB.labAssign.push(a); DB.notifications.push({id:uid('n'), to:c.id, text:`تجربة جديدة في المختبر الافتراضي: «${e.title}»`, at:Date.now(), by:c.teacherId}); log(`تعيين تجربة «${e.title}» – ${c.section}`); save(); toast('تم التعيين ✔'); route(); });
  $$('[data-lad]').forEach(b => b.onclick = async () => { if (!guardWrite(user) || !await confirmAction('حذف هذا التعيين؟ تبقى تقارير الطلاب محفوظة.')) return; DB.labAssign = DB.labAssign.filter(a => a.id !== b.dataset.lad); DB.labRuns.forEach(r => { if (r.assignmentId === b.dataset.lad) r.assignmentId = null; }); save(); route(); });
  $$('[data-la]').forEach(b => b.onclick = () => { const a = DB.labAssign.find(x => x.id === b.dataset.la), sts = DB.students.filter(s => s.classId === a.classId).sort((x, y) => x.name.localeCompare(y.name, 'ar')), rr = DB.labRuns.filter(r => r.assignmentId === a.id);
    const errs = rr.flatMap(r => (r.data.warns || []).map(w => w)), common = Object.entries(errs.reduce((m, w) => (m[w] = (m[w] || 0) + 1, m), {})).sort((x, y) => y[1] - x[1]).slice(0, 4);
    $('#la_view').innerHTML = `<div class="card" style="margin-top:14px"><h3>متابعة: ${esc(EXPS.find(e => e.id === a.expId)?.title || '')}</h3>
      <div class="tbl"><table class="t"><thead><tr><th>الطالب</th><th>الحالة</th><th class="c">القياسات</th><th class="c">الدرجة</th><th></th></tr></thead><tbody>${sts.map(s => { const r = rr.find(x => x.studentId === s.id);
        return `<tr><td>${esc(s.name)}</td><td>${r ? '<span class="tag c-teal">أنجزها</span>' : '<span class="meta">لم ينجزها</span>'}</td><td class="c">${r ? (r.data.rows || []).length : ''}</td><td class="c">${r ? fx((r.teacherScore ?? r.score) / r.maxScore * a.points, 1) + ' / ' + a.points : ''}</td><td>${r ? `<button class="btn btn-line btn-sm" data-rv2="${r.id}">التقرير</button>` : ''}</td></tr>`; }).join('')}</tbody></table></div>
      ${common.length ? `<h4 class="sh">أخطاء متكررة لدى الطلاب</h4><ul class="list">${common.map(([w, n]) => `<li><span>${esc(w)}</span><span class="tag c-amber">${n}</span></li>`).join('')}</ul>` : ''}</div>`;
    $$('[data-rv2]').forEach(x => x.onclick = () => labReport(DB.labRuns.find(r => r.id === x.dataset.rv2), 'view')); });
}

/* ---------- صفحة التجربة: الهدف ← السلامة ← الأدوات ← التنفيذ ← الأسئلة ← التحليل والتقرير ---------- */
/* ---------- تحديث سلس: مقارنة DOM وترقيع ما تغيّر فقط (لا يُعاد بناء الصفحة ولا تنقطع حركة المنزلق) ---------- */
let LAB_DRAG = null; document.addEventListener('pointerup', () => { LAB_DRAG = null; }); document.addEventListener('pointercancel', () => { LAB_DRAG = null; });
function labMorph(a, b) {
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b); return; }
  if (a.nodeType === 3 || a.nodeType === 8) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  if (a.nodeType !== 1 || a.nodeName === 'CANVAS' || a.hasAttribute('data-keep')) return;
  for (const {name} of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  for (const {name, value} of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  if (a.nodeName === 'INPUT') { if (a.type === 'checkbox' || a.type === 'radio') a.checked = b.hasAttribute('checked');
    else if (a !== LAB_DRAG && !(a === document.activeElement && a.type !== 'range') && b.hasAttribute('value') && a.value !== b.getAttribute('value')) a.value = b.getAttribute('value'); }
  if (a.nodeName === 'TEXTAREA') return;
  const ac = [...a.childNodes], bc = [...b.childNodes];
  bc.forEach((n, i) => i < ac.length ? labMorph(ac[i], n) : a.appendChild(n));
  for (let i = bc.length; i < ac.length; i++) ac[i].remove();
  if (a.nodeName === 'SELECT') { const o = [...b.options].find(x => x.hasAttribute('selected')); if (o && a.value !== o.value) a.value = o.value; }
}
function labPatch(el, html) { const n = el.cloneNode(false); n.innerHTML = html; const ac = [...el.childNodes], bc = [...n.childNodes];
  bc.forEach((x, i) => i < ac.length ? labMorph(ac[i], x) : el.appendChild(x)); for (let i = bc.length; i < ac.length; i++) ac[i].remove(); }
// كل منزلق يحصل تلقائيًا على زرّي (− / +) بخطوة واحدة مع الضغط المستمر
const labEnhance = html => html.replace(/<input([^>]*type="range"[^>]*)>/g, '<div class="lrg"><button type="button" class="lstp" data-stp="-1" aria-label="إنقاص">−</button><input$1><button type="button" class="lstp" data-stp="1" aria-label="زيادة">+</button></div>');
const labFill = root => root.querySelectorAll('input[type=range]').forEach(i => i.style.setProperty('--p', ((+i.value - +i.min) / ((+i.max - +i.min) || 1) * 100) + '%'));

const STAGES = ['الهدف', 'السلامة', 'الأدوات', 'التنفيذ', 'الأسئلة', 'التحليل والتقرير'];
PAGES.lab = {roles:['teacher', 'admin', 'student'], render(user, arg) {
  const [eid, aid] = decodeURIComponent(arg || '').split('~'), e = EXPS.find(x => x.id === eid); if (!e) return go('labs');
  const asg = aid ? DB.labAssign.find(a => a.id === aid) : null, key = labStore(eid);
  let S; try { S = JSON.parse(localStorage.getItem(key) || 'null'); } catch {}
  if (!S || S.v !== 2) S = {v:2, stage:0, maxStage:0, st:e.init(), rows:[], hints:0, warns:[], ans:{}, log:[]};
  if (S.st) { S.st.sw = null; } PSIM = null;
  const persist = () => { try { localStorage.setItem(key, JSON.stringify(S)); } catch {} };
  const msgs = [];
  const ctx = {record:row => { S.rows.push(row); S.log.push({t:Date.now(), m:'تسجيل قياس'}); }, rows:() => S.rows, warn:m => { S.warns.push(m); msgs.push(['warn', m]); }, ok:m => msgs.push(['ok', m]), save:persist, refresh:() => (S.stage === 3 && $('[data-sim]') ? update() : draw())};
  const rowsInner = () => `<h3>جدول القياسات (${S.rows.length})</h3>${S.rows.length ? `<div class="tbl"><table class="t"><thead><tr><th>#</th>${Object.keys(S.rows[0]).map(k => `<th>${esc(k)}</th>`).join('')}<th></th></tr></thead><tbody>${S.rows.map((r, i) => `<tr><td>${i + 1}</td>${Object.keys(S.rows[0]).map(k => `<td>${esc(String(r[k] ?? ''))}</td>`).join('')}<td><button class="ib" data-delr="${i}" title="حذف">${I.x}</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">لم تسجل قياسات بعد.</p>'}
      <div class="cta" style="margin-top:10px"><button class="btn btn-teal" data-next ${S.rows.length >= e.minRec ? '' : 'disabled'}>التالي: الأسئلة ←</button>${S.rows.length < e.minRec ? `<span class="meta">سجّل ${e.minRec} قياسات على الأقل</span>` : ''}<button class="btn btn-line btn-sm" data-restart>إعادة التجربة من البداية</button></div>`;
  const draw = () => {
    persist(); const st = S.stage;
    const head = `<div class="page-h"><div><a class="meta" href="#labs">← المختبرات</a><h1>${e.icon} ${esc(e.title)}</h1><p>${e.subject === 'chem' ? 'الكيمياء' : 'الفيزياء'} · الصف ${e.grade} · ${esc(e.unit)} · ${esc(e.lesson)}${asg ? ` · <span class="tag c-gold">مطلوبة – ${nn(asg.points,'درجة')}</span>` : ''}</p></div></div>
      <div class="lsteps">${STAGES.map((n, i) => `<button data-stg="${i}" class="${i === st ? 'on' : i < st ? 'done' : ''}" ${i > S.maxStage + 1 && i > st ? 'disabled' : ''}>${i + 1}. ${n}</button>`).join('')}</div>`;
    let body = '';
    if (st === 0) body = `<div class="card"><h3>الأهداف</h3><ul class="lul">${e.objectives.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h3>المفاهيم العلمية</h3><div class="lbadges">${e.concepts.map(x => `<span class="lbadge on">${esc(x)}</span>`).join('')}</div><h3>القوانين</h3><div class="leqs">${e.equations.map(x => `<code dir="ltr">${esc(x)}</code>`).join('')}</div></div>`;
    if (st === 1) body = `<div class="card lsafe"><h3>⚠ احتياطات السلامة</h3><ul class="lul">${e.safety.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="meta">${SAFE_VIRTUAL}</p></div>`;
    if (st === 2) body = `<div class="grid g2">${e.tools.map(([n, d]) => `<div class="card"><b>${esc(n)}</b><p class="meta">${esc(d)}</p></div>`).join('')}</div>`;
    if (st < 3) body += `<div class="cta" style="margin-top:12px"><button class="btn btn-teal" data-next>التالي: ${STAGES[st + 1]} ←</button></div>`;
    if (st === 3) body = `<div class="lrun"><div class="card lsim"><div class="lfb" data-fb></div><div data-sim>${labEnhance(e.view(S.st))}</div></div>
      <aside class="card lai"><div class="laih">🤖 ${LabAssistant.name}</div><div class="laim" data-msgs>${msgs.map(([k, m]) => `<div class="lmsg ${k}">${esc(m)}</div>`).join('') || `<div class="lmsg intro">${esc(LabAssistant.intro)}</div>`}</div>
        <div class="cta"><button class="btn btn-line btn-sm" data-ai="hint">💡 تلميح (${Math.min(S.hints, e.hints.length)}/${e.hints.length})</button><button class="btn btn-line btn-sm" data-ai="why">لماذا هذه النتيجة؟</button><button class="btn btn-line btn-sm" data-ai="tools">الأدوات</button></div></aside></div>
      <div class="card lrows" style="margin-top:12px" data-rows>${rowsInner()}</div>`;
    if (st === 4) body = `<div class="card">${e.questions.map((q, i) => `<div class="lq"><b>${i + 1}. ${esc(q.q)}</b><div class="xop">${q.o.map((o, j) => `<label class="${S.ans[i] === j ? 'on' : ''}"><input type="radio" name="lq${i}" value="${j}" ${S.ans[i] === j ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div></div>`).join('')}
      <div class="cta"><button class="btn btn-teal" data-next ${Object.keys(S.ans).length === e.questions.length ? '' : 'disabled'}>التالي: التحليل ←</button></div></div>`;
    if (st === 5) { const sc = score(e, S, asg); body = `<div class="card"><h3>تحليل النتائج</h3><p>${esc(e.explain(S.st))}</p>
      <div class="lmeters"><div class="meter"><span>القياسات</span><b>${S.rows.length}</b></div><div class="meter"><span>إجابات صحيحة</span><b>${sc.right} / ${e.questions.length}</b></div><div class="meter"><span>التلميحات</span><b>${S.hints}</b></div><div class="meter"><span>التقدير الآلي</span><b>${fx(sc.score, 1)} / ${sc.max}</b></div></div>
      ${e.questions.map((q, i) => `<div class="rvq ${S.ans[i] === q.a ? 'ok' : 'no'}"><b>${i + 1}. ${esc(q.q)}</b><div class="rvk">الإجابة الصحيحة: ${esc(q.o[q.a])}</div></div>`).join('')}
      <label class="fl" style="margin-top:12px">استنتاجك بكلماتك</label><textarea class="inp" data-concl rows="3" maxlength="1000" placeholder="ماذا تعلمت من التجربة؟">${esc(S.concl || '')}</textarea>
      <div class="cta" style="margin-top:12px">${user.role === 'student' ? `<button class="btn btn-gold" data-save>💾 حفظ التقرير${asg ? ' وتسليمه' : ''}</button>` : '<span class="meta">المعلم يجرّب التجربة فقط – التقارير تُحفظ للطلاب.</span>'}<button class="btn btn-line" data-print>🖨 طباعة / PDF</button><button class="btn btn-line" data-restart>تجربة جديدة</button></div></div>`; }
    $('#app').innerHTML = shell(user, 'labs', head + body);
    S.maxStage = Math.max(S.maxStage || 0, st);
    const sim = $('[data-sim]');
    if (sim) { e.mount?.(S.st, sim, ctx); e.draw?.(S.st, sim, !!S.st.reveal, S.rows); labFill(sim); bindSim(sim); }
    $('[data-rows]') && ($('[data-rows]').onclick = ev => { const d = ev.target.closest('[data-delr]'); if (d) { S.rows.splice(+d.dataset.delr, 1); update(); }
      const n = ev.target.closest('[data-next]'); if (n && !n.disabled) { S.stage++; draw(); scrollTo(0, 0); }
      const r = ev.target.closest('[data-restart]'); if (r) restart(); });
    $$('[data-stg]').forEach(b => b.onclick = () => { S.stage = +b.dataset.stg; draw(); scrollTo(0, 0); });
    $$('[data-next]').forEach(b => { if (!b.closest('[data-rows]')) b.onclick = () => { S.stage++; draw(); scrollTo(0, 0); }; });
    $$('[data-ai]').forEach(b => b.onclick = () => { const k = b.dataset.ai, box = $('[data-msgs]'); let m;
      if (k === 'hint') { m = e.hints[Math.min(S.hints, e.hints.length - 1)]; S.hints = Math.min(S.hints + 1, e.hints.length); }
      if (k === 'why') m = e.explain(S.st); if (k === 'tools') m = e.tools.map(([n, d]) => `${n}: ${d}`).join(' • ');
      box.insertAdjacentHTML('beforeend', `<div class="lmsg">${esc(m)}</div>`); box.scrollTop = box.scrollHeight; b.innerHTML = k === 'hint' ? `💡 تلميح (${S.hints}/${e.hints.length})` : b.innerHTML; persist(); });
    $$('.lq input').forEach(i => i.onchange = () => { S.ans[+i.name.slice(2)] = +i.value; draw(); });
    $('[data-concl]') && ($('[data-concl]').oninput = ev => { S.concl = ev.target.value; persist(); });
    $$('[data-restart]').forEach(b => { if (!b.closest('[data-rows]')) b.onclick = restart; });
    $('[data-print]') && ($('[data-print]').onclick = () => labReport({expId:e.id, studentId:user.studentId, data:{rows:S.rows, ans:S.ans, concl:S.concl, warns:S.warns, explain:e.explain(S.st)}, ...score(e, S, asg), hints:S.hints, at:Date.now()}, 'print'));
    $('[data-save]') && ($('[data-save]').onclick = () => { if (!guardWrite(user)) return; const me = labMe(); if (!me) return toast('حساب الطالب غير مرتبط.');
      const sc = score(e, S, asg), prev = asg && DB.labRuns.find(r => r.assignmentId === asg.id && r.studentId === me.id);
      const run = {id:prev?.id || uid('lr'), studentId:me.id, teacherId:me.teacherId, assignmentId:asg?.id || null, expId:e.id, data:{rows:S.rows, ans:S.ans, concl:S.concl || '', warns:S.warns.slice(-20), explain:e.explain(S.st), st:S.st}, score:sc.score, maxScore:sc.max, teacherScore:prev?.teacherScore ?? null, hints:S.hints, at:Date.now()};
      if (prev) Object.assign(prev, run); else DB.labRuns.push(run);
      DB.notifications.push({id:uid('n'), to:me.teacherId, text:`${me.name} أنجز تجربة «${e.title}»`, at:Date.now(), by:me.id}); save(); try { localStorage.removeItem(key); } catch {}
      toast('تم حفظ التقرير ✔'); UI.sel.labTab = 'mine'; go('labs'); });
    showMsgs();
  };
  const restart = async () => { if (!await confirmAction('بدء التجربة من جديد؟ ستُمسح القياسات الحالية.')) return; PSIM = null; S = {v:2, stage:3, st:e.init(), rows:[], hints:0, warns:[], ans:{}, log:[], maxStage:3}; draw(); };
  let fbT;
  const showMsgs = () => { const box = $('[data-msgs]'), fb = $('[data-fb]'); const list = msgs.splice(0); if (!list.length) return;
    if (box) { if (box.querySelector('.lmsg.intro')) box.innerHTML = ''; list.forEach(([k, m]) => box.insertAdjacentHTML('beforeend', `<div class="lmsg ${k} new">${esc(m)}</div>`)); box.scrollTop = box.scrollHeight; }
    if (fb) { const [k, m] = list[list.length - 1]; fb.className = 'lfb show ' + k; fb.textContent = (k === 'warn' ? '⚠ ' : '✔ ') + m; clearTimeout(fbT); fbT = setTimeout(() => fb.className = 'lfb', 6000); }
    else list.forEach(([, m]) => toast(m.slice(0, 120))); };
  const update = () => { persist(); const sim = $('[data-sim]'); if (!sim) return draw();
    labPatch(sim, labEnhance(e.view(S.st))); labFill(sim); e.draw?.(S.st, sim, !!S.st.reveal, S.rows); sim._redraw?.();
    const rc = $('[data-rows]'); if (rc) labPatch(rc, rowsInner()); showMsgs(); };
  const bindSim = sim => { let raf = 0, hold;
    const later = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
    sim.addEventListener('input', ev => { const i = ev.target; if (!i.matches?.('input[type=range][data-k]')) return; i.style.setProperty('--p', ((+i.value - +i.min) / ((+i.max - +i.min) || 1) * 100) + '%'); e.act(S.st, {k:i.dataset.k, v:i.value}, ctx, sim); later(); });
    sim.addEventListener('change', ev => { const i = ev.target; if (!i.matches?.('[data-k]') || i.type === 'range') return; e.act(S.st, {k:i.dataset.k, v:i.value}, ctx, sim); update(); });
    const step = b => { const i = b.parentNode.querySelector('input[type=range]'); if (!i || i.disabled) return; const d = +i.step || 1, v = Math.max(+i.min, Math.min(+i.max, +i.value + +b.dataset.stp * d));
      if (+i.value === v) return; i.value = +v.toFixed(6); i.dispatchEvent(new Event('input', {bubbles:true})); };
    const stop = () => { clearTimeout(hold); clearInterval(hold); hold = null; LAB_DRAG = null; };
    sim.addEventListener('pointerdown', ev => { const r = ev.target.closest('input[type=range]'); if (r) LAB_DRAG = r;
      const b = ev.target.closest('[data-stp]'); if (!b) return; ev.preventDefault(); step(b); hold = setTimeout(() => { hold = setInterval(() => step(b), 60); }, 380); });
    ['pointerup', 'pointercancel'].forEach(t => sim.addEventListener(t, stop));
    sim.addEventListener('pointerleave', ev => { if (hold) stop(); });
    sim.addEventListener('keydown', ev => { const b = ev.target.closest('[data-stp]'); if (b && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); step(b); } });
    sim.addEventListener('click', ev => { if (ev.target.closest('[data-stp]')) return;
      const b = ev.target.closest('[data-v],[data-add],[data-act],[data-set]'); if (!b || b.disabled || !sim.contains(b)) return;
      let a; if (b.dataset.set) { const [k, ...v] = b.dataset.set.split('='); a = {k, v:v.join('=')}; } else a = {v:b.dataset.v, add:b.dataset.add, act:b.dataset.act};
      const r = e.act(S.st, a, ctx, sim); if (r === 'fire') { sim._fire?.(); return; } update(); }); };
  draw();
}};
function score(e, S, asg) {
  const max = asg?.points || 10, right = e.questions.filter((q, i) => S.ans[i] === q.a).length;
  const proc = Math.min(1, S.rows.length / e.minRec), qz = right / e.questions.length, hintPen = Math.min(0.1, S.hints * 0.03);
  return {right, max, score:Math.max(0, Math.round((0.5 * proc + 0.5 * qz - hintPen) * max * 10) / 10)};
}
function labReport(r, mode) {
  const e = EXPS.find(x => x.id === r.expId), s = DB.students.find(x => x.id === r.studentId), rows = r.data.rows || [], sc = r.teacherScore ?? r.score;
  const html = mode === 'cert' ? `<div class="cert"><div class="cb"><h1>شهادة إنجاز</h1><p>تشهد منصة HABIB EDU بأن الطالب</p><h2>${esc(s?.name || '')}</h2><p>أنجز بنجاح تجربة</p><h3>${e.icon} ${esc(e.title)}</h3><p>في المختبر الافتراضي بدرجة ${fx(sc, 1)} من ${r.maxScore}</p><p class="d">${new Date(r.at).toLocaleDateString('ar-EG')}</p><p class="sg">Mr. Habib Ouda – حبيب عودة</p></div></div>`
    : `<h1>${e.icon} تقرير تجربة: ${esc(e.title)}</h1><p>${s ? 'الطالب: <b>' + esc(s.name) + '</b> · ' : ''}الصف ${e.grade} · ${esc(e.unit)} · ${new Date(r.at).toLocaleString('ar-EG')}</p>
    <h2>الأهداف</h2><ul>${e.objectives.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h2>القوانين</h2><p dir="ltr" style="text-align:right">${e.equations.map(esc).join(' · ')}</p>
    <h2>القياسات</h2>${rows.length ? `<table><tr><th>#</th>${Object.keys(rows[0]).map(k => `<th>${esc(k)}</th>`).join('')}</tr>${rows.map((x, i) => `<tr><td>${i + 1}</td>${Object.keys(rows[0]).map(k => `<td>${esc(String(x[k] ?? ''))}</td>`).join('')}</tr>`).join('')}</table>` : '<p>—</p>'}
    <h2>التحليل</h2><p>${esc(r.data.explain || '')}</p>${r.data.concl ? `<h2>استنتاج الطالب</h2><p>${esc(r.data.concl)}</p>` : ''}
    <h2>الأسئلة</h2><ol>${e.questions.map((q, i) => `<li>${esc(q.q)}<br>إجابة الطالب: ${esc(q.o[r.data.ans?.[i]] ?? '—')} ${r.data.ans?.[i] === q.a ? '✔' : '✘ (الصحيحة: ' + esc(q.o[q.a]) + ')'}</li>`).join('')}</ol>
    ${(r.data.warns || []).length ? `<h2>ملاحظات المساعد أثناء التنفيذ</h2><ul>${r.data.warns.map(w => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
    <h2>الدرجة</h2><p><b>${fx(sc, 1)} / ${r.maxScore}</b> · التلميحات المستخدمة: ${r.hints || 0}${r.teacherScore != null ? ' · (درجة المعلم)' : ' · (تقدير آلي)'}</p><p class="ft">محاكاة تعليمية – النتائج محسوبة من نماذج علمية وليست قياسات معملية حقيقية. © HABIB EDU – Mr. Habib Ouda</p>`;
  const doc = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(e.title)}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet"><style>body{font-family:Cairo,sans-serif;padding:24px;color:#111;line-height:1.8}h1{color:#0B1F4B;font-size:22px}h2{color:#0f9b8e;font-size:16px;margin:16px 0 4px}table{border-collapse:collapse;width:100%;font-size:13px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:center}th{background:#eef6f5}.ft{color:#777;font-size:11px;margin-top:20px}
    .cert{display:grid;place-items:center;min-height:90vh}.cb{border:10px double #c9a227;padding:40px 60px;text-align:center;max-width:720px}.cb h1{font-size:38px;margin:0}.cb h2{font-size:30px;color:#0f9b8e}.cb .sg{margin-top:30px;font-weight:700}@media print{body{padding:0}}</style></head><body>${html}<script>document.fonts.ready.then(()=>setTimeout(()=>print(),400))<\/script></body></html>`;
  if (mode === 'view') { const o = document.createElement('div'); o.className = 'modal'; o.innerHTML = `<div class="mbox wide lrep">${html}<div class="cta" style="margin-top:12px"><button class="btn btn-teal" data-p>🖨 طباعة / PDF</button><button class="btn btn-line" data-x>إغلاق</button></div></div>`; document.body.appendChild(o);
    o.querySelector('[data-x]').onclick = () => o.remove(); o.querySelector('[data-p]').onclick = () => labReport(r, 'print'); return; }
  const w = window.open('', '_blank'); if (!w) return toast('اسمح بالنوافذ المنبثقة للطباعة'); w.document.write(doc); w.document.close();
}
function seedLabs(db) { db.labAssign = []; db.labRuns = []; }

;/* ==== labs2.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB EDU – Virtual Science Labs · الدفعة الثانية من التجارب
   الحسابات كلها من LabEngine (labengine.js + labengine2.js).
   ========================================================= */
(() => {
const LE = LabEngine;
/* ---------- عناصر تحكم موحّدة ---------- */
const U = {
  rng:(k, label, v, min, max, step, unit = '', shown) => `<div class="lctl"><div class="lctlh"><span>${label}</span><output><bdi dir="ltr">${shown ?? v}${unit ? ' ' + unit : ''}</bdi></output></div><input type="range" class="lrange" min="${min}" max="${max}" step="${step}" value="${v}" data-k="${k}"></div>`,
  seg:(k, opts, cur) => `<div class="seg">${opts.map(([v, l]) => `<button type="button" data-set="${k}=${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`,
  sel:(k, opts, cur, dis) => `<select class="inp" data-k="${k}" ${dis ? 'disabled' : ''}>${opts.map(([v, l]) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${l}</option>`).join('')}</select>`,
  lab:t => `<label class="fl">${t}</label>`,
  disp:items => `<div class="ldisp">${items.map(([l, v, u, c, live]) => `<div class="${c || ''}"><span>${l}</span><b><bdi dir="ltr"${live ? ` data-l="${live}"` : ''}>${v}</bdi></b>${u ? `<small>${u}</small>` : ''}</div>`).join('')}</div>`,
  btns:arr => `<div class="cta lxb">${arr.filter(Boolean).map(([act, l, cls, dis]) => `<button type="button" class="btn ${cls || 'btn-line'} btn-sm" data-act="${act}" ${dis ? 'disabled' : ''}>${l}</button>`).join('')}</div>`,
  eq:t => `<bdi dir="ltr">${t}</bdi>`,
};
const setK = (st, a, strs = []) => { if (!a.k) return false; st[a.k] = strs.includes(a.k) ? a.v : +a.v; return true; };
const cvFit = cv => { const k = devicePixelRatio || 1, w = Math.round(cv.clientWidth * k), h = Math.round(cv.clientHeight * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.direction = 'ltr'; return {c, W:w, H:h, k}; };
const css = v => getComputedStyle(document.body).getPropertyValue(v).trim();
const live = (root, k, v) => { const e = root.querySelector(`[data-l="${k}"]`); if (e && e.textContent !== v) e.textContent = v; };
// حلقة تحريك تتوقف تلقائيًا عند مغادرة الصفحة
const loop = (root, fn) => { let last = performance.now(); const f = now => { if (!root.isConnected) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt, now); requestAnimationFrame(f); }; requestAnimationFrame(f); };
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const sci = (x, d = 2) => { if (!Number.isFinite(x)) return '—'; if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -2 && e < 4) return x.toFixed(Math.max(0, d + 1 - Math.max(0, e + 1))); return `${(x / 10 ** e).toFixed(d)}×10${String(e).replace('-', '⁻').replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])}`; };
const beaker = (x, y, w, h, fill, lvl = .7, extra = '') => `<path d="M${x} ${y}v${h - 8}a8 8 0 0 0 8 8h${w - 16}a8 8 0 0 0 8-8v-${h - 8}" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${x + 1.5} ${y + h * (1 - lvl)}h${w - 3}v${h * lvl - 9}a6.5 6.5 0 0 1-6.5 6.5h-${w - 16}a6.5 6.5 0 0 1-6.5-6.5z" fill="${fill}" style="transition:fill .6s"/>${extra}`;

/* =====================================================================
   الكيمياء
   ===================================================================== */

/* 9) قياس pH */
exp({id:'ph', subject:'chem', grade:'11', unit:'الأحماض والقواعد', lesson:'الرقم الهيدروجيني pH', title:'قياس الرقم الهيدروجيني للمحاليل', icon:'🧫', minRec:3,
  objectives:['قياس pH لمحاليل أحماض وقواعد قوية وضعيفة بتراكيز مختلفة.', 'المقارنة بين مقياس pH والكاشف العام وورق تباع الشمس.', 'تفسير أثر التخفيف ودرجة التأين في قيمة pH.'],
  concepts:['pH و pOH', '[H⁺] و [OH⁻]', 'الحمض القوي والضعيف', 'درجة التأين α', 'الكواشف'],
  safety:['الأحماض والقواعد المركزة تسبب حروقًا: النظارة والقفازات إلزامية.', 'اغسل قطب مقياس pH بالماء المقطر بين القياسات.', 'لا تتذوق المحاليل ولا تشمها مباشرة.'],
  tools:[['مقياس pH الرقمي', 'يقيس pH لأقرب 0.01 بعد معايرته بمحاليل منظِّمة.'], ['الكاشف العام', 'يتلون حسب pH تقريبيًا من 0 إلى 14.'], ['ورق تباع الشمس', 'أحمر في الوسط الحمضي وأزرق في القاعدي، ولا يحدد القيمة.'], ['الماء المقطر', 'للتخفيف عشر مرات في كل خطوة.']],
  hints:['pH = −log[H⁺]، و pH + pOH = 14 عند 25°C.', 'الحمض القوي يتأين كليًا: [H⁺] = C. الضعيف: [H⁺] ≈ √(Ka·C).', 'التخفيف 10 مرات يرفع pH الحمض القوي بمقدار 1، والضعيف بنحو 0.5 فقط.'],
  questions:[{q:'محلول HCl تركيزه 0.001 M قيمة pH له:', o:['1', '2', '3', '11'], a:2},
    {q:'عند تخفيف حمض الإيثانويك 10 مرات فإن درجة تأينه:', o:['تقل', 'تزداد', 'لا تتغير', 'تصبح صفرًا'], a:1},
    {q:'محلول قيمة pH له 12، تركيز [OH⁻] فيه:', o:['10⁻¹² M', '10⁻² M', '12 M', '10⁻⁷ M'], a:1}],
  init:() => ({sub:'HCl', lc:-1, tool:'meter'}),
  view(st) { const S = LE.PH_SUBST[st.sub], C = 10 ** st.lc, r = LE.solutionPH(st.sub, C), p = r.pH;
    const fill = st.tool === 'universal' ? LE.universalColor(p) : 'rgba(190,220,255,.55)', lit = p < 5 ? '#e03131' : p > 8 ? '#1c7ed6' : '#9c36b5';
    const shown = st.tool === 'meter' ? p.toFixed(2) : st.tool === 'universal' ? '≈ ' + Math.round(p) : p < 7 ? 'حمضي' : p > 7 ? 'قاعدي' : 'متعادل';
    return `<div class="lx2"><div>
      ${U.lab('المحلول')}${U.sel('sub', Object.entries(LE.PH_SUBST).map(([k, v]) => [k, `${v.name} – ${v.formula}${v.K === Infinity ? ' (قوي)' : v.K ? ` (K = ${v.K})` : ''}`]), st.sub)}
      ${U.rng('lc', 'التركيز C', st.lc, -6, 0, 0.1, 'M', sci(C, 2))}
      ${U.lab('أداة القياس')}${U.seg('tool', [['meter', '📟 مقياس pH'], ['universal', '🌈 الكاشف العام'], ['litmus', '📄 تباع الشمس']], st.tool)}
      ${U.btns([['dil', '💧 خفّف ×10'], ['rec', '📝 سجّل القراءة', 'btn-teal']])}
      ${st.tool === 'meter' ? U.disp([['[H⁺]', sci(r.H), 'M'], ['[OH⁻]', sci(r.OH), 'M'], ['pOH', (14 - p).toFixed(2)], ['درجة التأين α', S.kind === 'neutral' ? '—' : (r.alpha * 100).toFixed(S.K === Infinity ? 0 : 2) + '%']]) : '<p class="meta">التراكيز الدقيقة تظهر مع مقياس pH فقط.</p>'}</div>
      <div class="lbench"><svg viewBox="0 0 320 230">${beaker(70, 60, 150, 150, fill, .62)}
        ${st.tool === 'meter' ? `<rect x="196" y="8" width="112" height="64" rx="10" fill="#102a1f"/><text x="252" y="50" fill="#7CFFB2" font-size="26" text-anchor="middle" font-family="monospace">${p.toFixed(2)}</text><text x="252" y="22" fill="#7CFFB2" font-size="9" text-anchor="middle" opacity=".7">pH METER</text><path d="M196 52C170 52 160 60 150 70" stroke="var(--muted)" stroke-width="2" fill="none"/><rect x="141" y="66" width="12" height="110" rx="5" fill="#ced4da" stroke="var(--ink)"/><circle cx="147" cy="178" r="7" fill="#adb5bd" stroke="var(--ink)"/>` : ''}
        ${st.tool === 'litmus' ? `<rect x="230" y="40" width="22" height="120" rx="3" fill="#ffc9c9" stroke="#999"/><rect x="230" y="110" width="22" height="50" fill="${p > 8 ? '#1c7ed6' : '#e03131'}" opacity=".85"/><rect x="262" y="40" width="22" height="120" rx="3" fill="#a5d8ff" stroke="#999"/><rect x="262" y="110" width="22" height="50" fill="${p < 5 ? '#e03131' : '#1c7ed6'}" opacity=".85"/><text x="257" y="178" text-anchor="middle" font-size="10" fill="var(--muted)">أحمر · أزرق</text>` : ''}
        ${st.tool === 'universal' ? `<g>${Array.from({length:15}, (_, i) => `<rect x="${12 + i * 19.5}" y="14" width="19" height="16" fill="${LE.universalColor(i)}"/><text x="${21.5 + i * 19.5}" y="42" font-size="8" text-anchor="middle" fill="var(--muted)">${i}</text>`).join('')}</g>` : ''}
        <text x="145" y="225" text-anchor="middle" font-size="12" fill="var(--muted)">${S.formula} · ${sci(C, 1)} M</text></svg>
        <div class="lread lbig">pH = <b>${shown}</b> ${st.tool === 'litmus' ? `<span class="meta">(الورق ${lit === '#e03131' ? 'أحمر' : lit === '#1c7ed6' ? 'أزرق' : 'بنفسجي'})</span>` : ''}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root, done, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const S = LE.PH_SUBST[st.sub];
    const curve = []; for (let l = -6; l <= 0.001; l += 0.1) curve.push([l, LE.solutionPH(st.sub, 10 ** l).pH]);
    const pts = (rec || []).filter(r => r['المحلول'] === S.formula && r['الأداة'] === 'مقياس pH').map(r => [+r['log C'], +r['pH']]);
    plot(cv, [{pts:curve, color:'#c9a227', w:1.5, dash:true}, {pts, color:'#0f9b8e', dots:true, line:false}, {pts:[[st.lc, LE.solutionPH(st.sub, 10 ** st.lc).pH]], color:'#e03131', dots:true, line:false}], {x:[-6, 0], y:[0, 14], xl:'log C', yl:'pH'}); },
  act(st, a, ctx) {
    setK(st, a, ['sub', 'tool']);
    if (a.act === 'dil') { if (st.lc <= -6) return ctx.warn('وصلت إلى أقل تركيز في المحاكاة (10⁻⁶ M).'); st.lc = Math.round((st.lc - 1) * 10) / 10; }
    if (a.act === 'rec') { const S = LE.PH_SUBST[st.sub], C = 10 ** st.lc, r = LE.solutionPH(st.sub, C), tool = {meter:'مقياس pH', universal:'الكاشف العام', litmus:'تباع الشمس'}[st.tool];
      ctx.record({'المحلول':S.formula, 'C (M)':sci(C, 2), 'log C':st.lc.toFixed(1), 'الأداة':tool, 'pH':st.tool === 'meter' ? r.pH.toFixed(2) : st.tool === 'universal' ? '≈' + Math.round(r.pH) : (r.pH < 7 ? 'حمضي' : r.pH > 7 ? 'قاعدي' : 'متعادل'), 'pOH':st.tool === 'meter' ? (14 - r.pH).toFixed(2) : '—', 'α %':st.tool === 'meter' && S.kind !== 'neutral' ? (r.alpha * 100).toFixed(2) : '—'});
      const same = ctx.rows().filter(x => x['المحلول'] === S.formula && x['الأداة'] === 'مقياس pH');
      if (same.length >= 2) { const [p1, p2] = same.slice(-2), dl = +p2['log C'] - +p1['log C'], dp = +p2.pH - +p1.pH;
        if (Math.abs(dl) >= 0.5) ctx.ok(`تغيّر log C بمقدار ${dl.toFixed(1)} فتغيّر pH بمقدار ${dp.toFixed(2)} ⇒ الميل ≈ ${(dp / dl).toFixed(2)} ${S.K === Infinity ? '(الحمض/القاعدة القوية: ميل ≈ ±1)' : '(الضعيف: ميل ≈ ±0.5)'}.`); }
      else if (st.tool !== 'meter') ctx.ok('استخدم مقياس pH لتحصل على قيمة دقيقة ترسمها في المنحنى.'); }
  },
  explain:st => { const S = LE.PH_SUBST[st.sub], C = 10 ** st.lc, r = LE.solutionPH(st.sub, C);
    if (S.kind === 'neutral') return 'NaCl ملح لحمض قوي وقاعدة قوية فلا تتميأ أيوناته، ويبقى pH = 7 عند 25°C مهما خففناه.';
    return `${S.formula} ${S.K === Infinity ? 'قوي يتأين كليًا' : `ضعيف (K = ${S.K}) يتأين جزئيًا بنسبة ${(r.alpha * 100).toFixed(2)}%`}. عند C = ${sci(C)} M: [${S.kind === 'acid' ? 'H⁺' : 'OH⁻'}] = ${sci(S.kind === 'acid' ? r.H : r.OH)} M ⇒ pH = ${r.pH.toFixed(2)}. المحاكاة تحل توازن الشحنات بدقة، لذلك عند التراكيز الصغيرة جدًا يقترب pH من 7 ولا يتجاوزه (تأين الماء نفسه).`; },
  equations:['pH = −log[H⁺]', 'pOH = −log[OH⁻]', 'pH + pOH = 14', '[H⁺] ≈ √(Ka·C)']});

/* 10) سرعة التفاعل */
const RATE_SPEED = 8;
const rateDraw = (st, root) => { const cv = root.querySelector('[data-plot]'); if (!cv) return; const Vmax = LE.o2Volume(st.C0, 25, st.T, st.cat, 1e9);
  const s = (st.runs || []).map((r, i) => ({pts:r.pts, color:['#adb5bd', '#c9a227', '#9c36b5'][i % 3], w:1.5, dash:true}));
  plot(cv, [...s, {pts:st.curve, color:'#0f9b8e', w:2.5}], {x:[0, 240], y:[0, Math.max(20, Vmax * 1.1, ...(st.runs || []).flatMap(r => r.pts.map(p => p[1] * 1.05)))], xl:'t (s)', yl:'V(O₂) mL'}); };
exp({id:'rate', subject:'chem', grade:'12', unit:'سرعة التفاعل الكيميائي', lesson:'العوامل المؤثرة في سرعة التفاعل', title:'سرعة التفاعل: تفكك فوق أكسيد الهيدروجين', icon:'⏱️', minRec:3,
  objectives:['قياس سرعة التفاعل من حجم الغاز الناتج مع الزمن.', 'دراسة أثر التركيز ودرجة الحرارة والحفاز ومساحة السطح.', 'تفسير النتائج بنظرية التصادم وطاقة التنشيط.'],
  concepts:['سرعة التفاعل', 'نظرية التصادم', 'طاقة التنشيط Ea', 'الحفاز', 'زمن نصف العمر'],
  safety:['H₂O₂ المركز مؤكسد ويهيّج الجلد: النظارة والقفازات.', 'لا تُحكم إغلاق الدورق دون مخرج للغاز.', 'التسخين يكون بحمام مائي وليس بلهب مباشر.'],
  tools:[['الدورق المخروطي', 'فيه 25 mL من H₂O₂.'], ['المحقن الغازي', 'يجمع O₂ ويقيس حجمه حتى 150 mL.'], ['ساعة الإيقاف', 'الزمن في المحاكاة مُسرّع ×8.'], ['الحمام المائي', 'يضبط درجة الحرارة من 10 إلى 60°C.']],
  hints:['غيّر عاملًا واحدًا فقط في كل تجربة وثبّت الباقي.', 'السرعة الابتدائية = ميل منحنى الحجم مع الزمن عند البداية.', 'ارفع الحرارة 10°C وقارن: تتضاعف السرعة تقريبًا.'],
  questions:[{q:'رفع درجة الحرارة 10°C يضاعف السرعة تقريبًا لأن:', o:['طاقة التنشيط تقل', 'عدد التصادمات ذات الطاقة ≥ Ea يزيد كثيرًا', 'كمية الناتج النهائية تزيد', 'قيمة ΔH تتغير'], a:1},
    {q:'مسحوق MnO₂ أسرع أثرًا من قطعه الكبيرة لأن:', o:['كتلته أكبر', 'يغيّر نواتج التفاعل', 'مساحة سطحه المعرضة للتفاعل أكبر', 'يرفع درجة الحرارة'], a:2},
    {q:'مضاعفة تركيز H₂O₂ (تفاعل رتبة أولى) تؤدي إلى:', o:['مضاعفة السرعة الابتدائية وحجم الغاز النهائي', 'مضاعفة ثابت السرعة k', 'نقص زمن نصف العمر للنصف', 'لا تأثير'], a:0}],
  init:() => ({C0:0.2, T:25, cat:'powder', t:0, run:false, curve:[[0, 0]], runs:[]}),
  view(st) { const V = LE.o2Volume(st.C0, 25, st.T, st.cat, st.t), k = LE.rateK(st.T, st.cat), rate = k * (LE.o2Volume(st.C0, 25, st.T, st.cat, 1e9) - V), pl = Math.min(1, V / 150);
    return `<div class="lx2"><div>
      ${U.rng('C0', '[H₂O₂] الابتدائي', st.C0, 0.05, 0.4, 0.05, 'M')}
      ${U.rng('T', 'درجة الحرارة', st.T, 10, 60, 5, '°C')}
      ${U.lab('الحفاز (ثاني أكسيد المنجنيز)')}${U.seg('cat', Object.entries(LE.CATALYSTS).map(([kk, v]) => [kk, v.name]), st.cat)}
      ${U.btns([['go', st.run ? '⏸ إيقاف مؤقت' : st.t > 0 ? '▶ استئناف' : '▶ أضف الحفاز وابدأ', 'btn-teal', st.t >= 240], ['rec', '📝 سجّل النتيجة', 'btn-gold', st.t < 30], ['new', '↺ تشغيل جديد']])}
      ${U.disp([['الزمن', st.t.toFixed(0), 's', '', 't'], ['حجم O₂', V.toFixed(1), 'mL', 'hi', 'v'], ['السرعة الآن', rate.toFixed(2), 'mL/s', '', 'r'], ['k', sci(k, 2), 's⁻¹'], ['t½', st.cat === 'none' ? '> 9 h' : LE.halfLife(st.T, st.cat).toFixed(1), 's']])}</div>
      <div class="lbench"><svg viewBox="0 0 320 210"><path d="M60 70h30v40l38 70a10 10 0 0 1-9 14H22a10 10 0 0 1-9-14l38-70z" transform="translate(10 0)" fill="none" stroke="var(--ink)" stroke-width="2"/>
        <path d="M33 150h94l15 28a10 10 0 0 1-9 14H27a10 10 0 0 1-9-14z" fill="rgba(200,225,255,.6)"/>${st.cat !== 'none' && st.t > 0 ? `<g fill="#343a40">${(st.cat === 'powder' ? [40, 55, 70, 85, 100, 115, 62, 92] : [60, 95]).map((x, i) => `<circle cx="${x + 5}" cy="${186 - (i % 2) * 3}" r="${st.cat === 'powder' ? 2 : 6}"/>`).join('')}</g>` : ''}
        <g class="${st.run && st.cat !== 'none' ? 'lbubbles on' : 'lbubbles'}">${[50, 70, 90, 110, 80, 60].map((x, i) => `<circle cx="${x}" cy="180" r="${2 + i % 3}" style="animation-delay:${i * .25}s"/>`).join('')}</g>
        <path d="M85 70V40h120" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="200" y="28" width="110" height="24" rx="4" fill="rgba(255,255,255,.35)" stroke="var(--ink)" stroke-width="1.5"/>
        <rect x="${202 + pl * 100}" y="30" width="6" height="20" fill="var(--ink)" data-l="pl"/><line x1="${208 + pl * 100}" y1="40" x2="316" y2="40" stroke="var(--ink)" stroke-width="2"/>
        ${[0, 50, 100, 150].map(v => `<text x="${202 + v / 150 * 100}" y="66" font-size="8" fill="var(--muted)" text-anchor="middle">${v}</text>`).join('')}<text x="255" y="80" font-size="9" fill="var(--muted)" text-anchor="middle">المحقن الغازي (mL)</text>
        <text x="80" y="208" font-size="11" text-anchor="middle" fill="var(--muted)">${st.T}°C</text></svg></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let acc = 0;
    loop(root, dt => { if (!st.run) return; const t0 = st.t; st.t = Math.min(240, st.t + dt * RATE_SPEED); acc += dt; if (t0 < 30 && st.t >= 30) ctx.refresh();
      const V = LE.o2Volume(st.C0, 25, st.T, st.cat, st.t), k = LE.rateK(st.T, st.cat), pl = Math.min(1, V / 150);
      live(root, 't', st.t.toFixed(0)); live(root, 'v', V.toFixed(1)); live(root, 'r', (k * (LE.o2Volume(st.C0, 25, st.T, st.cat, 1e9) - V)).toFixed(2));
      const p = root.querySelector('[data-l="pl"]'); if (p) { p.setAttribute('x', 202 + pl * 100); p.nextElementSibling?.setAttribute('x1', 208 + pl * 100); }
      if (acc > 0.25) { acc = 0; const last = st.curve[st.curve.length - 1]; if (st.t - last[0] >= 2) st.curve.push([+st.t.toFixed(1), +V.toFixed(2)]); rateDraw(st, root); }
      if (st.t >= 240) { st.run = false; st.curve.push([240, +V.toFixed(2)]); ctx.ok('انتهى زمن القياس (240 s). سجّل النتيجة ثم غيّر عاملًا واحدًا وأعد التجربة.'); ctx.refresh(); } }); },
  draw:(st, root) => rateDraw(st, root),
  act(st, a, ctx) {
    if (setK(st, a, ['cat'])) { st.t = 0; st.run = false; st.curve = [[0, 0]]; }
    if (a.act === 'go') st.run = !st.run && st.t < 240;
    if (a.act === 'new') { st.t = 0; st.run = false; st.curve = [[0, 0]]; }
    if (a.act === 'rec') { const v30 = LE.o2Volume(st.C0, 25, st.T, st.cat, 30), r0 = LE.initialRate(st.C0, 25, st.T, st.cat), c = LE.CATALYSTS[st.cat];
      ctx.record({'[H₂O₂] (M)':st.C0, 'T (°C)':st.T, 'الحفاز':c.name, 'V(O₂) بعد 30 s (mL)':v30.toFixed(1), 'السرعة الابتدائية (mL/s)':r0.toFixed(3), 't½ (s)':st.cat === 'none' ? '—' : LE.halfLife(st.T, st.cat).toFixed(1)});
      st.runs = [...(st.runs || []), {pts:st.curve.filter((_, i) => i % 2 === 0)}].slice(-3);
      const rows = ctx.rows(); if (rows.length >= 2) { const [p, q] = rows.slice(-2), diff = Object.keys(p).filter(kk => ['[H₂O₂] (M)', 'T (°C)', 'الحفاز'].includes(kk) && String(p[kk]) !== String(q[kk]));
        if (diff.length > 1) ctx.warn('غيّرت أكثر من عامل بين التجربتين؛ لا يمكن معرفة سبب تغير السرعة. غيّر عاملًا واحدًا فقط.');
        else if (diff.length === 1 && +p['السرعة الابتدائية (mL/s)'] > 0) ctx.ok(`بتغيير «${diff[0]}» صارت السرعة الابتدائية ×${(+q['السرعة الابتدائية (mL/s)'] / +p['السرعة الابتدائية (mL/s)']).toFixed(2)} مقارنة بالتجربة السابقة.`); } }
  },
  explain:st => { const c = LE.CATALYSTS[st.cat]; return `التفاعل 2H₂O₂ → 2H₂O + O₂ من الرتبة الأولى: [H₂O₂] = C₀·e^(−kt). ثابت السرعة يُحسب بمعادلة أرينيوس k = A·e^(−Ea/RT) حيث Ea = ${c.Ea / 1000} kJ/mol ${st.cat === 'none' ? 'بدون حفاز، لذلك التفاعل بطيء جدًا عند درجة حرارة الغرفة' : 'مع حفاز MnO₂ الذي يوفر مسارًا بطاقة تنشيط أقل'}. رفع الحرارة يزيد نسبة الجزيئات ذات الطاقة ≥ Ea، والمسحوق يزيد عدد مواقع التصادم على السطح. حجم O₂ النهائي يعتمد على كمية H₂O₂ فقط (n/2 × الحجم المولي).`; },
  equations:['2H₂O₂(aq) → 2H₂O(l) + O₂(g)', 'السرعة = k[H₂O₂]', 'k = A·e^(−Ea/RT)', 't½ = 0.693 ÷ k']});

/* 11) الاتزان الكيميائي ومبدأ لوشاتيليه */
const eqColor = c => Math.min(.95, 0.06 + c * 16);
const eqDots = (n, seed, x0, w, y0, h) => { let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; return Array.from({length:n}, () => [x0 + r() * w, y0 + r() * h]); };
exp({id:'equil', subject:'chem', grade:'12', unit:'الاتزان الكيميائي', lesson:'مبدأ لوشاتيليه', title:'الاتزان الكيميائي ومبدأ لوشاتيليه: N₂O₄ ⇌ 2NO₂', icon:'⚖️', minRec:3,
  objectives:['حساب ثابت الاتزان Kc والحاصل Q.', 'التنبؤ باتجاه إزاحة الاتزان عند تغيير الحجم أو الحرارة أو التركيز.', 'الربط بين لون الخليط وتركيز NO₂.'],
  concepts:['الاتزان الديناميكي', 'ثابت الاتزان Kc', 'حاصل التفاعل Q', 'مبدأ لوشاتيليه', 'التفاعل الماص للحرارة'],
  safety:['NO₂ غاز سام: التجارب الحقيقية تُجرى في أنبوب محكم داخل خزانة غازات.'],
  tools:[['المحقن المحكم', 'يحتوي خليط N₂O₄ (عديم اللون) و NO₂ (بني محمر). غيّر حجمه بالمنزلق.'], ['الحمام الحراري', 'من 0 إلى 100°C.'], ['أزرار الإضافة والسحب', 'تضيف أو تسحب كمية من أحد الغازين.']],
  hints:['قارن Q بـ K: إذا Q < K يتقدم التفاعل للأمام (نحو NO₂).', 'تقليل الحجم يزيد الضغط ⇒ يزاح الاتزان نحو الجهة ذات عدد مولات الغاز الأقل.', 'ΔH موجبة للتفاعل الأمامي ⇒ التسخين يزيد K.'],
  questions:[{q:'عند تقليل حجم الإناء يزاح اتزان N₂O₄ ⇌ 2NO₂ نحو:', o:['NO₂', 'N₂O₄ (مولات غاز أقل)', 'لا يتأثر', 'يتوقف التفاعل'], a:1},
    {q:'التفاعل الأمامي ماص للحرارة، لذلك رفع درجة الحرارة:', o:['يقلل Kc ويفتح اللون', 'لا يغير Kc', 'يزيد Kc ويزيد اللون البني', 'يحول كل NO₂ إلى N₂O₄'], a:2},
    {q:'إذا كان Q > K فإن التفاعل:', o:['يتقدم في الاتجاه الأمامي', 'في حالة اتزان', 'لا يحدث', 'يتقدم في الاتجاه العكسي'], a:3}],
  init() { const r = LE.eqSolve(0.03, 0.5, 25); return {N:0.03, V:500, T:25, nNO2:r.nNO2, nN2O4:r.nN2O4, Q:null, dir:'', hist:[[0, r.cNO2, r.cN2O4]], ev:0}; },
  view(st) { const VL = st.V / 1000, K = LE.eqK(st.T), cN = st.nNO2 / VL, cA = st.nN2O4 / VL, P = (st.nNO2 + st.nN2O4) * 0.082057 * (st.T + 273.15) / VL, len = 40 + st.V / 1000 * 200;
    const dots = eqDots(Math.round(st.nNO2 * 1000), 7, 34, len - 18, 64, 52), pairs = eqDots(Math.round(st.nN2O4 * 1000), 13, 34, len - 26, 66, 48);
    return `<div class="lx2"><div>
      ${U.rng('V', 'حجم المحقن', st.V, 100, 1000, 10, 'mL')}
      ${U.rng('T', 'درجة الحرارة', st.T, 0, 100, 1, '°C')}
      ${U.lab('تغيير التركيز')}<div class="seg"><button type="button" data-act="addNO2">+ NO₂</button><button type="button" data-act="remNO2">− NO₂ (سحب النصف)</button><button type="button" data-act="addN2O4">+ N₂O₄</button></div>
      ${U.btns([['rec', '📝 سجّل حالة الاتزان', 'btn-teal'], ['reset', '↺ إعادة الخليط']])}
      ${U.disp([['Kc', sci(K, 2)], ['[NO₂]', cN.toFixed(4), 'M', 'hi'], ['[N₂O₄]', cA.toFixed(4), 'M'], ['الضغط الكلي', P.toFixed(2), 'atm']])}
      ${st.Q != null ? `<div class="lread">بعد التغيير مباشرة: <bdi dir="ltr">Q = ${sci(st.Q, 2)}</bdi> ${st.Q < K * 0.999 ? '&lt;' : st.Q > K * 1.001 ? '&gt;' : '='} K ⇒ <b>${st.dir}</b></div>` : ''}</div>
      <div class="lbench"><svg viewBox="0 0 320 180"><rect x="30" y="60" width="${len}" height="60" rx="6" fill="rgb(150,60,20)" fill-opacity="${eqColor(cN)}" stroke="var(--ink)" stroke-width="2" style="transition:fill-opacity .9s,width .3s"/>
        <rect x="${30 + len}" y="56" width="8" height="68" fill="var(--ink)"/><rect x="${38 + len}" y="86" width="${280 - len}" height="8" fill="var(--muted)"/><rect x="${310}" y="70" width="6" height="40" rx="2" fill="var(--muted)"/>
        <g>${dots.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#a33a12"/>`).join('')}${pairs.map(([x, y]) => `<g fill="#e9ecef" stroke="#868e96" stroke-width=".8"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3"/><circle cx="${(x + 6).toFixed(1)}" cy="${y.toFixed(1)}" r="3"/></g>`).join('')}</g>
        <text x="30" y="40" font-size="11" fill="var(--muted)">● NO₂ (بني)  ●● N₂O₄ (عديم اللون)</text><text x="30" y="150" font-size="11" fill="var(--muted)">${st.T}°C · ${st.V} mL</text></svg>
        <div class="lread"><bdi dir="ltr">N₂O₄(g) ⇌ 2NO₂(g)   ΔH = +57.2 kJ</bdi><br><bdi dir="ltr">Kc = [NO₂]² ÷ [N₂O₄] = ${cN.toFixed(4)}² ÷ ${cA.toFixed(4)} = ${sci(cN * cN / cA, 2)}</bdi></div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  draw(st, root) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const h = st.hist || [];
    plot(cv, [{pts:h.map(p => [p[0], p[1]]), color:'#a33a12', dots:true}, {pts:h.map(p => [p[0], p[2]]), color:'#3b5bdb', dots:true}], {x:[Math.max(0, (h[h.length - 1]?.[0] || 0) - 12), Math.max(4, (h[h.length - 1]?.[0] || 0) + .5)], xl:'التغييرات →', yl:'[ ] M — بني: NO₂ · أزرق: N₂O₄'}); },
  act(st, a, ctx) {
    const VL0 = st.V / 1000; let nN = st.nNO2, nA = st.nN2O4, changed = false;
    if (a.k === 'V') { st.V = +a.v; changed = true; }
    if (a.k === 'T') { st.T = +a.v; changed = true; }
    if (a.act === 'addNO2') { nN += 0.004; changed = true; }
    if (a.act === 'remNO2') { nN /= 2; changed = true; }
    if (a.act === 'addN2O4') { nA += 0.004; changed = true; }
    if (a.act === 'reset') { Object.assign(st, this.init()); return; }
    if (changed) { const VL = st.V / 1000, K = LE.eqK(st.T); st.N = nA + nN / 2; const Q = LE.eqQ(nN, nA, VL); st.Q = Q;
      st.dir = Q < K * 0.999 ? 'يتجه التفاعل للأمام (يتكوّن NO₂ ويغمق اللون)' : Q > K * 1.001 ? 'يتجه التفاعل للخلف (يتكوّن N₂O₄ ويفتح اللون)' : 'النظام في حالة اتزان';
      st.ev = (st.ev || 0) + 1; st.hist = [...(st.hist || []), [st.ev - 0.4, nN / VL, nA / VL]];
      const r = LE.eqSolve(st.N, VL, st.T); st.nNO2 = r.nNO2; st.nN2O4 = r.nN2O4; st.hist.push([st.ev, r.cNO2, r.cN2O4]); st.hist = st.hist.slice(-40);
      void VL0; }
    if (a.act === 'rec') { const VL = st.V / 1000, K = LE.eqK(st.T), cN = st.nNO2 / VL, cA = st.nN2O4 / VL;
      ctx.record({'T (°C)':st.T, 'V (mL)':st.V, '[NO₂] (M)':cN.toFixed(4), '[N₂O₄] (M)':cA.toFixed(4), 'Kc المحسوب':(cN * cN / cA).toExponential(3), 'Kc عند T':K.toExponential(3), 'آخر Q':st.Q != null ? st.Q.toExponential(2) : '—', 'الاتجاه':st.dir || '—'});
      const rows = ctx.rows(); if (rows.length >= 2) { const [p, q] = rows.slice(-2); if (+p['T (°C)'] === +q['T (°C)'] && Math.abs(+p['Kc المحسوب'] / +q['Kc المحسوب'] - 1) < 0.01) ctx.ok('لاحظ: تغيّرت التراكيز لكن Kc بقي ثابتًا لأن درجة الحرارة لم تتغير.'); else if (+p['T (°C)'] !== +q['T (°C)']) ctx.ok(`تغيّرت الحرارة من ${p['T (°C)']} إلى ${q['T (°C)']}°C فتغيّر Kc – الحرارة وحدها تغيّر قيمة ثابت الاتزان.`); } }
  },
  explain:st => { const K = LE.eqK(st.T); return `عند ${st.T}°C قيمة Kc = ${sci(K, 3)} (محسوبة بمعادلة فانت هوف من Kc(25°C) = 4.6×10⁻³ و ΔH = +57.2 kJ). عند أي تغيير نحسب Q بالتراكيز الجديدة ثم يتحرك النظام حتى يعود Q = K. تقليل الحجم يرفع التراكيز كلها لكن Q يزيد لأن [NO₂] مربع، فيزاح الاتزان نحو N₂O₄. ومع ذلك يبقى اللون أغمق من قبل الضغط لأن [NO₂] النهائي أكبر – وهذا ما نلاحظه عمليًا.`; },
  equations:['Kc = [NO₂]² ÷ [N₂O₄]', 'Q < K ⇒ للأمام · Q > K ⇒ للخلف', 'ln(K₂/K₁) = −(ΔH/R)(1/T₂ − 1/T₁)']});

/* 12 و 13) الكالوريمتري وقانون هس – مصنع مشترك */
const CUPS = {foam:{name:'كأس فلين معزول', Ccal:10, loss:0.002, tau:6}, glass:{name:'كأس زجاجي', Ccal:60, loss:0.012, tau:9}};
const CAL_SPEED = 6, CAL_END = 150;
const calSetup = (st, hess) => { const R = LE.THERMO[st.rx];
  if (hess) { if (st.rx === 'neut') return {n:0.05, m:100, R, note:'50 mL HCl 1.0 M + 50 mL NaOH 1.0 M'}; return {n:2 / 40, m:102, R, note:st.rx === 'naoh_s' ? '2.00 g NaOH + 100 mL ماء' : '2.00 g NaOH + 100 mL HCl 0.5 M'}; }
  if (st.rx === 'neut') return {n:st.conc * st.vol / 1000, m:2 * st.vol, R, note:`${st.vol} mL HCl ${st.conc} M + ${st.vol} mL NaOH ${st.conc} M`};
  return {n:st.mass / R.Ms, m:st.water + st.mass, R, note:`${st.mass.toFixed(2)} g + ${st.water} mL ماء`}; };
const calT = (st, hess, t) => { const s = calSetup(st, hess), c = CUPS[st.cup], dT = LE.calorimeterDT(s.R.dH, s.n, s.m, c.Ccal); return LE.tempAt(t, st.Ti, dT, c.tau, c.loss); };
const calDraw = (st, root, hess) => { const cv = root.querySelector('[data-plot]'); if (!cv) return; const ys = st.curve.map(p => p[1]);
  plot(cv, [{pts:[[0, st.Ti], [CAL_END, st.Ti]], color:'#adb5bd', w:1, dash:true}, {pts:st.curve, color:'#e8590c', w:2.5}], {x:[0, CAL_END], y:[Math.min(st.Ti - 2, ...ys) - 0.5, Math.max(st.Ti + 2, ...ys) + 0.5], xl:'t (s)', yl:'T (°C)'}); };
function calExp(hess) {
  const RX = hess ? ['naoh_s', 'neut', 'naoh_hcl'] : ['neut', 'naoh_s', 'nh4no3', 'cacl2'];
  return {
    init:() => ({rx:RX[0], mass:4.0, water:100, conc:1.0, vol:50, cup:'foam', Ti:22.0, t:0, run:false, curve:[[0, 22]], Tmax:null}),
    view(st) { const s = calSetup(st, hess), T = calT(st, hess, st.t), h = Math.max(0, Math.min(1, (T - 0) / 50));
      return `<div class="lx2"><div>
        ${U.lab(hess ? 'التفاعل (المسارات الثلاثة لقانون هس)' : 'التفاعل')}${U.sel('rx', RX.map(k => [k, (hess ? `(${RX.indexOf(k) + 1}) ` : '') + LE.THERMO[k].name]), st.rx, st.t > 0)}
        <div class="leqline"><bdi dir="ltr">${s.R.eq}</bdi></div>
        ${hess ? `<p class="meta">الكميات ثابتة: ${s.note}</p>` : st.rx === 'neut' ? U.rng('conc', 'تركيز الحمض والقاعدة', st.conc, 0.5, 2, 0.25, 'M') + U.rng('vol', 'حجم كل محلول', st.vol, 25, 100, 5, 'mL') : U.rng('mass', 'كتلة المادة الصلبة', st.mass, 0.5, 10, 0.25, 'g', st.mass.toFixed(2)) + U.rng('water', 'حجم الماء', st.water, 50, 200, 10, 'mL')}
        ${U.lab('المسعر')}${U.seg('cup', Object.entries(CUPS).map(([k, v]) => [k, v.name]), st.cup)}
        ${U.btns([['go', st.run ? '⏸ إيقاف' : st.t > 0 ? '▶ استئناف' : '▶ أضف وحرّك', 'btn-teal', st.t >= CAL_END], ['rec', '📝 سجّل النتيجة', 'btn-gold', st.t < 40], ['new', '↺ إعادة']])}
        ${U.disp([['الزمن', st.t.toFixed(0), 's', '', 't'], ['T الآن', T.toFixed(1), '°C', 'hi', 'T'], ['Tᵢ', st.Ti.toFixed(1), '°C'], ['T القصوى/الدنيا', st.Tmax != null ? st.Tmax.toFixed(1) : '—', '°C', '', 'tm'], ['n', s.n.toFixed(4), 'mol'], ['m المحلول', s.m.toFixed(0), 'g']])}</div>
        <div class="lbench"><svg viewBox="0 0 320 230">${st.cup === 'foam' ? '<path d="M60 70l14 140h112l14-140z" fill="#f8f9fa" stroke="var(--line2)" stroke-width="10" stroke-linejoin="round"/>' : ''}
          ${beaker(70, 70, 120, 140, st.rx === 'cacl2' || st.rx === 'nh4no3' || st.rx === 'naoh_s' ? 'rgba(220,235,255,.7)' : 'rgba(200,225,255,.7)', .65)}
          <rect x="226" y="20" width="16" height="190" rx="8" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><circle cx="234" cy="206" r="11" fill="#e03131"/>
          <rect x="230" y="${196 - h * 170}" width="8" height="${h * 170 + 6}" fill="#e03131" data-l="hg" style="transition:y .2s,height .2s"/>
          ${[0, 10, 20, 30, 40, 50].map(v => `<line x1="242" x2="250" y1="${196 - v / 50 * 170}" y2="${196 - v / 50 * 170}" stroke="var(--ink)"/><text x="254" y="${200 - v / 50 * 170}" font-size="9" fill="var(--muted)">${v}</text>`).join('')}
          <line x1="150" y1="40" x2="150" y2="190" stroke="#868e96" stroke-width="3"/><ellipse cx="150" cy="${st.run ? 186 : 190}" rx="16" ry="4" fill="none" stroke="#868e96" stroke-width="3"/>
          <text x="130" y="225" text-anchor="middle" font-size="11" fill="var(--muted)">${CUPS[st.cup].name}</text></svg>
          <div class="lread lbig">🌡 <b data-l="T2">${T.toFixed(1)}</b> °C</div></div></div>
        <div class="lgraph"><canvas data-plot></canvas></div>`; },
    mount(st, root, ctx) { let acc = 0;
      loop(root, dt => { if (!st.run) return; const t0 = st.t; st.t = Math.min(CAL_END, st.t + dt * CAL_SPEED); acc += dt; if (t0 < 40 && st.t >= 40) ctx.refresh(); const T = calT(st, hess, st.t), up = LE.THERMO[st.rx].dH < 0;
        st.Tmax = st.Tmax == null ? T : up ? Math.max(st.Tmax, T) : Math.min(st.Tmax, T);
        live(root, 't', st.t.toFixed(0)); live(root, 'T', T.toFixed(1)); live(root, 'T2', T.toFixed(1)); live(root, 'tm', st.Tmax.toFixed(1));
        const hg = root.querySelector('[data-l="hg"]'), h = Math.max(0, Math.min(1, T / 50)); if (hg) { hg.setAttribute('y', 196 - h * 170); hg.setAttribute('height', h * 170 + 6); }
        if (acc > 0.25) { acc = 0; if (st.t - st.curve[st.curve.length - 1][0] >= 2) st.curve.push([+st.t.toFixed(1), +T.toFixed(2)]); calDraw(st, root, hess); }
        if (st.t >= CAL_END) { st.run = false; ctx.ok('انتهى القياس. سجّل النتيجة واحسب ΔH.'); ctx.refresh(); } }); },
    draw:(st, root) => calDraw(st, root, hess),
    act(st, a, ctx) {
      if (setK(st, a, ['rx', 'cup'])) { st.t = 0; st.run = false; st.curve = [[0, st.Ti]]; st.Tmax = null; }
      if (a.act === 'go') { st.run = !st.run && st.t < CAL_END; }
      if (a.act === 'new') { st.t = 0; st.run = false; st.Ti = +(21 + Math.random() * 3).toFixed(1); st.curve = [[0, st.Ti]]; st.Tmax = null; }
      if (a.act === 'rec') { st.run = false; const s = calSetup(st, hess), dT = st.Tmax - st.Ti, q = s.m * LE.C_WATER * dT, dH = -q / s.n / 1000;
        ctx.record({'التفاعل':(hess ? `(${RX.indexOf(st.rx) + 1}) ` : '') + s.R.name, 'الكميات':s.note, 'المسعر':CUPS[st.cup].name, 'n (mol)':s.n.toFixed(4), 'm (g)':s.m.toFixed(0), 'Tᵢ (°C)':st.Ti.toFixed(1), 'T النهائية (°C)':st.Tmax.toFixed(1), 'ΔT (°C)':dT.toFixed(2), 'q (J)':q.toFixed(0), 'ΔH المقيس (kJ/mol)':dH.toFixed(1), 'ΔH المرجعي':s.R.dH});
        const err = (dH - s.R.dH) / Math.abs(s.R.dH) * 100;
        Math.abs(err) > 8 ? ctx.warn(`الفرق عن القيمة المرجعية ${err.toFixed(0)}٪. ${st.cup === 'glass' ? 'الكأس الزجاجي يمتص حرارة ويفقدها – جرّب كأس الفلين.' : 'راجع q = m·c·ΔT ثم ΔH = −q ÷ n.'}`) : ctx.ok(`نتيجة جيدة: ΔH = ${dH.toFixed(1)} kJ/mol (المرجعي ${s.R.dH}).`);
        if (hess) { const get = k => { const r = [...ctx.rows()].reverse().find(x => x['التفاعل'].startsWith(`(${RX.indexOf(k) + 1})`)); return r ? +r['ΔH المقيس (kJ/mol)'] : null; };
          const h1 = get('naoh_s'), h2 = get('neut'), h3 = get('naoh_hcl');
          if (h1 != null && h2 != null && h3 != null) ctx.ok(`قانون هس: ΔH₁ + ΔH₂ = ${h1.toFixed(1)} + (${h2.toFixed(1)}) = ${(h1 + h2).toFixed(1)} kJ/mol، و ΔH₃ المقيس = ${h3.toFixed(1)} kJ/mol (الفرق ${Math.abs(h1 + h2 - h3).toFixed(1)}).`);
          else ctx.ok(`أنجزت ${[h1, h2, h3].filter(x => x != null).length} من 3 مسارات. أكمل الباقي لتتحقق من قانون هس.`); } }
    }};
}
exp({id:'calor', subject:'chem', grade:'11', unit:'الكيمياء الحرارية', lesson:'التفاعلات الطاردة والماصة للحرارة', title:'التفاعلات الطاردة والماصة للحرارة (المسعر)', icon:'🌡️', minRec:2,
  objectives:['قياس التغير في درجة الحرارة باستخدام المسعر.', 'حساب كمية الحرارة q وحرارة التفاعل ΔH.', 'التمييز بين التفاعل الطارد والماص للحرارة.'],
  concepts:['المسعر', 'الحرارة النوعية c', 'q = mcΔT', 'ΔH الطارد (−) والماص (+)'],
  safety:['NaOH الصلب كاوٍ ويسخن عند الذوبان: لا تلمسه.', 'حرّك بالمقلب لا بالترمومتر.', 'أضف المادة الصلبة تدريجيًا.'],
  tools:[['المسعر', 'كأس فلين معزول (أدق) أو كأس زجاجي (يفقد حرارة).'], ['الترمومتر', 'يقيس لأقرب 0.1°C.'], ['المقلب', 'يوزع الحرارة بانتظام.'], ['الميزان والمخبار', 'لقياس الكتلة والحجم.']],
  hints:['كتلة المحلول ≈ حجمه بالـ mL (الكثافة ≈ 1 g/mL).', 'q = m × 4.18 × ΔT، ثم ΔH = −q ÷ n (بالـ kJ/mol).', 'إذا انخفضت الحرارة فالتفاعل ماص و ΔH موجبة.'],
  questions:[{q:'ذوبان NH₄NO₃ في الماء تنخفض معه درجة الحرارة، لذلك ΔH:', o:['سالبة (طارد)', 'موجبة (ماص)', 'صفر', 'لا يمكن تحديدها'], a:1},
    {q:'إذا ارتفعت حرارة 100 g ماء بمقدار 5°C فإن q تساوي:', o:['418 J', '2090 J', '20.9 J', '500 J'], a:1},
    {q:'في التفاعل الطارد للحرارة يكون المحتوى الحراري للنواتج:', o:['أكبر من المتفاعلات', 'أقل من المتفاعلات', 'مساويًا لها', 'صفرًا'], a:1}],
  ...calExp(false),
  explain:st => { const s = calSetup(st, false), c = CUPS[st.cup]; return `${s.R.eq}: ΔH = ${s.R.dH} kJ/mol (${s.R.dH < 0 ? 'طارد: تنتقل الحرارة من النظام إلى المحلول فترتفع درجته' : 'ماص: يمتص النظام الحرارة من المحلول فتنخفض درجته'}). المحاكاة تحسب ΔT = −ΔH·n ÷ (m·c + C_المسعر) ثم تضيف فقدًا بطيئًا للحرارة إلى الوسط (قانون نيوتن للتبريد). ${c.name} سعته الحرارية ≈ ${c.Ccal} J/°C، لذلك ${st.cup === 'glass' ? 'تكون القيمة المقيسة أقل من الحقيقية.' : 'يكون الخطأ صغيرًا.'}`; },
  equations:['q = m · c · ΔT', 'ΔH = −q ÷ n', 'c(الماء) = 4.18 J/g·°C']});

exp({id:'hess', subject:'chem', grade:'11', unit:'الكيمياء الحرارية', lesson:'قانون هس', title:'التحقق من قانون هس عمليًا', icon:'🔁', minRec:3,
  objectives:['قياس ΔH لثلاثة تفاعلات مترابطة.', 'التحقق من أن ΔH₃ = ΔH₁ + ΔH₂.', 'تفسير الفرق بين القيم المقيسة والمرجعية.'],
  concepts:['قانون هس', 'دالة الحالة', 'حرارة الذوبان', 'حرارة التعادل'],
  safety:['NaOH كاوٍ و HCl مهيّج: النظارة والقفازات إلزامية.', 'لا تُضف الماء إلى NaOH الصلب دفعة واحدة.'],
  tools:[['المسعر', 'استخدم كأس الفلين للحصول على أدق نتيجة.'], ['الترمومتر', 'يقيس لأقرب 0.1°C.'], ['الميزان', '2.00 g من NaOH لكل تجربة صلبة.']],
  hints:['التفاعل (3) = التفاعل (1) + التفاعل (2) كيميائيًا.', 'في كل تجربة n = 0.0500 mol.', 'استخدم المسعر نفسه في التجارب الثلاث ليكون الخطأ متقاربًا.'],
  questions:[{q:'ينص قانون هس على أن ΔH للتفاعل:', o:['يعتمد على المسار', 'لا يعتمد على المسار بل على الحالتين الابتدائية والنهائية', 'يعتمد على سرعة التفاعل', 'يساوي صفرًا دائمًا'], a:1},
    {q:'إذا كان ΔH₁ = −44.5 و ΔH₂ = −57.1 kJ/mol فإن ΔH₃ =', o:['−12.6 kJ/mol', '−101.6 kJ/mol', '+101.6 kJ/mol', '−57.1 kJ/mol'], a:1},
    {q:'استخدام كأس الفلين بدل الزجاجي يحسّن النتائج لأن:', o:['الفلين يتفاعل مع المحلول', 'يزيد كتلة المحلول', 'الفلين عازل وسعته الحرارية صغيرة', 'يرفع درجة الغليان'], a:2}],
  ...calExp(true),
  explain:() => 'المسار المباشر: NaOH(s) + HCl(aq) (التفاعل 3). المسار غير المباشر: إذابة NaOH(s) أولًا (1) ثم تعادل المحلول مع HCl (2). جمع المعادلتين (1) و (2) يعطي المعادلة (3)، ولأن المحتوى الحراري دالة حالة يكون ΔH₃ = ΔH₁ + ΔH₂ = −44.5 + (−57.1) = −101.6 kJ/mol. الفروق في قياساتك سببها فقد الحرارة والسعة الحرارية للمسعر.',
  equations:['(1) NaOH(s) → NaOH(aq)  ΔH₁', '(2) NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O  ΔH₂', '(3) NaOH(s) + HCl(aq) → NaCl(aq) + H₂O  ΔH₃ = ΔH₁ + ΔH₂']});

/* 14) التحليل الكهربائي وخلية داون */
const ELY_SPEED = 60;
const elyProducts = st => { const C = LE.ELYSIS[st.cell], T = 25, out = {};
  for (const [side, P] of [['cat', C.prodC], ['an', C.prodA]]) out[side] = P.gas ? {gas:true, f:P.f, v:LE.gasVolume(st.I, st.t, P.z, T)} : {gas:false, f:P.f, m:LE.faradayMass(st.I, st.t, P.M, P.z), loss:!!P.loss};
  return out; };
const elyDraw = (st, root, rec) => { const cv = root.querySelector('[data-plot]'); if (!cv) return; const C = LE.ELYSIS[st.cell], solid = !C.prodC.gas;
  const pts = (rec || []).filter(r => r['الخلية'] === C.name).map(r => [+r['Q (C)'], +(solid ? r['كتلة المهبط المكتسبة (g)'] : r['حجم غاز المهبط (mL)'])]).filter(p => p.every(Number.isFinite)), k = labFitO(pts), mx = Math.max(1000, ...pts.map(p => p[0]));
  plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [mx, k * mx]], color:'#c9a227', w:1.5, dash:true}] : [])], {x:[0, mx * 1.05], y:[0, Math.max(solid ? 0.5 : 50, ...pts.map(p => p[1] * 1.15))], xl:'Q (C)', yl:solid ? `m(${C.prodC.f}) g` : `V(${C.prodC.f}) mL`}); };
exp({id:'elys', subject:'chem', grade:'12', unit:'الكيمياء الكهربائية', lesson:'التحليل الكهربائي وقوانين فاراداي', title:'التحليل الكهربائي وخلية داون (قوانين فاراداي)', icon:'🔋', minRec:3,
  objectives:['التمييز بين التفاعلات عند المصعد والمهبط.', 'حساب كتلة المادة أو حجم الغاز الناتج بقانون فاراداي.', 'تفسير تحضير الصوديوم صناعيًا بخلية داون.'],
  concepts:['المهبط (اختزال)', 'المصعد (أكسدة)', 'كمية الكهرباء Q = I·t', 'ثابت فاراداي F', 'خلية داون'],
  safety:['غاز الكلور سام: تجمعه يكون في خزانة غازات.', 'خلية داون صناعية عند 600°C ولا تُجرى في المدرسة.', 'افصل مصدر التيار قبل لمس الأقطاب.'],
  tools:[['مصدر تيار مستمر وأميتر', 'يضبط التيار من 0.2 إلى 5 A.'], ['ساعة الإيقاف', 'الزمن مُسرّع: كل ثانية حقيقية = دقيقة.'], ['ميزان حساس', 'يزن المهبط لأقرب 0.01 g.'], ['أنابيب جمع الغاز', 'تقيس حجم الغاز عند 25°C و 1 atm.']],
  hints:['Q = I × t (بالثواني) ثم n(e⁻) = Q ÷ 96485.', 'Cu²⁺ يحتاج 2 مول إلكترونات لكل مول نحاس، و Na⁺ يحتاج 1.', 'ارسم الكتلة مقابل Q: الميل = M ÷ (n·F).'],
  questions:[{q:'في التحليل الكهربائي يحدث الاختزال عند:', o:['المصعد (الموجب)', 'المهبط (السالب)', 'كلا القطبين', 'القنطرة الملحية'], a:1},
    {q:'لا يُحضّر الصوديوم بتحليل محلول NaCl المائي لأن:', o:['الماء يُختزل عند المهبط بدلًا من Na⁺ فينطلق H₂', 'Cl⁻ لا يتأكسد', 'المحلول لا يوصل الكهرباء', 'الصوديوم لا يتكون أبدًا'], a:0},
    {q:'كتلة النحاس المترسبة بتيار 2 A لمدة 965 s تقريبًا (Cu = 63.5):', o:['0.32 g', '0.64 g', '1.27 g', '0.16 g'], a:1},
    {q:'تُضاف CaCl₂ في خلية داون من أجل:', o:['زيادة كتلة الصوديوم', 'منع تكون الكلور', 'خفض درجة انصهار NaCl لتوفير الطاقة', 'جعل الخلية مائية'], a:2}],
  init:() => ({cell:'cu_plate', I:1.0, tm:20, t:0, run:false, m0:20}),
  view(st) { const C = LE.ELYSIS[st.cell], P = elyProducts(st), Q = st.I * st.t, ne = Q / LE.F, molten = st.cell === 'downs', bal = st.m0 + (P.cat.gas ? 0 : P.cat.m);
    const pr = x => x.gas ? `${x.v.toFixed(1)} mL ${x.f}` : `${x.loss ? '−' : '+'}${x.m.toFixed(3)} g ${x.f}`, thick = P.cat.gas ? 0 : Math.min(6, P.cat.m * 2);
    return `<div class="lx2"><div>
      ${U.lab('الخلية')}${U.sel('cell', Object.entries(LE.ELYSIS).map(([k, v]) => [k, v.name]), st.cell, st.run)}
      ${U.rng('I', 'شدة التيار', st.I, 0.2, 5, 0.1, 'A', st.I.toFixed(1))}
      ${U.rng('tm', 'زمن التحليل', st.tm, 1, 60, 1, 'min')}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : st.t > 0 && st.t < st.tm * 60 ? '▶ استئناف' : '⚡ شغّل التيار', 'btn-teal', st.t >= st.tm * 60], ['rec', '📝 سجّل النتيجة', 'btn-gold', st.t === 0 || st.run], ['new', '↺ أقطاب جديدة']])}
      ${U.disp([['الزمن', mmss(st.t), '', '', 't'], ['Q = I·t', Q.toFixed(0), 'C', '', 'q'], ['n(e⁻)', ne.toFixed(5), 'mol', '', 'ne'], ['المهبط (−)', pr(P.cat), '', 'hi', 'pc'], ['المصعد (+)', pr(P.an), '', '', 'pa'], ...(P.cat.gas ? [] : [['قراءة الميزان', bal.toFixed(2), 'g', '', 'bal']])])}
      <div class="leqline">المهبط: <bdi dir="ltr">${C.cat}</bdi><br>المصعد: <bdi dir="ltr">${C.an}</bdi></div></div>
      <div class="lbench"><svg viewBox="0 0 320 230">
        <rect x="120" y="6" width="80" height="26" rx="5" fill="#212529"/><text x="160" y="24" text-anchor="middle" fill="#ffd43b" font-family="monospace" font-size="13">${st.I.toFixed(1)} A</text>
        <path d="M120 19H90V70M200 19h30v51" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="78" y="44" font-size="14" fill="#1c7ed6" font-weight="700">−</text><text x="236" y="44" font-size="14" fill="#e03131" font-weight="700">+</text>
        ${molten ? `<path d="M40 80h240v120a14 14 0 0 1-14 14H54a14 14 0 0 1-14-14z" fill="#495057"/><rect x="48" y="96" width="224" height="110" rx="8" fill="${C.col}"/><rect x="48" y="96" width="224" height="110" rx="8" fill="url(#lheat)" opacity=".5"/><text x="160" y="226" text-anchor="middle" font-size="10" fill="var(--muted)">NaCl + CaCl₂ مصهور · 600°C</text>`
        : beaker(40, 70, 240, 140, C.col, .8)}
        <defs><linearGradient id="lheat" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6b00"/><stop offset="1" stop-color="#ffd8a8" stop-opacity="0"/></linearGradient></defs>
        <rect x="${84 - thick / 2}" y="70" width="${12 + thick}" height="120" rx="2" fill="${st.cell === 'cu_plate' ? '#c97b4a' : molten ? '#adb5bd' : '#343a40'}" stroke="${P.cat.gas ? 'none' : '#b5651d'}" stroke-width="${thick ? 2 : 0}"/>
        <rect x="${224 + (P.an.loss ? Math.min(4, P.an.m * 1.5) : 0) / 2}" y="70" width="${12 - (P.an.loss ? Math.min(4, P.an.m * 1.5) : 0)}" height="120" rx="2" fill="${st.cell === 'cu_plate' ? '#c97b4a' : '#343a40'}"/>
        ${molten && st.t > 0 ? `<ellipse cx="90" cy="100" rx="${Math.min(30, 6 + P.cat.m * 4)}" ry="4" fill="#e9ecef" stroke="#adb5bd"/><text x="90" y="92" text-anchor="middle" font-size="9" fill="var(--ink)">Na(l)</text>` : ''}
        <g class="${st.run && P.cat.gas ? 'lbubbles on' : 'lbubbles'}">${[0, 1, 2, 3].map(i => `<circle cx="${88 + (i % 2) * 6}" cy="180" r="2.5" style="animation-delay:${i * .3}s"/>`).join('')}</g>
        <g class="${st.run && P.an.gas ? 'lbubbles on' : 'lbubbles'}" ${P.an.f === 'Cl₂' ? 'style="fill:#b2f2bb"' : ''}>${[0, 1, 2, 3].map(i => `<circle cx="${228 + (i % 2) * 6}" cy="180" r="2.5" style="animation-delay:${i * .3 + .15}s"/>`).join('')}</g>
        <text x="90" y="64" text-anchor="middle" font-size="10" fill="var(--muted)">مهبط</text><text x="230" y="64" text-anchor="middle" font-size="10" fill="var(--muted)">مصعد</text></svg></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let acc = 0;
    loop(root, dt => { if (!st.run) return; st.t = Math.min(st.tm * 60, st.t + dt * ELY_SPEED); acc += dt;
      if (acc > 0.2) { acc = 0; const P = elyProducts(st), Q = st.I * st.t, pr = x => x.gas ? `${x.v.toFixed(1)} mL ${x.f}` : `${x.loss ? '−' : '+'}${x.m.toFixed(3)} g ${x.f}`;
        live(root, 't', mmss(st.t)); live(root, 'q', Q.toFixed(0)); live(root, 'ne', (Q / LE.F).toFixed(5)); live(root, 'pc', pr(P.cat)); live(root, 'pa', pr(P.an)); if (!P.cat.gas) live(root, 'bal', (st.m0 + P.cat.m).toFixed(2)); }
      if (st.t >= st.tm * 60) { st.run = false; ctx.ok('انتهى زمن التحليل. افصل التيار وسجّل النتائج.'); ctx.refresh(); } }); },
  draw:(st, root, d, rec) => elyDraw(st, root, rec),
  act(st, a, ctx) {
    if (setK(st, a, ['cell'])) { if (a.k === 'cell') { st.t = 0; st.run = false; } if (a.k === 'tm' && st.t > st.tm * 60) st.t = st.tm * 60; }
    if (a.act === 'go') { if (st.t >= st.tm * 60) return; st.run = !st.run; }
    if (a.act === 'new') { st.t = 0; st.run = false; }
    if (a.act === 'rec') { const C = LE.ELYSIS[st.cell], P = elyProducts(st), Q = st.I * st.t, balM = P.cat.gas ? null : Math.round(P.cat.m * 100) / 100;
      const Fexp = P.cat.gas ? Q / (C.prodC.z * P.cat.v / LE.molarGasVolume(25)) : balM > 0 ? Q * C.prodC.M / (C.prodC.z * balM) : NaN;
      ctx.record({'الخلية':C.name, 'I (A)':st.I.toFixed(1), 't (s)':st.t.toFixed(0), 'Q (C)':Q.toFixed(0), 'n(e⁻) (mol)':(Q / LE.F).toFixed(5), 'كتلة المهبط المكتسبة (g)':P.cat.gas ? '—' : balM.toFixed(2), 'حجم غاز المهبط (mL)':P.cat.gas ? P.cat.v.toFixed(1) : '—', 'ناتج المصعد':P.an.gas ? `${P.an.v.toFixed(1)} mL ${P.an.f}` : `−${P.an.m.toFixed(2)} g ${P.an.f}`, 'F المحسوب (C/mol)':Number.isFinite(Fexp) ? Fexp.toFixed(0) : '—'});
      if (!P.cat.gas && balM < 0.1) ctx.warn('الكتلة المترسبة صغيرة جدًا بالنسبة لدقة الميزان (0.01 g) فيكبر الخطأ. زد التيار أو الزمن.');
      else if (Number.isFinite(Fexp)) ctx.ok(`F المحسوب = ${Fexp.toFixed(0)} C/mol (المقبول 96485). الفرق ${(Math.abs(Fexp - LE.F) / LE.F * 100).toFixed(1)}٪ سببه دقة القياس.`);
      st.t = 0; }
  },
  explain:st => { const C = LE.ELYSIS[st.cell]; const base = `المهبط متصل بالقطب السالب فيحدث عنده الاختزال (${C.cat})، والمصعد بالموجب فتحدث عنده الأكسدة (${C.an}). كمية المادة تتناسب طرديًا مع كمية الكهرباء Q = I·t (قانون فاراداي الأول) وعكسيًا مع عدد الإلكترونات اللازمة لكل مول.`;
    return st.cell === 'downs' ? base + ' في خلية داون يُحلل NaCl المصهور (لا يوجد ماء) فيُختزل Na⁺ إلى صوديوم سائل يطفو ويُجمع، ويُضاف CaCl₂ لخفض درجة الانصهار من 801°C إلى نحو 600°C، ويفصل حاجز من الحديد بين الصوديوم والكلور لمنع تفاعلهما.'
      : st.cell === 'nacl_aq' ? base + ' في المحلول المائي يُختزل الماء (أسهل من Na⁺) فينطلق H₂ ويتكون OH⁻، لذلك لا نحصل على الصوديوم.' : st.cell === 'cu_plate' ? base + ' مع أقطاب النحاس يذوب المصعد بقدر ما يترسب على المهبط، فيبقى تركيز Cu²⁺ ثابتًا – وهذا أساس الطلاء والتنقية الكهربائية.' : base; },
  equations:['Q = I × t', 'n(e⁻) = Q ÷ F  (F = 96485 C/mol)', 'm = (Q × M) ÷ (n × F)']});

/* 15) الخواص الجامعة: الغليان والتجمد وضغط البخار */
const colCurve = (st, t) => { const r = LE.colligative(st.sol, st.mass, st.water);
  if (st.mode === 'boil') { const Tb = r.Tb, t1 = (Tb - 25) / 1.2; return t < t1 ? 25 + 1.2 * t : Tb + Math.min(0.05 * (t - t1) * r.dTb / Math.max(r.dTb, .01) * 0.3, 0.3 * r.dTb); }
  const Tf = r.Tf, t1 = (20 - Tf) / 0.8, sc = 1.6; if (t < t1) return 20 - 0.8 * t; if (t < t1 + 2) return Tf - sc * (t - t1) / 2; if (t < t1 + 5) return Tf - sc + sc * (t - t1 - 2) / 3; return Tf - Math.min(0.04 * (t - t1 - 5), 0.4 * r.dTf + 0.1); };
const COL_END = st => st.mode === 'boil' ? (LE.colligative(st.sol, st.mass, st.water).Tb - 25) / 1.2 + 40 : (20 - LE.colligative(st.sol, st.mass, st.water).Tf) / 0.8 + 40;
exp({id:'colli', subject:'chem', grade:'12', unit:'المحاليل', lesson:'الخواص الجامعة للمحاليل', title:'الخواص الجامعة: الارتفاع في درجة الغليان والانخفاض في درجة التجمد', icon:'❄️', minRec:3,
  objectives:['حساب المولالية m للمحلول.', 'قياس الارتفاع في درجة الغليان والانخفاض في درجة التجمد.', 'تفسير أثر عدد الجسيمات (عامل فانت هوف i) وانخفاض ضغط البخار.'],
  concepts:['المولالية', 'عامل فانت هوف i', 'ΔTb = i·Kb·m', 'ΔTf = i·Kf·m', 'قانون راؤول'],
  safety:['التسخين بحمام مائي أو لهب هادئ مع حجر غليان.', 'خليط الثلج والملح قد يصل إلى −20°C: لا تلمسه طويلًا.'],
  tools:[['أنبوب الاختبار والترمومتر الدقيق', 'يقيس لأقرب 0.01°C.'], ['الحمام المائي / خليط التبريد', 'للتسخين حتى الغليان أو التبريد حتى التجمد.'], ['الميزان', 'لوزن المذاب والماء (المولالية تعتمد على كتلة المذيب).']],
  hints:['m = عدد مولات المذاب ÷ كتلة الماء بالكيلوجرام.', 'NaCl يعطي جسيمين (i = 2) و CaCl₂ ثلاثة (i = 3).', 'درجة التجمد تُقرأ من الجزء المستوي بعد التبريد الفائق.'],
  questions:[{q:'أي المحاليل التالية (كلها 0.1 m) له أعلى درجة غليان؟', o:['الجلوكوز', 'اليوريا', 'NaCl', 'CaCl₂'], a:3},
    {q:'الخواص الجامعة تعتمد على:', o:['نوع المذاب فقط', 'عدد جسيمات المذاب لا نوعها', 'لون المحلول', 'حجم الإناء'], a:1},
    {q:'يُرش الملح على الطرق المتجمدة لأنه:', o:['يرفع درجة التجمد', 'يزيد ضغط البخار', 'يخفض درجة تجمد الماء', 'يتفاعل مع الجليد كيميائيًا'], a:2}],
  init:() => ({sol:'NaCl', mass:5.84, water:100, mode:'boil', t:0, run:false, curve:[]}),
  view(st) { const S = LE.COLL_SOLUTES[st.sol], r = LE.colligative(st.sol, st.mass, st.water), T = colCurve(st, st.t), end = COL_END(st);
    return `<div class="lx2"><div>
      ${U.lab('المذاب')}${U.sel('sol', Object.entries(LE.COLL_SOLUTES).map(([k, v]) => [k, `${v.name} ${v.formula} (i = ${v.i})`]), st.sol, st.run)}
      ${U.rng('mass', 'كتلة المذاب', st.mass, 0, 30, 0.1, 'g', st.mass.toFixed(2))}
      ${U.rng('water', 'كتلة الماء', st.water, 50, 500, 10, 'g')}
      ${U.lab('التجربة')}${U.seg('mode', [['boil', '🔥 درجة الغليان'], ['freeze', '🧊 درجة التجمد']], st.mode)}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : st.t > 0 ? '▶ استئناف' : st.mode === 'boil' ? '🔥 ابدأ التسخين' : '🧊 ابدأ التبريد', 'btn-teal', st.t >= end], ['rec', '📝 سجّل النتيجة', 'btn-gold', st.t < end - 25], ['new', '↺ إعادة']])}
      ${U.disp([['m (مولالية)', r.m.toFixed(3), 'mol/kg'], ['T الآن', T.toFixed(2), '°C', 'hi', 'T'], ['ضغط بخار الماء (25°C)', r.P.toFixed(2), 'mmHg'], ['الانخفاض في ضغط البخار', r.dP.toFixed(3), 'mmHg']])}</div>
      <div class="lbench"><svg viewBox="0 0 320 220"><rect x="20" y="150" width="280" height="60" rx="10" fill="${st.mode === 'boil' ? 'rgba(255,146,43,.25)' : 'rgba(165,216,255,.5)'}"/>
        ${st.mode === 'boil' ? `<path d="M140 210c-10-16 6-22 0-40 14 12 20 24 10 40z" fill="#ff922b" opacity="${st.run ? .9 : .25}"/>` : `<g fill="#e7f5ff" stroke="#a5d8ff">${[40, 80, 220, 260].map(x => `<rect x="${x}" y="165" width="22" height="18" rx="4"/>`).join('')}</g>`}
        <rect x="120" y="40" width="40" height="150" rx="18" fill="rgba(220,235,255,.6)" stroke="var(--ink)" stroke-width="2"/><rect x="122" y="110" width="36" height="78" rx="16" fill="${st.mode === 'freeze' && st.t > end - 40 ? '#e7f5ff' : 'rgba(170,210,255,.7)'}"/>
        <g class="${st.run && st.mode === 'boil' && T >= r.Tb - .01 ? 'lbubbles on' : 'lbubbles'}">${[130, 140, 150].map((x, i) => `<circle cx="${x}" cy="180" r="2.5" style="animation-delay:${i * .3}s"/>`).join('')}</g>
        <rect x="138" y="10" width="6" height="150" rx="3" fill="#fff" stroke="var(--ink)"/><rect x="186" y="16" width="120" height="44" rx="8" fill="#102a1f"/><text x="246" y="46" fill="#7CFFB2" font-size="20" text-anchor="middle" font-family="monospace" data-l="T2">${T.toFixed(2)}</text></svg>
        <div class="lread"><bdi dir="ltr">ΔTb = i·Kb·m = ${S.i} × 0.512 × ${r.m.toFixed(3)} = ${r.dTb.toFixed(3)} °C</bdi><br><bdi dir="ltr">ΔTf = i·Kf·m = ${S.i} × 1.86 × ${r.m.toFixed(3)} = ${r.dTf.toFixed(3)} °C</bdi><br><span class="meta">احسب أولًا ثم تحقق بالقياس.</span></div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let acc = 0;
    loop(root, dt => { if (!st.run) return; const end = COL_END(st), t0 = st.t; st.t = Math.min(end, st.t + dt * 6); if (t0 < end - 25 && st.t >= end - 25) ctx.refresh(); acc += dt; const T = colCurve(st, st.t);
      live(root, 'T', T.toFixed(2)); live(root, 'T2', T.toFixed(2));
      if (acc > 0.2) { acc = 0; if (!st.curve.length || st.t - st.curve[st.curve.length - 1][0] >= 1.5) st.curve.push([+st.t.toFixed(1), +T.toFixed(3)]); this.draw(st, root); }
      if (st.t >= end) { st.run = false; ctx.ok('انتهى القياس: اقرأ درجة الجزء المستوي من المنحنى ثم سجّل.'); ctx.refresh(); } }); },
  draw(st, root) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const ref = st.mode === 'boil' ? 100 : 0, end = COL_END(st), ys = st.curve.map(p => p[1]);
    plot(cv, [{pts:[[0, ref], [end, ref]], color:'#adb5bd', w:1, dash:true}, {pts:st.curve, color:st.mode === 'boil' ? '#e8590c' : '#1c7ed6', w:2.5}], {x:[0, end], y:st.mode === 'boil' ? [20, Math.max(103, ...ys) + .5] : [Math.min(-3, ...ys) - .5, 21], xl:'t (s)', yl:'T (°C) — المتقطع: الماء النقي'}); },
  act(st, a, ctx) {
    if (setK(st, a, ['sol', 'mode'])) { st.t = 0; st.run = false; st.curve = []; }
    if (a.act === 'go') { if (st.t >= COL_END(st)) return; st.run = !st.run; }
    if (a.act === 'new') { st.t = 0; st.run = false; st.curve = []; }
    if (a.act === 'rec') { st.run = false; const S = LE.COLL_SOLUTES[st.sol], r = LE.colligative(st.sol, st.mass, st.water), Tm = st.mode === 'boil' ? r.Tb : r.Tf, dT = Math.abs(Tm - (st.mode === 'boil' ? 100 : 0));
      ctx.record({'التجربة':st.mode === 'boil' ? 'غليان' : 'تجمد', 'المذاب':S.formula, 'i':S.i, 'كتلة المذاب (g)':st.mass.toFixed(2), 'كتلة الماء (g)':st.water, 'm (mol/kg)':r.m.toFixed(3), 'T المقيسة (°C)':Tm.toFixed(2), 'ΔT المقيس (°C)':dT.toFixed(3), 'i·K·m (°C)':(st.mode === 'boil' ? r.dTb : r.dTf).toFixed(3)});
      const rows = ctx.rows().filter(x => x['التجربة'] === (st.mode === 'boil' ? 'غليان' : 'تجمد')); if (rows.length >= 2) { const [p, q] = rows.slice(-2); if (+p['m (mol/kg)'] > 0 && +q['m (mol/kg)'] > 0) ctx.ok(`نسبة ΔT بين آخر قياسين = ${(+q['ΔT المقيس (°C)'] / +p['ΔT المقيس (°C)']).toFixed(2)}، ونسبة (i·m) = ${(q.i * q['m (mol/kg)'] / (p.i * p['m (mol/kg)'])).toFixed(2)} ⇒ ΔT يتناسب مع عدد الجسيمات.`); } }
  },
  explain:st => { const S = LE.COLL_SOLUTES[st.sol], r = LE.colligative(st.sol, st.mass, st.water); return `${st.mass.toFixed(2)} g من ${S.formula} = ${r.n.toFixed(4)} mol في ${st.water} g ماء ⇒ m = ${r.m.toFixed(3)} mol/kg. جسيمات المذاب تقلل جزيئات الماء على السطح فينخفض ضغط البخار (قانون راؤول: من 23.76 إلى ${r.P.toFixed(2)} mmHg)، فيحتاج المحلول حرارة أعلى ليغلي (+${r.dTb.toFixed(3)}°C) ويتجمد عند حرارة أقل (−${r.dTf.toFixed(3)}°C). النموذج يفترض محلولًا مثاليًا وتفككًا تامًا للأملاح؛ عمليًا يكون i الحقيقي أقل قليلًا.`; },
  equations:['m = n(المذاب) ÷ kg(المذيب)', 'ΔTb = i · Kb · m   (Kb = 0.512)', 'ΔTf = i · Kf · m   (Kf = 1.86)', 'P = χ(المذيب) · P°']});

/* 16) الأشكال الفراغية والتهجين (نماذج ثلاثية الأبعاد) */
const SHAPES = [...new Set(Object.values(LE.MOLECULES).map(m => m.shape))], HYBS = ['sp', 'sp²', 'sp³', 'sp³d', 'sp³d²'];
const molRender = (cv, st, ink) => { const M = LE.MOLECULES[st.mol]; if (!M) return; const {c, W, H, k} = cvFit(cv), sc = Math.min(W, H) * 0.36, cx = W / 2, cy = H / 2;
  const R = v => LE.rot(LE.rot(v, 'x', st.ax), 'y', st.ay), P = v => { const p = 1 / (1 - v[2] * 0.18); return [cx + v[0] * sc * p, cy - v[1] * sc * p, v[2]]; };
  const [colC, rC] = LE.ATOM_STYLE[M.center], [colL, rL] = LE.ATOM_STYLE[M.lig], items = [];
  M.bonds.forEach((b, i) => { const v = R(b); items.push({z:v[2] / 2, f:() => { const a = P([0, 0, 0]), e = P(v); c.strokeStyle = '#868e96'; c.lineCap = 'round';
    if (M.order === 2) { const nx = -(e[1] - a[1]), ny = e[0] - a[0], L = Math.hypot(nx, ny) || 1; c.lineWidth = 4 * k; [-1, 1].forEach(s => { c.beginPath(); c.moveTo(a[0] + s * nx / L * 4 * k, a[1] + s * ny / L * 4 * k); c.lineTo(e[0] + s * nx / L * 4 * k, e[1] + s * ny / L * 4 * k); c.stroke(); }); }
    else { c.lineWidth = 7 * k; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke(); } }});
    items.push({z:v[2], f:() => { const p = P(v), r = rL * sc * 0.55 / (1 - v[2] * 0.18), g = c.createRadialGradient(p[0] - r * .35, p[1] - r * .35, r * .1, p[0], p[1], r); g.addColorStop(0, '#fff'); g.addColorStop(.35, colL); g.addColorStop(1, '#00000088');
      c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill(); c.fillStyle = colL === '#f1f3f5' ? '#333' : '#fff'; c.font = `700 ${11 * k}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(M.lig, p[0], p[1] + 4 * k); }}); });
  if (st.lp) M.lp.forEach(l => { const v = R(l); items.push({z:v[2] * 0.8, f:() => { const e = P(v.map(x => x * 0.75)), a = P([0, 0, 0]); c.save(); c.translate((a[0] + e[0]) / 2, (a[1] + e[1]) / 2); c.rotate(Math.atan2(e[1] - a[1], e[0] - a[0]));
    c.fillStyle = 'rgba(156,54,181,.28)'; c.strokeStyle = 'rgba(156,54,181,.6)'; c.lineWidth = k; c.beginPath(); c.ellipse(0, 0, sc * .42, sc * .2, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#9c36b5'; [-4, 4].forEach(d => { c.beginPath(); c.arc(sc * .15, d * k, 2.5 * k, 0, 7); c.fill(); }); c.restore(); }}); });
  items.push({z:0, f:() => { const r = rC * sc * 0.6, g = c.createRadialGradient(cx - r * .35, cy - r * .35, r * .1, cx, cy, r); g.addColorStop(0, '#fff'); g.addColorStop(.35, colC); g.addColorStop(1, '#00000088'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.font = `700 ${12 * k}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(M.center, cx, cy + 4 * k); }});
  items.sort((a, b) => a.z - b.z).forEach(o => o.f());
  if (st.checked) { const a = P(R(M.bonds[0]).map(x => x * .45)), b = P(R(M.bonds[1]).map(x => x * .45)); c.strokeStyle = '#e8590c'; c.lineWidth = 2 * k; c.setLineDash([4 * k, 3 * k]); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(cx, cy, b[0], b[1]); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#e8590c'; c.font = `700 ${12 * k}px Cairo, sans-serif`; c.fillText(LE.angleBetween(M.bonds[0], M.bonds[1]).toFixed(1) + '°', (a[0] + b[0]) / 2 + 12 * k, (a[1] + b[1]) / 2); }
  c.fillStyle = ink; c.font = `${11 * k}px Cairo, sans-serif`; c.textAlign = 'left'; c.fillText('↻ اسحب للتدوير', 10 * k, H - 10 * k); };
exp({id:'vsepr', subject:'chem', grade:'11', unit:'الروابط الكيميائية', lesson:'نظرية VSEPR والتهجين', title:'الأشكال الفراغية للجزيئات والتهجين (نماذج ثلاثية الأبعاد)', icon:'🧬', minRec:4,
  objectives:['تحديد عدد مجالات الإلكترونات حول الذرة المركزية.', 'التنبؤ بالشكل الفراغي وزاوية الرابطة بنظرية VSEPR.', 'تحديد نوع التهجين وقطبية الجزيء.'],
  concepts:['أزواج الإلكترونات الرابطة وغير الرابطة', 'نظرية تنافر أزواج الإلكترونات', 'التهجين sp, sp², sp³, sp³d, sp³d²', 'القطبية'],
  safety:['تجربة نمذجة آمنة – لا مواد كيميائية.'],
  tools:[['النموذج ثلاثي الأبعاد', 'اسحب الجزيء بإصبعك أو بالفأرة لتدويره في كل الاتجاهات.'], ['إظهار الأزواج الحرة', 'تظهر بلون بنفسجي حول الذرة المركزية.'], ['أداة قياس الزاوية', 'تظهر بعد التحقق من إجابتك.']],
  hints:['اجمع: عدد الذرات المرتبطة + عدد الأزواج الحرة = عدد المجالات.', '2 مجال ⇒ sp، 3 ⇒ sp²، 4 ⇒ sp³، 5 ⇒ sp³d، 6 ⇒ sp³d².', 'الأزواج الحرة تتنافر أكثر من الرابطة فتضيّق الزوايا (107° في NH₃، 104.5° في H₂O).'],
  questions:[{q:'تهجين ذرة الكربون في CH₄:', o:['sp', 'sp²', 'sp³', 'sp³d'], a:2},
    {q:'زاوية H–O–H في الماء أقل من 109.5° بسبب:', o:['صغر ذرة الهيدروجين', 'تنافر زوجي الإلكترونات غير الرابطة الأكبر', 'وجود رابطة ثنائية', 'التهجين sp²'], a:1},
    {q:'جزيء BF₃:', o:['قطبي لأن روابطه قطبية', 'قطبي لوجود زوج حر', 'غير قطبي لأن شكله متماثل فتلغي العزوم بعضها', 'لا يمكن تحديد قطبيته'], a:2}],
  init:() => ({mol:'CH4', lp:true, auto:true, ax:0.45, ay:0.6, gShape:'', gHyb:'', checked:false}),
  view(st) { const M = LE.MOLECULES[st.mol];
    return `<div class="lx2"><div>
      ${U.lab('الجزيء')}${U.seg('mol', Object.entries(LE.MOLECULES).map(([k, v]) => [k, v.f]), st.mol)}
      ${U.lab('العرض')}<div class="seg"><button type="button" data-act="lp" class="${st.lp ? 'on' : ''}">الأزواج الحرة</button><button type="button" data-act="auto" class="${st.auto ? 'on' : ''}">دوران تلقائي</button></div>
      ${U.lab('توقّعك قبل التحقق')}${U.sel('gShape', [['', '— اختر الشكل الفراغي —'], ...SHAPES.map(s => [s, s])], st.gShape, st.checked)}
      <div style="margin-top:8px">${U.seg('gHyb', HYBS.map(h => [h, h]), st.gHyb)}</div>
      ${U.btns([['check', '✔ تحقّق وسجّل', 'btn-teal', !st.gShape || !st.gHyb || st.checked]])}
      ${st.checked ? U.disp([['الشكل', M.shape, '', st.gShape === M.shape ? 'okc' : 'noc'], ['التهجين', M.hyb, '', st.gHyb === M.hyb ? 'okc' : 'noc'], ['مجالات الإلكترونات', M.dom], ['الأزواج الحرة', M.lp.length], ['زاوية الرابطة', typeof M.angle === 'number' ? M.angle + '°' : M.angle], ['القطبية', M.polar ? 'قطبي' : 'غير قطبي']]) : '<p class="meta">اختر الشكل والتهجين ثم اضغط «تحقّق» لتظهر الزاوية والبيانات.</p>'}</div>
      <div class="lbench"><canvas class="lcv" data-anim></canvas><div class="lread lbig"><bdi dir="ltr">${M.f}</bdi> · ${M.lig === 'H' ? 'الذرة المركزية' : 'ذرة مركزية'} ${M.center} مع ${M.bonds.length} ${M.lig}${st.lp && M.lp.length ? ` و ${M.lp.length} زوج حر` : ''}</div></div></div>`; },
  mount(st, root, ctx) { const ink = css('--muted') || '#667'; let drag = null;
    loop(root, dt => { const cv = root.querySelector('[data-anim]'); if (!cv) return; if (st.auto && !drag) st.ay += dt * 0.6; molRender(cv, st, ink); });
    root.addEventListener('pointerdown', e => { const cv = e.target.closest('[data-anim]'); if (!cv) return; drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
    root.addEventListener('pointermove', e => { if (!drag) return; st.ay += (e.clientX - drag[0]) * 0.012; st.ax += (e.clientY - drag[1]) * 0.012; drag = [e.clientX, e.clientY]; });
    root.addEventListener('pointerup', () => { if (drag) { drag = null; ctx.save(); } }); },
  act(st, a, ctx) {
    if (a.k === 'mol') { st.mol = a.v; st.checked = false; st.gShape = ''; st.gHyb = ''; return; }
    if (a.k === 'gShape' || a.k === 'gHyb') { st[a.k] = a.v; return; }
    if (a.act === 'lp') st.lp = !st.lp; if (a.act === 'auto') st.auto = !st.auto;
    if (a.act === 'check') { const M = LE.MOLECULES[st.mol], okS = st.gShape === M.shape, okH = st.gHyb === M.hyb; st.checked = true;
      ctx.record({'الجزيء':M.f, 'المجالات':M.dom, 'أزواج حرة':M.lp.length, 'الشكل المتوقع':st.gShape, 'الشكل الصحيح':M.shape, 'التهجين المتوقع':st.gHyb, 'التهجين الصحيح':M.hyb, 'الزاوية':typeof M.angle === 'number' ? M.angle + '°' : M.angle, 'النتيجة':okS && okH ? '✔' : okS || okH ? '½' : '✘'});
      okS && okH ? ctx.ok(`إجابة صحيحة! ${M.f}: ${M.shape}، تهجين ${M.hyb}.`) : ctx.warn(`راجع: ${M.f} له ${M.dom} مجالات (${M.bonds.length} روابط + ${M.lp.length} أزواج حرة) ⇒ ${M.hyb}، والشكل ${M.shape}.`); }
  },
  explain:st => { const M = LE.MOLECULES[st.mol]; return `حول ${M.center} في ${M.f} يوجد ${M.dom} مجالات إلكترونية (${M.bonds.length} رابطة${M.order === 2 ? ' ثنائية تُعد مجالًا واحدًا' : ''} و ${M.lp.length} زوج حر)، فتترتب لتكون أبعد ما يمكن عن بعضها ⇒ تهجين ${M.hyb}. ${M.lp.length ? 'الأزواج الحرة لا تُرى في الشكل لكنها تدفع الروابط فتضيق الزاوية إلى ' + M.angle + '°.' : 'لا توجد أزواج حرة فالشكل منتظم بزاوية ' + (typeof M.angle === 'number' ? M.angle + '°' : M.angle) + '.'} الجزيء ${M.polar ? 'قطبي لأن محصلة عزوم الروابط لا تساوي صفرًا' : 'غير قطبي لأن الشكل متماثل فتلغي عزوم الروابط بعضها'}.`; },
  equations:['عدد المجالات = الذرات المرتبطة + الأزواج الحرة', '2 ⇒ sp (180°) · 3 ⇒ sp² (120°) · 4 ⇒ sp³ (109.5°)', '5 ⇒ sp³d (90°, 120°) · 6 ⇒ sp³d² (90°)']});

/* =====================================================================
   الفيزياء
   ===================================================================== */

/* 17) قوانين نيوتن والاحتكاك على مستوى مائل */
const INC_D = 0.5;
exp({id:'incline', subject:'phys', grade:'10', unit:'القوة والحركة', lesson:'قوانين نيوتن والاحتكاك', title:'قانون نيوتن الثاني والاحتكاك على مستوى مائل', icon:'📐', minRec:3,
  objectives:['رسم مخطط القوى المؤثرة في جسم على مستوى مائل.', 'التمييز بين الاحتكاك السكوني والحركي.', 'التحقق من F_net = m·a.'],
  concepts:['الوزن ومركّبتاه', 'القوة العمودية N', 'معامل الاحتكاك السكوني والحركي', 'القوة المحصلة', 'زاوية الانزلاق'],
  safety:['ثبّت المستوى المائل جيدًا وضع حاجزًا في نهايته.'],
  tools:[['المستوى المائل', 'زاويته من 0° إلى 60°.'], ['الأسطح', 'خشب، مطاط، فولاذ، جليد، أو عديم الاحتكاك.'], ['بوابتان ضوئيتان', 'تقيسان زمن قطع 0.50 m لحساب التسارع a = 2d ÷ t².'], ['ميزان نابض', 'يسحب الجسم بقوة F موازية للمستوى نحو الأعلى.']],
  hints:['W∥ = mg·sinθ و N = mg·cosθ.', 'يبقى الجسم ساكنًا ما دامت القوة الدافعة ≤ μs·N.', 'زاوية بدء الانزلاق: tanθ = μs.'],
  questions:[{q:'جسم ساكن على مستوى مائل بدون قوة خارجية، قوة الاحتكاك عليه تساوي:', o:['mg·cosθ', 'mg·sinθ', 'μ·mg', 'صفرًا'], a:1},
    {q:'يبدأ الجسم بالانزلاق تلقائيًا عندما:', o:['tanθ > μs', 'sinθ > μs', 'θ > 45° دائمًا', 'تكون الكتلة كبيرة'], a:0},
    {q:'على سطح عديم الاحتكاك، مضاعفة الكتلة تجعل التسارع:', o:['يتضاعف', 'يقل للنصف', 'لا يتغير (g·sinθ)', 'صفرًا'], a:2}],
  init:() => ({m:2, ang:20, surf:'wood', F:0, x:0, v:0, t:0, run:false, tg:null}),
  view(st) { const r = LE.inclineForces(st.m, st.ang, st.surf, st.F), a = st.ang * Math.PI / 180, S = LE.SURFACES[st.surf];
    const L = 250, ox = 30, oy = 190, top = [ox + L * Math.cos(a), oy - L * Math.sin(a)], s = L / 2 + st.x * 100, bx = ox + s * Math.cos(a), by = oy - s * Math.sin(a), ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a);
    const fmax = Math.max(r.W, st.F, 1), K = 55 / fmax, cx = bx + nx * 14, cy = by + ny * 14;
    const arrow = (x, y, dx, dy, col, lab) => Math.hypot(dx, dy) < 2 ? '' : `<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" stroke="${col}" stroke-width="2.5" marker-end="url(#ah${col.slice(1)})"/><text x="${x + dx * 1.12}" y="${y + dy * 1.12 + 4}" font-size="10" fill="${col}" text-anchor="middle" font-weight="700">${lab}</text>`;
    const cols = ['#495057', '#1c7ed6', '#e8590c', '#2b8a3e', '#c2255c'];
    return `<div class="lx2"><div>
      ${U.rng('ang', 'زاوية الميل θ', st.ang, 0, 60, 1, '°')}
      ${U.rng('m', 'الكتلة m', st.m, 0.5, 5, 0.5, 'kg')}
      ${U.rng('F', 'قوة السحب لأعلى F', st.F, 0, 60, 1, 'N')}
      ${U.lab('السطح')}${U.sel('surf', Object.entries(LE.SURFACES).map(([k, v]) => [k, `${v.name} (μs ${v.mus} · μk ${v.muk})`]), st.surf)}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : '▶ أطلق الجسم', 'btn-teal'], ['rec', '📝 سجّل', 'btn-gold', st.run || (r.moves && st.tg == null)], ['reset', '↺ أعِد الجسم']])}
      ${U.disp([['W = mg', r.W.toFixed(1), 'N'], ['N = mg cosθ', r.N.toFixed(1), 'N'], ['W∥ = mg sinθ', r.Wpar.toFixed(1), 'N'], ['الاحتكاك f', Math.abs(r.fr).toFixed(1), 'N'], ['F المحصلة', r.net.toFixed(2), 'N', 'hi'], ['a النظري', r.acc.toFixed(2), 'm/s²', 'hi'], ['الحالة', !r.moves ? 'ساكن' : r.dir > 0 ? 'يتحرك لأعلى' : 'ينزلق لأسفل'], ['زاوية الانزلاق', LE.criticalAngle(st.surf).toFixed(1), '°']])}</div>
      <div class="lbench"><svg viewBox="0 0 320 220"><defs>${cols.map(c => `<marker id="ah${c.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('')}</defs>
        <path d="M${ox} ${oy}L${top[0]} ${top[1]}L${top[0]} ${oy}z" fill="${st.surf === 'ice' ? '#e7f5ff' : st.surf === 'rubber' ? '#495057' : st.surf === 'steel' ? '#ced4da' : st.surf === 'none' ? '#f1f3f5' : '#e6c99a'}" stroke="var(--ink)" stroke-width="1.5"/>
        <path d="M${ox + 30} ${oy}A30 30 0 0 0 ${ox + 30 * Math.cos(a)} ${oy - 30 * Math.sin(a)}" fill="none" stroke="var(--muted)"/><text x="${ox + 38}" y="${oy - 6}" font-size="10" fill="var(--muted)">${st.ang}°</text>
        ${[-INC_D, INC_D].map(d => { const g = L / 2 + d * 100; return `<line x1="${ox + g * ux}" y1="${oy + g * uy}" x2="${ox + g * ux + nx * 34}" y2="${oy + g * uy + ny * 34}" stroke="#f03e3e" stroke-width="2" stroke-dasharray="3 2"/>`; }).join('')}
        <g transform="translate(${bx} ${by}) rotate(${-st.ang})"><rect x="-16" y="-24" width="32" height="24" rx="3" fill="#4dabf7" stroke="var(--ink)" stroke-width="1.5"/><text x="0" y="-8" font-size="10" text-anchor="middle" fill="#fff">${st.m} kg</text></g>
        ${arrow(cx, cy, 0, r.W * K, cols[0], 'W')}${arrow(cx, cy, nx * r.N * K, ny * r.N * K, cols[1], 'N')}${arrow(cx, cy, ux * r.fr * K, uy * r.fr * K, cols[2], 'f')}${arrow(cx, cy, ux * st.F * K, uy * st.F * K, cols[3], 'F')}${arrow(cx, cy, -ux * r.Wpar * K, -uy * r.Wpar * K, cols[4], 'W∥')}</svg>
        <div class="lread">${st.tg != null ? `زمن قطع ${INC_D} m بين البوابتين: <b>${st.tg.toFixed(3)} s</b> ⇒ <bdi dir="ltr">a = 2d ÷ t² = ${(2 * INC_D / st.tg ** 2).toFixed(2)} m/s²</bdi>` : 'أطلق الجسم ليقيس زمن مروره بين البوابتين الضوئيتين.'}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { loop(root, dt => { if (!st.run) return; const r = LE.inclineForces(st.m, st.ang, st.surf, st.F); if (!r.moves) { st.run = false; ctx.warn('الجسم لا يتحرك: القوة الدافعة أقل من أقصى احتكاك سكوني. زد الزاوية أو القوة.'); ctx.refresh(); return; }
      const n = 8; for (let i = 0; i < n; i++) { const h = dt / n; st.v += r.acc * h; st.x += st.v * h; st.t += h; if (st.tg == null && Math.abs(st.x) >= INC_D) st.tg = st.t; }
      const L = 250, a = st.ang * Math.PI / 180, s = L / 2 + st.x * 100, g = root.querySelector('svg g[transform]'); if (g) g.setAttribute('transform', `translate(${30 + s * Math.cos(a)} ${190 - s * Math.sin(a)}) rotate(${-st.ang})`);
      if (Math.abs(st.x) >= 1.2) { st.run = false; ctx.refresh(); } }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).map(r => [+r['F_net (N)'], +r['a المقيس (m/s²)']]).filter(p => p.every(Number.isFinite)), L = labFit(pts);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(0, ...xs), x1 = Math.max(5, ...xs) * 1.1;
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(L ? [{pts:[[x0, L.b + L.m * x0], [x1, L.b + L.m * x1]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[x0, x1], y:[Math.min(0, ...ys) * 1.1, Math.max(2, ...ys) * 1.1], xl:'F_net (N)', yl:'a (m/s²)'}); },
  act(st, a, ctx) {
    if (setK(st, a, ['surf'])) { st.x = 0; st.v = 0; st.t = 0; st.run = false; st.tg = null; }
    if (a.act === 'reset') { st.x = 0; st.v = 0; st.t = 0; st.run = false; st.tg = null; }
    if (a.act === 'go') { if (!st.run && Math.abs(st.x) >= 1.2) { st.x = 0; st.v = 0; st.t = 0; st.tg = null; } st.run = !st.run; }
    if (a.act === 'rec') { const r = LE.inclineForces(st.m, st.ang, st.surf, st.F), am = r.moves && st.tg ? 2 * INC_D / st.tg ** 2 * Math.sign(r.acc) : 0;
      ctx.record({'m (kg)':st.m, 'θ (°)':st.ang, 'السطح':LE.SURFACES[st.surf].name, 'F (N)':st.F, 'F_net (N)':r.net.toFixed(2), 'a النظري (m/s²)':r.acc.toFixed(2), 'a المقيس (m/s²)':am.toFixed(2), 'F_net ÷ m':(r.net / st.m).toFixed(2)});
      r.moves ? ctx.ok(`a المقيس ${am.toFixed(2)} و F_net ÷ m = ${(r.net / st.m).toFixed(2)} m/s² ⇒ يتحقق قانون نيوتن الثاني.`) : ctx.ok(`الجسم ساكن: الاحتكاك السكوني = ${Math.abs(r.fr).toFixed(1)} N يوازن القوى (أقصى قيمة له μs·N = ${(LE.SURFACES[st.surf].mus * r.N).toFixed(1)} N).`);
      st.x = 0; st.v = 0; st.t = 0; st.tg = null; }
  },
  explain:st => { const r = LE.inclineForces(st.m, st.ang, st.surf, st.F), S = LE.SURFACES[st.surf]; return `مركّبة الوزن الموازية W∥ = ${r.Wpar.toFixed(1)} N والعمودية تُوازنها N = ${r.N.toFixed(1)} N. ${r.moves ? `القوة الدافعة تفوق أقصى احتكاك سكوني (${(S.mus * r.N).toFixed(1)} N)، فيتحرك الجسم ويعمل الاحتكاك الحركي μk·N = ${(S.muk * r.N).toFixed(1)} N عكس الحركة ⇒ F_net = ${r.net.toFixed(2)} N و a = F_net ÷ m = ${r.acc.toFixed(2)} m/s².` : `القوة الدافعة لا تتجاوز μs·N = ${(S.mus * r.N).toFixed(1)} N، فيتكيّف الاحتكاك السكوني ليجعل المحصلة صفرًا ويبقى الجسم ساكنًا.`} النموذج يهمل مقاومة الهواء ويعدّ الجسم نقطيًا.`; },
  equations:['ΣF = m · a', 'W∥ = mg sinθ · N = mg cosθ', 'f_s ≤ μs N · f_k = μk N', 'tanθ_c = μs']});

/* 18) السقوط الحر */
const PLANETS = {earth:{name:'الأرض', g:9.81}, moon:{name:'القمر', g:1.62}, mars:{name:'المريخ', g:3.71}};
let FALL_CACHE = {};
const fallOf = st => { const key = `${st.h}|${st.m}|${st.drag}|${st.pl}`; if (FALL_CACHE.key !== key) FALL_CACHE = {key, r:LE.fallSim(st.h, st.m, st.drag, 0.002, PLANETS[st.pl].g)}; return FALL_CACHE.r; };
const fallAt = (r, t) => { const i = Math.min(r.pts.length - 1, Math.floor(t / 0.002)); const p = r.pts[i] || [0, 0, 0]; return t >= r.tHit ? {y:0, v:r.vHit} : {y:p[1], v:p[2]}; };
exp({id:'fall', subject:'phys', grade:'10', unit:'الحركة في خط مستقيم', lesson:'السقوط الحر والحركة المعجّلة', title:'السقوط الحر وقياس تسارع الجاذبية', icon:'🪂', minRec:3,
  objectives:['وصف حركة جسم يسقط سقوطًا حرًا بالرسوم البيانية.', 'حساب g من الارتفاع وزمن السقوط.', 'دراسة أثر الكتلة ومقاومة الهواء.'],
  concepts:['التسارع المنتظم', 'تسارع الجاذبية g', 'منحنى الموضع والسرعة مع الزمن', 'السرعة الحدية'],
  safety:['لا تُسقط أجسامًا ثقيلة من ارتفاعات حقيقية دون إخلاء المكان.'],
  tools:[['البرج المدرج', 'ارتفاع الإسقاط من 1 إلى 80 m.'], ['ساعة التوقيت الإلكترونية', 'تبدأ عند الإفلات وتتوقف عند الارتطام.'], ['التصوير الوميضي', 'يظهر موضع الكرة كل 0.1 s.']],
  hints:['h = ½ g t² ⇒ g = 2h ÷ t².', 'ارسم h مقابل t²: الميل = g ÷ 2.', 'بدون هواء تسقط الأجسام كلها بالتسارع نفسه مهما كانت كتلتها.'],
  questions:[{q:'بإهمال مقاومة الهواء، كرة 5 kg وكرة 1 kg تسقطان من الارتفاع نفسه:', o:['الثقيلة أسرع', 'تصلان معًا', 'الخفيفة أسرع', 'يعتمد على الشكل فقط'], a:1},
    {q:'زمن السقوط من ارتفاع 20 m (g = 9.8 m/s²) تقريبًا:', o:['1 s', '2 s', '4 s', '0.5 s'], a:1},
    {q:'ميل منحنى h مقابل t² في السقوط الحر يساوي:', o:['g', '2g', 'g ÷ 2', '1 ÷ g'], a:2}],
  init:() => ({h:20, m:1, drag:false, pl:'earth', t:0, run:false, done:false, gr:'y'}),
  view(st) { const r = fallOf(st), g = PLANETS[st.pl].g, s = fallAt(r, st.t), H = 190, sc = (H - 20) / st.h, by = 20 + (st.h - s.y) * sc;
    const ghosts = []; for (let t = 0.1; t < Math.min(st.t, r.tHit); t += 0.1) ghosts.push(20 + (st.h - fallAt(r, t).y) * sc);
    return `<div class="lx2"><div>
      ${U.rng('h', 'ارتفاع الإسقاط h', st.h, 1, 80, 1, 'm')}
      ${U.rng('m', 'كتلة الكرة', st.m, 0.05, 5, 0.05, 'kg', st.m.toFixed(2))}
      ${U.lab('المكان')}${U.seg('pl', Object.entries(PLANETS).map(([k, v]) => [k, `${v.name} (${v.g})`]), st.pl)}
      ${U.lab('مقاومة الهواء')}${U.seg('drag', [[0, 'مهملة (فراغ)'], [1, 'موجودة']], st.drag ? 1 : 0)}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : st.done ? '↺ أسقط مرة أخرى' : '▶ أفلت الكرة', 'btn-teal'], ['rec', '📝 سجّل', 'btn-gold', !st.done]])}
      ${U.disp([['t', Math.min(st.t, r.tHit).toFixed(3), 's', 'hi', 't'], ['y', s.y.toFixed(2), 'm', '', 'y'], ['v', s.v.toFixed(2), 'm/s', '', 'v'], ['t النظري √(2h/g)', LE.freeFallTime(st.h, g).toFixed(3), 's'], ...(st.drag ? [['السرعة الحدية', r.vTerm.toFixed(1), 'm/s']] : [])])}</div>
      <div class="lbench"><svg viewBox="0 0 320 ${H + 20}" data-fall><rect x="40" y="10" width="14" height="${H}" fill="#ced4da"/><line x1="20" y1="${H + 10}" x2="300" y2="${H + 10}" stroke="var(--ink)" stroke-width="2"/>
        ${[0, .25, .5, .75, 1].map(f => `<line x1="54" x2="62" y1="${20 + f * (H - 20)}" y2="${20 + f * (H - 20)}" stroke="var(--ink)"/><text x="66" y="${24 + f * (H - 20)}" font-size="9" fill="var(--muted)">${(st.h * (1 - f)).toFixed(0)} m</text>`).join('')}
        <g opacity=".25">${ghosts.map(y => `<circle cx="160" cy="${y.toFixed(1)}" r="7" fill="#e8590c"/>`).join('')}</g>
        <circle cx="160" cy="${by.toFixed(1)}" r="${6 + Math.cbrt(st.m) * 3}" fill="#e8590c" stroke="var(--ink)" data-ball/><text x="300" y="20" font-size="10" text-anchor="end" fill="var(--muted)">${PLANETS[st.pl].name} · g = ${g}</text></svg></div></div>
      <div style="margin-top:10px">${U.seg('gr', [['y', 'الموضع y–t'], ['v', 'السرعة v–t'], ['fit', 'h مقابل t² (قياساتك)']], st.gr)}</div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let acc = 0; loop(root, dt => { if (!st.run) return; const r = fallOf(st); st.t += dt; acc += dt; const s = fallAt(r, st.t), H = 190, sc = (H - 20) / st.h;
      const b = root.querySelector('[data-ball]'); if (b) b.setAttribute('cy', (20 + (st.h - s.y) * sc).toFixed(1));
      live(root, 't', Math.min(st.t, r.tHit).toFixed(3)); live(root, 'y', s.y.toFixed(2)); live(root, 'v', s.v.toFixed(2)); if (acc > .1) { acc = 0; this.draw(st, root); }
      if (st.t >= r.tHit) { st.t = r.tHit; st.run = false; st.done = true; ctx.ok(`ارتطمت الكرة بعد ${r.tHit.toFixed(3)} s بسرعة ${r.vHit.toFixed(2)} m/s.`); ctx.refresh(); } }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const r = fallOf(st);
    if (st.gr === 'fit') { const pts = (rec || []).filter(x => x['الكوكب'] === PLANETS[st.pl].name && x['مقاومة الهواء'] === 'لا').map(x => [+x['t² (s²)'], +x['h (m)']]), k = labFitO(pts), mx = Math.max(1, ...pts.map(p => p[0]));
      return plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [mx, k * mx]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, mx * 1.1], y:[0, Math.max(5, ...pts.map(p => p[1] * 1.1))], xl:'t² (s²)', yl:`h (m)${k ? ` — الميل ${k.toFixed(2)} ⇒ g ≈ ${(2 * k).toFixed(2)}` : ''}`}); }
    const tt = Math.min(st.t, r.tHit), pts = r.pts.filter((p, i) => i % 10 === 0 && p[0] <= tt).map(p => [p[0], st.gr === 'y' ? p[1] : p[2]]);
    plot(cv, [{pts, color:'#e8590c', w:2.5}], {x:[0, r.tHit * 1.05], y:[0, st.gr === 'y' ? st.h : Math.max(1, r.vHit) * 1.1], xl:'t (s)', yl:st.gr === 'y' ? 'y (m)' : 'v (m/s)'}); },
  act(st, a, ctx) {
    if (a.k === 'gr') { st.gr = a.v; return; }
    if (a.k === 'drag') { st.drag = a.v === '1'; st.t = 0; st.done = false; st.run = false; return; }
    if (setK(st, a, ['pl'])) { st.t = 0; st.done = false; st.run = false; }
    if (a.act === 'go') { if (st.done) { st.t = 0; st.done = false; } st.run = !st.run; }
    if (a.act === 'rec') { const r = fallOf(st), t = r.tHit;
      ctx.record({'h (m)':st.h, 'm (kg)':st.m.toFixed(2), 'مقاومة الهواء':st.drag ? 'نعم' : 'لا', 'الكوكب':PLANETS[st.pl].name, 't (s)':t.toFixed(3), 't² (s²)':(t * t).toFixed(3), 'g = 2h/t²':(2 * st.h / t / t).toFixed(2), 'v الارتطام (m/s)':r.vHit.toFixed(2)});
      st.drag ? ctx.warn(`مع مقاومة الهواء: g المحسوبة ${(2 * st.h / t / t).toFixed(2)} أقل من ${PLANETS[st.pl].g} لأن الهواء يبطئ الكرة (خاصة الخفيفة).`) : ctx.ok(`g = 2h ÷ t² = ${(2 * st.h / t / t).toFixed(2)} m/s². سجّل ارتفاعات أخرى وافتح الرسم «h مقابل t²».`); }
  },
  explain:st => { const g = PLANETS[st.pl].g, r = fallOf(st); return `بدون هواء التسارع ثابت = g = ${g} m/s² لكل الأجسام، فالموضع y = h − ½gt² (منحنى قطع مكافئ) والسرعة v = gt (خط مستقيم). زمن السقوط √(2h/g) = ${LE.freeFallTime(st.h, g).toFixed(3)} s لا يعتمد على الكتلة. ${st.drag ? `مع الهواء نحل المعادلة m·dv/dt = mg − ½ρC_dAv² عدديًا، فتقترب السرعة من الحدية ${r.vTerm.toFixed(1)} m/s ويطول الزمن، والكرة الأخف تتأثر أكثر.` : ''}`; },
  equations:['y = h − ½ g t²', 'v = g t', 'g = 2h ÷ t²', 'v² = 2 g h']});

/* 19) حفظ الزخم والتصادمات */
const CL = 0.3, X1 = 0.5, X2 = 2.5;
const collState = (st, t) => { const r = LE.collide(st.m1, st.v1, st.m2, st.v2, st.e), rel = st.v1 - st.v2, tc = rel > 0 ? (X2 - X1 - CL) / rel : Infinity;
  if (t < tc) return {x1:X1 + st.v1 * t, x2:X2 + st.v2 * t, after:false, tc, r};
  return {x1:X1 + st.v1 * tc + r.u1 * (t - tc), x2:X2 + st.v2 * tc + r.u2 * (t - tc), after:true, tc, r}; };
exp({id:'coll', subject:'phys', grade:'11', unit:'الزخم', lesson:'حفظ الزخم والتصادمات', title:'حفظ الزخم الخطي والتصادمات', icon:'🚃', minRec:3,
  objectives:['حساب الزخم قبل التصادم وبعده.', 'التحقق من قانون حفظ الزخم.', 'التمييز بين التصادم المرن وغير المرن من الطاقة الحركية.'],
  concepts:['الزخم p = mv', 'حفظ الزخم', 'التصادم المرن', 'التصادم عديم المرونة', 'معامل الارتداد e'],
  safety:['ضع مصدّات في نهايتي المسار الهوائي.'],
  tools:[['المسار الهوائي', 'يلغي الاحتكاك تقريبًا – طوله 4 m.'], ['عربتان', 'كتلة كل منهما من 0.5 إلى 5 kg.'], ['نابض أو مشبك', 'يتحكم في معامل الارتداد e من 0 (التصاق) إلى 1 (مرن).']],
  hints:['الزخم كمية متجهة: السرعة لليسار سالبة.', 'p قبل = p بعد في كل التصادمات (لا قوى خارجية).', 'الطاقة الحركية تُحفظ فقط في التصادم المرن (e = 1).'],
  questions:[{q:'في جميع التصادمات (بدون قوى خارجية) تبقى محفوظة:', o:['الطاقة الحركية', 'السرعة', 'كمية الحركة (الزخم)', 'التسارع'], a:2},
    {q:'في التصادم عديم المرونة تمامًا:', o:['يلتصق الجسمان ويتحركان معًا', 'ترتد الأجسام بالسرعة نفسها', 'لا تُفقد طاقة', 'ينعدم الزخم'], a:0},
    {q:'عربتان متساويتان، الأولى بسرعة 2 m/s تصدم الساكنة تصادمًا مرنًا، بعد التصادم:', o:['تتحركان معًا بـ 1 m/s', 'تتوقف الأولى وتتحرك الثانية بـ 2 m/s', 'ترتد الأولى بـ 2 m/s', 'تتوقفان'], a:1}],
  init:() => ({m1:1, v1:2, m2:1, v2:0, e:1, t:0, run:false, done:false}),
  view(st) { const s = collState(st, st.t), r = s.r, sc = 280 / 4, cart = (x, m, col, lab) => `<g data-cart="${lab}" transform="translate(${20 + x * sc} 0)"><rect x="0" y="${118 - 12 - m * 4}" width="${CL * sc}" height="${12 + m * 4}" rx="4" fill="${col}" stroke="var(--ink)"/><circle cx="6" cy="120" r="4" fill="var(--ink)"/><circle cx="${CL * sc - 6}" cy="120" r="4" fill="var(--ink)"/><text x="${CL * sc / 2}" y="${112 - m * 2}" font-size="10" fill="#fff" text-anchor="middle">${m}kg</text></g>`;
    const bar = (y, p, col) => `<rect x="${p >= 0 ? 160 : 160 + Math.max(-140, p * 12)}" y="${y}" width="${Math.min(140, Math.abs(p) * 12)}" height="9" fill="${col}" rx="2"/>`;
    return `<div class="lx2"><div>
      <div class="lpair"><div>${U.rng('m1', 'm₁', st.m1, 0.5, 5, 0.5, 'kg')}${U.rng('v1', 'v₁', st.v1, -3, 5, 0.5, 'm/s')}</div><div>${U.rng('m2', 'm₂', st.m2, 0.5, 5, 0.5, 'kg')}${U.rng('v2', 'v₂', st.v2, -3, 3, 0.5, 'm/s')}</div></div>
      ${U.rng('e', 'معامل الارتداد e', st.e, 0, 1, 0.05, '', st.e === 1 ? '1 (مرن)' : st.e === 0 ? '0 (التصاق)' : st.e.toFixed(2))}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : st.done ? '↺ أعد' : '▶ ابدأ', 'btn-teal'], ['rec', '📝 سجّل', 'btn-gold', !st.done]])}
      ${U.disp([['p قبل', r.p.toFixed(2), 'kg·m/s'], ['p بعد', s.after ? r.p2.toFixed(2) : '؟', 'kg·m/s', 'hi'], ['KE قبل', r.KE.toFixed(2), 'J'], ['KE بعد', s.after ? r.KE2.toFixed(2) : '؟', 'J'], ['v₁′', s.after ? r.u1.toFixed(2) : '؟', 'm/s'], ['v₂′', s.after ? r.u2.toFixed(2) : '؟', 'm/s']])}</div>
      <div class="lbench"><svg viewBox="0 0 320 206"><rect x="16" y="124" width="288" height="8" rx="3" fill="#adb5bd"/>${[0, 1, 2, 3, 4].map(m => `<text x="${20 + m * sc}" y="146" font-size="9" fill="var(--muted)" text-anchor="middle">${m} m</text>`).join('')}
        ${cart(s.x1, st.m1, '#1c7ed6', 1)}${cart(s.x2, st.m2, '#e8590c', 2)}
        <line x1="160" y1="152" x2="160" y2="200" stroke="var(--ink)"/><text x="4" y="166" font-size="9" fill="var(--muted)">p قبل</text>${bar(156, st.m1 * st.v1, '#1c7ed6')}${bar(168, st.m2 * st.v2, '#e8590c')}
        ${s.after ? `<text x="4" y="192" font-size="9" fill="var(--muted)">p بعد</text>${bar(181, st.m1 * r.u1, '#1c7ed6')}${bar(192, st.m2 * r.u2, '#e8590c')}` : ''}</svg>
        <div class="lread">${st.v1 <= st.v2 ? '⚠ العربة الأولى لن تلحق بالثانية (v₁ ≤ v₂).' : s.after ? `<bdi dir="ltr">${st.m1}×${st.v1} + ${st.m2}×${st.v2} = ${r.p.toFixed(2)} → ${st.m1}×${r.u1.toFixed(2)} + ${st.m2}×${r.u2.toFixed(2)} = ${r.p2.toFixed(2)}</bdi>` : 'ابدأ وراقب لحظة التصادم.'}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { const sc = 280 / 4; loop(root, dt => { if (!st.run) return; st.t += dt; const s = collState(st, st.t), was = root.querySelector('[data-cart="1"]');
      if (was) was.setAttribute('transform', `translate(${20 + s.x1 * sc} 0)`); root.querySelector('[data-cart="2"]')?.setAttribute('transform', `translate(${20 + s.x2 * sc} 0)`);
      if (s.after && !st._shown) { st._shown = true; ctx.refresh(); }
      if (Math.min(s.x1, s.x2) < -0.05 || Math.max(s.x1, s.x2) + CL > 4.05 || st.t > 8) { st.run = false; st.done = s.after; delete st._shown; if (!s.after) ctx.warn('لم يحدث تصادم. اجعل v₁ أكبر من v₂.'); ctx.refresh(); } }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).map(r => [+r['p قبل'], +r['p بعد']]), mx = Math.max(2, ...pts.flat().map(Math.abs));
    plot(cv, [{pts:[[-mx, -mx], [mx, mx]], color:'#c9a227', dash:true, w:1.5}, {pts, color:'#0f9b8e', dots:true, line:false}], {x:[-mx, mx], y:[-mx, mx], xl:'p قبل (kg·m/s)', yl:'p بعد (kg·m/s)'}); },
  act(st, a, ctx) {
    if (setK(st, a)) { st.t = 0; st.run = false; st.done = false; }
    if (a.act === 'go') { if (st.done || st.t > 0 && !st.run && collState(st, st.t).after) { st.t = 0; st.done = false; } if (st.v1 <= st.v2) return ctx.warn('لن يحدث تصادم: يجب أن تكون v₁ أكبر من v₂.'); st.run = !st.run; }
    if (a.act === 'rec') { const r = LE.collide(st.m1, st.v1, st.m2, st.v2, st.e), type = st.e === 1 ? 'مرن' : st.e === 0 ? 'عديم المرونة تمامًا' : 'غير مرن';
      ctx.record({'m₁':st.m1, 'v₁':st.v1, 'm₂':st.m2, 'v₂':st.v2, 'e':st.e, 'v₁′':r.u1.toFixed(2), 'v₂′':r.u2.toFixed(2), 'p قبل':r.p.toFixed(2), 'p بعد':r.p2.toFixed(2), 'KE قبل (J)':r.KE.toFixed(2), 'KE بعد (J)':r.KE2.toFixed(2), 'النوع':type});
      ctx.ok(`الزخم محفوظ (${r.p.toFixed(2)} = ${r.p2.toFixed(2)}). ${r.lost > 1e-6 ? `فُقد ${r.lost.toFixed(2)} J من الطاقة الحركية (${(r.lost / r.KE * 100).toFixed(0)}٪) – تحولت إلى حرارة وصوت وتشوّه.` : 'والطاقة الحركية محفوظة أيضًا: تصادم مرن.'}`); }
  },
  explain:st => { const r = LE.collide(st.m1, st.v1, st.m2, st.v2, st.e); return `لا توجد قوة خارجية محصلة على النظام، فالدفع الذي تؤثر به كل عربة في الأخرى متساوٍ ومتعاكس (نيوتن الثالث) ⇒ p الكلي ثابت = ${r.p.toFixed(2)} kg·m/s. السرعات بعد التصادم من حفظ الزخم ومعادلة الارتداد v₂′ − v₁′ = e(v₁ − v₂): v₁′ = ${r.u1.toFixed(2)} و v₂′ = ${r.u2.toFixed(2)} m/s. الطاقة الحركية ${r.lost > 1e-6 ? `نقصت ${r.lost.toFixed(2)} J` : 'محفوظة'}.`; },
  equations:['p = m v', 'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′', 'e = (v₂′ − v₁′) ÷ (v₁ − v₂)', 'KE = ½ m v²']});

/* 20) انعكاس الضوء وانكساره */
exp({id:'refr', subject:'phys', grade:'12', unit:'البصريات', lesson:'انعكاس الضوء وانكساره', title:'انعكاس الضوء وانكساره والانعكاس الكلي الداخلي', icon:'🌈', minRec:4,
  objectives:['التحقق من قانون الانعكاس.', 'تطبيق قانون سنل لحساب زاوية الانكسار ومعامل الانكسار.', 'إيجاد الزاوية الحرجة وشرط الانعكاس الكلي الداخلي.'],
  concepts:['العمود المقام', 'زاوية السقوط والانكسار', 'معامل الانكسار n', 'قانون سنل', 'الزاوية الحرجة'],
  safety:['لا توجّه شعاع الليزر إلى العين أبدًا.'],
  tools:[['مصدر ضوء (ليزر)', 'اسحب الشعاع الساقط بإصبعك أو استخدم المنزلق.'], ['المنقلة', 'تقيس الزوايا من العمود المقام.'], ['الأوساط', 'هواء، ماء، زيت، زجاج، ألماس.']],
  hints:['الزوايا تقاس من العمود المقام وليس من السطح.', 'n₁ sinθ₁ = n₂ sinθ₂.', 'الانعكاس الكلي يحدث فقط من الوسط الأكبر n إلى الأصغر، عند θ₁ > θc حيث sinθc = n₂ ÷ n₁.'],
  questions:[{q:'عند انتقال الضوء من الهواء إلى الزجاج فإنه:', o:['ينكسر مبتعدًا عن العمود', 'لا ينكسر', 'ينكسر مقتربًا من العمود', 'ينعكس كليًا'], a:2},
    {q:'يحدث الانعكاس الكلي الداخلي عندما ينتقل الضوء:', o:['من الهواء إلى الماء', 'من وسط أكبر معامل انكسار إلى أقل بزاوية أكبر من الحرجة', 'عند أي زاوية', 'من وسط أقل إلى أكبر'], a:1},
    {q:'الزاوية الحرجة للزجاج (n = 1.5) مع الهواء تقريبًا:', o:['30°', '42°', '48.6°', '60°'], a:1}],
  init:() => ({m1:'air', m2:'glass', th:40}),
  view(st) { const n1 = LE.MEDIA[st.m1].n, n2 = LE.MEDIA[st.m2].n, r = LE.snell(n1, n2, st.th), rad = d => d * Math.PI / 180, L = 90;
    const inc = [-L * Math.sin(rad(st.th)), -L * Math.cos(rad(st.th))], refl = [L * Math.sin(rad(st.th)), -L * Math.cos(rad(st.th))], refr = r.tir ? null : [L * Math.sin(rad(r.th2)), L * Math.cos(rad(r.th2))];
    const Rf = r.tir ? 1 : ((n1 - n2) / (n1 + n2)) ** 2 + (st.th > 60 ? (st.th - 60) / 60 : 0), tint = n => `rgba(80,160,255,${Math.min(.5, (n - 1) * .35)})`;
    const arc = (a0, a1, R, up, col) => { const p = a => [R * Math.sin(rad(a)) * (a0 < 0 || a1 < 0 ? 1 : 1), (up ? -1 : 1) * R * Math.cos(rad(a))]; const s = p(a0), e = p(a1); return `<path d="M${s[0]} ${s[1]}A${R} ${R} 0 0 ${up ? (a1 > a0 ? 1 : 0) : (a1 > a0 ? 0 : 1)} ${e[0]} ${e[1]}" fill="none" stroke="${col}" stroke-width="1.2"/>`; };
    return `<div class="lx2"><div>
      ${U.lab('الوسط الأول (الساقط منه)')}${U.seg('m1', Object.entries(LE.MEDIA).map(([k, v]) => [k, `${v.name} ${v.n}`]), st.m1)}
      ${U.lab('الوسط الثاني')}${U.seg('m2', Object.entries(LE.MEDIA).map(([k, v]) => [k, `${v.name} ${v.n}`]), st.m2)}
      ${U.rng('th', 'زاوية السقوط θ₁', st.th, 0, 89, 1, '°')}
      ${U.btns([['rec', '📝 سجّل القياس', 'btn-teal'], ['swap', '⇅ اعكس الوسطين']])}
      ${U.disp([['θ₁', st.th, '°'], ['θ الانعكاس', st.th, '°'], ['θ₂', r.tir ? 'انعكاس كلي' : r.th2.toFixed(1), r.tir ? '' : '°', 'hi'], ['الزاوية الحرجة', r.crit ? r.crit.toFixed(1) : 'لا توجد', r.crit ? '°' : ''], ['v في الوسط 2', (3e8 / n2 / 1e8).toFixed(2), '×10⁸ m/s']])}</div>
      <div class="lbench"><svg viewBox="-110 -105 220 210" data-ray style="touch-action:none;cursor:crosshair"><rect x="-110" y="-105" width="220" height="105" fill="${tint(n1)}"/><rect x="-110" y="0" width="220" height="105" fill="${tint(n2)}"/>
        <line x1="-110" y1="0" x2="110" y2="0" stroke="var(--ink)" stroke-width="1"/><line x1="0" y1="-100" x2="0" y2="100" stroke="var(--muted)" stroke-dasharray="4 3"/>
        <text x="-104" y="-92" font-size="8" fill="var(--ink)">${LE.MEDIA[st.m1].name} n=${n1}</text><text x="-104" y="98" font-size="8" fill="var(--ink)">${LE.MEDIA[st.m2].name} n=${n2}</text>
        <line x1="${inc[0]}" y1="${inc[1]}" x2="0" y2="0" stroke="#f03e3e" stroke-width="2.5"/><circle cx="${inc[0]}" cy="${inc[1]}" r="6" fill="#f03e3e" opacity=".8"/>
        <line x1="0" y1="0" x2="${refl[0]}" y2="${refl[1]}" stroke="#f03e3e" stroke-width="2" opacity="${Math.max(.15, Math.min(1, Rf * 3))}"/>
        ${refr ? `<line x1="0" y1="0" x2="${refr[0]}" y2="${refr[1]}" stroke="#f03e3e" stroke-width="2.5"/>${arc(0, r.th2, 24, false, '#1c7ed6')}<text x="${30 * Math.sin(rad(r.th2 / 2)) + 4}" y="${34 * Math.cos(rad(r.th2 / 2)) + 4}" font-size="8" fill="#1c7ed6">θ₂</text>` : '<text x="20" y="40" font-size="10" fill="#e03131">انعكاس كلي داخلي</text>'}
        ${arc(0, -st.th, 30, true, '#e8590c')}<text x="${-36 * Math.sin(rad(st.th / 2)) - 10}" y="${-36 * Math.cos(rad(st.th / 2))}" font-size="8" fill="#e8590c">θ₁</text></svg>
        <div class="lread"><bdi dir="ltr">n₁ sinθ₁ = ${n1} × sin${st.th}° = ${(n1 * Math.sin(rad(st.th))).toFixed(3)}</bdi><br>${r.tir ? `<bdi dir="ltr">${(n1 * Math.sin(rad(st.th)) / n2).toFixed(3)} > 1</bdi> ⇒ لا يوجد شعاع منكسر` : `<bdi dir="ltr">sinθ₂ = ${(n1 * Math.sin(rad(st.th)) / n2).toFixed(3)} ⇒ θ₂ = ${r.th2.toFixed(1)}°</bdi>`}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { let drag = false; const ang = e => { const sv = root.querySelector('[data-ray]'); if (!sv) return; const pt = sv.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(sv.getScreenCTM().inverse());
      if (p.y >= -2) return; st.th = Math.max(0, Math.min(89, Math.round(Math.atan2(Math.abs(p.x), -p.y) * 180 / Math.PI))); ctx.refresh(); };
    root.addEventListener('pointerdown', e => { if (!e.target.closest('[data-ray]')) return; drag = true; e.target.closest('[data-ray]').setPointerCapture(e.pointerId); ang(e); });
    root.addEventListener('pointermove', e => drag && ang(e)); root.addEventListener('pointerup', () => { if (drag) { drag = false; ctx.save(); } }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pair = `${LE.MEDIA[st.m1].name} → ${LE.MEDIA[st.m2].name}`;
    const pts = (rec || []).filter(r => r['الوسطان'] === pair && r['θ₂ (°)'] !== '—').map(r => [+r['sinθ₂'], +r['sinθ₁']]), k = labFitO(pts);
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [1, k]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, 1], y:[0, Math.max(1, k || 0)], xl:'sinθ₂', yl:`sinθ₁${k ? ` — الميل = n₂/n₁ ≈ ${k.toFixed(3)}` : ''}`}); },
  act(st, a, ctx) {
    setK(st, a, ['m1', 'm2']);
    if (a.act === 'swap') [st.m1, st.m2] = [st.m2, st.m1];
    if (a.act === 'rec') { const n1 = LE.MEDIA[st.m1].n, n2 = LE.MEDIA[st.m2].n, r = LE.snell(n1, n2, st.th), s1 = Math.sin(st.th * Math.PI / 180);
      if (st.m1 === st.m2) return ctx.warn('الوسطان متماثلان: لا يحدث انكسار. اختر وسطين مختلفين.');
      ctx.record({'الوسطان':`${LE.MEDIA[st.m1].name} → ${LE.MEDIA[st.m2].name}`, 'θ₁ (°)':st.th, 'θ الانعكاس (°)':st.th, 'θ₂ (°)':r.tir ? '—' : r.th2.toFixed(1), 'sinθ₁':s1.toFixed(3), 'sinθ₂':r.tir ? '—' : Math.sin(r.th2 * Math.PI / 180).toFixed(3), 'sinθ₁ ÷ sinθ₂':r.tir ? 'انعكاس كلي' : (s1 / Math.sin(r.th2 * Math.PI / 180) || 0).toFixed(3)});
      r.tir ? ctx.ok(`انعكاس كلي داخلي لأن θ₁ = ${st.th}° أكبر من الزاوية الحرجة ${r.crit.toFixed(1)}°.`) : st.th > 0 && ctx.ok(`النسبة sinθ₁ ÷ sinθ₂ = ${(s1 / Math.sin(r.th2 * Math.PI / 180)).toFixed(3)} = n₂ ÷ n₁ = ${(n2 / n1).toFixed(3)} ⇒ قانون سنل.`); }
  },
  explain:st => { const n1 = LE.MEDIA[st.m1].n, n2 = LE.MEDIA[st.m2].n, r = LE.snell(n1, n2, st.th); return `زاوية الانعكاس تساوي زاوية السقوط دائمًا. عند الانتقال إلى وسط ${n2 > n1 ? 'أكبر' : n2 < n1 ? 'أصغر' : 'مساوٍ في'} معامل الانكسار تقل سرعة الضوء ${n2 > n1 ? '' : 'أو تزيد '}فينكسر ${n2 > n1 ? 'مقتربًا من' : n2 < n1 ? 'مبتعدًا عن' : 'دون أن ينحرف عن'} العمود (n₁ sinθ₁ = n₂ sinθ₂). ${r.crit ? `الزاوية الحرجة θc = sin⁻¹(${n2}/${n1}) = ${r.crit.toFixed(1)}°؛ فوقها ينعكس الضوء كله – وهذا مبدأ الألياف البصرية وبريق الألماس.` : 'لا توجد زاوية حرجة لأن الضوء ينتقل إلى وسط أكبر معامل انكسار.'}`; },
  equations:['θ(الانعكاس) = θ(السقوط)', 'n₁ sinθ₁ = n₂ sinθ₂', 'n = c ÷ v', 'sinθc = n₂ ÷ n₁']});

/* 21) الموجات الموقوفة على وتر */
exp({id:'wave', subject:'phys', grade:'11', unit:'الموجات', lesson:'الموجات الموقوفة على وتر', title:'الموجات الموقوفة على وتر (تجربة ميلد)', icon:'〰️', minRec:3,
  objectives:['تكوين موجات موقوفة وتحديد العقد والبطون.', 'حساب الطول الموجي وسرعة الموجة.', 'دراسة أثر الشد والكتلة لوحدة الطول في سرعة الموجة.'],
  concepts:['العقدة والبطن', 'الرنين', 'التوافقيات', 'v = f λ', 'v = √(T/μ)'],
  safety:['لا تقترب من الوتر المهتز بعينيك، وثبّت الأثقال جيدًا.'],
  tools:[['هزاز كهربائي', 'تردده من 5 إلى 400 Hz.'], ['وتر وبكرة وأثقال', 'الثقل المعلق يحدد قوة الشد T.'], ['مسطرة مترية', 'طول الوتر المهتز L.']],
  hints:['الرنين يحدث عندما L = n λ/2 ⇒ fₙ = n v ÷ 2L.', 'ابحث عن التردد الأساسي f₁ ثم ضاعفه.', 'ضاعف الشد أربع مرات تتضاعف سرعة الموجة.'],
  questions:[{q:'سرعة الموجة على الوتر تزداد عند:', o:['زيادة الكتلة لوحدة الطول', 'زيادة الشد', 'زيادة التردد', 'نقص الشد'], a:1},
    {q:'المسافة بين عقدتين متتاليتين تساوي:', o:['λ', '2λ', 'λ/2', 'λ/4'], a:2},
    {q:'إذا كان التردد الأساسي 50 Hz فإن التوافقية الثالثة:', o:['100 Hz', '150 Hz', '53 Hz', '16.7 Hz'], a:1}],
  init:() => ({Tn:50, mu:5, L:1.0, f:40}),
  view(st) { const v = LE.waveSpeed(st.Tn, st.mu / 1000), r = LE.stringResponse(st.f, st.Tn, st.mu / 1000, st.L);
    return `<div class="lx2"><div>
      ${U.rng('f', 'تردد الهزاز f', st.f, 5, 400, 0.5, 'Hz', st.f.toFixed(1))}
      ${U.rng('Tn', 'قوة الشد T (الثقل المعلق)', st.Tn, 5, 200, 5, 'N')}
      ${U.rng('mu', 'الكتلة لوحدة الطول μ', st.mu, 1, 20, 0.5, 'g/m', st.mu.toFixed(1))}
      ${U.rng('L', 'طول الوتر L', st.L, 0.5, 2, 0.05, 'm', st.L.toFixed(2))}
      ${U.btns([['rec', '📝 سجّل', 'btn-teal'], ['tune', '🎯 اقفز للتوافقية التالية']])}
      ${U.disp([['v = √(T/μ)', v.toFixed(1), 'm/s'], ['λ = v/f', r.lambda.toFixed(3), 'm'], ['f₁', r.f1.toFixed(1), 'Hz'], ['أقرب توافقية n', r.n], ['السعة', (r.amp * 100).toFixed(0), '%', r.amp > 0.7 ? 'okc hi' : 'hi']])}</div>
      <div class="lbench"><canvas class="lcv wide" data-anim></canvas><div class="lread">${r.amp > 0.7 ? `✔ رنين! عدد البطون ${r.n} و λ = 2L/n = ${(2 * st.L / r.n).toFixed(3)} m` : 'غيّر التردد ببطء حتى تكبر السعة (رنين).'}</div></div></div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root) { const ink = css('--ink') || '#123'; loop(root, (dt, now) => { const cv = root.querySelector('[data-anim]'); if (!cv) return; const {c, W, H, k} = cvFit(cv), r = LE.stringResponse(st.f, st.Tn, st.mu / 1000, st.L);
      const x0 = 40 * k, x1 = W - 40 * k, y0 = H / 2, A = H * 0.32 * r.amp, ph = Math.cos(now / 1000 * 2 * Math.PI * 1.6), n = r.f1 ? st.f / r.f1 : 1;
      c.fillStyle = '#868e96'; c.fillRect(x0 - 26 * k, y0 - 18 * k, 26 * k, 36 * k); c.beginPath(); c.arc(x1 + 8 * k, y0, 10 * k, 0, 7); c.fill();
      c.fillRect(x1 + 14 * k, y0, 3 * k, H * .3); c.fillRect(x1 + 6 * k, y0 + H * .3, 18 * k, 14 * k);
      c.strokeStyle = 'rgba(128,128,128,.35)'; c.setLineDash([3 * k, 3 * k]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.stroke(); c.setLineDash([]);
      [1, -1].forEach(s => { if (r.amp < 0.3) return; c.strokeStyle = 'rgba(15,155,142,.18)'; c.lineWidth = k; c.beginPath(); for (let i = 0; i <= 200; i++) { const x = i / 200; c[i ? 'lineTo' : 'moveTo'](x0 + x * (x1 - x0), y0 + s * A * Math.sin(n * Math.PI * x)); } c.stroke(); });
      c.strokeStyle = '#0f9b8e'; c.lineWidth = 3 * k; c.beginPath(); for (let i = 0; i <= 300; i++) { const x = i / 300; c[i ? 'lineTo' : 'moveTo'](x0 + x * (x1 - x0), y0 + A * ph * Math.sin(n * Math.PI * x) + (r.amp < .3 ? Math.sin(x * 40 + now / 60) * 1.2 * k : 0)); } c.stroke();
      if (r.amp > 0.7) { c.fillStyle = '#e03131'; for (let j = 0; j <= r.n; j++) { c.beginPath(); c.arc(x0 + j / r.n * (x1 - x0), y0, 4 * k, 0, 7); c.fill(); } c.fillStyle = ink; c.font = `${11 * k}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(`${r.n + 1} عقد · ${r.n} بطون`, W / 2, H - 8 * k); }
      c.fillStyle = '#868e96'; c.font = `${10 * k}px Cairo, sans-serif`; c.textAlign = 'right'; c.fillText(`T = ${st.Tn} N`, W - 6 * k, H - 8 * k); }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return; const pts = (rec || []).filter(r => r['رنين'] === '✔' && +r['T (N)'] === st.Tn && +r['μ (g/m)'] === st.mu && +r['L (m)'] === st.L).map(r => [+r['n'], +r['f (Hz)']]), k = labFitO(pts);
    plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [8, 8 * k]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, 8], y:[0, Math.max(100, ...pts.map(p => p[1] * 1.2))], xl:'n', yl:`f (Hz)${k ? ` — الميل = v/2L ⇒ v ≈ ${(k * 2 * st.L).toFixed(1)} m/s` : ''}`}); },
  act(st, a, ctx) {
    setK(st, a);
    if (a.act === 'tune') { const r = LE.stringResponse(st.f, st.Tn, st.mu / 1000, st.L), next = Math.min(400, LE.harmonic(r.amp > 0.7 ? r.n + 1 : Math.max(1, r.n), st.Tn, st.mu / 1000, st.L)); st.f = Math.round(next * 2) / 2; }
    if (a.act === 'rec') { const r = LE.stringResponse(st.f, st.Tn, st.mu / 1000, st.L), v = LE.waveSpeed(st.Tn, st.mu / 1000), res = r.amp > 0.7;
      ctx.record({'T (N)':st.Tn, 'μ (g/m)':st.mu, 'L (m)':st.L, 'f (Hz)':st.f, 'n':res ? r.n : '—', 'λ = 2L/n (m)':res ? (2 * st.L / r.n).toFixed(3) : '—', 'v = fλ (m/s)':res ? (st.f * 2 * st.L / r.n).toFixed(1) : '—', 'v = √(T/μ)':v.toFixed(1), 'رنين':res ? '✔' : '✘'});
      res ? ctx.ok(`v = fλ = ${st.f} × ${(2 * st.L / r.n).toFixed(3)} = ${(st.f * 2 * st.L / r.n).toFixed(1)} m/s، و √(T/μ) = ${v.toFixed(1)} m/s.`) : ctx.warn('لست عند الرنين (السعة صغيرة). غيّر التردد أو استخدم زر «اقفز للتوافقية».'); }
  },
  explain:st => { const v = LE.waveSpeed(st.Tn, st.mu / 1000); return `الموجة الصادرة من الهزاز تنعكس عند البكرة فتتداخل مع الموجة الساقطة. عندما يكون طول الوتر عددًا صحيحًا من أنصاف الأطوال الموجية (L = nλ/2) يحدث رنين وتتكون موجة موقوفة بعقد ثابتة. السرعة تعتمد على الوتر فقط: v = √(T/μ) = √(${st.Tn} ÷ ${(st.mu / 1000).toFixed(4)}) = ${v.toFixed(1)} m/s، لذلك fₙ = n × ${(v / 2 / st.L).toFixed(1)} Hz. النموذج يعطي سعة رنين بمعامل جودة محدود بدل سعة لا نهائية.`; },
  equations:['v = √(T ÷ μ)', 'v = f λ', 'L = n λ ÷ 2', 'fₙ = n v ÷ 2L']});

/* 22) الحث الكهرومغناطيسي */
const IND_A = 0.02, IND_Z = 0.15;
const indPeak = st => { let mx = 0; for (let z = -0.06; z <= 0.06; z += 0.0005) mx = Math.max(mx, Math.abs(LE.inducedEMF(st.N, st.md, IND_A, z, st.v))); return mx; };
exp({id:'induct', subject:'phys', grade:'12', unit:'الكهرومغناطيسية', lesson:'الحث الكهرومغناطيسي وقانون فاراداي ولنز', title:'الحث الكهرومغناطيسي: مغناطيس يعبر ملفًا', icon:'🧲', minRec:3,
  objectives:['توليد قوة دافعة كهربائية حثية بحركة مغناطيس.', 'دراسة أثر السرعة وعدد اللفات وشدة المغناطيس.', 'تفسير اتجاه التيار الحثي بقانون لنز.'],
  concepts:['التدفق المغناطيسي Φ', 'قانون فاراداي', 'قانون لنز', 'القوة الدافعة الحثية ε'],
  safety:['المغانط القوية تجذب الأدوات المعدنية بعنف وتتلف البطاقات المغناطيسية.'],
  tools:[['ملف لولبي', 'نصف قطره 2 cm وعدد لفاته من 50 إلى 1000.'], ['مغناطيس قضيبي', 'يعبر الملف بسرعة ثابتة.'], ['جلفانومتر صفري المنتصف', 'تنحرف إبرته يمينًا أو يسارًا حسب اتجاه التيار.'], ['راسم الإشارة', 'يرسم ε مع الزمن (الحركة معروضة ببطء ×0.25).']],
  hints:['ε = −N dΦ/dt: لا يتولد شيء إذا لم يتغير التدفق.', 'ضاعف السرعة: تتضاعف القمة ويقل زمن النبضة للنصف.', 'عند خروج المغناطيس ينعكس اتجاه التيار (لنز).'],
  questions:[{q:'تزداد القوة الدافعة الحثية عند:', o:['إبطاء المغناطيس', 'زيادة سرعة المغناطيس أو عدد اللفات', 'تثبيت المغناطيس داخل الملف', 'إنقاص عدد اللفات'], a:1},
    {q:'عندما يكون المغناطيس ساكنًا داخل الملف فإن ε:', o:['أكبر ما يمكن', 'سالبة دائمًا', 'تساوي صفرًا', 'تساوي N'], a:2},
    {q:'ينعكس اتجاه التيار الحثي عندما:', o:['يدخل المغناطيس ثم يخرج من الملف', 'تزيد اللفات', 'يزيد التيار', 'لا ينعكس أبدًا'], a:0}],
  init:() => ({N:200, v:0.5, md:2, pole:'N', run:false, z:-IND_Z, trace:[], peak:0, done:false, gr:'trace'}),
  view(st) { const sgn = st.pole === 'N' ? 1 : -1, emf = sgn * LE.inducedEMF(st.N, st.md, IND_A, st.z, st.v) * (st.run ? 1 : 0), phi = sgn * LE.dipoleFlux(st.md, IND_A, st.z), pk = indPeak(st);
    return `<div class="lx2"><div>
      ${U.rng('N', 'عدد لفات الملف N', st.N, 50, 1000, 50, 'لفة')}
      ${U.rng('v', 'سرعة المغناطيس v', st.v, 0.1, 2, 0.1, 'm/s', st.v.toFixed(1))}
      ${U.rng('md', 'شدة المغناطيس (العزم)', st.md, 0.5, 5, 0.5, 'A·m²')}
      ${U.lab('القطب الذي يدخل أولًا')}${U.seg('pole', [['N', 'الشمالي N'], ['S', 'الجنوبي S']], st.pole)}
      ${U.btns([['go', st.run ? '⏸ إيقاف' : '▶ حرّك المغناطيس عبر الملف', 'btn-teal'], ['rec', '📝 سجّل', 'btn-gold', !st.done || st.run]])}
      ${U.disp([['Φ (لفة واحدة)', (phi * 1e6).toFixed(2), 'μWb', '', 'phi'], ['ε الآن', (emf * 1000).toFixed(1), 'mV', 'hi', 'emf'], ['ε القصوى (نظريًا)', (pk * 1000).toFixed(1), 'mV']])}</div>
      <div class="lbench"><canvas class="lcv wide" data-anim></canvas></div></div>
      <div style="margin-top:10px">${U.seg('gr', [['trace', 'ε مع الزمن'], ['peaks', 'ε القصوى مقابل v (قياساتك)']], st.gr)}</div>
      <div class="lgraph"><canvas data-plot></canvas></div>`; },
  mount(st, root, ctx) { const ink = css('--ink') || '#123'; let acc = 0;
    loop(root, dt => { const cv = root.querySelector('[data-anim]'); if (!cv) return; const sgn = st.pole === 'N' ? 1 : -1, pk = indPeak(st);
      if (st.run) { const h = dt * 0.25; st.z += st.v * h; acc += h; const e = sgn * LE.inducedEMF(st.N, st.md, IND_A, st.z, st.v); st.peak = Math.max(st.peak, Math.abs(e));
        if (acc >= 0.004 / Math.max(st.v, 0.1) * 0.5) { acc = 0; st.trace.push([+((st.z + IND_Z) / st.v).toFixed(4), +(e * 1000).toFixed(2)]); if (st.trace.length > 600) st.trace.shift(); }
        live(root, 'emf', (e * 1000).toFixed(1)); live(root, 'phi', (sgn * LE.dipoleFlux(st.md, IND_A, st.z) * 1e6).toFixed(2)); this.draw(st, root);
        if (st.z >= IND_Z) { st.run = false; st.done = true; ctx.ok(`عبر المغناطيس الملف. القمة المقيسة ${(st.peak * 1000).toFixed(1)} mV – لاحظ النبضتين المتعاكستين.`); ctx.refresh(); } }
      const {c, W, H, k} = cvFit(cv), sc = (W - 60 * k) / (2 * IND_Z), cx = W / 2, cy = H * 0.42, X = z => cx + z * sc, e = st.run ? sgn * LE.inducedEMF(st.N, st.md, IND_A, st.z, st.v) : 0;
      const turns = Math.max(4, Math.min(24, Math.round(st.N / 40))), cw = 0.06 * sc, ch = 70 * k;
      c.strokeStyle = '#b5651d'; c.lineWidth = 2.5 * k; for (let i = 0; i < turns; i++) { const x = cx - cw / 2 + i / (turns - 1) * cw; c.beginPath(); c.ellipse(x, cy, 6 * k, ch / 2, 0, Math.PI / 2, Math.PI * 1.5); c.stroke(); }
      const mw = 0.08 * sc, mx = X(st.z); c.fillStyle = st.pole === 'N' ? '#e03131' : '#1c7ed6'; c.fillRect(mx, cy - 12 * k, mw / 2, 24 * k); c.fillStyle = st.pole === 'N' ? '#1c7ed6' : '#e03131'; c.fillRect(mx - mw / 2, cy - 12 * k, mw / 2, 24 * k);
      c.fillStyle = '#fff'; c.font = `700 ${12 * k}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(st.pole, mx + mw / 4, cy + 4 * k); c.fillText(st.pole === 'N' ? 'S' : 'N', mx - mw / 4, cy + 4 * k);
      for (let i = 0; i < turns; i++) { const x = cx - cw / 2 + i / (turns - 1) * cw; c.strokeStyle = '#d9480f'; c.beginPath(); c.ellipse(x, cy, 6 * k, ch / 2, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); }
      const gx = cx, gy = H - 34 * k, R = 30 * k, scale = Math.max(pk, 1e-6), ang = Math.max(-1, Math.min(1, e / scale)) * 1.1;
      c.strokeStyle = ink; c.lineWidth = 1.5 * k; c.beginPath(); c.arc(gx, gy, R, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.fillStyle = '#868e96'; c.fillText('0', gx, gy - R - 4 * k);
      c.strokeStyle = '#e03131'; c.lineWidth = 2.5 * k; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + R * Math.sin(ang), gy - R * Math.cos(ang)); c.stroke(); c.fillStyle = ink; c.beginPath(); c.arc(gx, gy, 3 * k, 0, 7); c.fill();
      c.strokeStyle = '#868e96'; c.lineWidth = 1.5 * k; c.beginPath(); c.moveTo(cx - cw / 2, cy + ch / 2); c.lineTo(gx - R, gy); c.moveTo(cx + cw / 2, cy + ch / 2); c.lineTo(gx + R, gy); c.stroke(); }); },
  draw(st, root, d, rec) { const cv = root.querySelector('[data-plot]'); if (!cv) return;
    if (st.gr === 'peaks') { const pts = (rec || []).filter(r => +r['N'] === st.N && +r['العزم (A·m²)'] === st.md).map(r => [+r['v (m/s)'], +r['ε القصوى (mV)']]), k = labFitO(pts);
      return plot(cv, [{pts, color:'#0f9b8e', dots:true, line:false}, ...(k ? [{pts:[[0, 0], [2, 2 * k]], color:'#c9a227', dash:true, w:1.5}] : [])], {x:[0, 2.1], y:[0, Math.max(50, ...pts.map(p => p[1] * 1.2))], xl:'v (m/s)', yl:'ε القصوى (mV)'}); }
    const T = 2 * IND_Z / st.v, pk = indPeak(st) * 1000; plot(cv, [{pts:[[0, 0], [T, 0]], color:'#adb5bd', w:1}, {pts:st.trace, color:'#7048e8', w:2.5}], {x:[0, T], y:[-pk * 1.2 || -1, pk * 1.2 || 1], xl:'t (s)', yl:'ε (mV)'}); },
  act(st, a, ctx) {
    if (a.k === 'gr') { st.gr = a.v; return; }
    if (setK(st, a, ['pole'])) { st.run = false; st.z = -IND_Z; st.trace = []; st.peak = 0; st.done = false; }
    if (a.act === 'go') { if (st.z >= IND_Z || st.done) { st.z = -IND_Z; st.trace = []; st.peak = 0; st.done = false; } st.run = !st.run; }
    if (a.act === 'rec') { const first = st.trace.find(p => Math.abs(p[1]) > st.peak * 500);
      ctx.record({'N':st.N, 'v (m/s)':st.v, 'العزم (A·m²)':st.md, 'القطب الداخل':st.pole, 'ε القصوى (mV)':(st.peak * 1000).toFixed(1), 'إشارة النبضة الأولى':first ? (first[1] > 0 ? '+' : '−') : '—', 'زمن العبور (s)':(2 * IND_Z / st.v).toFixed(2)});
      const rows = ctx.rows(); if (rows.length >= 2) { const [p, q] = rows.slice(-2); for (const kk of ['N', 'v (m/s)', 'العزم (A·m²)']) if (+p[kk] !== +q[kk] && ['N', 'v (m/s)', 'العزم (A·m²)'].filter(x => +p[x] !== +q[x]).length === 1) ctx.ok(`عند تغيير ${kk} بنسبة ×${(+q[kk] / +p[kk]).toFixed(2)} تغيرت ε القصوى بنسبة ×${(+q['ε القصوى (mV)'] / +p['ε القصوى (mV)']).toFixed(2)} ⇒ علاقة طردية.`); } }
  },
  explain:st => `عند اقتراب المغناطيس يزداد التدفق خلال الملف فتتولد ε = −N·dΦ/dt، ويكون التيار الحثي في اتجاه يولّد مجالًا يعاكس الاقتراب (لنز). في المنتصف يكون التدفق أعظم لكنه لا يتغير لحظيًا فتكون ε = صفرًا، ثم عند الابتعاد يقل التدفق فينعكس اتجاه التيار. القمة تتناسب طرديًا مع N (${st.N}) والسرعة (${st.v} m/s) وشدة المغناطيس. نمذجنا المغناطيس كثنائي قطب على محور الملف: Φ = μ₀m·a² ÷ 2(a² + z²)^{3/2}.`,
  equations:['ε = −N · dΦ/dt', 'Φ = B · A · cosθ', 'ε ∝ N · v']});

})();

;/* ==== board-sci.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB SMART BOARD – الأدوات العلمية (دوال خالصة)
   محرر المعادلات (كيمياء/فيزياء) · موازنة المعادلات · الرسومات المعملية والدوائر · الخلفيات · كاتب PDF
   ========================================================= */
(function (root) {
  /* ---------- 1) تنسيق المعادلات: نص → مقاطع (عادي/سفلي/علوي) ---------- */
  const GREEK = {alpha:'α', beta:'β', gamma:'γ', Gamma:'Γ', delta:'δ', Delta:'Δ', epsilon:'ε', theta:'θ', lambda:'λ', mu:'μ', nu:'ν', pi:'π', rho:'ρ', sigma:'σ', Sigma:'Σ', tau:'τ', phi:'φ', Phi:'Φ', omega:'ω', Omega:'Ω', eta:'η',
    sum:'∑', sqrt:'√', inf:'∞', deg:'°', pm:'±', times:'×', div:'÷', approx:'≈', le:'≤', ge:'≥', ne:'≠', cdot:'·', prop:'∝', int:'∫', partial:'∂', nabla:'∇', angle:'∠', perp:'⊥', para:'∥', therefore:'∴', heat:'Δ'};
  const ARROWS = [['<=>', '⇌'], ['<->', '⇄'], ['->', '→'], ['<-', '←'], ['=>', '⇒'], ['>=', '≥'], ['<=', '≤'], ['!=', '≠'], ['+-', '±'], ['~=', '≈']];
  function eqRuns(src, mode = 'chem') {
    let s = String(src || '');
    s = s.replace(/\\vec\{?([A-Za-z])\}?/g, '$1⃗').replace(/\\([A-Za-z]+)/g, (m, n) => GREEK[n] ?? m);
    for (const [a, b] of ARROWS) s = s.split(a).join(b);
    const runs = []; const push = (t, v) => { if (!t) return; const l = runs[runs.length - 1]; if (l && l.v === v) l.t += t; else runs.push({t, v}); };
    const grab = i => { if (s[i] === '{') { const j = s.indexOf('}', i); const e = j < 0 ? s.length : j; return [s.slice(i + 1, e), e + 1]; }
      const m = /^[0-9]*[+\-−]|^[0-9.]+|^[A-Za-z]|^./.exec(s.slice(i)); return m ? [m[0], i + m[0].length] : ['', i]; };
    let i = 0, afterDot = false;
    while (i < s.length) {
      const ch = s[i];
      if (ch === '_' || ch === '^') { const [t, j] = grab(i + 1); push(t.replace(/-/g, '−'), ch === '_' ? 'b' : 'p'); i = j; continue; }
      if (mode === 'chem') {
        if ((ch === '.' || ch === '*' || ch === '·') && /[A-Za-z0-9)\]]/.test(s[i - 1] || '') && /[0-9A-Z(]/.test(s[i + 1] || '')) { push('·', 'n'); i++; afterDot = true; continue; }
        if (/[0-9]/.test(ch) && /[A-Za-z)\]]/.test(s[i - 1] || '') && !afterDot) { let j = i; while (j < s.length && /[0-9]/.test(s[j])) j++; push(s.slice(i, j), 'b'); i = j; continue; }
        if (!/[0-9]/.test(ch)) afterDot = false;
      }
      push(ch, 'n'); i++;
    }
    return runs;
  }
  // رسم المقاطع على canvas: يعيد العرض الكلي. x,y = خط الأساس من اليسار
  function drawEq(ctx, runs, x, y, size, color, font = 'Cairo, "Segoe UI", sans-serif') {
    ctx.save(); ctx.fillStyle = color; ctx.textBaseline = 'alphabetic'; ctx.direction = 'ltr'; ctx.textAlign = 'left'; let cx = x;
    for (const r of runs) { const sz = r.v === 'n' ? size : size * 0.62, dy = r.v === 'b' ? size * 0.28 : r.v === 'p' ? -size * 0.42 : 0;
      ctx.font = `${Math.round(sz * 100) / 100}px ${font}`; ctx.fillText(r.t, cx, y + dy); cx += ctx.measureText(r.t).width; }
    ctx.restore(); return cx - x;
  }
  const eqHTML = (src, mode) => eqRuns(src, mode).map(r => { const t = String(r.t).replace(/[&<>]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;'}[c])); return r.v === 'b' ? `<sub>${t}</sub>` : r.v === 'p' ? `<sup>${t}</sup>` : t; }).join('');

  /* ---------- 2) موازنة المعادلات الكيميائية (حذف غاوسي بكسور دقيقة) ---------- */
  function parseFormula(f) {
    let s = String(f).trim().replace(/\((s|l|g|aq)\)\s*$/i, '').replace(/[·*]/g, '.');
    if (/^e\^?\{?[-−]\}?$/.test(s)) return {'(+)':-1};
    let charge = 0; const cm = /\^?\{?([0-9]*)([+\-−])\}?$/.exec(s);
    if (cm && (s.includes('^') || /[A-Za-z)\]][0-9]*[+\-−]$/.test(s))) { charge = (cm[1] ? +cm[1] : 1) * (cm[2] === '+' ? 1 : -1); s = s.slice(0, cm.index).replace(/\^$/, ''); }
    const parts = s.split('.'), tot = {};
    for (let part of parts) { let mult = 1; const lm = /^(\d+)/.exec(part); if (lm && parts.length > 1) { mult = +lm[1]; part = part.slice(lm[1].length); }
      const stack = [{}]; let i = 0;
      while (i < part.length) { const c = part[i];
        if (c === '(' || c === '[') { stack.push({}); i++; continue; }
        if (c === ')' || c === ']') { i++; let n = ''; while (/[0-9]/.test(part[i] || '')) n += part[i++]; const g = stack.pop(), top = stack[stack.length - 1]; for (const k in g) top[k] = (top[k] || 0) + g[k] * (n ? +n : 1); continue; }
        const m = /^[A-Z][a-z]?/.exec(part.slice(i)); if (!m) throw new Error('رمز غير مفهوم في «' + f + '»');
        i += m[0].length; let n = ''; while (/[0-9]/.test(part[i] || '')) n += part[i++]; const top = stack[stack.length - 1]; top[m[0]] = (top[m[0]] || 0) + (n ? +n : 1); }
      if (stack.length !== 1) throw new Error('أقواس غير متوازنة في «' + f + '»');
      for (const k in stack[0]) tot[k] = (tot[k] || 0) + stack[0][k] * mult; }
    if (charge) tot['(+)'] = charge;
    return tot;
  }
  const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
  class Fr { constructor(n, d = 1n) { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; this.n = n / g; this.d = d / g; }
    sub(o) { return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); } mul(o) { return new Fr(this.n * o.n, this.d * o.d); } div(o) { return new Fr(this.n * o.d, this.d * o.n); } get z() { return this.n === 0n; } }
  function balance(eq) {
    const sides = String(eq).split(/\s*(?:<=>|⇌|->|→|=)\s*/); if (sides.length !== 2) throw new Error('اكتب المعادلة على صورة: المتفاعلات -> النواتج');
    const strip = x => x.trim().replace(/^\d+\s*/, '');
    const L = sides[0].split(/\s+\+\s+/).map(strip).filter(Boolean), R = sides[1].split(/\s+\+\s+/).map(strip).filter(Boolean);
    if (!L.length || !R.length) throw new Error('أحد طرفي المعادلة فارغ');
    const sp = [...L, ...R], comp = sp.map(parseFormula), els = [...new Set(comp.flatMap(c => Object.keys(c)))];
    const M = els.map(e => sp.map((_, j) => new Fr(BigInt((comp[j][e] || 0) * (j < L.length ? 1 : -1)))));
    const rows = M.length, cols = sp.length, piv = []; let r = 0;
    for (let c = 0; c < cols && r < rows; c++) { let p = r; while (p < rows && M[p][c].z) p++; if (p === rows) continue; [M[r], M[p]] = [M[p], M[r]];
      const pv = M[r][c]; M[r] = M[r].map(v => v.div(pv)); for (let i = 0; i < rows; i++) if (i !== r && !M[i][c].z) { const f = M[i][c]; M[i] = M[i].map((v, k) => v.sub(f.mul(M[r][k]))); } piv.push(c); r++; }
    const free = [...Array(cols).keys()].filter(c => !piv.includes(c));
    if (free.length !== 1) throw new Error(free.length ? 'المعادلة لها أكثر من موازنة ممكنة – راجع الصيغ' : 'لا يمكن موازنة هذه المعادلة – تأكد من الصيغ والطرفين');
    const fc = free[0], x = Array(cols).fill(null); x[fc] = new Fr(1n); piv.forEach((c, i) => { x[c] = new Fr(-M[i][fc].n, M[i][fc].d); });
    let l = 1n; for (const v of x) l = l * v.d / gcd(l, v.d); let ints = x.map(v => v.n * (l / v.d)); const sg = ints[0] < 0n ? -1n : 1n; ints = ints.map(v => v * sg);
    if (ints.some(v => v <= 0n)) throw new Error('لا توجد موازنة بمعاملات موجبة – راجع الطرفين');
    let g = ints[0]; for (const v of ints) g = gcd(g, v); ints = ints.map(v => Number(v / g));
    const fmt = (arr, off) => arr.map((s, i) => (ints[i + off] === 1 ? '' : ints[i + off]) + s).join(' + ');
    return {coefs:ints, text:`${fmt(L, 0)} -> ${fmt(R, L.length)}`};
  }

  /* ---------- 3) الرسومات المعملية والعلمية (تُرسم داخل صندوق w×h) ---------- */
  const STAMPS = {
    beaker:{n:'كأس زجاجي', g:'chem', r:0.9, d(c, w, h) { c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .06, 0); c.lineTo(w * .1, h * .06); c.lineTo(w * .1, h * .94); c.quadraticCurveTo(w * .1, h, w * .2, h); c.lineTo(w * .8, h); c.quadraticCurveTo(w * .9, h, w * .9, h * .94); c.lineTo(w * .9, h * .06); c.lineTo(w * .94, 0); c.lineTo(w, 0); c.stroke(); c.globalAlpha *= .18; c.fillRect(w * .1, h * .45, w * .8, h * .55); c.globalAlpha /= .18; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(w * .78, h * (.2 + i * .14)); c.lineTo(w * .9, h * (.2 + i * .14)); c.stroke(); } }},
    flask:{n:'دورق مخروطي', g:'chem', r:0.75, d(c, w, h) { c.beginPath(); c.moveTo(w * .38, 0); c.lineTo(w * .38, h * .35); c.lineTo(0, h * .95); c.quadraticCurveTo(0, h, w * .06, h); c.lineTo(w * .94, h); c.quadraticCurveTo(w, h, w, h * .95); c.lineTo(w * .62, h * .35); c.lineTo(w * .62, 0); c.stroke(); c.globalAlpha *= .18; c.beginPath(); c.moveTo(w * .2, h * .65); c.lineTo(w * .8, h * .65); c.lineTo(w, h * .97); c.lineTo(0, h * .97); c.fill(); c.globalAlpha /= .18; }},
    tube:{n:'أنبوب اختبار', g:'chem', r:0.28, d(c, w, h) { c.beginPath(); c.moveTo(0, 0); c.lineTo(0, h - w / 2); c.arc(w / 2, h - w / 2, w / 2, Math.PI, 0, true); c.lineTo(w, 0); c.stroke(); c.globalAlpha *= .2; c.fillRect(0, h * .55, w, h * .45 - w / 2); c.beginPath(); c.arc(w / 2, h - w / 2, w / 2, 0, Math.PI); c.fill(); c.globalAlpha /= .2; }},
    burette:{n:'سحاحة', g:'chem', r:0.18, d(c, w, h) { c.strokeRect(w * .2, 0, w * .6, h * .82); for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(w * .2, h * .08 * i); c.lineTo(w * .5, h * .08 * i); c.stroke(); } c.fillRect(0, h * .83, w, h * .04); c.beginPath(); c.moveTo(w * .4, h * .87); c.lineTo(w * .5, h); c.lineTo(w * .6, h * .87); c.stroke(); }},
    bunsen:{n:'موقد بنزن', g:'chem', r:0.5, d(c, w, h) { c.strokeRect(w * .4, h * .3, w * .2, h * .6); c.beginPath(); c.moveTo(w * .1, h); c.lineTo(w * .9, h); c.lineTo(w * .75, h * .9); c.lineTo(w * .25, h * .9); c.closePath(); c.stroke(); c.save(); c.fillStyle = '#ff922b'; c.beginPath(); c.moveTo(w * .5, 0); c.quadraticCurveTo(w * .7, h * .18, w * .58, h * .3); c.lineTo(w * .42, h * .3); c.quadraticCurveTo(w * .3, h * .18, w * .5, 0); c.fill(); c.restore(); }},
    galv:{n:'خلية جلفانية', g:'chem', r:1.6, d(c, w, h) { const b = (x) => { c.beginPath(); c.moveTo(x, h * .35); c.lineTo(x, h); c.lineTo(x + w * .36, h); c.lineTo(x + w * .36, h * .35); c.stroke(); c.globalAlpha *= .15; c.fillRect(x, h * .55, w * .36, h * .45); c.globalAlpha /= .15; }; b(0); b(w * .64);
      c.fillRect(w * .12, h * .2, w * .05, h * .65); c.fillRect(w * .83, h * .2, w * .05, h * .65); c.lineWidth *= 3; c.beginPath(); c.moveTo(w * .26, h * .75); c.lineTo(w * .26, h * .42); c.lineTo(w * .74, h * .42); c.lineTo(w * .74, h * .75); c.stroke(); c.lineWidth /= 3;
      c.beginPath(); c.moveTo(w * .145, h * .2); c.lineTo(w * .145, 0); c.lineTo(w * .855, 0); c.lineTo(w * .855, h * .2); c.stroke(); c.beginPath(); c.arc(w * .5, 0, h * .09, 0, 7); c.fillStyle = '#fff'; c.fill(); c.stroke(); c.fillStyle = c.strokeStyle; c.font = `${h * .1}px sans-serif`; c.textAlign = 'center'; c.fillText('V', w * .5, h * .035); c.font = `${h * .08}px sans-serif`; c.fillText('قنطرة ملحية', w * .5, h * .38); c.fillText('(−) أنود', w * .145, h * .15); c.fillText('كاثود (+)', w * .855, h * .15); }},
    elec:{n:'خلية تحليل كهربائي', g:'chem', r:1.1, d(c, w, h) { c.beginPath(); c.moveTo(0, h * .3); c.lineTo(0, h); c.lineTo(w, h); c.lineTo(w, h * .3); c.stroke(); c.globalAlpha *= .15; c.fillRect(0, h * .5, w, h * .5); c.globalAlpha /= .15; c.fillRect(w * .2, h * .2, w * .07, h * .65); c.fillRect(w * .73, h * .2, w * .07, h * .65);
      c.beginPath(); c.moveTo(w * .235, h * .2); c.lineTo(w * .235, h * .05); c.lineTo(w * .44, h * .05); c.moveTo(w * .56, h * .05); c.lineTo(w * .765, h * .05); c.lineTo(w * .765, h * .2); c.stroke(); c.lineWidth *= 2; c.beginPath(); c.moveTo(w * .46, 0); c.lineTo(w * .46, h * .1); c.moveTo(w * .54, h * .02); c.lineTo(w * .54, h * .08); c.stroke(); c.lineWidth /= 2; }},
    battery:{n:'بطارية', g:'phys', r:2, d(c, w, h) { c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w * .44, h / 2); c.moveTo(w * .56, h / 2); c.lineTo(w, h / 2); c.stroke(); c.lineWidth *= 2; c.beginPath(); c.moveTo(w * .44, 0); c.lineTo(w * .44, h); c.stroke(); c.lineWidth *= 2; c.beginPath(); c.moveTo(w * .56, h * .25); c.lineTo(w * .56, h * .75); c.stroke(); c.lineWidth /= 4; }},
    resistor:{n:'مقاومة', g:'phys', r:3, d(c, w, h) { c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w * .2, h / 2); for (let i = 0; i < 6; i++) c.lineTo(w * (.2 + .1 * i + .05), i % 2 ? h : 0); c.lineTo(w * .8, h / 2); c.lineTo(w, h / 2); c.stroke(); }},
    bulb:{n:'مصباح', g:'phys', r:1, d(c, w, h) { const r = Math.min(w, h) * .35; c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.stroke(); c.beginPath(); c.moveTo(w / 2 - r * .7, h / 2 - r * .7); c.lineTo(w / 2 + r * .7, h / 2 + r * .7); c.moveTo(w / 2 + r * .7, h / 2 - r * .7); c.lineTo(w / 2 - r * .7, h / 2 + r * .7); c.moveTo(0, h / 2); c.lineTo(w / 2 - r, h / 2); c.moveTo(w / 2 + r, h / 2); c.lineTo(w, h / 2); c.stroke(); }},
    switch:{n:'مفتاح', g:'phys', r:2.5, d(c, w, h) { c.beginPath(); c.moveTo(0, h * .8); c.lineTo(w * .3, h * .8); c.lineTo(w * .68, h * .1); c.moveTo(w * .7, h * .8); c.lineTo(w, h * .8); c.stroke(); c.beginPath(); c.arc(w * .3, h * .8, h * .08, 0, 7); c.arc(w * .7, h * .8, h * .08, 0, 7); c.fill(); }},
    ammeter:{n:'أميتر', g:'phys', r:1, d(c, w, h) { meter(c, w, h, 'A'); }},
    voltmeter:{n:'فولتميتر', g:'phys', r:1, d(c, w, h) { meter(c, w, h, 'V'); }},
    capacitor:{n:'مكثف', g:'phys', r:2, d(c, w, h) { c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w * .45, h / 2); c.moveTo(w * .55, h / 2); c.lineTo(w, h / 2); c.stroke(); c.lineWidth *= 2; c.beginPath(); c.moveTo(w * .45, 0); c.lineTo(w * .45, h); c.moveTo(w * .55, 0); c.lineTo(w * .55, h); c.stroke(); c.lineWidth /= 2; }},
    lens:{n:'عدسة محدبة', g:'phys', r:0.3, d(c, w, h) { c.beginPath(); c.moveTo(w / 2, 0); c.quadraticCurveTo(w * 1.3, h / 2, w / 2, h); c.quadraticCurveTo(-w * .3, h / 2, w / 2, 0); c.stroke(); c.globalAlpha *= .15; c.fill(); c.globalAlpha /= .15; }},
    mirror:{n:'مرآة مقعرة', g:'phys', r:0.3, d(c, w, h) { c.beginPath(); c.moveTo(w * .2, 0); c.quadraticCurveTo(w * 1.2, h / 2, w * .2, h); c.stroke(); for (let i = 0; i < 10; i++) { const t = (i + .5) / 10, x = .2 * w + 2 * t * (1 - t) * w, y = t * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * .15, y - h * .03); c.stroke(); } }},
    magnet:{n:'مغناطيس', g:'phys', r:3, d(c, w, h) { c.save(); c.fillStyle = '#e03131'; c.fillRect(0, 0, w / 2, h); c.fillStyle = '#1c7ed6'; c.fillRect(w / 2, 0, w / 2, h); c.fillStyle = '#fff'; c.font = `bold ${h * .6}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('N', w / 4, h / 2); c.fillText('S', w * .75, h / 2); c.restore(); c.strokeRect(0, 0, w, h); }},
    spring:{n:'نابض', g:'phys', r:3, d(c, w, h) { c.beginPath(); c.moveTo(0, h / 2); for (let i = 0; i <= 40; i++) { const t = i / 40; c.lineTo(w * (.1 + .8 * t), h / 2 + Math.sin(t * Math.PI * 16) * h / 2); } c.lineTo(w, h / 2); c.stroke(); }},
    incline:{n:'مستوى مائل', g:'phys', r:1.7, d(c, w, h) { c.beginPath(); c.moveTo(0, h); c.lineTo(w, h); c.lineTo(w, 0); c.closePath(); c.stroke(); c.strokeRect(w * .45, h * .18, w * .16, h * .2); c.beginPath(); c.arc(0, h, w * .15, -Math.atan(h / w), 0); c.stroke(); }},
    axes:{n:'محوران x–y', g:'phys', r:1.3, d(c, w, h) { c.beginPath(); c.moveTo(w * .08, h); c.lineTo(w * .08, 0); c.moveTo(0, h * .92); c.lineTo(w, h * .92); c.stroke(); arrowHead(c, w * .08, h * .1, w * .08, 0, h * .05); arrowHead(c, w * .9, h * .92, w, h * .92, h * .05); c.font = `${h * .07}px sans-serif`; c.fillText('y', w * .11, h * .06); c.fillText('x', w * .95, h * .88); for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(w * .08 + i * w * .09, h * .92); c.lineTo(w * .08 + i * w * .09, h * .94); c.moveTo(w * .06, h * .92 - i * h * .09); c.lineTo(w * .08, h * .92 - i * h * .09); c.stroke(); } }},
    benzene:{n:'حلقة البنزين', g:'chem', r:1.15, d(c, w, h) { const R = Math.min(w / 2, h / 2) * .95, cx = w / 2, cy = h / 2, p = i => [cx + R * Math.cos(Math.PI / 6 + i * Math.PI / 3), cy + R * Math.sin(Math.PI / 6 + i * Math.PI / 3)]; c.beginPath(); for (let i = 0; i <= 6; i++) c[i ? 'lineTo' : 'moveTo'](...p(i)); c.stroke(); c.beginPath(); c.arc(cx, cy, R * .58, 0, 7); c.stroke(); }},
    hexagon:{n:'حلقة سداسية', g:'chem', r:1.15, d(c, w, h) { const R = Math.min(w / 2, h / 2) * .95, cx = w / 2, cy = h / 2; c.beginPath(); for (let i = 0; i <= 6; i++) c[i ? 'lineTo' : 'moveTo'](cx + R * Math.cos(Math.PI / 6 + i * Math.PI / 3), cy + R * Math.sin(Math.PI / 6 + i * Math.PI / 3)); c.stroke(); }},
    chain:{n:'سلسلة كربونية (زجزاج)', g:'chem', r:3, d(c, w, h) { c.beginPath(); for (let i = 0; i <= 6; i++) c[i ? 'lineTo' : 'moveTo'](w * i / 6, i % 2 ? 0 : h); c.stroke(); }},
    dbond:{n:'رابطة ثنائية', g:'chem', r:4, d(c, w, h) { c.beginPath(); c.moveTo(0, h * .25); c.lineTo(w, h * .25); c.moveTo(0, h * .75); c.lineTo(w, h * .75); c.stroke(); }},
    tbond:{n:'رابطة ثلاثية', g:'chem', r:4, d(c, w, h) { c.beginPath(); [0.1, .5, .9].forEach(y => { c.moveTo(0, h * y); c.lineTo(w, h * y); }); c.stroke(); }},
  };
  function meter(c, w, h, L) { const r = Math.min(w, h) * .4; c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.moveTo(0, h / 2); c.lineTo(w / 2 - r, h / 2); c.moveTo(w / 2 + r, h / 2); c.lineTo(w, h / 2); c.stroke(); c.save(); c.font = `bold ${r}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = c.strokeStyle; c.fillText(L, w / 2, h / 2 + r * .05); c.restore(); }
  function arrowHead(c, x1, y1, x2, y2, s) { const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - s * Math.cos(a - .45), y2 - s * Math.sin(a - .45)); c.lineTo(x2 - s * Math.cos(a + .45), y2 - s * Math.sin(a + .45)); c.closePath(); c.fill(); }

  /* ---------- 4) الخلفيات التعليمية ---------- */
  const BGS = {white:'أبيض', lined:'مسطّر', grid:'مربعات', dots:'نقاط', math:'رياضيات (ورق بياني)', chem:'كيمياء (شبكة سداسية)', phys:'فيزياء (محاور وشبكة)', green:'سبورة خضراء', black:'سبورة سوداء', custom:'لون مخصص'};
  const BG_FILL = {green:'#1f3b2d', black:'#15181d'};
  // يرسم نمط الخلفية فوق المستطيل المرئي (إحداثيات العالم). s = مقياس العرض
  function drawBg(c, type, x0, y0, x1, y1, s, ox = 0, oy = 0) {
    const dark = type === 'green' || type === 'black', lw = 1 / s; c.save(); c.lineWidth = lw;
    const line = (col, step, offx = 0) => { c.strokeStyle = col; c.beginPath(); const sx = Math.floor((x0 - ox) / step) * step + ox, sy = Math.floor((y0 - oy) / step) * step + oy;
      for (let x = sx; x <= x1; x += step) { c.moveTo(x + offx, y0); c.lineTo(x + offx, y1); } for (let y = sy; y <= y1; y += step) { c.moveTo(x0, y); c.lineTo(x1, y); } c.stroke(); };
    if (type === 'lined') { c.strokeStyle = 'rgba(80,130,200,.35)'; c.beginPath(); const sy = Math.floor((y0 - oy) / 36) * 36 + oy; for (let y = sy; y <= y1; y += 36) { if (y - oy < 80) continue; c.moveTo(x0, y); c.lineTo(x1, y); } c.stroke(); c.strokeStyle = 'rgba(220,60,60,.45)'; c.beginPath(); c.moveTo(ox + 90, y0); c.lineTo(ox + 90, y1); c.stroke(); }
    else if (type === 'grid') line('rgba(80,130,200,.22)', 40);
    else if (type === 'math') { line('rgba(80,160,200,.16)', 10); line('rgba(80,160,200,.34)', 50); }
    else if (type === 'dots') { c.fillStyle = 'rgba(80,100,140,.45)'; const st = 30, sx = Math.floor((x0 - ox) / st) * st + ox, sy = Math.floor((y0 - oy) / st) * st + oy, r = Math.max(1.1, 1.6 / s) ; if ((x1 - x0) / st * (y1 - y0) / st < 60000) for (let x = sx; x <= x1; x += st) for (let y = sy; y <= y1; y += st) c.fillRect(x - r / 2, y - r / 2, r, r); }
    else if (type === 'chem') { c.strokeStyle = 'rgba(120,90,200,.2)'; const a = 30, hh = a * Math.sqrt(3); c.beginPath(); const sy = Math.floor((y0 - oy) / hh) * hh + oy, sx = Math.floor((x0 - ox) / (3 * a)) * 3 * a + ox;
      if ((x1 - x0) * (y1 - y0) / (a * hh) < 40000) for (let y = sy; y <= y1 + hh; y += hh) for (let x = sx; x <= x1 + 3 * a; x += 3 * a) { for (const [dx, dy] of [[0, 0], [1.5 * a, hh / 2]]) { const cx = x + dx, cy = y + dy; for (let i = 0; i < 6; i++) { const t1 = i * Math.PI / 3, t2 = (i + 1) * Math.PI / 3; c.moveTo(cx + a * Math.cos(t1), cy + a * Math.sin(t1)); c.lineTo(cx + a * Math.cos(t2), cy + a * Math.sin(t2)); } } } c.stroke(); }
    else if (type === 'phys') { line('rgba(230,120,40,.15)', 20); line('rgba(230,120,40,.3)', 100); }
    else if (dark) line('rgba(255,255,255,.045)', 80);
    c.restore();
  }

  /* ---------- 5) كاتب PDF مستقل (صفحات JPEG) – يعمل دون إنترنت ---------- */
  function makePdf(pages) {   // pages: [{jpeg:Uint8Array, w, h (بكسل), pw, ph (نقطة)}]
    const enc = new TextEncoder(), chunks = [], offs = []; let len = 0;
    const add = d => { const b = typeof d === 'string' ? enc.encode(d) : d; chunks.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; add(`${n} 0 obj\n`); body(); add('\nendobj\n'); };
    add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'); const N = pages.length, kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
    obj(1, () => add('<< /Type /Catalog /Pages 2 0 R >>')); obj(2, () => add(`<< /Type /Pages /Count ${N} /Kids [${kids}] >>`));
    pages.forEach((p, i) => { const po = 3 + i * 3, co = po + 1, io = po + 2, cs = `q ${p.pw} 0 0 ${p.ph} 0 0 cm /Im0 Do Q`;
      obj(po, () => add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.pw} ${p.ph}] /Resources << /XObject << /Im0 ${io} 0 R >> >> /Contents ${co} 0 R >>`));
      obj(co, () => add(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
      obj(io, () => { add(`<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`); add(p.jpeg); add('\nendstream'); }); });
    const xref = len, total = 3 + N * 3; add(`xref\n0 ${total}\n0000000000 65535 f \n`); for (let i = 1; i < total; i++) add(String(offs[i]).padStart(10, '0') + ' 00000 n \n');
    add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    const out = new Uint8Array(len); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; } return out;
  }

  /* ---------- 6) لوحات الرموز ---------- */
  const SYMBOLS = {
    chem:['→', '⇌', '←', '↑', '↓', 'Δ', '°C', '(s)', '(l)', '(g)', '(aq)', '·', '⁺', '⁻', 'e⁻', 'ΔH', 'K_c', 'pH', '[H^+]', 'mol', 'M', 'mol/L'],
    phys:['Δ', 'λ', 'θ', 'ω', 'Ω', 'μ', 'π', 'ρ', 'σ', 'ε', 'φ', 'α', 'β', 'γ', '∑', '√', '∞', '±', '×', '÷', '≈', '≤', '≥', '≠', '∝', '°', 'v⃗', 'F⃗', 'm/s', 'm/s²', 'N', 'J', 'W', 'Pa', 'Hz', 'V', 'A', 'C', 'T', 'kg'],
  };

  const API = {eqRuns, drawEq, eqHTML, parseFormula, balance, STAMPS, arrowHead, BGS, BG_FILL, drawBg, makePdf, SYMBOLS, GREEK};
  root.SBSci = API; if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);

;/* ==== board-store.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB SMART BOARD – التخزين والمزامنة
   • كل شيء يُحفظ أولًا على الجهاز (IndexedDB) فلا تضيع أي كتابة عند انقطاع الإنترنت.
   • المزامنة مع السحابة تلقائية عند الاتصال، مع كشف التعارض بالإصدار:
     إذا تغيّرت السبورة على جهاز آخر نحتفظ بالنسختين (لا يُحذف شيء أبدًا).
   ========================================================= */
const SBStore = (() => {
  let dbp = null;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('habib-smartboard', 1);
    r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('boards', {keyPath:'id'}); d.createObjectStore('blobs'); d.createObjectStore('meta'); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (st, mode, fn) => { const d = await open(); return new Promise((res, rej) => { const t = d.transaction(st, mode), q = fn(t.objectStore(st)); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('abort')); }); };
  const cloud = () => typeof Cloud !== 'undefined' && Cloud.on && Cloud.uid;
  const me = () => (typeof Cloud !== 'undefined' && Cloud.on) ? Cloud.uid : (typeof currentUser === 'function' ? currentUser()?.id : null);
  const listeners = new Set(); const status = {};   // id → local | saving | synced | offline | conflict | error
  const setStatus = (id, s, msg) => { status[id] = s; listeners.forEach(f => { try { f(id, s, msg); } catch {} }); };
  const newId = () => crypto.randomUUID ? crypto.randomUUID() : 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

  const API = {
    newId, me, status, onStatus(f) { listeners.add(f); return () => listeners.delete(f); },
    async get(id) { return tx('boards', 'readonly', s => s.get(id)); },
    async all() { return (await tx('boards', 'readonly', s => s.getAll())) || []; },
    async mine() { const m = me(); return (await this.all()).filter(b => b.ownerId === m && !b.deleted && !b.ro); },
    async put(b) { b.updatedAt = Date.now(); await tx('boards', 'readwrite', s => s.put(b)); return b; },
    async remove(id) { await tx('boards', 'readwrite', s => s.delete(id)); },
    async getBlob(key) { const b = await tx('blobs', 'readonly', s => s.get(key)); if (b) return b; return this.fetchBlob(key); },
    async putBlob(key, blob) { await tx('blobs', 'readwrite', s => s.put(blob, key)); },
    async meta(k, v) { if (v === undefined) return tx('meta', 'readonly', s => s.get(k)); await tx('meta', 'readwrite', s => s.put(v, k)); },
    /* ملف غير موجود محليًا (سبورة فُتحت من جهاز آخر) → يُنزَّل من السحابة ويُحفظ للعمل دون إنترنت */
    async fetchBlob(key) {
      if (!cloud() || !navigator.onLine) return null;
      const [bid] = key.split('/'), b = await this.get(bid), owner = b?.ownerId || me();
      try { const {data, error} = await Cloud.sb.storage.from('files').download(`${owner}/board/${key}`); if (error || !data) return null; await this.putBlob(key, data); return data; } catch { return null; }
    },
    /* ---------- إنشاء سبورة ---------- */
    blank(opts = {}) {
      const paper = opts.paper || 'wide', [w, h] = PAPER[paper] || PAPER.wide;
      return {id:newId(), ownerId:me(), title:opts.title || 'سبورة جديدة', subject:opts.subject || '', grade:opts.grade || '', classId:opts.classId || null, lesson:opts.lesson || '', date:opts.date || null, period:opts.period ?? null,
        shared:false, mode:opts.mode || 'pages', paper, bg:opts.bg || 'white', bgColor:opts.bgColor || '#ffffff',
        pages:[{id:newId(), w, h, bg:opts.bg || 'white', items:[]}], version:0, rev:1, dirty:true, createdAt:Date.now(), updatedAt:Date.now(), deleted:false, up:{}};
    },
    /* ---------- المزامنة ---------- */
    _timers:{}, _busy:{},
    schedule(b, ms = 2500) { if (!b || b.ro) return; clearTimeout(this._timers[b.id]); if (!cloud()) return setStatus(b.id, 'local'); if (!navigator.onLine) return setStatus(b.id, 'offline'); this._timers[b.id] = setTimeout(() => this.push(b.id).catch(() => {}), ms); },
    async flushAll() { if (!cloud() || !navigator.onLine) return; for (const b of await this.mine()) if (b.dirty) await this.push(b.id).catch(() => {}); for (const b of (await this.all()).filter(x => x.deleted && x.dirty)) await this.push(b.id).catch(() => {}); },
    blobKeys(b) { const ks = new Set(); for (const p of b.pages || []) { if (p.pdf) ks.add(p.pdf.k); if (p.bgImg) ks.add(p.bgImg); for (const it of p.items || []) if (it.t === 'im') ks.add(it.k); } for (const r of b.recs || []) { if (r.a) ks.add(r.a); if (r.ev) ks.add(r.ev); } return [...ks]; },
    row(b) { return {id:b.id, teacher_id:b.ownerId, title:(b.title || 'سبورة').slice(0, 200), subject:b.subject || null, grade:b.grade || null, class_id:b.classId || null, lesson:b.lesson || null, session_date:b.date || null, period:b.period ?? null,
      shared:!!b.shared, deleted:!!b.deleted, thumb:b.thumb || null, updated_at:new Date().toISOString(), data:{v:1, mode:b.mode, paper:b.paper, bg:b.bg, bgColor:b.bgColor, pages:b.pages, recs:b.recs || []}}; },
    fromRow(r, extra = {}) { const d = r.data || {}; return {id:r.id, ownerId:r.teacher_id, title:r.title, subject:r.subject || '', grade:r.grade || '', classId:r.class_id, lesson:r.lesson || '', date:r.session_date, period:r.period, shared:r.shared, deleted:r.deleted,
      thumb:r.thumb, mode:d.mode || 'pages', paper:d.paper || 'wide', bg:d.bg || 'white', bgColor:d.bgColor || '#ffffff', pages:d.pages || null, recs:d.recs || [], version:r.version, rev:1, dirty:false, createdAt:Date.parse(r.created_at) || Date.now(), updatedAt:Date.parse(r.updated_at) || Date.now(), up:{}, ...extra}; },
    async push(id) {
      if (!cloud() || !navigator.onLine) { setStatus(id, cloud() ? 'offline' : 'local'); return; }
      if (this._busy[id]) { this.schedule({id}, 1500); return; }
      this._busy[id] = true;
      try {
        let b = await this.get(id); if (!b || !b.dirty || b.ro || !b.pages) { if (b && !b.dirty) setStatus(id, 'synced'); return; }
        setStatus(id, 'saving'); const rev = b.rev;
        for (const k of this.blobKeys(b)) if (!b.up?.[k]) {   // رفع الصور وملفات PDF أولًا
          const blob = await tx('blobs', 'readonly', s => s.get(k)); if (!blob) continue;
          const {error} = await Cloud.sb.storage.from('files').upload(`${b.ownerId}/board/${k}`, blob, {contentType:blob.type || 'application/octet-stream', upsert:false});
          if (error && !/exists|Duplicate|409/i.test(String(error.message || error.statusCode || error))) throw new Error('تعذّر رفع ملف السبورة: ' + (error.message || error)); b.up = {...(b.up || {}), [k]:true};
        }
        const row = this.row(b); let inserted = false;
        if (!b.version) {
          const {error} = await Cloud.sb.from('boards').insert({...row, version:1});
          if (!error) { b.version = 1; inserted = true; }
          else if (/duplicate|23505/i.test((error.message || '') + (error.code || ''))) b.version = -1;
          else throw error;
        }
        if (!inserted) {
          if (b.version < 0) await this.conflict(b, row);
          else { const {data, error} = await Cloud.sb.from('boards').update({...row, version:b.version + 1}).eq('id', id).eq('version', b.version).select('version');
            if (error) throw error; if (data && data.length) b.version = data[0].version; else await this.conflict(b, row); }
        }
        const cur = await this.get(id); if (cur) { cur.version = b.version; cur.up = b.up; if (cur.rev === rev) cur.dirty = false; await tx('boards', 'readwrite', s => s.put(cur)); }
        setStatus(id, cur && cur.dirty ? 'saving' : 'synced'); if (cur && cur.dirty) this.schedule(cur, 800);
      } catch (e) { setStatus(id, navigator.onLine ? 'error' : 'offline', e.message); }
      finally { this._busy[id] = false; }
    },
    /* تعارض: النسخة على السحابة تغيّرت من جهاز آخر → نحفظها كسبورة مستقلة ثم نرفع نسختنا. لا يضيع شيء. */
    async conflict(b, row) {
      const {data:remote, error} = await Cloud.sb.from('boards').select('*').eq('id', b.id).maybeSingle(); if (error) throw error;
      if (remote && !remote.deleted) { const copy = this.fromRow(remote, {id:newId(), title:remote.title + ' (نسخة من جهاز آخر)', version:0, dirty:true, rev:1});
        for (const k of this.blobKeys(copy)) { const blob = await this.getBlob(k); if (blob) await this.putBlob(copy.id + '/' + k.split('/')[1], blob); }
        copy.pages = JSON.parse(JSON.stringify(copy.pages || []).split(b.id + '/').join(copy.id + '/')); await this.put(copy); setStatus(b.id, 'conflict', copy.title); }
      const {data, error:e2} = await Cloud.sb.from('boards').update({...row, version:(remote?.version || b.version) + 1}).eq('id', b.id).select('version'); if (e2) throw e2;
      b.version = data?.[0]?.version || (remote?.version || 0) + 1;
    },
    /* قائمة السبورات من السحابة (بدون المحتوى) ودمجها مع المحلية */
    async pullList() {
      if (!cloud() || !navigator.onLine) return false;
      const {data, error} = await Cloud.sb.from('boards').select('id,teacher_id,title,subject,grade,class_id,lesson,session_date,period,shared,deleted,version,updated_at,created_at,thumb').eq('teacher_id', me()).order('updated_at', {ascending:false}).limit(500);
      if (error) throw error;
      for (const r of data) { const l = await this.get(r.id);
        if (!l) { await tx('boards', 'readwrite', s => s.put(this.fromRow(r, {pages:null, stub:true}))); continue; }
        if (!l.dirty && r.version > (l.version || 0)) { Object.assign(l, this.fromRow(r, {pages:l.pages, stale:true})); await tx('boards', 'readwrite', s => s.put(l)); } }
      return true;
    },
    /* تحميل المحتوى الكامل عند الفتح (إن كانت النسخة المحلية ناقصة أو أقدم) */
    async load(id) {
      let b = await this.get(id);
      if (cloud() && navigator.onLine && (!b || b.stub || b.stale || !b.pages)) {
        const {data, error} = await Cloud.sb.from('boards').select('*').eq('id', id).maybeSingle();
        if (!error && data) { if (b && b.dirty && b.pages) return b; b = this.fromRow(data, {ro:data.teacher_id !== me(), up:Object.fromEntries(this.blobKeys(this.fromRow(data)).map(k => [k, true]))}); await tx('boards', 'readwrite', s => s.put(b)); }
      }
      return b && b.pages ? b : null;
    },
    /* للطلاب: السبورات المنشورة لفصلهم */
    async shared() {
      if (!cloud() || !navigator.onLine) { let cid = null; try { const u = currentUser(), st = (DB.students || []).find(x => x.id === u?.studentId); cid = st?.classId; } catch {} return (await this.all()).filter(b => !b.deleted && (b.ro || (b.shared && cid && b.classId === cid))); }
      const {data, error} = await Cloud.sb.from('boards').select('id,teacher_id,title,subject,grade,class_id,lesson,session_date,shared,version,updated_at,created_at,thumb,deleted').eq('shared', true).eq('deleted', false).order('updated_at', {ascending:false});
      if (error) throw error; return data.map(r => this.fromRow(r, {ro:true, pages:null}));
    },
  };
  const PAPER = {wide:[1600, 1000], a4:[1240, 1754], a4l:[1754, 1240], square:[1400, 1400]};
  API.PAPER = PAPER;
  if (typeof window !== 'undefined') {
    addEventListener('online', () => API.flushAll());
    addEventListener('offline', () => Object.keys(status).forEach(id => status[id] !== 'synced' && setStatus(id, 'offline')));
  }
  return API;
})();

/* ---------- البث المباشر (وضع الطالب / التعاون) ---------- */
class SBLive {
  constructor(boardId, onMsg) {
    this.onMsg = onMsg; this.ok = false;
    if (typeof Cloud !== 'undefined' && Cloud.on) {
      this.ready = (async () => {
        const {data:{session}} = await Cloud.sb.auth.getSession(); try { await Cloud.sb.realtime.setAuth(session?.access_token); } catch {}
        this.ch = Cloud.sb.channel('board:' + boardId, {config:{private:true, broadcast:{self:false}}});
        this.ch.on('broadcast', {event:'b'}, ({payload}) => this.onMsg(payload));
        await new Promise((res, rej) => this.ch.subscribe((st, err) => { if (st === 'SUBSCRIBED') res(); else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') rej(err || new Error(st)); }));
        this.ok = true;
      })();
    } else { this.bc = new BroadcastChannel('habib-board-' + boardId); this.bc.onmessage = e => this.onMsg(e.data); this.ok = true; this.ready = Promise.resolve(); }
  }
  send(m) { try { if (this.ch) this.ch.send({type:'broadcast', event:'b', payload:m}); else if (this.bc) this.bc.postMessage(m); } catch {} }
  close() { try { if (this.ch) Cloud.sb.removeChannel(this.ch); if (this.bc) this.bc.close(); } catch {} this.ok = false; }
}

;/* ==== board-engine.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB SMART BOARD – محرك الرسم (Vector Ink Engine)
   • كل كتابة تُحفظ كمسار رقمي قابل للتحرير (نقاط + ضغط) وليس صورة.
   • 4 طبقات: الخلفية/PDF · الحبر المثبّت · الخط الجاري (منخفض التأخير) · الأدوات والتحديد.
   • القلم: ضغط · نقاط مدمجة (coalesced) · رفض راحة اليد · إصبعان للتكبير والتحريك.
   ========================================================= */
const SBE = (() => {
  const S = SBSci, GAP = 60, CM = 40;   // 1 سم = 40 وحدة
  const dist = (a, b, c, d) => Math.hypot(c - a, d - b);
  const segDist = (px, py, x1, y1, x2, y2) => { const L = (x2 - x1) ** 2 + (y2 - y1) ** 2; let t = L ? ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - x1 - t * (x2 - x1), py - y1 - t * (y2 - y1)); };
  const rid = () => Math.random().toString(36).slice(2, 10);
  const RTL = /[֐-ࣿ]/;
  /* ---------- مقاس العناصر ---------- */
  const BB = new WeakMap();
  function bbox(it) {
    let b = BB.get(it); if (b) return b;
    if (it.t === 's') { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const p = it.p; for (let i = 0; i < p.length; i += 3) { if (p[i] < x0) x0 = p[i]; if (p[i] > x1) x1 = p[i]; if (p[i + 1] < y0) y0 = p[i + 1]; if (p[i + 1] > y1) y1 = p[i + 1]; } const m = it.w * 1.2; b = [x0 - m, y0 - m, x1 + m, y1 + m]; }
    else if (it.t === 'sh') { const m = it.w + (it.k === 'arrow' || it.k === 'darrow' ? 20 : 2); b = [Math.min(it.a[0], it.b[0]) - m, Math.min(it.a[1], it.b[1]) - m, Math.max(it.a[0], it.b[0]) + m, Math.max(it.a[1], it.b[1]) + m]; }
    else if (it.t === 'tx') { const lines = textLines(it); b = [it.x, it.y, it.x + it.w, it.y + lines.length * it.s * 1.45 + 8]; }
    else if (it.t === 'eq') { b = [it.x, it.y - it.s, it.x + (it.mw || eqWidth(it)), it.y + it.s * .45]; }
    else if (it.t === 'tb') { b = [it.x, it.y, it.x + it.cw.reduce((a, c) => a + c, 0), it.y + it.rh * it.v.length]; }
    else b = [it.x, it.y, it.x + it.w, it.y + it.h];
    BB.set(it, b); return b;
  }
  const dirty = it => BB.delete(it);
  let mctx = null; const measure = () => mctx || (mctx = document.createElement('canvas').getContext('2d'));
  function eqWidth(it) { const c = measure(); let w = 0; for (const r of S.eqRuns(it.v, it.m)) { c.font = `${(r.v === 'n' ? it.s : it.s * .62)}px Cairo, sans-serif`; w += c.measureText(r.t).width; } it.mw = w; return w; }
  const TL = new WeakMap();
  function textLines(it) { const k = TL.get(it); if (k && k.v === it.v && k.w === it.w && k.s === it.s) return k.lines; const c = measure(); c.font = `${it.b ? 700 : 400} ${it.s}px Cairo, sans-serif`; const out = [];
    for (const para of String(it.v).split('\n')) { const words = para.split(/(\s+)/); let line = ''; for (const w of words) { const t = line + w; if (c.measureText(t).width > it.w - 8 && line.trim()) { out.push(line); line = w.trimStart(); } else line = t; } out.push(line); }
    TL.set(it, {v:it.v, w:it.w, s:it.s, lines:out}); return out; }

  /* ---------- رسم العناصر (إحداثيات الصفحة) ---------- */
  const assets = {img:new Map(), pdf:new Map(), pdfDocs:new Map()};
  let onAsset = () => {};
  function imgOf(key) {
    let e = assets.img.get(key); if (e) return e.ready ? e.im : null;
    e = {ready:false}; assets.img.set(key, e);
    SBStore.getBlob(key).then(blob => { if (!blob) return; const im = new Image(); im.onload = () => { e.ready = true; e.im = im; onAsset(); }; im.src = URL.createObjectURL(blob); });
    return null;
  }
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/';
  let pdfLib = null;
  async function pdfjs() { if (pdfLib) return pdfLib; const lib = await import(PDFJS + 'pdf.min.mjs'); try { const code = await (await fetch(PDFJS + 'pdf.worker.min.mjs')).text(); lib.GlobalWorkerOptions.workerPort = new Worker(URL.createObjectURL(new Blob([code], {type:'text/javascript'})), {type:'module'}); } catch { lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs'; } pdfLib = lib; return lib; }
  async function pdfDoc(key) { if (!assets.pdfDocs.has(key)) assets.pdfDocs.set(key, (async () => { const lib = await pdfjs(), blob = await SBStore.getBlob(key); if (!blob) throw new Error('ملف PDF غير متاح على هذا الجهاز'); return lib.getDocument({data:new Uint8Array(await blob.arrayBuffer())}).promise; })()); return assets.pdfDocs.get(key); }
  // صفحة PDF مصيّرة بدقة تناسب التكبير الحالي (تُخزَّن مؤقتًا بمستويات)
  function pdfPage(pg, scale) {
    const lvl = scale > 2.2 ? 3 : scale > 1.2 ? 2 : scale > .6 ? 1 : .5, key = `${pg.pdf.k}#${pg.pdf.n}@${lvl}`; let e = assets.pdf.get(key);
    if (e) return e.ready ? e.c : (assets.pdf.get(`${pg.pdf.k}#${pg.pdf.n}@1`)?.c || null);
    e = {ready:false}; assets.pdf.set(key, e);
    pdfDoc(pg.pdf.k).then(async doc => { const p = await doc.getPage(pg.pdf.n), v1 = p.getViewport({scale:1}), sc = Math.min(4096 / v1.width, pg.w * lvl * (devicePixelRatio || 1) / v1.width), vp = p.getViewport({scale:sc});
      const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height); await p.render({canvasContext:c.getContext('2d'), viewport:vp}).promise; e.c = c; e.ready = true; onAsset(); }).catch(err => { e.err = err.message; });
    return null;
  }
  function strokeWidths(it) {
    const p = it.p, n = p.length / 3, out = new Float32Array(n), k = it.k;
    for (let i = 0; i < n; i++) { const pr = p[i * 3 + 2] || .5; let w = k === 'ink' ? it.w * (.3 + 1.25 * pr) : k === 'pencil' ? it.w * (.55 + .7 * pr) : k === 'hl' ? it.w : it.w * (.78 + .45 * pr);
      if (k === 'ink') { const tap = Math.min(1, (i + 1) / 4, (n - i) / 4); w *= .45 + .55 * tap; } out[i] = w; }
    return out;
  }
  function drawStroke(c, it) {
    const p = it.p, n = p.length / 3; if (!n) return;
    c.save(); c.strokeStyle = c.fillStyle = it.c; c.lineCap = it.k === 'hl' ? 'square' : 'round'; c.lineJoin = 'round'; c.globalAlpha = it.k === 'hl' ? .38 : it.k === 'pencil' ? .82 * (it.o ?? 1) : (it.o ?? 1);
    if (it.k === 'hl') c.globalCompositeOperation = 'multiply';
    if (n === 1) { c.beginPath(); c.arc(p[0], p[1], it.w / 2, 0, 7); c.fill(); c.restore(); return; }
    const ws = strokeWidths(it); let uniform = true; for (let i = 1; i < n; i++) if (Math.abs(ws[i] - ws[0]) > .25) { uniform = false; break; }
    if (uniform) { c.lineWidth = ws[0]; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i * 3], p[i * 3 + 1], (p[i * 3] + p[i * 3 + 3]) / 2, (p[i * 3 + 1] + p[i * 3 + 4]) / 2); c.lineTo(p[(n - 1) * 3], p[(n - 1) * 3 + 1]); c.stroke(); }
    else { let mx = p[0], my = p[1]; for (let i = 1; i < n; i++) { const x = p[i * 3], y = p[i * 3 + 1], nx = i < n - 1 ? (x + p[i * 3 + 3]) / 2 : x, ny = i < n - 1 ? (y + p[i * 3 + 4]) / 2 : y;
      c.lineWidth = (ws[i - 1] + ws[i]) / 2; c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(x, y, nx, ny); c.stroke(); mx = nx; my = ny; } }
    if (it.k === 'pencil') { c.globalAlpha = .18; c.lineWidth = Math.max(.6, ws[0] * .35); c.beginPath(); for (let i = 0; i < n; i++) { const j = ((i * 7919) % 13) / 13 - .5; c[i ? 'lineTo' : 'moveTo'](p[i * 3] + j * ws[0], p[i * 3 + 1] - j * ws[0]); } c.stroke(); }
    c.restore();
  }
  function drawShape(c, it) {
    const [x1, y1] = it.a, [x2, y2] = it.b; c.save(); c.strokeStyle = it.c; c.fillStyle = it.f || it.c; c.lineWidth = it.w; c.lineCap = 'round'; c.lineJoin = 'round'; if (it.k === 'dash') c.setLineDash([it.w * 3, it.w * 2.5]);
    c.beginPath();
    if (it.k === 'rect') c.rect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
    else if (it.k === 'ellipse') c.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, Math.PI * 2);
    else if (it.k === 'tri') { c.moveTo((x1 + x2) / 2, Math.min(y1, y2)); c.lineTo(Math.max(x1, x2), Math.max(y1, y2)); c.lineTo(Math.min(x1, x2), Math.max(y1, y2)); c.closePath(); }
    else if (it.k === 'rtri') { c.moveTo(Math.min(x1, x2), Math.min(y1, y2)); c.lineTo(Math.min(x1, x2), Math.max(y1, y2)); c.lineTo(Math.max(x1, x2), Math.max(y1, y2)); c.closePath(); }
    else if (it.k === 'circle') { const r = Math.hypot(x2 - x1, y2 - y1); c.arc(x1, y1, r, 0, Math.PI * 2); }
    else { c.moveTo(x1, y1); c.lineTo(x2, y2); }
    if (it.f && it.k !== 'line' && it.k !== 'arrow' && it.k !== 'darrow' && it.k !== 'dash') { c.globalAlpha = .22; c.fill(); c.globalAlpha = 1; }
    c.stroke(); c.setLineDash([]);
    const hs = Math.max(14, it.w * 4); c.fillStyle = it.c;
    if (it.k === 'arrow' || it.k === 'darrow') S.arrowHead(c, x1, y1, x2, y2, hs); if (it.k === 'darrow') S.arrowHead(c, x2, y2, x1, y1, hs);
    if (it.lab) { c.font = `600 ${Math.max(20, it.w * 7)}px Cairo, sans-serif`; c.textAlign = 'center'; c.fillText(it.lab, (x1 + x2) / 2, (y1 + y2) / 2 - hs); }
    c.restore();
  }
  function drawText(c, it) { const lines = textLines(it), rtl = RTL.test(it.v); c.save(); c.fillStyle = it.c; c.font = `${it.b ? 700 : 400} ${it.s}px Cairo, sans-serif`; c.textBaseline = 'top'; c.direction = rtl ? 'rtl' : 'ltr'; c.textAlign = rtl ? 'right' : 'left';
    lines.forEach((l, i) => c.fillText(l, rtl ? it.x + it.w - 4 : it.x + 4, it.y + 4 + i * it.s * 1.45)); c.restore(); }
  function drawTable(c, it) { c.save(); c.strokeStyle = it.c; c.lineWidth = 2; c.fillStyle = it.c; const W = it.cw.reduce((a, b) => a + b, 0), H = it.rh * it.v.length;
    if (it.hd) { c.globalAlpha = .1; c.fillRect(it.x, it.y, W, it.rh); c.globalAlpha = 1; }
    c.strokeRect(it.x, it.y, W, H); let x = it.x; for (let j = 0; j < it.cw.length - 1; j++) { x += it.cw[j]; c.beginPath(); c.moveTo(x, it.y); c.lineTo(x, it.y + H); c.stroke(); }
    for (let i = 1; i < it.v.length; i++) { c.beginPath(); c.moveTo(it.x, it.y + i * it.rh); c.lineTo(it.x + W, it.y + i * it.rh); c.stroke(); }
    c.textBaseline = 'middle'; const fs = Math.min(it.rh * .48, 30); it.v.forEach((row, i) => { let cx = it.x; row.forEach((cell, j) => { const rtl = RTL.test(cell); c.font = `${i === 0 && it.hd ? 700 : 400} ${fs}px Cairo, sans-serif`; c.direction = rtl ? 'rtl' : 'ltr'; c.textAlign = 'center';
      if (/[_^]|->/.test(cell)) { const w = S.drawEq(measure(), S.eqRuns(cell, 'chem'), 0, 0, fs, it.c) ; S.drawEq(c, S.eqRuns(cell, 'chem'), cx + it.cw[j] / 2 - w / 2, it.y + i * it.rh + it.rh / 2 + fs * .35, fs, it.c); } else c.fillText(cell, cx + it.cw[j] / 2, it.y + i * it.rh + it.rh / 2, it.cw[j] - 8); cx += it.cw[j]; }); });
    c.restore(); }
  function drawItem(c, it) {
    if (it.t === 's') drawStroke(c, it);
    else if (it.t === 'sh') drawShape(c, it);
    else if (it.t === 'tx') drawText(c, it);
    else if (it.t === 'eq') { const w = S.drawEq(c, S.eqRuns(it.v, it.m), it.x, it.y, it.s, it.c); it.mw = w; }
    else if (it.t === 'tb') drawTable(c, it);
    else if (it.t === 'st') { const d = S.STAMPS[it.k]; if (!d) return; c.save(); c.translate(it.x, it.y); c.strokeStyle = c.fillStyle = it.c; c.lineWidth = it.lw || 3; c.lineJoin = 'round'; d.d(c, it.w, it.h); c.restore(); }
    else if (it.t === 'im') { const im = imgOf(it.k); if (im) c.drawImage(im, it.x, it.y, it.w, it.h); else { c.save(); c.strokeStyle = '#adb5bd'; c.setLineDash([8, 6]); c.strokeRect(it.x, it.y, it.w, it.h); c.restore(); } }
  }
  /* ---------- تحويل العناصر (نقل/تكبير) ---------- */
  function transform(it, f, k = 1) {
    if (it.t === 's') { for (let i = 0; i < it.p.length; i += 3) { const [x, y] = f(it.p[i], it.p[i + 1]); it.p[i] = Math.round(x * 10) / 10; it.p[i + 1] = Math.round(y * 10) / 10; } it.w = Math.max(.5, it.w * Math.sqrt(k)); }
    else if (it.t === 'sh') { it.a = f(...it.a); it.b = f(...it.b); }
    else if (it.t === 'tx') { [it.x, it.y] = f(it.x, it.y); it.s *= k; it.w *= k; }
    else if (it.t === 'eq') { [it.x, it.y] = f(it.x, it.y); it.s *= k; delete it.mw; }
    else if (it.t === 'tb') { [it.x, it.y] = f(it.x, it.y); it.cw = it.cw.map(w => w * k); it.rh *= k; }
    else { [it.x, it.y] = f(it.x, it.y); it.w *= k; it.h *= k; }
    dirty(it);
  }
  function hitItem(it, x, y, r) {
    const b = bbox(it); if (x < b[0] - r || x > b[2] + r || y < b[1] - r || y > b[3] + r) return false;
    if (it.t === 's') { const p = it.p; for (let i = 0; i < p.length - 3; i += 3) if (segDist(x, y, p[i], p[i + 1], p[i + 3], p[i + 4]) < r + it.w / 2) return true; return p.length === 3 && dist(x, y, p[0], p[1]) < r + it.w; }
    if (it.t === 'sh' && (it.k === 'line' || it.k === 'arrow' || it.k === 'darrow' || it.k === 'dash')) return segDist(x, y, ...it.a, ...it.b) < r + it.w;
    return true;
  }
  const inPoly = (x, y, poly) => { let ins = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; };
  const clone = o => JSON.parse(JSON.stringify(o));

  /* ---------- سجل التراجع لكل سبورة ---------- */
  const HIST = new Map();
  const hist = id => { if (!HIST.has(id)) HIST.set(id, {u:[], r:[]}); return HIST.get(id); };

  /* =========================== العرض =========================== */
  class View {
    constructor(host, board, o = {}) {
      this.host = host; this.b = board; this.o = o; this.ro = !!o.ro; this.allowDraw = !o.ro;
      host.classList.add('sbv'); host.innerHTML = '<canvas class="sbc sbbg"></canvas><canvas class="sbc sbink"></canvas><canvas class="sbc sblive"></canvas><canvas class="sbc sbover"></canvas><textarea class="sbtext" spellcheck="false" hidden></textarea>';
      [this.cBg, this.cInk, this.cLive, this.cOver] = host.querySelectorAll('canvas'); this.ta = host.querySelector('textarea');
      this.xBg = this.cBg.getContext('2d'); this.xInk = this.cInk.getContext('2d');
      this.xLive = this.cLive.getContext('2d'); this.xOver = this.cOver.getContext('2d');
      this.v = board._view || null; this.ptr = new Map(); this.sel = null; this.guides = board._guides || {ruler:null, prot:null}; this.laser = [];
      onAsset = () => SBE.views.forEach(v => v.request());
      this.ro_ = new ResizeObserver(() => this.resize()); this.ro_.observe(host);
      this.bind(); this.layout(); this.resize(); SBE.views.add(this);
    }
    destroy() { this.ro_.disconnect(); SBE.views.delete(this); this.b._view = this.v; this.b._guides = this.guides; this.host.innerHTML = ''; }
    get T() { return SBE.tool; }
    /* ---------- التخطيط ---------- */
    layout() { const b = this.b; if (b.mode === 'infinite') { b.pages.forEach(p => { p.ox = 0; p.oy = 0; }); return; }
      let y = 0, x = 0; for (const p of b.pages) { if (SBE.prefs.flow === 'h') { p.ox = x; p.oy = -p.h / 2; x += p.w + GAP; } else { p.ox = -p.w / 2; p.oy = y; y += p.h + GAP; } } }
    resize() { const r = this.host.getBoundingClientRect(); if (!r.width) return; const d = devicePixelRatio || 1; this.W = r.width; this.H = r.height; this.dpr = d;
      for (const c of [this.cBg, this.cInk, this.cLive, this.cOver]) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
      if (!this.v) this.fit(); this.render(); }
    fit(pi) { const b = this.b, p = b.pages[pi ?? this.cur()] || b.pages[0]; if (b.mode === 'infinite') { this.v = {s:1, x:this.W / 2, y:80}; return this.request(); }
      const s = Math.min((this.W - 40) / p.w, SBE.prefs.flow === 'h' ? (this.H - 40) / p.h : 4); this.v = {s, x:this.W / 2 - (p.ox + p.w / 2) * s, y:SBE.prefs.flow === 'h' ? this.H / 2 - (p.oy + p.h / 2) * s : 20 - p.oy * s}; this.request(); }
    toWorld(cx, cy) { const r = this.host.getBoundingClientRect(); return [(cx - r.left - this.v.x) / this.v.s, (cy - r.top - this.v.y) / this.v.s]; }
    toScreen(x, y) { return [x * this.v.s + this.v.x, y * this.v.s + this.v.y]; }
    pageAt(x, y, loose) { const b = this.b; if (b.mode === 'infinite') return b.pages[0]; let best = null, bd = 1e9;
      for (const p of b.pages) { if (x >= p.ox && x <= p.ox + p.w && y >= p.oy && y <= p.oy + p.h) return p; if (loose) { const d = Math.max(p.ox - x, x - p.ox - p.w, 0) + Math.max(p.oy - y, y - p.oy - p.h, 0); if (d < bd) { bd = d; best = p; } } } return loose ? best : null; }
    cur() { const b = this.b; if (b.mode === 'infinite' || !this.v) return 0; const [, cy] = [0, (this.H / 2 - this.v.y) / this.v.s], cx = (this.W / 2 - this.v.x) / this.v.s; let bi = 0, bd = 1e9;
      b.pages.forEach((p, i) => { const d = SBE.prefs.flow === 'h' ? Math.abs(p.ox + p.w / 2 - cx) : Math.abs(p.oy + p.h / 2 - cy); if (d < bd) { bd = d; bi = i; } }); return bi; }
    goPage(i) { const p = this.b.pages[i]; if (!p) return; if (SBE.prefs.flow === 'h') this.v.x = this.W / 2 - (p.ox + p.w / 2) * this.v.s; else this.v.y = 20 - p.oy * this.v.s; this.request(); this.o.onView?.(this); }
    zoomAt(f, sx = this.W / 2, sy = this.H / 2) { const s = Math.max(.08, Math.min(8, this.v.s * f)), k = s / this.v.s; this.v.x = sx - (sx - this.v.x) * k; this.v.y = sy - (sy - this.v.y) * k; this.v.s = s; this.request(); this.o.onView?.(this); }
    /* ---------- الرسم ---------- */
    request() { if (this._raf) return; this._raf = requestAnimationFrame(() => { this._raf = 0; this.render(); }); }
    setW(c) { const {s, x, y} = this.v, d = this.dpr; c.setTransform(d * s, 0, 0, d * s, d * x, d * y); }
    visible() { const {s, x, y} = this.v; return [-x / s, -y / s, (this.W - x) / s, (this.H - y) / s]; }
    render() {
      if (!this.v || !this.W) return; const b = this.b, cb = this.xBg, ci = this.xInk, [vx0, vy0, vx1, vy1] = this.visible(), dark = document.body.dataset.theme === 'dark';
      cb.setTransform(1, 0, 0, 1, 0, 0); cb.fillStyle = dark ? '#0d1320' : '#e9edf2'; cb.fillRect(0, 0, this.cBg.width, this.cBg.height);
      ci.setTransform(1, 0, 0, 1, 0, 0); ci.clearRect(0, 0, this.cInk.width, this.cInk.height);
      for (const p of b.pages) {
        const inf = b.mode === 'infinite', x0 = inf ? vx0 : p.ox, y0 = inf ? vy0 : p.oy, x1 = inf ? vx1 : p.ox + p.w, y1 = inf ? vy1 : p.oy + p.h;
        if (!inf && (x1 < vx0 || x0 > vx1 || y1 < vy0 || y0 > vy1)) continue;
        this.setW(cb); const bg = p.bg || 'white'; cb.save(); if (!inf) { cb.shadowColor = 'rgba(0,0,0,.18)'; cb.shadowBlur = 14 * this.dpr; cb.shadowOffsetY = 3 * this.dpr; }
        cb.fillStyle = bg === 'custom' ? (p.bgColor || b.bgColor || '#fff') : S.BG_FILL[bg] || '#ffffff'; cb.fillRect(x0, y0, x1 - x0, y1 - y0); cb.restore();
        if (p.pdf) { const pc = pdfPage(p, this.v.s); if (pc) cb.drawImage(pc, p.ox, p.oy, p.w, p.h); else { cb.save(); cb.fillStyle = '#868e96'; cb.font = '28px Cairo, sans-serif'; cb.textAlign = 'center'; cb.fillText('… جارٍ تحميل صفحة PDF', p.ox + p.w / 2, p.oy + p.h / 2); cb.restore(); } }
        if (p.bgImg) { const im = imgOf(p.bgImg); if (im) cb.drawImage(im, p.ox, p.oy, p.w, p.h); }
        cb.save(); if (!inf) { cb.beginPath(); cb.rect(p.ox, p.oy, p.w, p.h); cb.clip(); } S.drawBg(cb, bg, Math.max(x0, vx0), Math.max(y0, vy0), Math.min(x1, vx1), Math.min(y1, vy1), this.v.s, p.ox, p.oy); cb.restore();
        this.setW(ci); ci.save(); if (!inf) { ci.beginPath(); ci.rect(p.ox, p.oy, p.w, p.h); ci.clip(); } ci.translate(p.ox, p.oy);
        const lx0 = vx0 - p.ox, ly0 = vy0 - p.oy, lx1 = vx1 - p.ox, ly1 = vy1 - p.oy;
        for (const it of p.items) { if (it._hide) continue; const bb = bbox(it); if (bb[2] < lx0 || bb[0] > lx1 || bb[3] < ly0 || bb[1] > ly1) continue; drawItem(ci, it); }
        ci.restore();
      }
      this.renderOver(); this.o.onRender?.(this);
    }
    renderOver() {
      const c = this.xOver; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cOver.width, this.cOver.height); this.setW(c); const s = this.v.s;
      const R = this.guides.ruler; if (R) { c.save(); c.translate(R.x, R.y); c.rotate(R.a); c.fillStyle = 'rgba(200,220,255,.5)'; c.strokeStyle = 'rgba(40,80,160,.8)'; c.lineWidth = 1.5 / s; c.fillRect(-R.L / 2, 0, R.L, 90); c.strokeRect(-R.L / 2, 0, R.L, 90);
        c.fillStyle = '#1c3a80'; c.font = `${14 / Math.max(.6, s)}px Cairo, sans-serif`; c.textAlign = 'center';
        for (let u = 0; u <= R.L; u += CM / 10) { const x = -R.L / 2 + u, mm = Math.round(u / CM * 10), L = mm % 10 === 0 ? 26 : mm % 5 === 0 ? 17 : 10; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, L); c.stroke(); if (mm % 10 === 0) c.fillText(mm / 10, x, L + 16); }
        c.font = `700 ${16 / Math.max(.6, s)}px Cairo, sans-serif`; c.fillText(((R.a * 180 / Math.PI % 360 + 360) % 360).toFixed(0) + '°', 0, 74); c.beginPath(); c.arc(R.L / 2 - 24, 60, 14, 0, 7); c.fillStyle = 'rgba(28,58,128,.85)'; c.fill(); c.fillStyle = '#fff'; c.fillText('↻', R.L / 2 - 24, 66); c.restore(); }
      const P = this.guides.prot; if (P) { c.save(); c.translate(P.x, P.y); c.rotate(P.a); c.fillStyle = 'rgba(255,236,200,.5)'; c.strokeStyle = 'rgba(160,90,20,.85)'; c.lineWidth = 1.5 / s; c.beginPath(); c.moveTo(-P.R, 0); c.arc(0, 0, P.R, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#7a4a10'; c.font = `${13 / Math.max(.6, s)}px Cairo, sans-serif`; c.textAlign = 'center';
        for (let d = 0; d <= 180; d++) { const a = Math.PI + d * Math.PI / 180, L = d % 10 === 0 ? 24 : d % 5 === 0 ? 15 : 8; c.beginPath(); c.moveTo(Math.cos(a) * P.R, Math.sin(a) * P.R); c.lineTo(Math.cos(a) * (P.R - L), Math.sin(a) * (P.R - L)); c.stroke(); if (d % 10 === 0) c.fillText(d, Math.cos(a) * (P.R - 40), Math.sin(a) * (P.R - 40) + 5); }
        const am = Math.PI + P.m * Math.PI / 180; c.strokeStyle = '#e8590c'; c.lineWidth = 3 / s; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(am) * P.R * 1.08, Math.sin(am) * P.R * 1.08); c.stroke(); c.beginPath(); c.arc(Math.cos(am) * P.R * 1.08, Math.sin(am) * P.R * 1.08, 12, 0, 7); c.fillStyle = '#e8590c'; c.fill();
        c.fillStyle = '#7a4a10'; c.font = `700 ${18 / Math.max(.6, s)}px Cairo, sans-serif`; c.fillText(P.m.toFixed(0) + '°', 0, -P.R * .3); c.beginPath(); c.arc(P.R - 20, 20, 14, 0, 7); c.fillStyle = 'rgba(160,90,20,.85)'; c.fill(); c.fillStyle = '#fff'; c.fillText('↻', P.R - 20, 26); c.restore(); }
      if (this.sel) { const {pg, box, poly} = this.sel; c.save(); c.translate(pg.ox, pg.oy); c.strokeStyle = '#1D7FD8'; c.lineWidth = 1.5 / s; c.setLineDash([6 / s, 4 / s]);
        if (poly && !box) { c.beginPath(); poly.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.stroke(); }
        if (box) { c.strokeRect(box[0], box[1], box[2] - box[0], box[3] - box[1]); c.setLineDash([]); c.fillStyle = '#fff'; c.lineWidth = 2 / s; const h = 9 / s; c.beginPath(); c.arc(box[2], box[3], h, 0, 7); c.fill(); c.stroke(); } c.restore(); }
      if (this.laser.length) { const now = performance.now(); this.laser = this.laser.filter(q => now - q[2] < 700); c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
        for (let i = 1; i < this.laser.length; i++) { const [x0, y0, t0] = this.laser[i - 1], [x1, y1] = this.laser[i]; c.strokeStyle = `rgba(255,40,40,${Math.max(0, 1 - (now - t0) / 700)})`; c.lineWidth = 7 / s; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
        const l = this.laser[this.laser.length - 1]; if (l) { c.fillStyle = 'rgba(255,40,40,.9)'; c.shadowColor = 'red'; c.shadowBlur = 12; c.beginPath(); c.arc(l[0], l[1], 7 / s, 0, 7); c.fill(); } c.restore(); if (this.laser.length) requestAnimationFrame(() => this.renderOver()); }
    }
    /* ---------- التعديل وسجل التراجع ---------- */
    page(id) { return this.b.pages.find(p => p.id === id); }
    commit(op, noHist) { if (!noHist) { const h = hist(this.b.id); h.u.push(op); if (h.u.length > 300) h.u.shift(); h.r.length = 0; } this.o.onChange?.(this, op); }
    apply(op, dir) {   // dir: 1 تنفيذ، -1 تراجع
      const b = this.b, pg = op.pg && this.page(op.pg);
      if (op.t === 'add' || op.t === 'del') { if (!pg) return; const add = (op.t === 'add') === (dir > 0);
        if (add) op.items.forEach((it, i) => { if (!pg.items.some(x => x.id === it.id)) pg.items.splice(op.idx?.[i] ?? pg.items.length, 0, it); }); else { const ids = new Set(op.items.map(i => i.id)); pg.items = pg.items.filter(x => !ids.has(x.id)); } }
      else if (op.t === 'mod') { if (!pg) return; const src = dir > 0 ? op.after : op.before; for (const it of src) { const i = pg.items.findIndex(x => x.id === it.id); if (i >= 0) pg.items[i] = clone(it); } }
      else if (op.t === 'pages') { b.pages = (dir > 0 ? op.after : op.before).slice(); this.layout(); }
      else if (op.t === 'order') { if (!pg) return; const ids = dir > 0 ? op.after : op.before, m = new Map(pg.items.map(i => [i.id, i])); pg.items = [...ids.map(id => m.get(id)).filter(Boolean), ...pg.items.filter(i => !ids.includes(i.id))]; }
      else if (op.t === 'pmod') { if (!pg) return; Object.assign(pg, dir > 0 ? op.after : op.before); }
      else if (op.t === 'erase') { if (!pg) return; const [rm, ad] = dir > 0 ? [op.removed, op.added] : [op.added, op.removed]; const ids = new Set(rm.map(i => i.id)); pg.items = pg.items.filter(x => !ids.has(x.id)); pg.items.push(...ad.map(clone)); }
    }
    undo() { const h = hist(this.b.id), op = h.u.pop(); if (!op) return false; this.apply(op, -1); h.r.push(op); this.sel = null; this.render(); this.o.onChange?.(this, {...op, undo:true}); this.o.onSelect?.(this, null); return true; }
    redo() { const h = hist(this.b.id), op = h.r.pop(); if (!op) return false; this.apply(op, 1); h.u.push(op); this.sel = null; this.render(); this.o.onChange?.(this, {...op, redo:true}); return true; }
    canUndo() { return hist(this.b.id).u.length > 0; } canRedo() { return hist(this.b.id).r.length > 0; }
    addItems(pg, items, select) { const op = {t:'add', pg:pg.id, items:items.map(clone)}; pg.items.push(...items); this.commit(op); this.render(); if (select) this.selectIds(pg, items.map(i => i.id)); }
    pagesOp(mut) { const before = this.b.pages.slice(); mut(this.b.pages); const op = {t:'pages', before, after:this.b.pages.slice()}; this.layout(); this.commit(op); this.render(); }
    pageMod(pg, after) { const before = {}; for (const k in after) before[k] = pg[k]; Object.assign(pg, after); this.commit({t:'pmod', pg:pg.id, before, after}); this.render(); }
    /* ---------- التحديد ---------- */
    selectIds(pg, ids) { const items = pg.items.filter(i => ids.includes(i.id)); if (!items.length) { this.sel = null; this.renderOver(); this.o.onSelect?.(this, null); return; }
      const bb = items.map(bbox), box = [Math.min(...bb.map(b => b[0])), Math.min(...bb.map(b => b[1])), Math.max(...bb.map(b => b[2])), Math.max(...bb.map(b => b[3]))]; this.sel = {pg, ids:new Set(ids), box}; this.renderOver(); this.o.onSelect?.(this, this.sel); }
    selItems() { return this.sel ? this.sel.pg.items.filter(i => this.sel.ids.has(i.id)) : []; }
    modifySel(fn) { if (!this.sel) return; const items = this.selItems(), before = items.map(clone); items.forEach(fn); items.forEach(dirty); this.commit({t:'mod', pg:this.sel.pg.id, before, after:items.map(clone)}); this.selectIds(this.sel.pg, [...this.sel.ids]); this.render(); }
    deleteSel() { if (!this.sel) return; const pg = this.sel.pg, ids = this.sel.ids, items = pg.items.filter(i => ids.has(i.id)), idx = items.map(i => pg.items.indexOf(i)); pg.items = pg.items.filter(i => !ids.has(i.id)); this.commit({t:'del', pg:pg.id, items:items.map(clone), idx}); this.sel = null; this.render(); this.o.onSelect?.(this, null); }
    dupSel() { if (!this.sel) return; const items = this.selItems().map(clone).map(i => { i.id = rid(); transform(i, (x, y) => [x + 30, y + 30]); return i; }); this.addItems(this.sel.pg, items, true); }
    /* ---------- أحداث المؤشر ---------- */
    bind() {
      const el = this.cOver; el.style.touchAction = 'none';
      el.addEventListener('pointerdown', e => this.down(e)); el.addEventListener('pointermove', e => this.move(e)); el.addEventListener('pointerup', e => this.up(e)); el.addEventListener('pointercancel', e => this.up(e, true));
      el.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey || e.metaKey) this.zoomAt(Math.exp(-e.deltaY * .0025), e.offsetX, e.offsetY); else { this.v.x -= e.shiftKey ? e.deltaY : e.deltaX; this.v.y -= e.shiftKey ? 0 : e.deltaY; this.request(); this.o.onView?.(this); } }, {passive:false});
      el.addEventListener('contextmenu', e => e.preventDefault());
      el.addEventListener('dblclick', e => { const [x, y] = this.toWorld(e.clientX, e.clientY), pg = this.pageAt(x, y); if (!pg || this.ro) return; const lx = x - pg.ox, ly = y - pg.oy;
        const it = [...pg.items].reverse().find(i => (i.t === 'tx' || i.t === 'eq' || i.t === 'tb') && hitItem(i, lx, ly, 6)); if (it) this.editItem(pg, it, lx, ly); });
    }
    pinchStart() { const [a, b] = [...this.ptr.values()]; this.pinch = {d:dist(a.x, a.y, b.x, b.y), cx:(a.x + b.x) / 2, cy:(a.y + b.y) / 2, v:{...this.v}}; }
    down(e) {
      if (this.ta && !this.ta.hidden && this.ta.onblur) { this.ta.onblur(); return; }
      const P = SBE.prefs, T = this.T; try { this.cOver.setPointerCapture?.(e.pointerId); } catch {}
      if (e.pointerType === 'pen') SBE.penSeen = true;
      this.ptr.set(e.pointerId, {x:e.offsetX, y:e.offsetY, type:e.pointerType});
      const touch = e.pointerType === 'touch', palm = touch && (P.palm === 'on' || (P.palm === 'auto' && SBE.penSeen));
      if (touch && this.ptr.size >= 2) { if (this.act && this.act.kind === 'draw') { if (this.act.it.p.length < 30) this.cancelDraw(); else this.finishDraw(); } this.act = {kind:'pinch'}; this.pinchStart(); return; }
      if (e.button === 1 || SBE.space || T.k === 'hand' || palm || (touch && P.finger === false) || (this.ro && !this.allowDraw) || (e.pointerType === 'mouse' && e.button === 2)) { this.act = {kind:'pan', sx:e.offsetX, sy:e.offsetY, v:{...this.v}}; return; }
      const [x, y] = this.toWorld(e.clientX, e.clientY);
      if (this.guideDown(e, x, y)) return;
      if (T.k === 'laser') { this.act = {kind:'laser'}; this.laser.push([x, y, performance.now()]); this.renderOver(); this.o.onLaser?.(x, y); return; }
      const pg = this.pageAt(x, y, true); if (!pg) return; const lx = x - pg.ox, ly = y - pg.oy;
      if (this.sel && (T.k === 'select' || T.k === 'lasso')) { const bx = this.sel.box, hr = 16 / this.v.s;
        if (this.sel.pg === pg && dist(lx, ly, bx[2], bx[3]) < hr) { this.act = {kind:'scale', pg, before:this.selItems().map(clone), ax:bx[0], ay:bx[1], d0:Math.max(1, dist(bx[0], bx[1], lx, ly))}; return; }
        if (this.sel.pg === pg && lx >= bx[0] && lx <= bx[2] && ly >= bx[1] && ly <= bx[3]) { this.act = {kind:'move', pg, before:this.selItems().map(clone), lx, ly, dx:0, dy:0}; return; } }
      if (this.sel) { this.sel = null; this.o.onSelect?.(this, null); this.renderOver(); }
      if (T.k === 'text') return this.textAt(pg, lx, ly);
      if (T.k === 'select' || T.k === 'lasso') { this.act = {kind:T.k, pg, a:[lx, ly], poly:[[lx, ly]]}; this.sel = {pg, poly:this.act.poly, ids:new Set()}; return; }
      if (T.k === 'eraser' || T.k === 'oeraser') { this.act = {kind:'erase', pg, removed:new Map(), added:[], obj:T.k === 'oeraser'}; this.eraseAt(pg, lx, ly); return; }
      if (T.k === 'shape') { const it = {id:rid(), t:'sh', k:T.shape, a:[lx, ly], b:[lx, ly], c:T.color, w:T.w, f:T.fill ? T.color : null}; this.act = {kind:'shape', pg, it}; return; }
      if (T.k === 'stamp') { const d = S.STAMPS[T.stamp]; if (!d) return; const w = 220, h = w / d.r; const it = {id:rid(), t:'st', k:T.stamp, x:lx - w / 2, y:ly - h / 2, w, h, c:T.color, lw:Math.max(2, T.w * .8)}; this.act = {kind:'stamp', pg, it, a:[lx, ly], moved:false}; this.drawLiveItem(pg, it); return; }
      if (['pen', 'ink', 'pencil', 'hl'].includes(T.k)) {
        const pr = e.pointerType === 'pen' ? (e.pressure || .5) : .5, it = {id:rid(), t:'s', k:T.k, c:T.k === 'hl' ? T.hl : T.color, w:T.k === 'hl' ? T.hlw : T.w, o:T.o ?? 1, p:[lx, ly, pr]};
        this.act = {kind:'draw', pg, it, snap:this.snapLine(x, y)}; if (this.act.snap) { const q = this.snapPt(x, y); it.p[0] = q[0] - pg.ox; it.p[1] = q[1] - pg.oy; }
        this.xLive.setTransform(1, 0, 0, 1, 0, 0); this.xLive.clearRect(0, 0, this.cLive.width, this.cLive.height); this.liveDot(pg, it); this.o.onStroke?.('start', pg, it);
      }
    }
    move(e) {
      const q = this.ptr.get(e.pointerId); if (q) { q.x = e.offsetX; q.y = e.offsetY; } const A = this.act;
      if (!A) { if (this.T.k === 'laser' && e.pointerType === 'mouse' && this.o.laserHover) { const [x, y] = this.toWorld(e.clientX, e.clientY); this.laser.push([x, y, performance.now()]); this.renderOver(); this.o.onLaser?.(x, y); } return; }
      if (A.kind === 'pinch') { if (this.ptr.size < 2) return; const [a, b] = [...this.ptr.values()], d = dist(a.x, a.y, b.x, b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, P = this.pinch;
        const s = Math.max(.08, Math.min(8, P.v.s * d / P.d)), k = s / P.v.s; this.v = {s, x:cx - (P.cx - P.v.x) * k, y:cy - (P.cy - P.v.y) * k}; this.request(); this.o.onView?.(this); return; }
      if (A.kind === 'pan') { this.v.x = A.v.x + e.offsetX - A.sx; this.v.y = A.v.y + e.offsetY - A.sy; this.request(); this.o.onView?.(this); return; }
      if (A.kind === 'guide') return this.guideMove(e);
      let evs = e.getCoalescedEvents?.() || []; if (!evs.length) evs = [e]; const [wx, wy] = this.toWorld(e.clientX, e.clientY);
      if (A.kind === 'laser') { for (const ev of evs) { const [x, y] = this.toWorld(ev.clientX, ev.clientY); this.laser.push([x, y, performance.now()]); } this.renderOver(); this.o.onLaser?.(wx, wy); return; }
      const lx = wx - A.pg.ox, ly = wy - A.pg.oy;
      if (A.kind === 'draw') { const it = A.it, minD = .6 / this.v.s;
        for (const ev of evs) { let [x, y] = this.toWorld(ev.clientX, ev.clientY); if (A.snap) [x, y] = this.snapPt(x, y); x -= A.pg.ox; y -= A.pg.oy; const n = it.p.length;
          if (dist(it.p[n - 3], it.p[n - 2], x, y) < minD) continue; const pr = ev.pointerType === 'pen' ? (ev.pressure || it.p[n - 1]) : .5; it.p.push(Math.round(x * 10) / 10, Math.round(y * 10) / 10, Math.round(pr * 100) / 100); this.liveSeg(A.pg, it); }
        this.o.onStroke?.('move', A.pg, it); return; }
      if (A.kind === 'erase') { for (const ev of evs) { const [x, y] = this.toWorld(ev.clientX, ev.clientY); this.eraseAt(A.pg, x - A.pg.ox, y - A.pg.oy); } return; }
      if (A.kind === 'shape') { let [bx, by] = [lx, ly]; if (e.shiftKey || SBE.prefs.snapShapes) { const [ax, ay] = A.it.a; if (['rect', 'ellipse', 'tri', 'rtri'].includes(A.it.k)) { const m = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); bx = ax + Math.sign(bx - ax || 1) * m; by = ay + Math.sign(by - ay || 1) * m; }
          else { const ang = Math.atan2(by - ay, bx - ax), sn = Math.round(ang / (Math.PI / 12)) * Math.PI / 12, L = dist(ax, ay, bx, by); bx = ax + Math.cos(sn) * L; by = ay + Math.sin(sn) * L; } }
        A.it.b = [bx, by]; dirty(A.it); this.drawLiveItem(A.pg, A.it); return; }
      if (A.kind === 'stamp') { const d = S.STAMPS[A.it.k]; if (dist(A.a[0], A.a[1], lx, ly) > 12) { A.moved = true; const dx = lx - A.a[0], dy = ly - A.a[1], w = Math.max(30, Math.abs(dx)), h = w / (d.r || 1);
          Object.assign(A.it, {x:dx < 0 ? A.a[0] - w : A.a[0], y:dy < 0 ? A.a[1] - h : A.a[1], w, h}); this.drawLiveItem(A.pg, A.it); } return; }
      if (A.kind === 'select' || A.kind === 'lasso') { if (A.kind === 'select') { const [ax, ay] = A.a; A.poly.length = 0; A.poly.push([ax, ay], [lx, ay], [lx, ly], [ax, ly], [ax, ay]); } else A.poly.push([lx, ly]); this.renderOver(); return; }
      if (A.kind === 'move') { const dx = lx - A.lx, dy = ly - A.ly; A.dx += dx; A.dy += dy; A.lx = lx; A.ly = ly; for (const it of this.selItems()) transform(it, (x, y) => [x + dx, y + dy]); this.sel.box = this.sel.box.map((v, i) => v + (i % 2 ? dy : dx)); this.request(); return; }
      if (A.kind === 'scale') { const k = Math.max(.05, dist(A.ax, A.ay, lx, ly) / A.d0); const items = this.selItems(); items.forEach((it, i) => { const src = clone(A.before[i]); Object.assign(it, src); dirty(it); transform(it, (x, y) => [A.ax + (x - A.ax) * k, A.ay + (y - A.ay) * k], k); });
        const bb = items.map(bbox); this.sel.box = [Math.min(...bb.map(b => b[0])), Math.min(...bb.map(b => b[1])), Math.max(...bb.map(b => b[2])), Math.max(...bb.map(b => b[3]))]; this.request(); return; }
    }
    up(e, cancel) {
      this.ptr.delete(e.pointerId); const A = this.act; if (!A) return;
      if (A.kind === 'pinch') { if (this.ptr.size < 2) this.act = this.ptr.size === 1 ? null : null; return; }
      this.act = null;
      if (A.kind === 'draw') { if (cancel && A.it.p.length < 9) return this.cancelDraw(A); return this.finishDraw(A); }
      if (A.kind === 'erase') { if (A.removed.size || A.added.length) { const removed = [...A.removed.values()], addIds = new Set(A.added.map(i => i.id)); this.commit({t:'erase', pg:A.pg.id, removed, added:A.pg.items.filter(i => addIds.has(i.id)).map(clone)}); } return; }
      if (A.kind === 'shape') { this.clearLive(); const it = A.it; if (dist(...it.a, ...it.b) < 4) return; this.addItems(A.pg, [it]); return; }
      if (A.kind === 'stamp') { this.clearLive(); this.addItems(A.pg, [A.it]); return; }
      if (A.kind === 'select' || A.kind === 'lasso') { const poly = A.poly, xs = poly.map(p => p[0]), ys = poly.map(p => p[1]), r = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
        const tiny = r[2] - r[0] < 4 && r[3] - r[1] < 4;
        const ids = tiny ? [...A.pg.items].reverse().filter(i => hitItem(i, A.a[0], A.a[1], 8 / this.v.s)).slice(0, 1).map(i => i.id)
          : A.pg.items.filter(i => { const b = bbox(i); if (A.kind === 'select') return b[0] >= r[0] && b[2] <= r[2] && b[1] >= r[1] && b[3] <= r[3] || (b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1] && i.t === 's' && this.strokeIn(i, p => p[0] >= r[0] && p[0] <= r[2] && p[1] >= r[1] && p[1] <= r[3]));
            if (i.t === 's') return this.strokeIn(i, p => inPoly(p[0], p[1], poly)); const c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return inPoly(c[0], c[1], poly); }).map(i => i.id);
        this.sel = null; if (ids.length) this.selectIds(A.pg, ids); else { this.renderOver(); this.o.onSelect?.(this, null); } return; }
      if (A.kind === 'move') { if (Math.abs(A.dx) + Math.abs(A.dy) > .5) this.commit({t:'mod', pg:A.pg.id, before:A.before, after:this.selItems().map(clone)}); this.o.onSelect?.(this, this.sel); return; }
      if (A.kind === 'scale') { this.commit({t:'mod', pg:A.pg.id, before:A.before, after:this.selItems().map(clone)}); this.o.onSelect?.(this, this.sel); return; }
      if (A.kind === 'guide') { this.act = null; return; }
    }
    strokeIn(it, f) { const p = it.p; let n = 0, k = 0; for (let i = 0; i < p.length; i += 3) { n++; if (f([p[i], p[i + 1]])) k++; } return k / n > .6; }
    /* ---------- الخط الجاري (منخفض التأخير) ---------- */
    liveDot(pg, it) { const c = this.xLive; this.setW(c); c.translate(pg.ox, pg.oy); c.fillStyle = it.c; c.globalAlpha = it.k === 'hl' ? .38 : 1; c.beginPath(); c.arc(it.p[0], it.p[1], strokeWidths({...it, p:it.p.slice(0, 3)})[0] / 2, 0, 7); c.fill(); c.globalAlpha = 1; }
    liveSeg(pg, it) {
      const c = this.xLive, p = it.p, n = p.length / 3;
      if (it.k === 'hl') { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cLive.width, this.cLive.height); this.setW(c); c.translate(pg.ox, pg.oy); drawStroke(c, it); return; }
      if (n < 2) return; this.setW(c); c.translate(pg.ox, pg.oy);
      const ws = strokeWidths({...it, p:p.slice(Math.max(0, (n - 3) * 3))}), i = n - 1, x = p[i * 3 - 3], y = p[i * 3 - 2], x2 = p[i * 3], y2 = p[i * 3 + 1];
      const mx0 = n > 2 ? (p[i * 3 - 6] + x) / 2 : p[0], my0 = n > 2 ? (p[i * 3 - 5] + y) / 2 : p[1], mx1 = (x + x2) / 2, my1 = (y + y2) / 2;
      c.strokeStyle = it.c; c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = it.k === 'pencil' ? .82 : (it.o ?? 1); c.lineWidth = ws[ws.length - 2] || ws[0];
      c.beginPath(); c.moveTo(mx0, my0); c.quadraticCurveTo(x, y, mx1, my1); c.stroke(); c.globalAlpha = 1;
    }
    clearLive() { this.xLive.setTransform(1, 0, 0, 1, 0, 0); this.xLive.clearRect(0, 0, this.cLive.width, this.cLive.height); }
    drawLiveItem(pg, it) { this.clearLive(); const c = this.xLive; this.setW(c); c.translate(pg.ox, pg.oy); drawItem(c, it); }
    cancelDraw(A = this.act) { this.act = null; this.clearLive(); this.o.onStroke?.('cancel', A?.pg, A?.it); }
    finishDraw(A = this.act) {
      this.act = null; const it = A.it, pg = A.pg;
      if (SBE.prefs.shapeRec && it.k !== 'hl' && it.p.length >= 18) { const sh = recognize(it); if (sh) { this.clearLive(); this.addItems(pg, [sh]); this.o.onStroke?.('end', pg, sh); return; } }
      pg.items.push(it); const c = this.xInk; this.setW(c); c.save(); if (this.b.mode !== 'infinite') { c.beginPath(); c.rect(pg.ox, pg.oy, pg.w, pg.h); c.clip(); } c.translate(pg.ox, pg.oy); drawItem(c, it); c.restore();
      this.clearLive(); this.commit({t:'add', pg:pg.id, items:[clone(it)]}); this.o.onStroke?.('end', pg, it);
    }
    /* ---------- الممحاة: جزئية (تقسم الخط) أو كاملة (تحذف العنصر) ---------- */
    eraseAt(pg, x, y) {
      const A = this.act, r = (SBE.tool.ew || 18) / 2 / Math.min(this.v.s, 1.5) + 2; let changed = false;
      for (const it of [...pg.items]) { if (!hitItem(it, x, y, r)) continue; changed = true;
        if (A.obj || it.t !== 's') { pg.items = pg.items.filter(i => i !== it); if (!A.added.some(a => a.id === it.id)) A.removed.set(it.id, clone(it)); else A.added = A.added.filter(a => a.id !== it.id); continue; }
        const p = it.p, segs = []; let cur = [];
        for (let i = 0; i < p.length; i += 3) { if (dist(p[i], p[i + 1], x, y) < r + it.w / 2) { if (cur.length >= 6) segs.push(cur); cur = []; } else cur.push(p[i], p[i + 1], p[i + 2]); } if (cur.length >= 6) segs.push(cur);
        if (segs.length === 1 && segs[0].length === p.length) continue;
        pg.items = pg.items.filter(i => i !== it); if (A.added.some(a => a.id === it.id)) A.added = A.added.filter(a => a.id !== it.id); else A.removed.set(it.id, clone(it));
        for (const sp of segs) { const n = {...clone(it), id:rid(), p:sp}; pg.items.push(n); A.added.push(n); } }
      if (changed) this.request();
      this.laser = []; const c = this.xOver; this.renderOver(); this.setW(c); c.save(); c.strokeStyle = '#868e96'; c.lineWidth = 1.5 / this.v.s; c.beginPath(); c.arc(pg.ox + x, pg.oy + y, r, 0, 7); c.stroke(); c.restore();
    }
    /* ---------- النص والجداول والمعادلات ---------- */
    textAt(pg, lx, ly, it) {
      if (this.ro) return; const ta = this.ta, T = this.T, edit = !!it; it = it || {id:rid(), t:'tx', x:lx, y:ly - T.ts * .7, w:Math.min(700, pg.w ? pg.w - lx - 20 : 700), s:T.ts, c:T.color, v:'', b:false};
      if (it.w < 160) it.w = 400; const [sx, sy] = this.toScreen(pg.ox + it.x, pg.oy + it.y);
      Object.assign(ta.style, {left:sx + 'px', top:sy + 'px', width:it.w * this.v.s + 'px', fontSize:it.s * this.v.s + 'px', color:it.c, fontWeight:it.b ? 700 : 400, minHeight:it.s * this.v.s * 1.6 + 'px'}); ta.value = it.v; ta.hidden = false; ta.dir = 'auto'; setTimeout(() => ta.focus(), 0);
      if (edit) it._hide = true, this.render();
      const before = edit ? clone(it) : null;
      const done = () => { ta.onblur = null; ta.onkeydown = null; const v = ta.value.replace(/\s+$/, ''); ta.hidden = true; delete it._hide;
        if (edit) { if (!v) { const i = pg.items.indexOf(it); pg.items.splice(i, 1); this.commit({t:'del', pg:pg.id, items:[before], idx:[i]}); } else if (v !== before.v) { it.v = v; dirty(it); this.commit({t:'mod', pg:pg.id, before:[before], after:[clone(it)]}); } this.render(); }
        else if (v) { it.v = v; this.addItems(pg, [it]); } };
      ta.onblur = done; ta.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Escape' || (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey))) ta.blur(); };
    }
    editItem(pg, it, lx, ly) {
      if (it.t === 'tx') return this.textAt(pg, 0, 0, it);
      if (it.t === 'eq') return this.o.onEditEq?.(this, pg, it);
      if (it.t === 'tb') { let cx = it.x, j = 0; while (j < it.cw.length - 1 && lx > cx + it.cw[j]) cx += it.cw[j++]; const i = Math.max(0, Math.min(it.v.length - 1, Math.floor((ly - it.y) / it.rh))), ta = this.ta, before = clone(it);
        const [sx, sy] = this.toScreen(pg.ox + cx, pg.oy + it.y + i * it.rh); Object.assign(ta.style, {left:sx + 'px', top:sy + 'px', width:it.cw[j] * this.v.s + 'px', fontSize:Math.min(it.rh * .48, 30) * this.v.s + 'px', color:it.c, minHeight:it.rh * this.v.s + 'px', fontWeight:400}); ta.value = it.v[i][j]; ta.hidden = false; setTimeout(() => { ta.focus(); ta.select(); }, 0);
        ta.onblur = () => { ta.onblur = null; ta.hidden = true; if (ta.value !== before.v[i][j]) { it.v[i][j] = ta.value; this.commit({t:'mod', pg:pg.id, before:[before], after:[clone(it)]}); this.render(); } };
        ta.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter' || ev.key === 'Tab' || ev.key === 'Escape') { ev.preventDefault(); ta.blur(); if (ev.key !== 'Escape') { const nj = (j + 1) % it.cw.length, ni = nj === 0 ? i + 1 : i; if (ni < it.v.length) { let x = it.x; for (let k = 0; k < nj; k++) x += it.cw[k]; this.editItem(pg, it, x + 2, it.y + ni * it.rh + 2); } } } }; }
    }
    centerPoint() { const [x, y] = [(this.W / 2 - this.v.x) / this.v.s, (this.H / 2 - this.v.y) / this.v.s], pg = this.pageAt(x, y, true); return {pg, x:x - pg.ox, y:y - pg.oy}; }
    /* ---------- المسطرة والمنقلة ---------- */
    toggleGuide(k) { if (this.guides[k]) this.guides[k] = null; else { const c = this.centerPoint(), wx = c.pg.ox + c.x, wy = c.pg.oy + c.y; this.guides[k] = k === 'ruler' ? {x:wx, y:wy, a:0, L:CM * 20} : {x:wx, y:wy + 150, a:0, R:300, m:60}; } this.renderOver(); return !!this.guides[k]; }
    guideDown(e, x, y) {
      if (e.pointerType === 'pen' && !this.guides.prot) return false;   // القلم يكتب على المسطرة، الإصبع/الفأرة يحرّكها
      const R = this.guides.ruler, P = this.guides.prot, loc = (G) => { const dx = x - G.x, dy = y - G.y, c = Math.cos(-G.a), s = Math.sin(-G.a); return [dx * c - dy * s, dx * s + dy * c]; };
      if (P) { const [u, v] = loc(P), am = Math.PI + P.m * Math.PI / 180;
        if (dist(u, v, Math.cos(am) * P.R * 1.08, Math.sin(am) * P.R * 1.08) < 26 / this.v.s + 6) { this.act = {kind:'guide', g:'prot', mode:'arm'}; return true; }
        if (e.pointerType !== 'pen' && dist(u, v, P.R - 20, 20) < 22 / this.v.s + 6) { this.act = {kind:'guide', g:'prot', mode:'rot'}; return true; }
        if (e.pointerType !== 'pen' && v <= 0 && Math.hypot(u, v) <= P.R) { this.act = {kind:'guide', g:'prot', mode:'move', ox:x - P.x, oy:y - P.y}; return true; } }
      if (R && e.pointerType !== 'pen') { const [u, v] = loc(R);
        if (dist(u, v, R.L / 2 - 24, 60) < 22 / this.v.s + 6) { this.act = {kind:'guide', g:'ruler', mode:'rot'}; return true; }
        if (u >= -R.L / 2 && u <= R.L / 2 && v >= 0 && v <= 90) { this.act = {kind:'guide', g:'ruler', mode:'move', ox:x - R.x, oy:y - R.y}; return true; } }
      return false;
    }
    guideMove(e) { const A = this.act, G = this.guides[A.g], [x, y] = this.toWorld(e.clientX, e.clientY);
      if (A.mode === 'move') { G.x = x - A.ox; G.y = y - A.oy; }
      else if (A.mode === 'rot') { let a = Math.atan2(y - G.y, x - G.x) - Math.atan2(A.g === 'ruler' ? 60 : 20, A.g === 'ruler' ? G.L / 2 - 24 : G.R - 20); const d = a * 180 / Math.PI, sn = Math.round(d / 15) * 15; if (Math.abs(d - sn) < 2) a = sn * Math.PI / 180; G.a = a; }
      else if (A.mode === 'arm') { const dx = x - G.x, dy = y - G.y, c = Math.cos(-G.a), s = Math.sin(-G.a), u = dx * c - dy * s, v = dx * s + dy * c; let m = (Math.atan2(v, u) * 180 / Math.PI + 360) % 360 - 180; if (m < 0 && m > -90) m = 0; if (m <= -90) m = 180; G.m = Math.round(Math.max(0, Math.min(180, m))); }
      this.renderOver(); }
    snapLine(x, y) { const R = this.guides.ruler; if (!R) return false; const dx = x - R.x, dy = y - R.y, c = Math.cos(-R.a), s = Math.sin(-R.a), u = dx * c - dy * s, v = dx * s + dy * c; return Math.abs(u) <= R.L / 2 + 20 && v > -36 / this.v.s && v < 8 / this.v.s; }
    snapPt(x, y) { const R = this.guides.ruler, dx = x - R.x, dy = y - R.y, ca = Math.cos(R.a), sa = Math.sin(R.a), u = dx * ca + dy * sa; return [R.x + u * ca, R.y + u * sa]; }
    /* ---------- تطبيق عمليات قادمة من البث المباشر ---------- */
    applyRemote(op) { if (op.t === 'live') { const pg = this.page(op.pg); if (!pg) return; this.remoteLive = this.remoteLive || new Map(); if (op.end) this.remoteLive.delete(op.it.id); else this.remoteLive.set(op.it.id, {pg, it:op.it}); this.clearLive(); const c = this.xLive; for (const {pg:p, it} of this.remoteLive.values()) { this.setW(c); c.save(); c.translate(p.ox, p.oy); drawItem(c, it); c.restore(); } return; }
      if (op.t === 'laser') { this.laser.push([op.x, op.y, performance.now()]); this.renderOver(); return; }
      this.apply(op, op.undo ? -1 : 1); this.render(); }
  }
  /* ---------- تحويل الرسم اليدوي إلى شكل منتظم (اختياري) ---------- */
  function recognize(it) {
    const p = it.p, n = p.length / 3, pts = []; for (let i = 0; i < n; i++) pts.push([p[i * 3], p[i * 3 + 1]]);
    const [x0, y0] = pts[0], [x1, y1] = pts[n - 1], L = pts.reduce((a, q, i) => i ? a + dist(...pts[i - 1], ...q) : 0, 0), chord = dist(x0, y0, x1, y1), b = bbox({...it, w:0}), bw = b[2] - b[0], bh = b[3] - b[1], base = {id:rid(), t:'sh', c:it.c, w:Math.max(2, it.w), f:null};
    if (chord / L > .96 && L > 40) return {...base, k:'line', a:[x0, y0], b:[x1, y1]};
    if (chord > Math.max(bw, bh) * .2 || L < 120) return null;
    const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, rs = pts.map(q => dist(cx, cy, q[0] / 1, q[1])), rm = rs.reduce((a, r) => a + r, 0) / n, dev = Math.sqrt(rs.reduce((a, r) => a + (r - rm) ** 2, 0) / n) / rm;
    if (dev < .12 && Math.abs(bw / bh - 1) < .35) return {...base, k:'ellipse', a:[b[0], b[1]], b:[b[2], b[3]]};
    const near = pts.filter(q => Math.min(q[0] - b[0], b[2] - q[0], q[1] - b[1], b[3] - q[1]) < Math.max(bw, bh) * .1).length / n;
    if (near > .85) return {...base, k:'rect', a:[b[0], b[1]], b:[b[2], b[3]]};
    if (dev < .2) return {...base, k:'ellipse', a:[b[0], b[1]], b:[b[2], b[3]]};
    return null;
  }
  /* ---------- رسم صفحة كاملة إلى canvas (للتصدير والصور المصغرة) ---------- */
  async function renderPage(b, pg, scale = 1, opts = {}) {
    if (pg.pdf) { for (let i = 0; i < 80 && !pdfPage(pg, scale); i++) await new Promise(r => setTimeout(r, 100)); }
    const keys = [...pg.items.filter(i => i.t === 'im').map(i => i.k), pg.bgImg].filter(Boolean);
    for (const k of keys) for (let i = 0; i < 50 && !imgOf(k); i++) await new Promise(r => setTimeout(r, 60));
    let w = pg.w, h = pg.h, ox = 0, oy = 0;
    if (b.mode === 'infinite') { const bb = pg.items.map(bbox); if (bb.length) { ox = Math.min(...bb.map(q => q[0])) - 40; oy = Math.min(...bb.map(q => q[1])) - 40; w = Math.max(...bb.map(q => q[2])) - ox + 40; h = Math.max(...bb.map(q => q[3])) - oy + 40; } else { w = 1600; h = 1000; } }
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * scale)); c.height = Math.max(1, Math.round(h * scale)); const x = c.getContext('2d'); x.scale(scale, scale); x.translate(-ox, -oy);
    const bg = pg.bg || 'white'; x.fillStyle = bg === 'custom' ? (pg.bgColor || b.bgColor || '#fff') : S.BG_FILL[bg] || '#fff'; x.fillRect(ox, oy, w, h);
    if (pg.pdf) { const pc = pdfPage(pg, scale); if (pc) x.drawImage(pc, 0, 0, pg.w, pg.h); } if (pg.bgImg) { const im = imgOf(pg.bgImg); if (im) x.drawImage(im, 0, 0, pg.w, pg.h); }
    if (!opts.noBg) S.drawBg(x, bg, ox, oy, ox + w, oy + h, scale, 0, 0);
    for (const it of pg.items) drawItem(x, it);
    return c;
  }
  return {View, bbox, transform, drawItem, renderPage, pdfjs, pdfDoc, recognize, rid, clone, hist, views:new Set(), penSeen:false, space:false,
    tool:{k:'pen', color:'#0F172A', w:4, o:1, hl:'#FFD43B', hlw:22, ew:24, ts:36, shape:'rect', fill:false, stamp:'beaker'},
    prefs:{palm:'auto', finger:true, flow:'v', shapeRec:false, snapShapes:false, bar:'top', lang:'ar'}};
})();

;/* ==== board-ui.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   HABIB SMART BOARD – الواجهة
   مكتبة السبورات · مساحة العمل (تبويبات + تقسيم الشاشة) · الصفحات · الأدوات · الاستيراد والتصدير · الأوضاع التعليمية · البث للطلاب
   ========================================================= */
(() => {
  const S = SBSci, E = SBE, ST = SBStore, $q = (s, r = document) => r.querySelector(s), $qa = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    pen:ic('<path d="M15.2 3.8a2.3 2.3 0 0 1 3.2 3.2L8 17.4 3.5 18.5l1.1-4.5z"/><path d="M13.5 5.5l3.2 3.2"/>'), ink:ic('<path d="M12 2l5 6-5 14-5-14z"/><circle cx="12" cy="10" r="1.4"/><path d="M12 11.5V16"/>'),
    pencil:ic('<path d="M16 3l5 5L9 20H4v-5z"/><path d="M4 15l5 5M14 5l5 5"/>'), hl:ic('<path d="M9 11l-5 5v4h4l5-5"/><path d="M14 4l6 6-7 7-6-6z"/><path d="M3 21h18" stroke-width="3" opacity=".45"/>'),
    eraser:ic('<path d="M20 20H9L3.6 14.6a2 2 0 0 1 0-2.8l8.8-8.8a2 2 0 0 1 2.8 0l5.2 5.2a2 2 0 0 1 0 2.8L13 18.4"/><path d="M8 10l6 6"/>'), oeraser:ic('<path d="M20 20H9L3.6 14.6a2 2 0 0 1 0-2.8l8.8-8.8a2 2 0 0 1 2.8 0l5.2 5.2a2 2 0 0 1 0 2.8L13 18.4"/><path d="M15 3l6 6" stroke-width="3"/>'),
    lasso:ic('<path d="M7 18c-3-1.5-4-4-4-6.5C3 7 7 4 12 4s9 3 9 7-4 7-9 7c-1.5 0-3-.3-4-.8"/><circle cx="7" cy="19" r="2"/>'), select:ic('<path d="M4 4h4M4 4v4M20 4h-4M20 4v4M4 20h4M4 20v-4M20 20h-4M20 20v-4" /><path d="M10 10l6 2.5-2.8 1.1L12 16.5z"/>'),
    text:ic('<path d="M5 6V4h14v2M12 4v16M9 20h6"/>'), shape:ic('<rect x="3" y="11" width="9" height="9" rx="1"/><circle cx="16.5" cy="7.5" r="4.5"/>'), stamp:ic('<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>'),
    insert:ic('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>'), image:ic('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
    pdf:ic('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 15h2a1.5 1.5 0 0 0 0-3H8v5M14 12v5h1a2 2 0 0 0 0-5z"/>'), table:ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>'),
    eq:ic('<path d="M18 5H7l5 7-5 7h11"/>'), ruler:ic('<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>'), prot:ic('<path d="M3 18a9 9 0 0 1 18 0z"/><path d="M12 18l5-7M12 18V12"/>'),
    laser:ic('<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'), hand:ic('<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8a8 8 0 0 0 16 0v-3a2 2 0 0 0-4 0"/>'),
    zin:ic('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>'), zout:ic('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'), fit:ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    undo:ic('<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>'), redo:ic('<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>'),
    more:ic('<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>'), side:ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),
    plus:ic('<path d="M12 5v14M5 12h14"/>'), x:ic('<path d="M6 6l12 12M18 6L6 18"/>'), split:ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/>'),
    full:ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), present:ic('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M10 8l4 2-4 2z"/>'), explain:ic('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3M3 3l18 18" opacity=".0"/><path d="M15 20h5"/>'),
    rec:ic('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/>'), share:ic('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>'),
    live:ic('<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19A10 10 0 0 1 5 5"/>'), dl:ic('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    print:ic('<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>'), gear:ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    back:ic('<path d="M15 18l-6-6 6-6"/>'), grid:ic('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    page:ic('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>'), copy:ic('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'),
    trash:ic('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>'), cloud:ic('<path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5 4 4 0 0 1 17.5 18z"/>'), kb:ic('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
  };
  const L = {ar:{pen:'قلم عادي', ink:'قلم حبر', pencil:'قلم رصاص', hl:'قلم تحديد', eraser:'ممحاة', oeraser:'ممحاة العنصر الكامل', lasso:'تحديد حر', select:'تحديد وتحريك', text:'نص', shape:'أشكال وخطوط وأسهم', stamp:'رسومات علمية', insert:'إدراج', ruler:'مسطرة', prot:'منقلة', laser:'مؤشر ليزر', hand:'تحريك الصفحة', zin:'تكبير', zout:'تصغير', fit:'ملاءمة الصفحة', undo:'تراجع', redo:'إعادة', more:'المزيد', side:'الصفحات', split:'تقسيم الشاشة', full:'ملء الشاشة', present:'وضع العرض', explain:'وضع الشرح', newb:'سبورة جديدة', library:'مكتبة السبورات'},
    en:{pen:'Pen', ink:'Fountain pen', pencil:'Pencil', hl:'Highlighter', eraser:'Eraser', oeraser:'Object eraser', lasso:'Lasso', select:'Select & move', text:'Text', shape:'Shapes, lines & arrows', stamp:'Science drawings', insert:'Insert', ruler:'Ruler', prot:'Protractor', laser:'Laser pointer', hand:'Pan', zin:'Zoom in', zout:'Zoom out', fit:'Fit page', undo:'Undo', redo:'Redo', more:'More', side:'Pages', split:'Split screen', full:'Fullscreen', present:'Present mode', explain:'Explain mode', newb:'New board', library:'Boards library'}};
  const t = k => (L[E.prefs.lang] || L.ar)[k] || L.ar[k] || k;
  const COLORS = ['#0F172A', '#E03131', '#1C7ED6', '#2B8A3E', '#E8590C', '#7048E8', '#C2255C', '#0B7285', '#FFFFFF', '#868E96'];
  const HLS = ['#FFD43B', '#69DB7C', '#74C0FC', '#FFA8A8', '#E599F7'];
  const SHAPES = [['rect', 'مستطيل', '▭'], ['ellipse', 'بيضاوي', '◯'], ['circle', 'دائرة (مركز ونصف قطر)', '⊙'], ['tri', 'مثلث', '△'], ['rtri', 'مثلث قائم', '◺'], ['line', 'خط مستقيم', '╱'], ['arrow', 'سهم / متجه', '➝'], ['darrow', 'سهم باتجاهين', '⟷'], ['dash', 'خط متقطع', '┄']];
  const SB = window.SBApp = {boards:new Map(), panes:[], active:0, tabs:[], clip:null, mode:'', live:null, rec:null};
  const esc2 = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const user = () => currentUser();

  /* ---------- التفضيلات ---------- */
  const PREF_KEY = 'habib.sb.prefs';
  try { Object.assign(E.prefs, JSON.parse(localStorage.getItem(PREF_KEY) || '{}').prefs || {}); Object.assign(E.tool, JSON.parse(localStorage.getItem(PREF_KEY) || '{}').tool || {}); } catch {}
  const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify({prefs:E.prefs, tool:{...E.tool, k:E.tool.k === 'laser' ? 'pen' : E.tool.k}})); } catch {} };

  /* ---------- تحميل/حفظ السبورات ---------- */
  async function getBoard(id) { if (SB.boards.has(id)) return SB.boards.get(id); const b = await ST.load(id); if (b) { b.pages.forEach(p => { p.items = p.items || []; }); SB.boards.set(id, b); } return b; }
  const saveT = {}; let thumbT = {};
  function touch(b, immediate) { b.dirty = true; b.rev = (b.rev || 0) + 1; clearTimeout(saveT[b.id]); const go = async () => { await ST.put(b); ST.schedule(b); setSaved(b.id, ST.status[b.id] === 'synced' ? 'synced' : null); }; if (immediate) return go(); saveT[b.id] = setTimeout(go, 450);
    clearTimeout(thumbT[b.id]); thumbT[b.id] = setTimeout(() => mkThumb(b), 2500); }
  async function mkThumb(b) { clearTimeout(thumbT[b.id]); try { const pg = b.pages[0]; if (!pg) return; const c = await E.renderPage(b, pg, Math.min(.22, 320 / (pg.w || 1600))); b.thumb = c.toDataURL('image/jpeg', .62); await ST.put(b); } catch {} }
  function setSaved(id, st) { const el = $q('#sbsave'); if (!el || SB.panes[SB.active]?.b?.id !== id) return; st = st || ST.status[id] || 'local';
    const map = {local:['✓ محفوظ على الجهاز', 'ok'], saving:['⟳ جارٍ الحفظ في السحابة…', 'run'], synced:['☁︎ محفوظ في السحابة', 'ok'], offline:['📴 محفوظ على الجهاز – سيُرفع عند الاتصال', 'off'], conflict:['⚠ تعارض – حُفظت نسخة الجهاز الآخر كسبورة مستقلة', 'warn'], error:['⚠ تعذّر الرفع – محفوظ على الجهاز', 'warn']};
    const [txt, cls] = map[st] || map.local; el.textContent = txt; el.className = 'sbsave ' + cls; }
  ST.onStatus((id, st, msg) => { setSaved(id, st); if (st === 'conflict') toast('⚠ تعارض في «' + (msg || '') + '» – تم حفظ النسختين، لم يضع شيء.'); });
  async function saveTabs() { await ST.meta('tabs', {tabs:SB.tabs, panes:SB.panes.map(p => p.b?.id).filter(Boolean), active:SB.active}); }

  /* =========================== مكتبة السبورات =========================== */
  const NAVI = ['sboard', 'السبورة الذكية', IC.pen];
  NAV.teacher.splice(Math.max(1, NAV.teacher.findIndex(n => n[0] === 'lessons') + 1), 0, ['boards', 'السبورة الذكية', IC.pen]);
  NAV.admin.push(['boards', 'السبورة الذكية', IC.pen]); NAV.student.push(['sboards', 'سبورات المعلم', IC.pen]);
  try { ['teacher', 'admin'].forEach(r => NAV_GROUPS[r].find(g => g[0] === 'teach')[3].splice(0, 0, 'boards')); const sg = NAV_GROUPS.student.find(g => g[0] === 'study'); sg && sg[3].push('sboards'); } catch {}
  PAGES.boards = {roles:['teacher', 'admin'], async render(u) {
    const draw = (list, syncing) => {
      const q = (UI.sel.sbq || '').trim(), cf = UI.sel.sbc || '', fl = list.filter(b => (!q || (b.title + ' ' + b.subject + ' ' + b.lesson).includes(q)) && (!cf || b.classId === cf)).sort((a, b) => b.updatedAt - a.updatedAt);
      const cls = Data.classes(u), cn = id => { const c = cls.find(x => x.id === id); return c ? c.section : ''; };
      $('#app').innerHTML = shell(u, 'boards', `<div class="sbhero"><div><h1>🖊️ HABIB SMART BOARD</h1><p>سبورة ذكية بالقلم الرقمي: صفحات أو مساحة مفتوحة، PDF والعروض، أدوات الكيمياء والفيزياء، تعمل دون إنترنت وتتزامن تلقائيًا.</p></div>
        <div class="cta"><button class="btn btn-gold" id="sbnew">${IC.plus} سبورة جديدة</button><button class="btn btn-line sbwhite" id="sbopen">${IC.grid} فتح مساحة العمل</button></div></div>
        <div class="sbfilter"><input class="inp" id="sbq" placeholder="🔍 ابحث بالعنوان أو المادة أو الدرس" value="${esc2(q)}"><select class="inp" id="sbc"><option value="">كل الفصول</option>${cls.map(c => `<option value="${c.id}" ${c.id === cf ? 'selected' : ''}>${esc2(c.section)} · ${esc2(c.subject)}</option>`).join('')}</select>
        <label class="btn btn-line btn-sm" style="cursor:pointer">${IC.pdf} فتح ملف PDF كسبورة<input type="file" id="sbpdf" accept="application/pdf" hidden></label><span class="meta">${fl.length} سبورة${syncing ? ' · ⟳ مزامنة…' : ''}</span></div>
        ${fl.length ? `<div class="sbgrid">${fl.map(b => `<div class="sbcard" data-open="${b.id}" tabindex="0"><div class="sbth">${b.thumb ? `<img src="${b.thumb}" alt="">` : `<span>${IC.pen}</span>`}${b.shared ? '<i class="sbtag">منشورة للطلاب</i>' : ''}</div>
          <div class="sbci"><b>${esc2(b.title)}</b><small>${[b.subject, cn(b.classId), b.lesson].filter(Boolean).map(esc2).join(' · ') || 'غير مرتبطة بفصل'}</small><small class="meta">${fmtTime(b.updatedAt)} · ${b.mode === 'infinite' ? 'مساحة مفتوحة' : (b.pages ? b.pages.length + ' صفحة' : '☁︎')} ${b.dirty && typeof Cloud !== 'undefined' && Cloud.on ? '· ⏳ لم تُرفع بعد' : ''}</small></div>
          <div class="sbca"><button class="ib" data-ren="${b.id}" title="إعادة تسمية وربط">✎</button><button class="ib" data-dup="${b.id}" title="نسخة">${IC.copy}</button><button class="ib" data-del="${b.id}" title="حذف">${IC.trash}</button></div></div>`).join('')}</div>`
          : `<div class="empty card" style="padding:40px;text-align:center"><p style="font-size:1.1rem">لا توجد سبورات بعد.</p><button class="btn btn-teal" id="sbnew2">${IC.plus} أنشئ أول سبورة</button></div>`}`);
      $('#sbnew').onclick = () => newBoardDialog(u); if ($q('#sbnew2')) $q('#sbnew2').onclick = () => newBoardDialog(u);
      $('#sbopen').onclick = () => go('sboard');
      $('#sbq').oninput = e => { clearTimeout(UI.sbqT); UI.sbqT = setTimeout(() => { UI.sel.sbq = e.target.value; draw(list); const i = $('#sbq'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 250); };
      $('#sbc').onchange = e => { UI.sel.sbc = e.target.value; draw(list); };
      $('#sbpdf').onchange = async e => { const f = e.target.files[0]; if (!f) return; const b = ST.blank({title:f.name.replace(/\.pdf$/i, ''), paper:'a4'}); b.pages = []; SB.boards.set(b.id, b); await ST.put(b); SB.pendingImport = {kind:'pdf', file:f}; openBoard(b.id); };
      $qa('[data-open]').forEach(el => el.onclick = e => { if (e.target.closest('button')) return; openBoard(el.dataset.open); });
      $qa('[data-ren]').forEach(el => el.onclick = async () => { const b = await getBoard(el.dataset.ren); if (b && await infoDialog(b)) { touch(b, true); draw(await ST.mine()); } });
      $qa('[data-dup]').forEach(el => el.onclick = async () => { const b = await getBoard(el.dataset.dup); if (!b) return toast('افتح السبورة مرة مع الإنترنت أولًا.'); const c = await duplicateBoard(b); toast('تم إنشاء نسخة ✔'); draw(await ST.mine()); void c; });
      $qa('[data-del]').forEach(el => el.onclick = async () => { const b = (await ST.get(el.dataset.del)); if (!b || !await confirmAction(`حذف السبورة «${b.title}»؟ (يمكن إنشاء نسخة قبل الحذف)`)) return; b.deleted = true; b.dirty = true; b.rev = (b.rev || 0) + 1; await ST.put(b); ST.schedule(b, 300); SB.boards.delete(b.id); SB.tabs = SB.tabs.filter(x => x !== b.id); await saveTabs(); draw(await ST.mine()); });
    };
    draw(await ST.mine(), ST.me() && typeof Cloud !== 'undefined' && Cloud.on && navigator.onLine);
    try { if (await ST.pullList()) draw(await ST.mine()); ST.flushAll(); } catch (e) { toast('تعذّر جلب السبورات من السحابة – تعرض النسخ المحفوظة على الجهاز.'); }
  }};
  async function duplicateBoard(b) { const c = E.clone({...b, _view:null, _guides:null}); c.id = ST.newId(); c.title = b.title + ' (نسخة)'; c.version = 0; c.dirty = true; c.rev = 1; c.shared = false; c.up = {}; c.createdAt = Date.now();
    for (const k of ST.blobKeys(b)) { const blob = await ST.getBlob(k); if (blob) await ST.putBlob(c.id + '/' + k.split('/')[1], blob); }
    c.pages = JSON.parse(JSON.stringify(c.pages).split(b.id + '/').join(c.id + '/')); await ST.put(c); ST.schedule(c); return c; }
  async function newBoardDialog(u, preset = {}) {
    const cls = Data.classes(u), v = await formDialog('سبورة جديدة', [
      {k:'title', label:'اسم السبورة', value:preset.title || 'سبورة ' + new Date().toLocaleDateString('ar-EG', {day:'numeric', month:'short'}), required:true},
      {k:'mode', label:'نوع المساحة', type:'select', value:'pages', options:[['pages', 'صفحات (مثل الدفتر)'], ['infinite', 'مساحة مفتوحة لا نهائية']]},
      {k:'paper', label:'مقاس الصفحة', type:'select', value:'wide', options:[['wide', 'عريضة 16:10 (للعرض على الشاشة)'], ['a4', 'A4 طولية'], ['a4l', 'A4 عرضية'], ['square', 'مربعة']]},
      {k:'bg', label:'الخلفية', type:'select', value:'white', options:Object.entries(S.BGS).filter(([k]) => k !== 'custom')},
      {k:'classId', label:'ربط بفصل (اختياري)', type:'select', value:preset.classId || '', options:[['', '— بدون —'], ...cls.map(c => [c.id, c.section + ' · ' + c.subject])]},
      {k:'lesson', label:'الدرس (اختياري)', value:preset.lesson || ''},
    ], 'إنشاء');
    if (!v) return null; const c = cls.find(x => x.id === v.classId);
    const b = ST.blank({...v, subject:c?.subject || '', grade:c ? (c.grade || '') : '', date:preset.date || null, period:preset.period ?? null}); SB.boards.set(b.id, b); await ST.put(b); ST.schedule(b); openBoard(b.id); return b;
  }
  async function infoDialog(b) {
    const cls = Data.classes(user()), v = await formDialog('بيانات السبورة', [
      {k:'title', label:'الاسم', value:b.title, required:true}, {k:'classId', label:'الفصل', type:'select', value:b.classId || '', options:[['', '— بدون —'], ...cls.map(c => [c.id, c.section + ' · ' + c.subject])]},
      {k:'subject', label:'المادة', value:b.subject || ''}, {k:'grade', label:'الصف', value:b.grade || ''}, {k:'lesson', label:'الدرس', value:b.lesson || ''}, {k:'date', label:'تاريخ الحصة', type:'date', value:b.date || ''},
    ]); if (!v) return false; const c = cls.find(x => x.id === v.classId); Object.assign(b, {title:v.title, classId:v.classId || null, subject:v.subject || c?.subject || '', grade:v.grade, lesson:v.lesson, date:v.date || null}); if (!b.classId) b.shared = false; return true;
  }
  function openBoard(id) { SB.wantOpen = id; if (location.hash.startsWith('#sboard')) { SB.openInPane(id); } else go('sboard'); }

  /* =========================== مساحة العمل =========================== */
  PAGES.sboard = {roles:['teacher', 'admin'], async render(u, arg) {
    teardown(); const want = arg || SB.wantOpen; SB.wantOpen = null;
    const saved = await ST.meta('tabs') || {}; SB.tabs = (saved.tabs || []).filter(Boolean);
    const valid = []; for (const id of SB.tabs) { const b = await ST.get(id); if (b && !b.deleted) valid.push(id); } SB.tabs = valid;
    if (want && !SB.tabs.includes(want)) SB.tabs.push(want);
    if (!SB.tabs.length) { const mine = (await ST.mine()).sort((a, b) => b.updatedAt - a.updatedAt); if (mine[0]) SB.tabs.push(mine[0].id); else { const b = ST.blank({title:'سبورتي الأولى'}); await ST.put(b); SB.boards.set(b.id, b); SB.tabs.push(b.id); } }
    const dir = E.prefs.lang === 'en' ? 'ltr' : 'rtl';
    $('#app').innerHTML = `<div class="sbapp bar-${E.prefs.bar}" id="sbapp" dir="${dir}">
      <div class="sbtop"><a class="ib" href="#boards" title="${t('library')}">${IC.back}</a><button class="ib" data-cmd="side" title="${t('side')}">${IC.side}</button>
        <div class="sbtabs" id="sbtabs"></div><button class="ib" data-cmd="newb" title="${t('newb')}">${IC.plus}</button>
        <span class="sbsp"></span><span class="sbsave ok" id="sbsave">✓</span><span class="sbonair hidden" id="sblivebadge">● بث مباشر</span><span class="sbrec hidden" id="sbrecbadge">● REC 00:00</span>
        <button class="ib sbrecbtn" data-cmd="rec" title="تسجيل الحصة">${IC.rec}</button><button class="ib" data-cmd="split" title="${t('split')}">${IC.split}</button><button class="ib" data-cmd="explain" title="${t('explain')}">${IC.explain}</button><button class="ib" data-cmd="present" title="${t('present')}">${IC.present}</button><button class="ib" data-cmd="full" title="${t('full')}">${IC.full}</button></div>
      <div class="sbbar" id="sbbar"></div>
      <div class="sbmain"><aside class="sbside ${E.prefs.side === false ? 'off' : ''}" id="sbside"></aside><div class="sbpanes" id="sbpanes"></div></div>
      <div class="sbfloat hidden" id="sbfloat"></div><div class="sbselbar hidden" id="sbselbar"></div></div>`;
    buildBar(); SB.panes = []; SB.active = 0;
    const first = want || saved.panes?.[0] || SB.tabs[0]; await addPane(first);
    if (saved.panes?.[1] && !want && innerWidth >= 900) { await addPane(saved.panes[1]); }
    bindTop(); renderTabs(); keys(true);
    if (SB.pendingImport) { const p = SB.pendingImport; SB.pendingImport = null; if (p.kind === 'pdf') importPdf(p.file, true); }
  }};
  function teardown() { SB.panes.forEach(p => p.view?.destroy()); SB.panes = []; keys(false); stopLive(); if (SB.rec) stopRec(); document.body.classList.remove('sbpresent'); }
  addEventListener('hashchange', () => { if (!location.hash.startsWith('#sboard') && SB.panes.length) { const bs = SB.panes.map(p => p.b).filter(Boolean); bs.forEach(b => touch(b, true)); teardown(); Promise.all(bs.map(mkThumb)).then(() => { if (location.hash === '#boards' && bs.length) PAGES.boards.render(user()); }); } });
  addEventListener('pagehide', () => SB.panes.forEach(p => p.b && ST.put(p.b)));
  const AV = () => SB.panes[SB.active]?.view, AB = () => SB.panes[SB.active]?.b;
  async function addPane(id) {
    const host = document.createElement('div'); host.className = 'sbpane'; $('#sbpanes').appendChild(host); const pane = {host, b:null, view:null}; SB.panes.push(pane);
    host.addEventListener('pointerdown', () => { const i = SB.panes.indexOf(pane); if (i !== SB.active) { SB.active = i; markActive(); } }, true);
    await showIn(pane, id); markActive(); return pane;
  }
  async function showIn(pane, id) {
    let b = await getBoard(id);
    if (!b) { toast('هذه السبورة غير متاحة دون إنترنت على هذا الجهاز بعد.'); b = await getBoard(SB.tabs.find(x => x !== id) || ''); if (!b) { const nb = ST.blank(); await ST.put(nb); SB.boards.set(nb.id, nb); b = nb; SB.tabs.push(nb.id); } }
    if (pane.view) { pane.b._view = pane.view.v; pane.view.destroy(); }
    pane.b = b; pane.view = new E.View(pane.host, b, {onChange:onChange, onSelect:onSelect, onView:onView, onRender:() => {}, onStroke:onStroke, onLaser:(x, y) => { liveSend({t:'laser', x, y}); lrecPush(AV(), {t:'laser', x, y}); }, onEditEq:(v, pg, it) => eqDialog(v, pg, it)});
    if (!SB.tabs.includes(b.id)) SB.tabs.push(b.id); renderTabs(); renderSide(); setSaved(b.id); saveTabs(); updateUndo();
  }
  SB.openInPane = async id => { const pane = SB.panes[SB.active]; if (!pane) return go('sboard'); if (pane.b?.id === id) return; await showIn(pane, id); };
  function markActive() { SB.panes.forEach((p, i) => p.host.classList.toggle('on', i === SB.active && SB.panes.length > 1)); renderTabs(); renderSide(); setSaved(AB()?.id); updateUndo(); }
  /* ---------- التبويبات ---------- */
  function renderTabs() { const el = $q('#sbtabs'); if (!el) return; const act = AB()?.id;
    el.innerHTML = SB.tabs.map(id => { const b = SB.boards.get(id), title = b ? b.title : '…', inB = SB.panes.findIndex(p => p.b?.id === id); return `<div class="sbtab ${id === act ? 'on' : ''} ${inB >= 0 && id !== act ? 'vis' : ''}" data-tab="${id}" title="${esc2(title)}"><span>${esc2(title)}</span><button data-close="${id}" aria-label="إغلاق">${IC.x}</button></div>`; }).join('');
    $qa('[data-tab]', el).forEach(x => x.onclick = e => { if (e.target.closest('[data-close]')) return; SB.openInPane(x.dataset.tab); });
    $qa('[data-tab]', el).forEach(x => x.ondblclick = async () => { const b = SB.boards.get(x.dataset.tab); if (b && await infoDialog(b)) { touch(b); renderTabs(); } });
    $qa('[data-close]', el).forEach(x => x.onclick = async () => { const id = x.dataset.close; const b = SB.boards.get(id); if (b) await touch(b, true); SB.tabs = SB.tabs.filter(y => y !== id);
      for (const p of SB.panes) if (p.b?.id === id) { if (SB.tabs.length) await showIn(p, SB.tabs[0]); else { const nb = ST.blank(); await ST.put(nb); SB.boards.set(nb.id, nb); SB.tabs.push(nb.id); await showIn(p, nb.id); } }
      if (SB.panes.length > 1 && SB.panes[0].b.id === SB.panes[1].b.id) closeSplit(); renderTabs(); saveTabs(); }); }
  async function toggleSplit() { if (SB.panes.length > 1) return closeSplit();
    if (innerWidth < 700) return toast('الشاشة صغيرة لتقسيمها – استخدم التبويبات للتنقل.');
    const other = SB.tabs.find(id => id !== AB().id); let id = other; if (!id) { const nb = ST.blank({title:'سبورة ثانية'}); await ST.put(nb); SB.boards.set(nb.id, nb); id = nb.id; }
    await addPane(id); SB.active = 1; markActive(); SB.panes.forEach(p => p.view.resize()); toast('اضغط على أي نصف لتفعيله، ثم اختر التبويب الذي يظهر فيه.'); }
  function closeSplit() { const p = SB.panes.pop(); p.view.destroy(); p.host.remove(); SB.active = 0; markActive(); SB.panes[0].view.resize(); saveTabs(); }
  /* ---------- شريط الأدوات ---------- */
  function buildBar() {
    const T = E.tool, tb = (k, cmd = 'tool') => `<button class="tb ${T.k === k ? 'on' : ''}" data-${cmd}="${k}" title="${t(k)}">${IC[k]}</button>`;
    $q('#sbbar').innerHTML = `<div class="sbgrp">${tb('undo', 'cmd')}${tb('redo', 'cmd')}</div>
      <div class="sbgrp">${['pen', 'ink', 'pencil', 'hl'].map(k => tb(k)).join('')}${tb('eraser')}${tb('oeraser')}</div>
      <div class="sbgrp">${tb('lasso')}${tb('select')}${tb('text')}${tb('shape')}${tb('stamp')}<button class="tb" data-cmd="insert" title="${t('insert')}">${IC.insert}</button></div>
      <div class="sbgrp">${tb('ruler', 'cmd')}${tb('prot', 'cmd')}${tb('laser')}${tb('hand')}</div>
      <div class="sbgrp sbzoom">${tb('zout', 'cmd')}<button class="tb sbzl" data-cmd="fit" title="${t('fit')}" id="sbzoom">100%</button>${tb('zin', 'cmd')}</div>
      <div class="sbgrp sbcolors" id="sbcolors"></div>
      <div class="sbgrp"><button class="tb" data-cmd="more" title="${t('more')}">${IC.more}</button></div>`;
    paintColors();
    $qa('#sbbar [data-tool]').forEach(b => b.onclick = e => pickTool(b.dataset.tool, b));
    $qa('#sbbar [data-cmd]').forEach(b => b.onclick = e => cmd(b.dataset.cmd, b));
  }
  function paintColors() { const T = E.tool, hl = T.k === 'hl', list = hl ? HLS : COLORS, cur = hl ? T.hl : T.color, w = hl ? T.hlw : T.k === 'eraser' || T.k === 'oeraser' ? T.ew : T.k === 'text' ? T.ts : T.w;
    const mx = hl ? 60 : T.k.includes('eraser') ? 120 : T.k === 'text' ? 120 : 40, mn = hl ? 8 : T.k.includes('eraser') ? 6 : T.k === 'text' ? 14 : 1;
    $q('#sbcolors').innerHTML = (T.k.includes('eraser') ? '' : list.slice(0, innerWidth < 1500 ? 6 : 10).map(c => `<button class="sw ${c.toLowerCase() === String(cur).toLowerCase() ? 'on' : ''}" data-c="${c}" style="--c:${c}" title="${c}"></button>`).join('') + `<label class="sw cust" title="لون مخصص" style="--c:${cur}"><input type="color" id="sbcc" value="${/^#[0-9a-f]{6}$/i.test(cur) ? cur : '#000000'}"></label>`)
      + `<label class="sbw" title="السُمك"><input type="range" id="sbw" min="${mn}" max="${mx}" step="${hl || T.k === 'text' ? 2 : .5}" value="${w}"><b id="sbwv">${w}</b></label>` + (['pen', 'ink', 'pencil'].includes(T.k) ? `<label class="sbw" title="الشفافية"><input type="range" id="sbo" min=".15" max="1" step=".05" value="${T.o ?? 1}"><b>◐</b></label>` : '');
    $qa('#sbcolors [data-c]').forEach(b => b.onclick = () => setColor(b.dataset.c)); $q('#sbcc') && ($q('#sbcc').oninput = e => setColor(e.target.value));
    $q('#sbw').oninput = e => { const v = +e.target.value; if (hl) T.hlw = v; else if (T.k.includes('eraser')) T.ew = v; else if (T.k === 'text') T.ts = v; else T.w = v; $q('#sbwv').textContent = v; savePrefs(); if (AV()?.sel && !hl) AV().modifySel(it => { if (it.t === 's' || it.t === 'sh') it.w = v; }); };
    $q('#sbo') && ($q('#sbo').oninput = e => { T.o = +e.target.value; savePrefs(); }); }
  function setColor(c) { const T = E.tool; if (T.k === 'hl') T.hl = c; else T.color = c; savePrefs(); paintColors(); const v = AV(); if (v?.sel) v.modifySel(it => { it.c = c; if (it.t === 'sh' && it.f) it.f = c; }); }
  function pickTool(k, btn) {
    const T = E.tool; if ((k === 'shape' || k === 'stamp') && T.k === k) return k === 'shape' ? shapeMenu(btn) : stampMenu(btn);
    T.k = k; savePrefs(); $qa('#sbbar [data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === k)); paintColors();
    if (k === 'shape') shapeMenu(btn); if (k === 'stamp') stampMenu(btn);
    SB.panes.forEach(p => { if (p.view.sel && !['select', 'lasso'].includes(k)) { p.view.sel = null; p.view.renderOver(); onSelect(p.view, null); } p.view.cOver.dataset.tool = k; });
  }
  function updateUndo() { const v = AV(); if (!v) return; $q('[data-cmd="undo"]')?.toggleAttribute('disabled', !v.canUndo()); $q('[data-cmd="redo"]')?.toggleAttribute('disabled', !v.canRedo()); const z = $q('#sbzoom'); if (z && v.v) z.textContent = Math.round(v.v.s * 100) + '%'; }
  /* ---------- القوائم المنبثقة ---------- */
  function pop(anchor, html, cls = '') { closePop(); const el = document.createElement('div'); el.className = 'sbpop ' + cls; el.innerHTML = html; document.body.appendChild(el);
    const r = anchor?.getBoundingClientRect?.() || {left:innerWidth / 2, bottom:80, right:innerWidth / 2, top:60}; const w = el.offsetWidth, h = el.offsetHeight;
    let x = Math.min(innerWidth - w - 8, Math.max(8, (r.left + r.right) / 2 - w / 2)), y = r.bottom + 8; if (y + h > innerHeight - 8) y = Math.max(8, r.top - h - 8); el.style.left = x + 'px'; el.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + 'px';
    setTimeout(() => addEventListener('pointerdown', SB._popClose = e => { if (!el.contains(e.target) && !anchor?.contains?.(e.target)) closePop(); }, true)); SB.popEl = el; return el; }
  function closePop() { SB.popEl?.remove(); SB.popEl = null; if (SB._popClose) removeEventListener('pointerdown', SB._popClose, true); SB._popClose = null; }
  function shapeMenu(btn) { const T = E.tool, el = pop(btn, `<div class="sbpg">${SHAPES.map(([k, n, g]) => `<button class="${T.shape === k ? 'on' : ''}" data-sh="${k}" title="${n}"><span>${g}</span><small>${n}</small></button>`).join('')}</div><label class="sbchk"><input type="checkbox" id="sbfill" ${T.fill ? 'checked' : ''}> تعبئة شفافة</label><label class="sbchk"><input type="checkbox" id="sbsnap" ${E.prefs.snapShapes ? 'checked' : ''}> ضبط الزوايا تلقائيًا (Shift)</label><label class="sbchk"><input type="checkbox" id="sbrec2" ${E.prefs.shapeRec ? 'checked' : ''}> تحويل الرسم اليدوي إلى شكل منتظم</label>`);
    $qa('[data-sh]', el).forEach(b => b.onclick = () => { T.shape = b.dataset.sh; savePrefs(); closePop(); }); $q('#sbfill', el).onchange = e => { T.fill = e.target.checked; savePrefs(); }; $q('#sbsnap', el).onchange = e => { E.prefs.snapShapes = e.target.checked; savePrefs(); }; $q('#sbrec2', el).onchange = e => { E.prefs.shapeRec = e.target.checked; savePrefs(); }; }
  function stampMenu(btn) { const T = E.tool, grp = g => Object.entries(S.STAMPS).filter(([, d]) => d.g === g);
    const el = pop(btn, `<h4>الكيمياء</h4><div class="sbpg st">${grp('chem').map(([k, d]) => `<button data-st="${k}" class="${T.stamp === k ? 'on' : ''}"><canvas data-prev="${k}" width="64" height="48"></canvas><small>${d.n}</small></button>`).join('')}</div><h4>الفيزياء</h4><div class="sbpg st">${grp('phys').map(([k, d]) => `<button data-st="${k}" class="${T.stamp === k ? 'on' : ''}"><canvas data-prev="${k}" width="64" height="48"></canvas><small>${d.n}</small></button>`).join('')}</div><p class="meta">المس الصفحة لوضع الرسم أو اسحب لتحديد حجمه، ثم صِل المكونات بأداة الخطوط.</p>`, 'wide');
    $qa('[data-prev]', el).forEach(c => { const d = S.STAMPS[c.dataset.prev], x = c.getContext('2d'), w = d.r >= 1.33 ? 56 : 42 * d.r, h = w / d.r; x.translate((64 - w) / 2, (48 - h) / 2); x.strokeStyle = x.fillStyle = getComputedStyle(document.body).color || '#123'; x.lineWidth = 1.5; d.d(x, w, h); });
    $qa('[data-st]', el).forEach(b => b.onclick = () => { T.stamp = b.dataset.st; savePrefs(); closePop(); if (T.k !== 'stamp') pickTool('stamp'); }); }
  function insertMenu(btn) { const el = pop(btn, `<div class="sblist">
      <label>${IC.image} صورة من الجهاز<input type="file" accept="image/*" id="sbimg" hidden multiple></label>
      <label>${IC.pdf} ملف PDF (كتاب، مذكرة، ورقة عمل)<input type="file" accept="application/pdf" id="sbpdf2" hidden></label>
      <label>📙 عرض PowerPoint (.pptx)<input type="file" accept=".pptx" id="sbppt" hidden></label>
      <button id="sblib">📚 من مكتبة ملفاتي على المنصة</button>
      <button id="sbtbl">${IC.table} جدول</button><button id="sbeq">${IC.eq} معادلة كيميائية / فيزيائية</button><button id="sbbal">⚖️ موازنة معادلة كيميائية</button><button id="sbsym">Ω رموز ووحدات علمية</button>
      <button id="sbgraph">📈 رسم بياني (محوران x–y)</button></div>`);
    $q('#sbimg', el).onchange = e => { closePop(); [...e.target.files].forEach(f => insertImage(f)); }; $q('#sbpdf2', el).onchange = e => { closePop(); importPdf(e.target.files[0]); };
    $q('#sbppt', el).onchange = e => { closePop(); importPptx(e.target.files[0]); }; $q('#sblib', el).onclick = () => { closePop(); libraryPicker(); };
    $q('#sbtbl', el).onclick = () => { closePop(); tableDialog(); }; $q('#sbeq', el).onclick = () => { closePop(); eqDialog(AV()); }; $q('#sbbal', el).onclick = () => { closePop(); eqDialog(AV(), null, null, true); };
    $q('#sbsym', el).onclick = () => { closePop(); eqDialog(AV(), null, null, false, 'phys'); }; $q('#sbgraph', el).onclick = () => { closePop(); E.tool.stamp = 'axes'; pickTool('stamp'); closePop(); toast('المس الصفحة لوضع المحورين أو اسحب لتحديد الحجم.'); }; }
  function moreMenu(btn) { const b = AB(), v = AV(), pg = b.pages[v.cur()], P = E.prefs, live = !!SB.live;
    const el = pop(btn, `<div class="sbmore"><div class="sbmh">صفحة ${v.cur() + 1} من ${b.pages.length}</div>
      <button data-m="addp">${IC.plus} إضافة صفحة بعد الحالية</button><button data-m="dupp">${IC.copy} نسخ الصفحة</button><button data-m="bg">${IC.grid} خلفية الصفحة</button><button data-m="clearp">⌫ مسح محتوى الصفحة</button><button data-m="delp">${IC.trash} حذف الصفحة</button>
      <div class="sbmh">السبورة</div><button data-m="info">✎ الاسم والربط بالفصل والدرس</button><button data-m="mode">${b.mode === 'infinite' ? '📄 التحويل إلى صفحات' : '♾ التحويل إلى مساحة مفتوحة'}</button>
      <button data-m="share">${IC.share} ${b.shared ? 'إيقاف نشرها للطلاب' : 'نشرها لطلاب الفصل (عرض فقط)'}</button><button data-m="live">${IC.live} ${live ? 'إيقاف البث المباشر' : 'بث مباشر للطلاب (وضع الطالب)'}</button>
      ${live ? `<button data-m="collab">✍️ ${SB.collab ? 'منع الطلاب من الكتابة' : 'السماح للطلاب بالكتابة (تعاون)'}</button>` : ''}
      <button data-m="lrec">${IC.rec} ${SB.lrec ? 'إيقاف تسجيل الحصة' : 'تسجيل الحصة (صوت + كل الصفحات) داخل السبورة'}</button><button data-m="recs">🎧 تسجيلات هذه السبورة (${(b.recs || []).length})</button><button data-m="rec">🎬 ${SB.rec ? 'إيقاف تسجيل الفيديو' : 'تسجيل فيديو للشاشة (ملف فيديو)'}</button>
      <div class="sbmh">تصدير</div><button data-m="pdf">${IC.dl} تصدير PDF (كل الصفحات)</button><button data-m="png">${IC.image} تصدير الصفحة صورة PNG</button><button data-m="print">${IC.print} طباعة</button>
      ${'createHandwritingRecognizer' in navigator ? '<button data-m="hwr">🅰 تحويل خط اليد المحدد إلى نص</button>' : ''}
      <div class="sbmh">الإعدادات</div>
      <label class="sbchk"><select id="sbpalm"><option value="auto" ${P.palm === 'auto' ? 'selected' : ''}>تلقائي (عند استخدام القلم)</option><option value="on" ${P.palm === 'on' ? 'selected' : ''}>دائمًا: اللمس للتحريك فقط</option><option value="off" ${P.palm === 'off' ? 'selected' : ''}>إيقاف</option></select> رفض راحة اليد</label>
      <label class="sbchk"><input type="checkbox" id="sbfinger" ${P.finger !== false ? 'checked' : ''}> الكتابة بالإصبع</label>
      <label class="sbchk"><select id="sbflow"><option value="v" ${P.flow !== 'h' ? 'selected' : ''}>رأسي متواصل</option><option value="h" ${P.flow === 'h' ? 'selected' : ''}>أفقي</option></select> تقليب الصفحات</label>
      <label class="sbchk"><select id="sbbarpos"><option value="top" ${P.bar === 'top' ? 'selected' : ''}>أعلى</option><option value="bottom" ${P.bar === 'bottom' ? 'selected' : ''}>أسفل</option><option value="side" ${P.bar === 'side' ? 'selected' : ''}>جانبي</option></select> مكان شريط الأدوات</label>
      <label class="sbchk"><select id="sblang"><option value="ar" ${P.lang !== 'en' ? 'selected' : ''}>العربية (RTL)</option><option value="en" ${P.lang === 'en' ? 'selected' : ''}>English (LTR)</option></select> لغة الأدوات</label>
      <button data-m="keys">${IC.kb} اختصارات لوحة المفاتيح</button></div>`, 'wide tall');
    $qa('[data-m]', el).forEach(x => x.onclick = () => { closePop(); menuAct(x.dataset.m, pg); });
    $q('#sbpalm', el).onchange = e => { P.palm = e.target.value; savePrefs(); }; $q('#sbfinger', el).onchange = e => { P.finger = e.target.checked; savePrefs(); };
    $q('#sbflow', el).onchange = e => { P.flow = e.target.value; savePrefs(); SB.panes.forEach(p => { p.view.layout(); p.view.fit(); }); }; $q('#sbbarpos', el).onchange = e => { P.bar = e.target.value; savePrefs(); $q('#sbapp').className = 'sbapp bar-' + P.bar; SB.panes.forEach(p => p.view.resize()); };
    $q('#sblang', el).onchange = e => { P.lang = e.target.value; savePrefs(); closePop(); PAGES.sboard.render(user(), AB().id); }; }
  async function menuAct(m, pg) {
    const v = AV(), b = AB(), i = b.pages.indexOf(pg);
    if (m === 'addp') { const np = {id:ST.newId(), w:pg.w, h:pg.h, bg:pg.bg || b.bg, bgColor:pg.bgColor, items:[]}; v.pagesOp(ps => ps.splice(i + 1, 0, np)); v.goPage(i + 1); }
    else if (m === 'dupp') { const np = E.clone(pg); np.id = ST.newId(); np.items.forEach(it => it.id = E.rid()); v.pagesOp(ps => ps.splice(i + 1, 0, np)); v.goPage(i + 1); }
    else if (m === 'delp') { if (b.pages.length === 1) return toast('لا يمكن حذف الصفحة الوحيدة – استخدم «مسح محتوى الصفحة».'); if (await confirmAction('حذف هذه الصفحة؟ يمكنك التراجع بعد الحذف.')) v.pagesOp(ps => ps.splice(i, 1)); }
    else if (m === 'clearp') { if (!pg.items.length) return; if (await confirmAction('مسح كل ما كُتب على هذه الصفحة؟ (الخلفية وملف PDF يبقيان، ويمكن التراجع)')) { const items = pg.items.slice(); pg.items = []; v.commit({t:'del', pg:pg.id, items:items.map(E.clone)}); v.render(); } }
    else if (m === 'bg') bgDialog(pg);
    else if (m === 'info') { if (await infoDialog(b)) { touch(b); renderTabs(); } }
    else if (m === 'mode') { if (b.mode === 'infinite') { b.mode = 'pages'; } else { if (b.pages.length > 1 && !await confirmAction('في المساحة المفتوحة تظهر الصفحة الأولى فقط كمساحة لا نهائية (باقي الصفحات تبقى محفوظة وتعود عند الرجوع للصفحات). متابعة؟')) return; b.mode = 'infinite'; }
      v.layout(); v.fit(); touch(b); renderSide(); }
    else if (m === 'share') await toggleShare(b);
    else if (m === 'live') SB.live ? stopLive() : startLive();
    else if (m === 'collab') { SB.collab = !SB.collab; liveSend({t:'perm', write:SB.collab}); toast(SB.collab ? 'يمكن للطلاب الآن الكتابة على السبورة.' : 'تم منع الطلاب من الكتابة.'); }
    else if (m === 'rec') SB.rec ? stopRec() : startRec();
    else if (m === 'lrec') SB.lrec ? stopLesson() : startLesson();
    else if (m === 'recs') recsList(b);
    else if (m === 'pdf') exportPdf(b);
    else if (m === 'png') { const c = await E.renderPage(b, pg, Math.min(2, 2400 / pg.w)); c.toBlob(bl => dlBlob(bl, `${b.title}-${i + 1}.png`)); }
    else if (m === 'print') printBoard(b);
    else if (m === 'keys') keysHelp();
    else if (m === 'hwr') hwr();
  }
  function bgDialog(pg) { const b = AB(), v = AV(), el = pop($q('[data-cmd="more"]'), `<div class="sbpg bgs">${Object.entries(S.BGS).map(([k, n]) => `<button data-bg="${k}" class="${(pg.bg || 'white') === k ? 'on' : ''}"><canvas data-bgp="${k}" width="70" height="50"></canvas><small>${n}</small></button>`).join('')}</div>
      <label class="sbchk"><input type="color" id="sbbgc" value="${pg.bgColor || '#fffbe6'}"> لون الخلفية المخصصة</label><label class="sbchk"><input type="checkbox" id="sbbgall"> تطبيق على كل الصفحات</label><label class="btn btn-line btn-sm" style="cursor:pointer;margin-top:6px">🖼 صورة كخلفية للصفحة<input type="file" id="sbbgimg" accept="image/*" hidden></label>`, 'wide');
    $qa('[data-bgp]', el).forEach(c => { const x = c.getContext('2d'), k = c.dataset.bgp; x.fillStyle = k === 'custom' ? '#fffbe6' : S.BG_FILL[k] || '#fff'; x.fillRect(0, 0, 70, 50); x.scale(.25, .25); S.drawBg(x, k, 0, 0, 280, 200, .25); x.strokeStyle = '#ccc'; x.lineWidth = 4; x.strokeRect(0, 0, 280, 200); });
    const set = async extra => { const all = $q('#sbbgall', el).checked; if (all) { const before = b.pages.map(p => ({bg:p.bg, bgColor:p.bgColor})); b.pages.forEach(p => Object.assign(p, extra)); v.render(); touch(b); toast('تم تغيير خلفية كل الصفحات'); void before; } else v.pageMod(pg, extra); renderSide(); };
    $qa('[data-bg]', el).forEach(x => x.onclick = () => { set({bg:x.dataset.bg, bgColor:$q('#sbbgc', el).value}); closePop(); });
    $q('#sbbgc', el).oninput = e => set({bg:'custom', bgColor:e.target.value});
    $q('#sbbgimg', el).onchange = async e => { const f = e.target.files[0]; if (!f) return; const k = b.id + '/' + E.rid(); await ST.putBlob(k, f); v.pageMod(pg, {bgImg:k}); closePop(); }; }
  /* ---------- اللوحة الجانبية: الصفحات المصغّرة ---------- */
  const TH = new Map(); let sideIO = null;
  function renderSide() {
    const el = $q('#sbside'), b = AB(), v = AV(); if (!el || !b) return; const cur = v ? v.cur() : 0;
    if (b.mode === 'infinite') { el.innerHTML = `<div class="sbsh"><b>مساحة مفتوحة</b></div><p class="meta" style="padding:10px">اسحب بإصبعين أو بأداة اليد للتنقل، وكبّر بالقرص أو Ctrl + العجلة.</p><button class="btn btn-line btn-sm" data-sm="fit">↺ العودة للبداية</button>`; $q('[data-sm]', el).onclick = () => v.fit(); return; }
    el.innerHTML = `<div class="sbsh"><b>الصفحات (${b.pages.length})</b><button class="ib" data-sp="add" title="إضافة صفحة في النهاية">${IC.plus}</button></div><div class="sbthumbs">${b.pages.map((p, i) => `<div class="sbt ${i === cur ? 'on' : ''}" data-pi="${i}" draggable="true"><canvas data-tc="${p.id}" width="140" height="${Math.round(140 * p.h / p.w)}"></canvas><span>${i + 1}${p.pdf ? ' · PDF' : ''}</span><button class="sbtm" data-pm="${i}" title="خيارات">${IC.more}</button></div>`).join('')}</div>`;
    sideIO?.disconnect(); sideIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { paintThumb(b, e.target); sideIO.unobserve(e.target); } }), {root:el});
    $qa('[data-tc]', el).forEach(c => sideIO.observe(c));
    $q('[data-sp]', el).onclick = () => { const l = b.pages[b.pages.length - 1]; v.pagesOp(ps => ps.push({id:ST.newId(), w:l.w, h:l.h, bg:l.bg, bgColor:l.bgColor, items:[]})); v.goPage(b.pages.length - 1); };
    $qa('[data-pi]', el).forEach(x => { x.onclick = e => { if (e.target.closest('[data-pm]')) return; v.goPage(+x.dataset.pi); };
      x.ondragstart = e => { SB.dragPage = +x.dataset.pi; e.dataTransfer.effectAllowed = 'move'; }; x.ondragover = e => { e.preventDefault(); x.classList.add('dov'); }; x.ondragleave = () => x.classList.remove('dov');
      x.ondrop = e => { e.preventDefault(); const from = SB.dragPage, to = +x.dataset.pi; SB.dragPage = null; if (from == null || from === to) return renderSide(); v.pagesOp(ps => { const [p] = ps.splice(from, 1); ps.splice(to, 0, p); }); v.goPage(to); }; });
    $qa('[data-pm]', el).forEach(x => x.onclick = () => pageMenu(x, +x.dataset.pm));
    thumbDrag(el, v);
  }
  // إعادة الترتيب باللمس/القلم (السحب المطوّل) – لأن السحب والإفلات لا يعمل على الأجهزة اللوحية
  function thumbDrag(el, v) { let st = null; el.querySelectorAll('[data-pi]').forEach(x => { x.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.target.closest('[data-pm]')) return; st = {i:+x.dataset.pi, t:setTimeout(() => { st.on = true; x.classList.add('drag'); navigator.vibrate?.(15); }, 380), y:e.clientY}; });
    x.addEventListener('pointermove', e => { if (!st) return; if (!st.on && Math.abs(e.clientY - st.y) > 10) { clearTimeout(st.t); st = null; } else if (st?.on) e.preventDefault(); });
    x.addEventListener('pointerup', e => { if (!st) return; clearTimeout(st.t); if (st.on) { const over = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-pi]'); const to = over ? +over.dataset.pi : st.i, from = st.i; st = null; x.classList.remove('drag'); if (to !== from) { v.pagesOp(ps => { const [p] = ps.splice(from, 1); ps.splice(to, 0, p); }); v.goPage(to); } } else st = null; }); }); }
  async function paintThumb(b, c) { const pg = b.pages.find(p => p.id === c.dataset.tc); if (!pg) return; const key = pg.id + ':' + (pg._tv || 0); if (TH.get(c) === key) return; TH.set(c, key);
    const r = await E.renderPage(b, pg, 140 / pg.w, {}); const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.drawImage(r, 0, 0, c.width, c.height); }
  function refreshThumb(pgId) { const b = AB(), c = $q(`[data-tc="${pgId}"]`); if (!b || !c) return; const pg = b.pages.find(p => p.id === pgId); if (pg) { pg._tv = (pg._tv || 0) + 1; clearTimeout(c._t); c._t = setTimeout(() => paintThumb(b, c), 700); } }
  async function pageMenu(btn, i) { const b = AB(), v = AV(), pg = b.pages[i], others = SB.tabs.filter(id => id !== b.id).map(id => SB.boards.get(id)).filter(Boolean);
    const el = pop(btn, `<div class="sblist"><button data-a="go">↪ الانتقال إليها</button><button data-a="after">${IC.plus} صفحة فارغة بعدها</button><button data-a="dup">${IC.copy} نسخ الصفحة</button><button data-a="up">⬆ تحريك لأعلى</button><button data-a="down">⬇ تحريك لأسفل</button>
      ${others.length ? `<div class="sbmh">نقل الصفحة إلى سبورة أخرى</div>${others.map(o => `<button data-mv="${o.id}">➜ ${esc2(o.title)}</button>`).join('')}<div class="sbmh">نسخ إلى</div>${others.map(o => `<button data-cp="${o.id}">⧉ ${esc2(o.title)}</button>`).join('')}` : '<p class="meta">افتح سبورة أخرى في تبويب لتنقل إليها الصفحات.</p>'}
      <button data-a="del" class="red">${IC.trash} حذف</button></div>`);
    $qa('[data-a]', el).forEach(x => x.onclick = async () => { closePop(); const a = x.dataset.a;
      if (a === 'go') v.goPage(i); if (a === 'after') { v.pagesOp(ps => ps.splice(i + 1, 0, {id:ST.newId(), w:pg.w, h:pg.h, bg:pg.bg, bgColor:pg.bgColor, items:[]})); }
      if (a === 'dup') { const np = E.clone(pg); np.id = ST.newId(); np.items.forEach(it => it.id = E.rid()); v.pagesOp(ps => ps.splice(i + 1, 0, np)); }
      if (a === 'up' && i > 0) v.pagesOp(ps => { [ps[i - 1], ps[i]] = [ps[i], ps[i - 1]]; }); if (a === 'down' && i < b.pages.length - 1) v.pagesOp(ps => { [ps[i + 1], ps[i]] = [ps[i], ps[i + 1]]; });
      if (a === 'del') { if (b.pages.length === 1) return toast('لا يمكن حذف الصفحة الوحيدة.'); if (await confirmAction(`حذف الصفحة ${i + 1}؟`)) v.pagesOp(ps => ps.splice(i, 1)); } renderSide(); });
    const xfer = async (tid, move) => { closePop(); const tb = await getBoard(tid); if (!tb) return; const np = E.clone(pg); np.id = ST.newId(); np.items.forEach(it => it.id = E.rid());
      for (const k of [np.pdf?.k, np.bgImg, ...np.items.filter(it => it.t === 'im').map(it => it.k)].filter(Boolean)) { const blob = await ST.getBlob(k); const nk = tb.id + '/' + k.split('/')[1]; if (blob) await ST.putBlob(nk, blob); if (np.pdf?.k === k) np.pdf.k = nk; if (np.bgImg === k) np.bgImg = nk; np.items.forEach(it => { if (it.k === k) it.k = nk; }); }
      if (tb.mode === 'infinite') tb.pages.splice(1, 0, np); else tb.pages.push(np); touch(tb, true); SB.panes.forEach(p => { if (p.b === tb) { p.view.layout(); p.view.render(); } });
      if (move) v.pagesOp(ps => { if (ps.length > 1) ps.splice(ps.indexOf(pg), 1); }); toast(move ? `نُقلت الصفحة إلى «${tb.title}» ✔` : `نُسخت الصفحة إلى «${tb.title}» ✔`); };
    $qa('[data-mv]', el).forEach(x => x.onclick = () => xfer(x.dataset.mv, true)); $qa('[data-cp]', el).forEach(x => x.onclick = () => xfer(x.dataset.cp, false)); }
  /* ---------- أحداث العرض ---------- */
  function onChange(v, op) { const b = v.b; lrecPush(v, op); touch(b); updateUndo(); if (op.pg) refreshThumb(op.pg); if (op.t === 'pages') renderSide(); liveSend(op);
    SB.panes.forEach(p => { if (p.view !== v && p.b === b) { p.view.layout(); p.view.render(); } }); }
  let viewT; function onView(v) { updateUndo(); clearTimeout(viewT); viewT = setTimeout(() => { const cur = v.cur(); $qa('#sbside [data-pi]').forEach(x => x.classList.toggle('on', +x.dataset.pi === cur)); $q(`#sbside [data-pi="${cur}"]`)?.scrollIntoView({block:'nearest'}); if (SB.live && v === AV()) liveSend({t:'follow', pi:cur}); lrecPush(v, {t:'follow', pi:cur}); }, 160); }
  let strokeT = 0; function onStroke(ph, pg, it) { if (!SB.live && !SB.lrec) return; const now = performance.now(); if (ph === 'move' && now - strokeT < 70) return; strokeT = now; const m = {t:'live', pg:pg.id, it:ph === 'end' || ph === 'cancel' ? {id:it.id} : it, end:ph !== 'move' && ph !== 'start'}; liveSend(m); lrecPush(AV(), m); }
  function onSelect(v, sel) { const bar = $q('#sbselbar'); if (!bar) return; if (!sel || !sel.box) { bar.classList.add('hidden'); return; }
    const [sx, sy] = v.toScreen(sel.pg.ox + sel.box[0], sel.pg.oy + sel.box[1]), r = v.host.getBoundingClientRect();
    bar.innerHTML = `<button data-s="copy" title="نسخ (Ctrl+C)">${IC.copy}</button><button data-s="cut" title="قص">✂</button><button data-s="dup" title="تكرار">⧉</button><button data-s="front" title="إلى الأمام">⬆</button><button data-s="back" title="إلى الخلف">⬇</button><button data-s="del" title="حذف">${IC.trash}</button>${'createHandwritingRecognizer' in navigator ? '<button data-s="hwr" title="تحويل إلى نص">🅰</button>' : ''}`;
    bar.classList.remove('hidden'); bar.style.left = Math.max(8, Math.min(innerWidth - 300, r.left + sx)) + 'px'; bar.style.top = Math.max(r.top + 4, r.top + sy - 50) + 'px';
    $qa('[data-s]', bar).forEach(x => x.onclick = () => { const a = x.dataset.s;
      if (a === 'copy' || a === 'cut') { SB.clip = v.selItems().map(E.clone); toast(`نُسخ ${SB.clip.length} عنصر – الصق في أي سبورة بـ Ctrl+V أو من القائمة`); if (a === 'cut') v.deleteSel(); }
      if (a === 'dup') v.dupSel(); if (a === 'del') v.deleteSel(); if (a === 'hwr') hwr();
      if (a === 'front' || a === 'back') { const pg = v.sel.pg, ids = v.sel.ids, before = pg.items.map(i => i.id), sel = pg.items.filter(i => ids.has(i.id)), rest = pg.items.filter(i => !ids.has(i.id)); pg.items = a === 'front' ? [...rest, ...sel] : [...sel, ...rest]; v.commit({t:'order', pg:pg.id, before, after:pg.items.map(i => i.id)}); v.render(); } }); }
  function paste() { const v = AV(); if (!v || !SB.clip?.length) return toast('لا يوجد محتوى منسوخ.'); const {pg} = v.centerPoint(); const items = SB.clip.map(E.clone).map(i => { i.id = E.rid(); E.transform(i, (x, y) => [x + 24, y + 24]); return i; }); v.addItems(pg, items, true); }
  /* ---------- أوامر الشريط العلوي ---------- */
  function cmd(c, btn) { const v = AV();
    if (c === 'undo') v?.undo(); if (c === 'redo') v?.redo(); if (c === 'zin') v?.zoomAt(1.25); if (c === 'zout') v?.zoomAt(.8); if (c === 'fit') v?.fit(v.cur());
    if (c === 'ruler' || c === 'prot') { const on = v.toggleGuide(c === 'ruler' ? 'ruler' : 'prot'); btn?.classList.toggle('on', on); if (on) toast(c === 'ruler' ? 'اسحب المسطرة بإصبعك أو الفأرة، ودوّرها من ↻. اكتب بالقلم بجانب حافتها لرسم خط مستقيم.' : 'اسحب المنقلة، ودوّرها من ↻، وحرّك الذراع البرتقالية لقياس الزاوية.'); }
    if (c === 'insert') insertMenu(btn); if (c === 'more') moreMenu(btn); updateUndo(); }
  function bindTop() { $qa('.sbtop [data-cmd]').forEach(b => b.onclick = async () => { const c = b.dataset.cmd;
    if (c === 'side') { E.prefs.side = !(E.prefs.side !== false); savePrefs(); $q('#sbside').classList.toggle('off', E.prefs.side === false); SB.panes.forEach(p => p.view.resize()); }
    if (c === 'newb') newBoardDialog(user()); if (c === 'rec') recMenu(b); if (c === 'split') toggleSplit(); if (c === 'full') fullscreen(); if (c === 'explain') setMode(SB.mode === 'explain' ? '' : 'explain'); if (c === 'present') setMode('present'); }); }
  function fullscreen(on) { const el = $q('#sbapp'); if (!document.fullscreenElement && on !== false) (el.requestFullscreen?.() || el.webkitRequestFullscreen?.())?.catch?.(() => toast('ملء الشاشة غير مدعوم في هذا المتصفح – استخدم وضع الشرح.')); else if (document.fullscreenElement) document.exitFullscreen?.(); }
  /* ---------- وضع الشرح ووضع العرض ---------- */
  function setMode(m) { SB.mode = m; const app = $q('#sbapp'); app.classList.toggle('m-explain', m === 'explain'); app.classList.toggle('m-present', m === 'present'); const f = $q('#sbfloat');
    if (m) { f.classList.remove('hidden'); f.innerHTML = `${['pen', 'hl', 'eraser', 'laser', 'hand'].map(k => `<button data-ft="${k}" class="${E.tool.k === k ? 'on' : ''}" title="${t(k)}">${IC[k]}</button>`).join('')}<i></i><button data-fc="undo" title="${t('undo')}">${IC.undo}</button><button data-fc="prev" title="الصفحة السابقة">◀</button><b id="sbfpg"></b><button data-fc="next" title="الصفحة التالية">▶</button>${m === 'explain' ? `<button data-fc="colors" title="الألوان">🎨</button>` : ''}<i></i><button data-fc="exit" title="خروج (Esc)">${IC.x}</button>`;
      const pgl = () => { const v = AV(); $q('#sbfpg').textContent = `${v.cur() + 1}/${v.b.pages.length}`; }; pgl();
      $qa('[data-ft]', f).forEach(x => x.onclick = () => { pickTool(x.dataset.ft); $qa('[data-ft]', f).forEach(y => y.classList.toggle('on', y === x)); });
      $qa('[data-fc]', f).forEach(x => x.onclick = () => { const v = AV(), a = x.dataset.fc; if (a === 'undo') v.undo(); if (a === 'prev') v.goPage(Math.max(0, v.cur() - 1)); if (a === 'next') v.goPage(Math.min(v.b.pages.length - 1, v.cur() + 1)); if (a === 'exit') setMode(''); if (a === 'colors') pop(x, `<div class="sbpg">${COLORS.map(c => `<button class="sw" style="--c:${c}" data-c2="${c}"></button>`).join('')}</div>`) && $qa('[data-c2]').forEach(y => y.onclick = () => { setColor(y.dataset.c2); closePop(); }); pgl(); });
      if (m === 'present') { fullscreen(true); if (E.tool.k !== 'laser') pickTool('laser'); } }
    else { f.classList.add('hidden'); if (document.fullscreenElement) document.exitFullscreen?.(); }
    setTimeout(() => SB.panes.forEach(p => { p.view.resize(); if (m === 'present') p.view.fit(p.view.cur()); }), 60); }
  /* ---------- لوحة المفاتيح ---------- */
  function onKey(e) {
    if (e.target.closest?.('input,textarea,select,[contenteditable]') || document.querySelector('.modal')) return; const v = AV(); if (!v) return; const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (k === ' ' && !e.repeat) { E.space = true; v.cOver.style.cursor = 'grab'; e.preventDefault(); return; }
    if (mod && k === 'z') { e.preventDefault(); e.shiftKey ? v.redo() : v.undo(); return; } if (mod && k === 'y') { e.preventDefault(); v.redo(); return; }
    if (mod && k === 'c' && v.sel) { SB.clip = v.selItems().map(E.clone); toast('تم النسخ'); return; } if (mod && k === 'x' && v.sel) { SB.clip = v.selItems().map(E.clone); v.deleteSel(); return; }
    if (mod && k === 'v') { if (SB.clip?.length) { e.preventDefault(); paste(); } return; } if (mod && k === 'd' && v.sel) { e.preventDefault(); v.dupSel(); return; }
    if (mod && k === 'a') { e.preventDefault(); const pg = v.b.pages[v.cur()]; pickTool('select'); v.selectIds(pg, pg.items.map(i => i.id)); return; }
    if (mod && k === 's') { e.preventDefault(); touch(v.b, true).then(() => ST.push(v.b.id)); toast('تم الحفظ'); return; }
    if ((k === 'delete' || k === 'backspace') && v.sel) { v.deleteSel(); return; }
    if (k === 'escape') { if (SB.mode) setMode(''); else if (v.sel) { v.sel = null; v.renderOver(); onSelect(v, null); } return; }
    if (mod) return;
    const map = {p:'pen', i:'ink', n:'pencil', h:'hl', e:e.shiftKey ? 'oeraser' : 'eraser', v:'select', l:'lasso', t:'text', s:'shape', k:'laser', g:'stamp'}; if (map[k]) { pickTool(map[k]); return; }
    if (k === 'r') return cmd('ruler', $q('[data-cmd="ruler"]')); if (k === 'a') return cmd('prot', $q('[data-cmd="prot"]'));
    if (k === '+' || k === '=') v.zoomAt(1.25); if (k === '-') v.zoomAt(.8); if (k === '0') v.fit(v.cur()); if (k === 'f') fullscreen();
    if (k === 'pagedown' || (k === 'arrowdown' && e.altKey)) v.goPage(Math.min(v.b.pages.length - 1, v.cur() + 1)); if (k === 'pageup' || (k === 'arrowup' && e.altKey)) v.goPage(Math.max(0, v.cur() - 1));
  }
  function onKeyUp(e) { if (e.key === ' ') { E.space = false; const v = AV(); if (v) v.cOver.style.cursor = ''; } }
  function onPaste(e) { if (e.target.closest?.('input,textarea')) return; const f = [...(e.clipboardData?.files || [])].find(x => x.type.startsWith('image/')); if (f) { e.preventDefault(); insertImage(f); } }
  function keys(on) { [['keydown', onKey], ['keyup', onKeyUp], ['paste', onPaste]].forEach(([n, f]) => on ? addEventListener(n, f) : removeEventListener(n, f)); }
  function keysHelp() { formDialog('اختصارات لوحة المفاتيح', [{type:'html', html:`<table class="tbl sbkeys">${[['P', 'قلم عادي'], ['I', 'قلم حبر'], ['N', 'قلم رصاص'], ['H', 'قلم تحديد'], ['E / Shift+E', 'ممحاة / ممحاة العنصر'], ['V / L', 'تحديد / تحديد حر'], ['T', 'نص'], ['S', 'أشكال'], ['G', 'رسومات علمية'], ['R / A', 'مسطرة / منقلة'], ['K', 'ليزر'], ['مسافة + سحب', 'تحريك الصفحة'], ['Ctrl+Z / Ctrl+Y', 'تراجع / إعادة'], ['Ctrl+C / X / V / D', 'نسخ / قص / لصق / تكرار'], ['Ctrl+A', 'تحديد كل الصفحة'], ['Delete', 'حذف المحدد'], ['+ / − / 0', 'تكبير / تصغير / ملاءمة'], ['Ctrl + العجلة', 'تكبير عند المؤشر'], ['PageUp / PageDown', 'الصفحة السابقة / التالية'], ['F', 'ملء الشاشة'], ['Ctrl+S', 'حفظ ومزامنة الآن'], ['Esc', 'خروج من الوضع / إلغاء التحديد']].map(([a, b]) => `<tr><td><kbd>${a}</kbd></td><td>${b}</td></tr>`).join('')}</table><p class="meta">على iPad: المس بإصبعين للتكبير والتحريك، والقلم يكتب فقط عند تفعيل رفض راحة اليد.</p>`}], 'تم'); }
  /* ---------- الإدراج ---------- */
  async function insertImage(f, at) { const v = AV(), b = AB(); if (!f || !f.type.startsWith('image/')) return; if (f.size > 15e6) return toast('الصورة أكبر من 15 ميجابايت.');
    const k = b.id + '/' + E.rid(); await ST.putBlob(k, f); const im = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = URL.createObjectURL(f); }); if (!im) return toast('تعذّرت قراءة الصورة.');
    const c = at || v.centerPoint(), maxW = Math.min(c.pg.w ? c.pg.w * .6 : 800, im.width), w = maxW, h = w * im.height / im.width; v.addItems(c.pg, [{id:E.rid(), t:'im', k, x:c.x - w / 2, y:c.y - h / 2, w, h}], true); pickTool('select'); }
  function parseRange(s, n) { s = String(s || '').trim(); if (!s || /^(all|الكل|كل)/i.test(s)) return [...Array(n)].map((_, i) => i + 1); const out = new Set();
    for (const part of s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).split(/[,،\s]+/)) { const m = /^(\d+)\s*[-–]\s*(\d+)$/.exec(part); if (m) { for (let i = Math.max(1, +m[1]); i <= Math.min(n, +m[2]); i++) out.add(i); } else if (+part >= 1 && +part <= n) out.add(+part); } return [...out].sort((a, b) => a - b); }
  async function importPdf(f, fresh) { const v = AV(), b = AB(); if (!f) return; if (f.size > 25 * 1048576) return toast('ملف PDF أكبر من 25 ميجابايت (حد التخزين السحابي) – قسّمه أو اضغطه ثم استورده.');
    toast('جارٍ قراءة ملف PDF…'); const k = b.id + '/' + E.rid(); await ST.putBlob(k, new Blob([await f.arrayBuffer()], {type:'application/pdf'}));
    let doc; try { doc = await E.pdfDoc(k); } catch (e) { return toast('تعذّر فتح ملف PDF: ' + (e.message || e) + (navigator.onLine ? '' : ' – قارئ PDF يحتاج تحميله مرة واحدة مع الإنترنت.')); }
    const n = doc.numPages, val = await formDialog(`استيراد «${f.name}» (${nn(n,'صفحة')})`, [{k:'r', label:'الصفحات المطلوبة (اتركها فارغة للكل، أو مثلًا 1-5, 8, 10-12)', value:''}, {k:'pos', label:'مكان الإضافة', type:'select', value:fresh || (b.pages.length === 1 && !b.pages[0].items.length && !b.pages[0].pdf) ? 'replace' : 'after', options:[['after', 'بعد الصفحة الحالية'], ['end', 'في نهاية السبورة'], ['replace', 'بدلًا من الصفحة الحالية الفارغة'], ['new', 'في سبورة جديدة']]}, {type:'html', html:'<p class="meta">الملف الأصلي يبقى كما هو دون أي تعديل؛ الكتابة تُحفظ فوقه كطبقة مستقلة، ويمكنك إضافة صفحات بيضاء بين صفحاته.</p>'}], 'استيراد');
    if (!val) return; const pagesN = parseRange(val.r, n); if (!pagesN.length) return toast('لم يتم تحديد صفحات صحيحة.');
    const mk = async tb => { const nk = tb.id === b.id ? k : tb.id + '/' + k.split('/')[1]; if (nk !== k) await ST.putBlob(nk, await ST.getBlob(k)); const out = []; for (const pn of pagesN) { const p = await doc.getPage(pn), vp = p.getViewport({scale:1}), w = 1240; out.push({id:ST.newId(), w, h:Math.round(w * vp.height / vp.width), bg:'white', pdf:{k:nk, n:pn, name:f.name}, items:[]}); } return out; };
    if (val.pos === 'new') { const nb = ST.blank({title:f.name.replace(/\.pdf$/i, ''), paper:'a4'}); nb.pages = await mk(nb); SB.boards.set(nb.id, nb); await ST.put(nb); ST.schedule(nb); SB.tabs.push(nb.id); await showIn(SB.panes[SB.active], nb.id); toast(`تم استيراد ${nn(pagesN.length,'صفحة')} في سبورة جديدة ✔`); return; }
    const np = await mk(b), i = v.cur(); v.pagesOp(ps => { if (val.pos === 'replace' || !ps.length) ps.splice(ps.length ? i : 0, ps.length ? 1 : 0, ...np); else if (val.pos === 'end') ps.push(...np); else ps.splice(i + 1, 0, ...np); }); if (b.mode === 'infinite') { b.mode = 'pages'; v.layout(); }
    v.fit(val.pos === 'end' ? b.pages.length - np.length : val.pos === 'replace' ? i : i + 1); renderSide(); toast(`تم استيراد ${nn(pagesN.length,'صفحة')} ✔ – اكتب فوقها مباشرة`); }
  async function importPptx(f) { const v = AV(), b = AB(); if (!f) return;
    if (!window.JSZip) { try { await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'); } catch { return toast('قارئ PowerPoint يحتاج الإنترنت لتحميله أول مرة.'); } }
    toast('جارٍ قراءة العرض…'); let zip; try { zip = await JSZip.loadAsync(await f.arrayBuffer()); } catch { return toast('تعذّرت قراءة ملف PowerPoint (يدعم .pptx فقط).'); }
    const px = await zip.file('ppt/presentation.xml')?.async('string') || '', sz = /<p:sldSz[^>]*cx="(\d+)"[^>]*cy="(\d+)"/.exec(px) || [0, 12192000, 6858000], W = 1600, H = Math.round(W * sz[2] / sz[1]), k = W / sz[1];
    const names = Object.keys(zip.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, c) => +a.match(/\d+/)[0] - +c.match(/\d+/)[0]), pages = []; const dp = new DOMParser();
    for (const n of names) { const xml = dp.parseFromString(await zip.file(n).async('string'), 'application/xml'), rels = dp.parseFromString(await zip.file(n.replace('slides/', 'slides/_rels/') + '.rels')?.async('string') || '<r/>', 'application/xml'), items = [];
      const relMap = {}; for (const r of rels.getElementsByTagName('Relationship')) relMap[r.getAttribute('Id')] = r.getAttribute('Target');
      const geo = el => { const off = el.getElementsByTagName('a:off')[0], ext = el.getElementsByTagName('a:ext')[0]; return off && ext ? [+off.getAttribute('x') * k, +off.getAttribute('y') * k, +ext.getAttribute('cx') * k, +ext.getAttribute('cy') * k] : null; };
      for (const sp of xml.getElementsByTagName('p:sp')) { const g = geo(sp); const paras = [...sp.getElementsByTagName('a:p')].map(p => [...p.getElementsByTagName('a:t')].map(x => x.textContent).join('')).filter(s => s.trim()); if (!paras.length) continue;
        const szA = sp.getElementsByTagName('a:rPr')[0]?.getAttribute('sz'), fs = Math.max(18, Math.min(72, szA ? +szA / 100 * 1.6 : (sp.getElementsByTagName('p:ph')[0]?.getAttribute('type') || '').includes('title') ? 52 : 34));
        items.push({id:E.rid(), t:'tx', x:g ? g[0] : 80, y:g ? g[1] : 80 + items.length * 90, w:g ? Math.max(240, g[2]) : W - 160, s:fs, c:'#0F172A', v:paras.join('\n'), b:fs >= 44}); }
      for (const pic of xml.getElementsByTagName('p:pic')) { const g = geo(pic), emb = pic.getElementsByTagName('a:blip')[0]?.getAttribute('r:embed'), tgt = relMap[emb]; if (!g || !tgt) continue; const path = 'ppt/' + tgt.replace(/^\.\.\//, ''), file = zip.file(path); if (!file) continue;
        const blob = new Blob([await file.async('uint8array')], {type:/png$/i.test(path) ? 'image/png' : /gif$/i.test(path) ? 'image/gif' : 'image/jpeg'}); if (/\.(emf|wmf|svg)$/i.test(path)) continue; const key = b.id + '/' + E.rid(); await ST.putBlob(key, blob); items.unshift({id:E.rid(), t:'im', k:key, x:g[0], y:g[1], w:g[2], h:g[3]}); }
      pages.push({id:ST.newId(), w:W, h:H, bg:'white', items}); }
    if (!pages.length) return toast('لم يتم العثور على شرائح.'); const i = v.cur(); v.pagesOp(ps => { if (ps.length === 1 && !ps[0].items.length && !ps[0].pdf) ps.splice(0, 1, ...pages); else ps.splice(i + 1, 0, ...pages); }); if (b.mode === 'infinite') { b.mode = 'pages'; v.layout(); } v.fit(i + (b.pages.length > pages.length ? 1 : 0)); renderSide();
    toast(`تم استيراد ${pages.length} شريحة (النصوص والصور) ✔ – للحصول على الشكل المطابق تمامًا احفظ العرض PDF ثم استورده.`); }
  async function libraryPicker() { const u = user(), files = (DB.files || []).filter(f => (f.teacherId === u.id || u.role === 'admin') && /pdf|image/.test(f.mime || '')).sort((a, c) => c.at - a.at).slice(0, 80);
    if (!files.length) return toast('لا توجد ملفات PDF أو صور في مكتبتك.'); const v = await formDialog('من مكتبة ملفاتي', [{k:'f', label:'اختر الملف', type:'select', options:files.map(f => [f.id, `${ficon(f.mime)} ${f.name}`])}], 'إدراج'); if (!v) return;
    const f = files.find(x => x.id === v.f); try { toast('جارٍ التحميل…'); const blob = await (await fetch(await Files.url(f.path))).blob(); const file = new File([blob], f.name, {type:f.mime || blob.type}); if (/pdf/.test(file.type)) importPdf(file); else insertImage(file); } catch (e) { toast('تعذّر تحميل الملف: ' + (e.message || e)); } }
  async function tableDialog() { const v = await formDialog('إدراج جدول', [{k:'r', label:'عدد الصفوف', type:'number', value:'4', attrs:'min="1" max="30"'}, {k:'c', label:'عدد الأعمدة', type:'number', value:'3', attrs:'min="1" max="12"'}, {k:'h', label:'صف عناوين', type:'select', value:'1', options:[['1', 'نعم'], ['0', 'لا']]}], 'إدراج'); if (!v) return;
    const r = Math.max(1, Math.min(30, +v.r || 4)), c = Math.max(1, Math.min(12, +v.c || 3)), view = AV(), cp = view.centerPoint(), W = Math.min(cp.pg.w ? cp.pg.w * .75 : 900, c * 220);
    view.addItems(cp.pg, [{id:E.rid(), t:'tb', x:cp.x - W / 2, y:cp.y - r * 30, cw:Array(c).fill(W / c), rh:60, v:[...Array(r)].map(() => Array(c).fill('')), c:E.tool.color, hd:v.h === '1'}], true); toast('انقر مرتين على أي خلية للكتابة فيها (Tab للانتقال للخلية التالية).'); }
  function eqDialog(view, pg, it, balanceMode, modeDefault) {
    const edit = !!it, o = document.createElement('div'); o.className = 'modal'; let mode = it?.m || modeDefault || 'chem';
    o.innerHTML = `<div class="mbox wide sbeqd"><h3>${edit ? 'تعديل المعادلة' : balanceMode ? 'موازنة معادلة كيميائية' : 'محرر المعادلات'}</h3>
      <div class="seg" id="eqm"><button data-m="chem">⚗️ كيمياء</button><button data-m="phys">⚛️ فيزياء</button></div>
      <textarea class="inp" id="eqt" rows="2" dir="ltr" placeholder="${balanceMode ? 'Fe + O2 -> Fe2O3' : 'مثال: 2H2 + O2 -> 2H2O   أو   SO4^2-   أو   v = v_0 + a t'}">${esc2(it?.v || '')}</textarea>
      <div class="sbeqprev" id="eqp" dir="ltr"></div><div class="err hidden" id="eqe"></div>
      <div class="sbsyms" id="eqs"></div>
      <p class="meta" id="eqh"></p>
      <div class="cta"><select class="inp" id="eqz" style="max-width:140px">${[28, 36, 44, 56, 72, 96].map(z => `<option value="${z}" ${(it?.s || 44) == z ? 'selected' : ''}>حجم ${z}</option>`).join('')}</select><button class="btn btn-line" id="eqbal">⚖️ موازنة</button><button class="btn btn-teal" id="eqok">${edit ? 'حفظ' : 'إدراج'}</button><button class="btn btn-line" id="eqx">إلغاء</button></div></div>`;
    document.body.appendChild(o); const ta = $q('#eqt', o);
    const upd = () => { $q('#eqp', o).innerHTML = S.eqHTML(ta.value, mode) || '<span class="meta">المعاينة</span>'; $qa('#eqm button', o).forEach(b => b.classList.toggle('on', b.dataset.m === mode)); $q('#eqbal', o).hidden = mode !== 'chem';
      $q('#eqs', o).innerHTML = S.SYMBOLS[mode].map(s => `<button data-sy="${esc2(s)}">${S.eqHTML(s, mode)}</button>`).join(''); $qa('[data-sy]', o).forEach(b => b.onclick = () => { const p = ta.selectionStart; ta.value = ta.value.slice(0, p) + b.dataset.sy + ta.value.slice(ta.selectionEnd); ta.focus(); ta.selectionStart = ta.selectionEnd = p + b.dataset.sy.length; upd(); });
      $q('#eqh', o).textContent = mode === 'chem' ? 'الأرقام بعد الرمز تصبح سفلية تلقائيًا · ^ للشحنة أو الأس (SO4^2-) · -> سهم · <=> اتزان · نقطة للتميؤ CuSO4.5H2O' : '_ للسفلي (v_0) · ^ للعلوي (x^2) · {} لمجموعة (x_{max}) · \\Delta \\lambda \\theta \\omega … للرموز اليونانية · \\vec F للمتجه'; };
    ta.oninput = upd; $qa('#eqm button', o).forEach(b => b.onclick = () => { mode = b.dataset.m; upd(); }); upd(); setTimeout(() => ta.focus(), 30);
    $q('#eqbal', o).onclick = () => { try { const r = S.balance(ta.value); ta.value = r.text; upd(); $q('#eqe', o).classList.add('hidden'); } catch (e) { const er = $q('#eqe', o); er.textContent = e.message; er.classList.remove('hidden'); } };
    if (balanceMode && ta.value) $q('#eqbal', o).click();
    $q('#eqx', o).onclick = () => o.remove();
    $q('#eqok', o).onclick = () => { const val = ta.value.trim(); if (!val) return o.remove(); const sz = +$q('#eqz', o).value; o.remove();
      if (edit) { const before = E.clone(it); it.v = val; it.m = mode; it.s = sz; delete it.mw; SBE.transform(it, (x, y) => [x, y]); view.commit({t:'mod', pg:pg.id, before:[before], after:[E.clone(it)]}); view.render(); }
      else { const c = view.centerPoint(); view.addItems(c.pg, [{id:E.rid(), t:'eq', x:c.x - 200, y:c.y, s:sz, c:E.tool.color, v:val, m:mode}], true); pickTool('select'); } }; }
  /* ---------- التصدير والطباعة ---------- */
  function dlBlob(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name.replace(/[\\/:*?"<>|]/g, '_'); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  async function pagesAsJpeg(b, onProg) { const out = []; const list = b.mode === 'infinite' ? [b.pages[0]] : b.pages;
    for (let i = 0; i < list.length; i++) { onProg?.(i + 1, list.length); const pg = list[i], sc = Math.min(1.6, 2200 / Math.max(pg.w, pg.h)), c = await E.renderPage(b, pg, sc); const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .88)); out.push({jpeg:new Uint8Array(await blob.arrayBuffer()), w:c.width, h:c.height, pw:Math.round(c.width / sc * .48), ph:Math.round(c.height / sc * .48), c}); } return out; }
  async function exportPdf(b) { const t0 = toast('جارٍ تجهيز PDF…'); void t0; try { const pages = await pagesAsJpeg(b, (i, n) => toast(`جارٍ تجهيز PDF… صفحة ${i} من ${n}`)); dlBlob(new Blob([S.makePdf(pages)], {type:'application/pdf'}), b.title + '.pdf'); toast('تم تصدير PDF ✔ (مع الكتابة والشرح)'); } catch (e) { toast('تعذّر التصدير: ' + (e.message || e)); } }
  async function printBoard(b) { toast('جارٍ تجهيز الطباعة…'); const pages = await pagesAsJpeg(b); const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;left:-10px'; document.body.appendChild(f);
    const urls = pages.map(p => p.c.toDataURL('image/jpeg', .9)); f.contentDocument.write(`<html dir="rtl"><head><title>${esc2(b.title)}</title><style>@page{margin:8mm}body{margin:0}img{width:100%;page-break-after:always;display:block}img:last-child{page-break-after:auto}</style></head><body>${urls.map(u => `<img src="${u}">`).join('')}</body></html>`); f.contentDocument.close();
    setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch { toast('الطباعة غير متاحة هنا – استخدم تصدير PDF.'); } setTimeout(() => f.remove(), 60000); }, 500); }
  /* ---------- النشر للطلاب والبث المباشر ---------- */
  async function toggleShare(b) { if (b.shared) { b.shared = false; touch(b, true); toast('أُوقف نشر السبورة.'); return; }
    if (!b.classId) { if (!await infoDialog(b) || !b.classId) return toast('اختر الفصل أولًا لنشر السبورة لطلابه.'); }
    if (typeof Cloud === 'undefined' || !Cloud.on) toast('ملاحظة: المشاركة مع الطلاب تعمل في النسخة السحابية فقط.'); b.shared = true; await touch(b, true); ST.push(b.id); toast('✔ نُشرت لطلاب الفصل – تظهر لهم في «سبورات المعلم» (عرض فقط).'); }
  async function startLive() { const b = AB(); if (!b.shared) { await toggleShare(b); if (!b.shared) return; } await ST.push(b.id);
    const lv = new SBLive(b.id, m => { const v = AV(); if (!v || v.b.id !== b.id) return; if (m.t === 'hello') { liveSend({t:'perm', write:!!SB.collab}); liveSend({t:'follow', pi:v.cur()}); return; }
      if (SB.collab && (m.t === 'add' || m.t === 'erase' || m.t === 'live')) { v.applyRemote(m); if (m.t !== 'live') onChange(v, {...m, remote:true}); } });
    try { await lv.ready; } catch (e) { lv.close(); return toast('تعذّر بدء البث: ' + (e.message || 'تحقق من الاتصال')); }
    SB.live = lv; SB.liveBoard = b.id; $q('#sblivebadge')?.classList.remove('hidden'); toast('● البث المباشر يعمل – يرى الطلاب كتابتك لحظيًا من «سبورات المعلم».'); }
  function stopLive() { if (!SB.live) return; liveSend({t:'end'}); SB.live.close(); SB.live = null; SB.collab = false; $q('#sblivebadge')?.classList.add('hidden'); }
  function liveSend(m) { if (!SB.live || AB()?.id !== SB.liveBoard || m.remote) return; const o = {...m}; delete o.remote; SB.live.send(o); }
  /* ---------- تسجيل الشرح ---------- */
  async function startRec() {
    const v = AV(); if (!window.MediaRecorder || !v.cBg.captureStream) return toast('تسجيل الشرح غير مدعوم في هذا المتصفح (يعمل على Chrome وEdge وSafari الحديث).');
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = v.cBg.width; c.height = v.cBg.height; let alive = true;
    const loop = () => { if (!alive) return; const vv = AV(); x.drawImage(vv.cBg, 0, 0, c.width, c.height); x.drawImage(vv.cInk, 0, 0, c.width, c.height); x.drawImage(vv.cLive, 0, 0, c.width, c.height); x.drawImage(vv.cOver, 0, 0, c.width, c.height); requestAnimationFrame(loop); }; loop();
    const stream = c.captureStream(30); let mic = null; try { mic = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true}}); mic.getAudioTracks().forEach(tk => stream.addTrack(tk)); } catch { toast('سيُسجَّل الشرح بدون صوت (لم يُسمح بالميكروفون).'); }
    const type = ['video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4'].find(m => MediaRecorder.isTypeSupported(m)) || ''; const rec = new MediaRecorder(stream, type ? {mimeType:type, videoBitsPerSecond:2.5e6} : undefined), chunks = [];
    rec.ondataavailable = e => e.data.size && chunks.push(e.data); const t0 = Date.now(), badge = $q('#sbrecbadge'); badge.classList.remove('hidden'); const tick = setInterval(() => { const s = (Date.now() - t0) / 1000 | 0; badge.textContent = `● REC ${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 500);
    rec.onstop = async () => { alive = false; clearInterval(tick); badge.classList.add('hidden'); mic?.getTracks().forEach(tk => tk.stop()); const blob = new Blob(chunks, {type:rec.mimeType || 'video/webm'}), ext = /mp4/.test(blob.type) ? 'mp4' : 'webm', name = `شرح-${AB().title}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.${ext}`;
      dlBlob(blob, name); if (await confirmAction('تم حفظ التسجيل على جهازك. هل تريد رفعه أيضًا إلى مكتبة ملفاتك في المنصة؟')) { try { const u = user(); await Files.upload([new File([blob], name, {type:blob.type})], {kind:'library', teacherId:u.id, meta:{type:'شرح مسجل'}}); save(); toast('تم الرفع إلى المكتبة ✔'); } catch (e) { toast('تعذّر الرفع: ' + (e.message || e)); } } };
    rec.start(1000); SB.rec = rec; toast('● بدأ تسجيل الشرح – أوقفه من قائمة المزيد.'); }
  function stopRec() { try { SB.rec?.stop(); } catch {} SB.rec = null; }
  /* ---------- تحويل خط اليد إلى نص (عند دعم المتصفح فقط) ---------- */
  async function hwr() { const v = AV(); if (!v?.sel) return toast('حدد الكتابة اليدوية أولًا بأداة التحديد الحر.');
    try { const strokes = v.selItems().filter(i => i.t === 's'); if (!strokes.length) return toast('لا توجد كتابة يدوية في التحديد.'); const ar = await navigator.queryHandwritingRecognizer?.({languages:['ar']}).catch(() => null);
      const rec = await navigator.createHandwritingRecognizer({languages:[ar ? 'ar' : 'en']}), dr = rec.startDrawing({});
      for (const s of strokes) { const hs = new HandwritingStroke(); for (let i = 0; i < s.p.length; i += 3) hs.addPoint({x:s.p[i], y:s.p[i + 1], t:i * 5}); dr.addStroke(hs); }
      const res = await dr.getPrediction(); const txt = res?.[0]?.text; if (!txt) return toast('لم يتم التعرف على النص.'); const b = v.sel.box, pg = v.sel.pg; v.deleteSel(); v.addItems(pg, [{id:E.rid(), t:'tx', x:b[0], y:b[1], w:Math.max(300, b[2] - b[0] + 60), s:Math.max(24, Math.min(64, (b[3] - b[1]) * .6)), c:E.tool.color, v:txt}], true);
    } catch (e) { toast('التعرف على الخط غير متاح: ' + (e.message || e)); } }

  /* ---------- تسجيل الحصة: صوت + كل ما يُكتب على كل الصفحات في ملف واحد داخل السبورة ---------- */
  const deep = o => JSON.parse(JSON.stringify(o, (k, v) => k === '_view' || k === '_guides' || k === '_tv' ? undefined : v));
  function lrecPush(v, op) { const L = SB.lrec; if (!L || !v || v.b.id !== L.bid || L.paused) return; const t = Math.round(performance.now() - L.t0 - L.pausedMs); try { L.ev.push([t, deep(op)]); } catch {} }
  function recMenu() { if (SB.lrec) return stopLesson(); const b = AB(); const el = pop($q('[data-cmd="rec"]'), `<div class="sblist"><button data-r="l">🎙️ تسجيل الحصة (صوت + كتابة على كل الصفحات)<br><small class="meta">ملف واحد خفيف داخل السبورة – يشاهده الطلاب ويُرفع للسحابة</small></button>
      <button data-r="v">🎬 تسجيل فيديو للشاشة<br><small class="meta">ملف فيديو يُحفظ على جهازك (حجمه كبير)</small></button><button data-r="list">🎧 التسجيلات المحفوظة (${(b.recs || []).length})</button></div>`);
    $q('[data-r="l"]', el).onclick = () => { closePop(); startLesson(); }; $q('[data-r="v"]', el).onclick = () => { closePop(); SB.rec ? stopRec() : startRec(); }; $q('[data-r="list"]', el).onclick = () => { closePop(); recsList(b); }; }
  async function startLesson() {
    const v = AV(), b = AB(); if (!v || SB.lrec) return; let stream = null, mr = null, chunks = [];
    try { stream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true, autoGainControl:true}}); } catch { if (!await confirmAction('لم يُسمح بالميكروفون. هل تريد تسجيل الكتابة فقط بدون صوت؟')) return; }
    if (stream && window.MediaRecorder) { const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus'].find(m => MediaRecorder.isTypeSupported?.(m)) || ''; mr = new MediaRecorder(stream, type ? {mimeType:type, audioBitsPerSecond:32000} : {audioBitsPerSecond:32000}); mr.ondataavailable = e => e.data.size && chunks.push(e.data); mr.start(2000); }
    const L = SB.lrec = {bid:b.id, t0:performance.now(), pausedMs:0, ev:[], start:deep(b.pages), mode:b.mode, startPage:v.cur(), view:v.v ? {...v.v} : null, W:v.W, H:v.H, stream, mr, chunks};
    const badge = $q('#sbrecbadge'); badge.classList.remove('hidden'); $q('.sbrecbtn')?.classList.add('on');
    L.tick = setInterval(() => { const s = (performance.now() - L.t0 - L.pausedMs) / 1000 | 0; badge.textContent = `● تسجيل الحصة ${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} – اضغط ⏺ للإيقاف`; if (s >= 90 * 60) stopLesson(); }, 500);
    toast('🎙️ بدأ تسجيل الحصة – اشرح واكتب وتنقّل بين الصفحات بحرية، ثم اضغط ⏺ للإيقاف.'); }
  async function stopLesson() {
    const L = SB.lrec; if (!L) return; SB.lrec = null; clearInterval(L.tick); $q('#sbrecbadge')?.classList.add('hidden'); $q('.sbrecbtn')?.classList.remove('on');
    const dur = Math.round(performance.now() - L.t0 - L.pausedMs); let audio = null;
    if (L.mr) { await new Promise(r => { L.mr.onstop = r; try { L.mr.stop(); } catch { r(); } }); audio = new Blob(L.chunks, {type:L.mr.mimeType || 'audio/webm'}); }
    L.stream?.getTracks().forEach(tk => tk.stop());
    const b = SB.boards.get(L.bid); if (!b) return; if (dur < 1500 && !L.ev.length) return toast('التسجيل قصير جدًا ولم يُحفظ.');
    if (audio && audio.size > 24 * 1048576) toast('⚠ الصوت أكبر من 24 ميجابايت – سيُحفظ على هذا الجهاز وقد لا يُرفع للسحابة.');
    const title = await new Promise(res => { formDialog('حفظ تسجيل الحصة', [{k:'t', label:'اسم التسجيل', value:`${b.lesson || b.title} – ${new Date().toLocaleDateString('ar-EG', {day:'numeric', month:'short'})}`, required:true}], 'حفظ').then(v => res(v?.t || 'تسجيل الحصة')); });
    const rid = E.rid(), aKey = audio ? b.id + '/' + E.rid() : null, evKey = b.id + '/' + E.rid();
    if (aKey) await ST.putBlob(aKey, audio);
    await ST.putBlob(evKey, new Blob([JSON.stringify({v:1, start:L.start, mode:L.mode, startPage:L.startPage, view:L.view, W:L.W, H:L.H, ev:L.ev, dur})], {type:'application/json'}));
    b.recs = [...(b.recs || []), {id:rid, title, at:Date.now(), dur, a:aKey, am:audio?.type || null, ev:evKey, n:L.ev.length, size:(audio?.size || 0)}];
    await touch(b, true); ST.push(b.id); toast('✔ حُفظ تسجيل الحصة داخل السبورة – يظهر للطلاب إذا كانت السبورة منشورة لهم.'); recsList(b); }
  const fmtDur = ms => { const s = Math.round(ms / 1000); return `${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  function recsList(b, ro) { const recs = (b.recs || []).slice().reverse(); const o = document.createElement('div'); o.className = 'modal';
    o.innerHTML = `<div class="mbox wide"><h3>🎧 تسجيلات الحصة – ${esc2(b.title)}</h3>${recs.length ? `<div class="sbrecs">${recs.map(r => `<div class="sbreci"><button class="btn btn-teal btn-sm" data-play="${r.id}">▶ تشغيل</button><div><b>${esc2(r.title)}</b><small class="meta">${fmtDur(r.dur)} · ${fmtTime(r.at)} · ${r.a ? '🎙️ بصوت' : 'بدون صوت'}</small></div>${ro ? '' : `<button class="ib" data-rdl="${r.id}" title="تنزيل الصوت">${IC.dl}</button><button class="ib" data-rdel="${r.id}" title="حذف">${IC.trash}</button>`}</div>`).join('')}</div>` : '<p class="meta">لا توجد تسجيلات بعد. اضغط ⏺ في أعلى السبورة لتسجيل الحصة.</p>'}<div class="cta"><button class="btn btn-line" data-x>إغلاق</button></div></div>`;
    document.body.appendChild(o); $q('[data-x]', o).onclick = () => o.remove();
    $qa('[data-play]', o).forEach(x => x.onclick = () => { o.remove(); playRec(b, b.recs.find(r => r.id === x.dataset.play)); });
    $qa('[data-rdl]', o).forEach(x => x.onclick = async () => { const r = b.recs.find(q => q.id === x.dataset.rdl); const bl = r.a && await ST.getBlob(r.a); if (!bl) return toast('الصوت غير متاح.'); dlBlob(bl, `${r.title}.${/mp4/.test(bl.type) ? 'm4a' : 'webm'}`); });
    $qa('[data-rdel]', o).forEach(x => x.onclick = async () => { if (!await confirmAction('حذف هذا التسجيل؟')) return; b.recs = b.recs.filter(r => r.id !== x.dataset.rdel); await touch(b, true); o.remove(); recsList(b); }); }
  async function playRec(b, r) {
    if (!r) return; toast('جارٍ تحميل التسجيل…'); let data; try { const evb = await ST.getBlob(r.ev); data = JSON.parse(await evb.text()); } catch { return toast('تعذّر تحميل التسجيل (يحتاج الإنترنت أول مرة).'); }
    const ab = r.a ? await ST.getBlob(r.a) : null; const o = document.createElement('div'); o.className = 'sbplay';
    o.innerHTML = `<div class="sbplaytop"><b>🎧 ${esc2(r.title)}</b><span class="sbsp"></span><button class="ib" data-pz title="ملاءمة">${IC.fit}</button><button class="ib" data-px title="إغلاق">${IC.x}</button></div><div class="sbplayhost"></div>
      <div class="sbplaybar"><button class="btn btn-teal btn-sm" data-pp>▶</button><input type="range" min="0" max="${data.dur}" value="0" step="100" data-ps><b data-pt>00:00 / ${fmtDur(data.dur)}</b><select data-pr><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></div>`;
    document.body.appendChild(o); const host = $q('.sbplayhost', o), pb = {id:'play-' + r.id, ownerId:b.ownerId, title:r.title, mode:data.mode, pages:deep(data.start), recs:[]};
    const view = new E.View(host, pb, {ro:true}); if (data.startPage) view.goPage(data.startPage);
    const au = ab ? new Audio(URL.createObjectURL(ab)) : null; let idx = 0, clock = 0, playing = false, last = 0;
    const applyTo = t => { if (t < clock) { pb.pages = deep(data.start); view.b = pb; view.layout(); view.remoteLive = null; view.clearLive(); idx = 0; view.fit(data.startPage || 0); }
      while (idx < data.ev.length && data.ev[idx][0] <= t) { const op = data.ev[idx][1]; idx++; try { if (op.t === 'follow') view.goPage(op.pi); else if (op.t === 'live' || op.t === 'laser') { if (t - data.ev[idx - 1][0] < 1500) view.applyRemote(op); } else { view.apply(op, op.undo ? -1 : 1); if (view.remoteLive?.size) { view.remoteLive.clear(); view.clearLive(); } } } catch {} }
      clock = t; view.render(); $q('[data-ps]', o).value = t; $q('[data-pt]', o).textContent = `${fmtDur(t)} / ${fmtDur(data.dur)}`; };
    const loop = () => { if (!playing) return; const now = performance.now(); const t = au ? au.currentTime * 1000 : clock + (now - last) * (+$q('[data-pr]', o).value); last = now; applyTo(Math.min(t, data.dur)); if (t >= data.dur) { playing = false; $q('[data-pp]', o).textContent = '▶'; return; } requestAnimationFrame(loop); };
    const play = () => { playing = !playing; $q('[data-pp]', o).textContent = playing ? '⏸' : '▶'; if (playing) { if (clock >= data.dur) applyTo(0); last = performance.now(); if (au) { au.currentTime = clock / 1000; au.play().catch(() => {}); } loop(); } else au?.pause(); };
    $q('[data-pp]', o).onclick = play; $q('[data-pr]', o).onchange = e => { if (au) au.playbackRate = +e.target.value; };
    $q('[data-ps]', o).oninput = e => { const t = +e.target.value; if (au) au.currentTime = t / 1000; applyTo(t); };
    $q('[data-pz]', o).onclick = () => view.fit(view.cur());
    au && (au.onended = () => { playing = false; $q('[data-pp]', o).textContent = '▶'; });
    $q('[data-px]', o).onclick = () => { playing = false; au?.pause(); view.destroy(); o.remove(); };
    setTimeout(() => { view.resize(); view.fit(data.startPage || 0); }, 50); }

  /* =========================== الطالب: عرض السبورات =========================== */
  PAGES.sboards = {roles:['student'], async render(u) {
    $('#app').innerHTML = shell(u, 'sboards', `<div class="page-h"><div><h1>🖊️ سبورات المعلم</h1><p>السبورات التي نشرها معلمك لفصلك – يمكنك فتحها ومتابعة الشرح المباشر وتنزيلها PDF.</p></div></div><div id="sbl" class="sbgrid"><p class="meta">جارٍ التحميل…</p></div>`);
    let list = []; try { list = await ST.shared(); } catch (e) { $('#sbl').innerHTML = `<p class="err">تعذّر التحميل: ${esc2(e.message)}</p>`; return; }
    $('#sbl').innerHTML = list.length ? list.map(b => `<div class="sbcard" data-v="${b.id}" tabindex="0"><div class="sbth">${b.thumb ? `<img src="${b.thumb}" alt="">` : `<span>${IC.pen}</span>`}</div><div class="sbci"><b>${esc2(b.title)}</b><small>${esc2([b.subject, b.lesson].filter(Boolean).join(' · '))}</small><small class="meta">${fmtTime(b.updatedAt)}</small></div></div>`).join('') : '<div class="empty card" style="padding:30px;text-align:center">لا توجد سبورات منشورة لفصلك بعد.</div>';
    $qa('[data-v]').forEach(x => x.onclick = () => go('sbview-' + x.dataset.v)); }};
  PAGES.sbview = {roles:['student', 'teacher', 'admin'], async render(u, id) {
    teardown(); $('#app').innerHTML = `<div class="sbapp viewer" id="sbapp" dir="rtl"><div class="sbtop"><a class="ib" href="#${u.role === 'student' ? 'sboards' : 'boards'}">${IC.back}</a><b class="sbvt" id="sbvt">…</b><span class="sbsp"></span><span class="sbonair hidden" id="sblivebadge">● مباشر</span>
      <label class="sbchk"><input type="checkbox" id="sbfollow" checked> متابعة صفحة المعلم</label><button class="ib" id="sbvp" title="السابقة">◀</button><b id="sbvpg"></b><button class="ib" id="sbvn" title="التالية">▶</button><button class="ib" id="sbvz" title="ملاءمة">${IC.fit}</button><button class="ib" id="sbvr" title="تسجيلات الشرح">🎧</button><button class="ib" id="sbvd" title="تنزيل PDF">${IC.dl}</button><button class="ib" data-cmd="full" title="ملء الشاشة">${IC.full}</button></div>
      <div class="sbbar hidden" id="sbbar"></div><div class="sbmain"><div class="sbpanes" id="sbpanes"></div></div></div>`;
    const b = await ST.load(id); if (!b) { $('#sbpanes').innerHTML = '<p class="err" style="padding:20px">السبورة غير متاحة (تحتاج الإنترنت لفتحها أول مرة).</p>'; return; }
    $('#sbvt').textContent = b.title; SB.boards.set(b.id, b); const host = document.createElement('div'); host.className = 'sbpane'; $('#sbpanes').appendChild(host);
    let collab = false; const view = new E.View(host, b, {ro:true, onChange:(v, op) => { if (collab) lv?.send(op); }, onStroke:(ph, pg, it) => { if (collab && SBApp._stT !== undefined) {} }, onView:() => $('#sbvpg').textContent = `${view.cur() + 1}/${b.pages.length}`});
    SB.panes = [{host, b, view}]; SB.active = 0; $('#sbvpg').textContent = `1/${b.pages.length}`;
    $('#sbvp').onclick = () => view.goPage(Math.max(0, view.cur() - 1)); $('#sbvn').onclick = () => view.goPage(Math.min(b.pages.length - 1, view.cur() + 1)); $('#sbvz').onclick = () => view.fit(view.cur());
    $('#sbvd').onclick = () => exportPdf(b); $('#sbvr').onclick = () => recsList(b, true); if ((b.recs || []).length) $('#sbvr').classList.add('on'); $q('[data-cmd="full"]').onclick = () => fullscreen();
    let lv = null; try { lv = new SBLive(b.id, m => { $q('#sblivebadge')?.classList.remove('hidden');
        if (m.t === 'follow') { if ($('#sbfollow').checked) view.goPage(m.pi); return; } if (m.t === 'end') { $q('#sblivebadge')?.classList.add('hidden'); collab = false; view.allowDraw = false; $('#sbbar').classList.add('hidden'); return; }
        if (m.t === 'perm') { collab = !!m.write; view.allowDraw = collab; $('#sbbar').classList.toggle('hidden', !collab); if (collab) { $('#sbbar').innerHTML = ['pen', 'hl', 'eraser'].map(k => `<button class="tb ${E.tool.k === k ? 'on' : ''}" data-vt="${k}" title="${t(k)}">${IC[k]}</button>`).join('') + COLORS.slice(0, 6).map(c => `<button class="sw" style="--c:${c}" data-vc="${c}"></button>`).join('') + '<span class="meta">✍️ سمح لك المعلم بالكتابة</span>'; $qa('[data-vt]').forEach(x => x.onclick = () => { E.tool.k = x.dataset.vt; $qa('[data-vt]').forEach(y => y.classList.toggle('on', y === x)); }); $qa('[data-vc]').forEach(x => x.onclick = () => { E.tool.color = x.dataset.vc; }); if (!['pen', 'hl', 'eraser'].includes(E.tool.k)) E.tool.k = 'pen'; toast('✍️ سمح لك المعلم بالكتابة على السبورة'); } return; }
        if (m.t === 'pages') { m.before = m.before || []; } view.applyRemote(m); if (m.t === 'pages') $('#sbvpg').textContent = `${view.cur() + 1}/${b.pages.length}`; });
      await lv.ready; lv.send({t:'hello'}); SB.viewerLive = lv; } catch {}
  }};
  /* ---------- ربط السبورة بالحصة الدراسية ---------- */
  const lessonRender = PAGES.lesson?.render;
  if (lessonRender) PAGES.lesson.render = function (u, arg) { const r = lessonRender.apply(this, arguments);
    try { const [cid, per] = decodeURIComponent(String(arg || '')).split('~'); const c = Data.classes(u).find(x => x.id === cid), h = $q('.page-h'); if (!c || !h || $q('#sblesson')) return r;
      const btn = document.createElement('button'); btn.id = 'sblesson'; btn.className = 'btn btn-gold btn-sm'; btn.innerHTML = '🖊️ سبورة الحصة'; h.appendChild(btn);
      btn.onclick = async () => { const d = today(), all = await ST.mine(), ex = all.find(b => b.classId === c.id && b.date === d && String(b.period ?? '') === String(per ?? ''));
        if (ex) return openBoard(ex.id); const sess = (DB.sessions || []).find(s => s.classId === c.id && s.date === d && !s.endedAt);
        const b = ST.blank({title:`${c.section} · ${sess?.topic || 'حصة'} · ${new Date().toLocaleDateString('ar-EG', {day:'numeric', month:'short'})}`, classId:c.id, subject:c.subject, lesson:sess?.topic || '', date:d, period:per ? +per : null}); await ST.put(b); SB.boards.set(b.id, b); ST.schedule(b); openBoard(b.id); }; } catch {}
    return r; };
})();

;/* ==== student.js ==== */
'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* واجهة الطالب: تستخدم Data.studentScope فقط – لا تصل لبيانات أي طالب آخر */
PAGES.student = {roles:['student'], render(user) {
  const d = Data.studentScope(user);
  if (!d) { $('#app').innerHTML = shell(user, '', '<div class="card">لم يتم ربط حسابك بملف طالب بعد. تواصل مع معلمك.</div>'); return; }
  const {st, cls, exams, grades, att, hw, notes, pct:p, scheme} = d;
  const rows = exams.filter(e => e.date <= today()).sort((a, b) => a.date.localeCompare(b.date)).map(e => { const g = grades.find(x => x.examId === e.id); return {e, g, p:g ? g.score / e.maxScore * 100 : null}; });
  const n = s => att.filter(x => x.status === s).length;
  const rate = att.length ? (n('present') + n('late')) / att.length * 100 : null;
  const upcoming = exams.filter(e => e.date > today()).sort((x, y) => x.date.localeCompare(y.date));
  const ins = typeof studentInsights === 'function' ? studentInsights(st, cls, scheme) : null;
  const R = 52, C = 2 * Math.PI * R, prog = Math.max(0, Math.min(100, p || 0));
  const inner = `
  <div class="page-h"><div><h1>أهلًا ${esc(st.name.split(' ')[0])} 👋</h1><p>${esc(cls ? cls.grade + ' · ' + cls.section + ' · ' + cls.subject : '')} · الرقم المدرسي ${esc(st.schoolNo)}</p></div></div>
  <div class="grid g4">${statCard(I.grade,'c-teal',pct(p),'نسبتي الحالية')}${statCard(I.check,'c-navy',pct(rate),'نسبة الحضور')}${statCard(I.x,'c-red',n('absent'),'أيام الغياب')}${statCard(I.clock,'c-amber',n('late'),'مرات التأخير')}</div>
  ${ins ? `<div class="grid g2" style="margin-top:14px">
    <div class="card"><h3>تطور درجاتي</h3>${Charts.line(ins.pts)}</div>
    <div class="card"><h3>تحليل أدائي</h3>${Charts.bars(ins.cats)}<ul class="tips">${ins.tips.map(t => `<li>${t}</li>`).join('')}</ul></div>
  </div>` : ''}
  <div class="grid g2" style="margin-top:14px">
    ${typeof studentCoursesCard === 'function' ? studentCoursesCard(user) : ''}
    <div class="card"><h3>درجاتي</h3>${rows.length ? `<div class="tbl"><table class="t"><thead><tr><th>التقييم</th><th class="c">الدرجة</th><th class="c">النسبة</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td>${esc(r.e.title)}<div class="meta">${fmtDate(r.e.date)} · ${esc((scheme.items.find(i => i.key === r.e.category) || {}).name || '')}</div></td><td class="c">${r.g ? r.g.score + ' / ' + r.e.maxScore : 'لم تُرصد'}</td><td class="c">${pct(r.p)}</td></tr>`).join('')}
      </tbody></table></div>` : '<p class="empty">لا توجد درجات مرصودة بعد.</p>'}</div>
    <div class="card" style="text-align:center"><h3>مستوى التقدم</h3>
      <svg class="ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" fill="none" style="stroke:var(--line)" stroke-width="12"/><circle cx="60" cy="60" r="${R}" fill="none" style="stroke:var(--teal)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - prog / 100)}" transform="rotate(-90 60 60)"/><text x="60" y="66" text-anchor="middle" font-family="Cairo" font-weight="800" font-size="22" style="fill:var(--ink)">${p == null ? '—' : Math.round(p) + '%'}</text></svg>
      <p style="margin-top:8px;font-weight:700;color:var(--ink)">${level(p)}</p></div>
    <div class="card"><h3>الاختبارات القادمة</h3>${upcoming.length ? `<ul class="list">${upcoming.map(e => `<li><div>${esc(e.title)}<div class="meta">من ${nn(e.maxScore,'درجة',1)}</div></div><span class="tag c-navy">${fmtDate(e.date)}</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد اختبارات قادمة.</p>'}</div>
    <div class="card"><h3>الواجبات <a class="c" href="#shw">فتح وتسليم ←</a></h3>${hw.length ? `<ul class="list">${hw.map(h => { const s = h.mine ? (h.mine.status === 'graded' ? ['تم التصحيح','c-teal'] : ['تم التسليم','c-navy']) : ['لم يُسلَّم','c-red']; return `<li><div>${esc(h.title)}<div class="meta">التسليم: ${fmtDate(h.due)}</div></div><span class="tag ${s[1]}">${s[0]}</span></li>`; }).join('')}</ul>` : '<p class="empty">لا توجد واجبات.</p>'}</div>
    <div class="card"><h3>سجل الحضور <span class="c">آخر ${Math.min(att.length, 7)} أيام</span></h3><ul class="list">${[...att].sort((x, y) => y.date.localeCompare(x.date)).slice(0, 7).map(x => `<li><span>${fmtDate(x.date)}</span><span class="tag ${STAT[x.status][1]}">${STAT[x.status][0]}</span></li>`).join('') || '<li class="empty">لا يوجد</li>'}</ul></div>
    <div class="card"><h3>الإشعارات ورسائل المعلم</h3>${notes.length ? `<ul class="list">${[...notes].sort((x, y) => y.at - x.at).map(x => `<li><span>${esc(x.text)}</span><span class="meta">${fmtTime(x.at)}</span></li>`).join('')}</ul>` : '<p class="empty">لا توجد إشعارات.</p>'}</div>
  </div>`;
  $('#app').innerHTML = shell(user, '', inner);
}};

;/* ==== admin.js ==== */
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
