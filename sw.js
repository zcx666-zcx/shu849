const CACHE = 'shu849-quiz-v9';
const ASSETS = ['./', './index.html', './history.html', './keypoints.html', './diagrams.html', './recite.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

function isHTML(req) {
  return req.mode === 'navigate' || /(\.html|\/)$/.test(new URL(req.url).pathname);
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// HTML: 网络优先（保证看到最新页面）；图片等静态资源：缓存优先
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  if (isHTML(event.request)) {
    event.respondWith(
      fetch(event.request).then(resp => {
        const copy = resp.clone();
        caches.open(CACHE).then(c => { try { c.put(event.request, copy); } catch (e) {} });
        return resp;
      }).catch(() => caches.match(event.request).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(hit => hit || fetch(event.request).then(resp => {
      const copy = resp.clone();
      caches.open(CACHE).then(c => { try { c.put(event.request, copy); } catch (e) {} });
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});
