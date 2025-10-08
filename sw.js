self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("opinio-cache").then(cache => {
      return cache.addAll([
        "/opinio-smart.sfm.sys.com/",
        "/opinio-smart.sfm.sys.com/index.html",
        "/opinio-smart.sfm.sys.com/admin.html",
        "/opinio-smart.sfm.sys.com/result.html",
        "/opinio-smart.sfm.sys.com/manifest.json",
        "/opinio-smart.sfm.sys.com/icons/icon-192.png",
        "/opinio-smart.sfm.sys.com/icons/icon-512.png"
      ]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});