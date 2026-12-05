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
