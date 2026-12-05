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
