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
