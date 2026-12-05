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
