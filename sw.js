/* American Moral Stories for Kids — Service Worker (PWA offline cache) */
var CACHE = "moral-stories-v2";
var CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "sw.js",
  "icons/icon-192.svg",
  "icons/icon-512.svg",
  "icons/icon-maskable-512.svg",
  "icons/apple-touch-icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "logo.svg",
  "logo/logo.svg",
  "logo/logo.png",
  "banner/banner.jpg",
  "banner/banner-1200.jpg"
];
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      });
    })
  );
});
