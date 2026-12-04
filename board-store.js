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
