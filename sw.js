// 我的記帳本：讓沒有網路時也打得開
// 有網路時一律先抓最新版，抓不到才用手機裡存的那一份
const CACHE = 'jizhang-v1';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 資料服務（Apps Script）不經過這裡
  if (/script\.google(usercontent)?\.com$/.test(url.hostname)) return;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !isFont) return;
  if (isFont){
    // 字型：先用存好的
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  // 網頁本身：先抓最新，失敗或太慢就用存好的
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await Promise.race([fetch(req, {cache:'no-cache'}), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))]);
      if (res && res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      return (await c.match(req, {ignoreSearch:true})) || (await c.match('./index.html')) || Response.error();
    }
  })());
});
