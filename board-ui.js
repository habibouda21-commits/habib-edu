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
