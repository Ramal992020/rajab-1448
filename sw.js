const V = 'rajab1448-v4';
const CORE = ['./', 'index.html', 'app.css', 'app.js', 'content.js', 'manifest.webmanifest', 'font-naskh.css', 'font-amiri.css'];
const DATA = ['qn.json', 'q0.json', 'q1.json', 'q2.json', 'q3.json', 'q4.json', 'q5.json', 'q6.json', 'q7.json', 'q8.json', 'q9.json'];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await c.addAll(CORE);
    for (const u of DATA) { try { await c.add(u); } catch (_) {} }
    self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(V);
    const hit = await c.match(r, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(r);
      if (res.ok) c.put(r, res.clone());
      return res;
    } catch (err) {
      if (r.mode === 'navigate') return (await c.match('index.html')) || Response.error();
      return Response.error();
    }
  })());
});
