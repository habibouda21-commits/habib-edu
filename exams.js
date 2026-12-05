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
