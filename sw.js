/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
// HABIB EDU – Service Worker (offline shell cache)
const CACHE = 'habibedu-v1.4.2';
const ASSETS = ['./', './index.html', './app.css', './config.js', './core.js', './cloud.js', './public.js', './teacher.js', './student.js', './admin.js', './files.js', './phase4.js', './social.js', './profile.js', './room.js', './join.js', './site.js', './courses.js', './schools.js', './exams.js', './labengine.js', './labengine2.js', './labs.js', './labs2.js', './board-sci.js', './board-store.js', './board-engine.js', './board-ui.js', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); if (r.ok && (new URL(e.request.url).origin === location.origin || /^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(new URL(e.request.url).host))) caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});
