/* GJ App service worker. Caches the app shell only; API calls always go to the network (no offline data).
   Only successful (HTTP 200, same-origin) responses are cached, so an error page can never be served later. */
const VERSION = '5.1.0'; /* round 67 (RV66-07): GJ App 4.0.8 - new cache name, so a page loaded before rounds 65 / 67 is replaced (R46: 4.0.7) */
const CACHE = 'gj-app-' + VERSION;
const SHELL = ['./', 'index.html', 'style.4.0.0.css', 'config.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'app.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => fetch(u === './' || u === 'index.html' ? u : u + '?v=' + VERSION, { cache: 'no-store' }) /* GJ App 5: ?v= so a CDN copy of the old version is never taken */.then(r => (r.ok ? c.put(u, r) : null)).catch(() => null))))); /* R31C-08: no skipWaiting here - the new worker waits until an open page that is idle sends SKIP_WAITING (14_shell.js); a page with unsaved work shows "Reload now" instead and is never reloaded under the user */
});
/* R33C-01: only a 4.0.5+ page activates this worker - its message is {t: 'SKIP_WAITING', v: <its version>}, sent by 14_shell.js after it
   checked that nothing unsaved is open (count, queued / failed scans, typed forms). The plain string 'SKIP_WAITING' of a 4.0.4 page is
   ignored: that page's idle check does not see a running count, so such a page switches only when all its windows are closed. */
self.addEventListener('message', e => { const m = e.data; if (m && typeof m === 'object' && m.t === 'SKIP_WAITING' && typeof m.v === 'string' && /^\d+\.\d+\.\d+$/.test(m.v)) self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* GJ App 5 (performance): a file with ?v= in its address never changes (a new version has a new ?v=), so it is served from this
     worker's cache at once - no wait for the network on every open. index.html, config.js and everything else stay network first. */
  if (/[?&]v=\d+\.\d+\.\d+/.test(u.search)) {
    /* only a file of THIS worker's version comes from the cache; a page of another version (an update is under way) always gets the network */
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
      if (hit && u.searchParams.get('v') === VERSION) return hit;
      return fetch(e.request).then(r => { if (r.ok && r.status === 200 && r.type === 'basic') c.put(e.request, r.clone()); return r; }).catch(() => hit || Response.error());
    })));
    return;
  }
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && r.status === 200 && r.type === 'basic') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || Response.error()))
  );
});
/* owner 17 Dec 2026: a tap on a "pending work" notification opens (or brings forward) the GJ App on its Home screen */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './#home';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.split('#')[0] === url.split('#')[0] && 'focus' in c) return c.focus(); }
    return self.clients.openWindow ? self.clients.openWindow(url) : null;
  }));
});
