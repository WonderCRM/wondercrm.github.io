const CACHE_NAME = "wifi-clock-shell-v4";
const FIRMWARE_CACHE = "wifi-clock-firmware-v1";
const APP_FILES = [
  "./",
  "./index.html",
  "./css/site.css",
  "./js/app.js",
  "./js/install-button.js",
  "./js/connect-790a7703.js",
  "./js/esp32-dc3f5ad3.js",
  "./js/esp32s2-64917f7c.js",
  "./js/esp8266-9909dd56.js",
  "./js/esp32c3-78f4ac45.js",
  "./manifest_32.json",
  "./manifest_8266.json",
  "./app.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("wifi-clock-shell-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response && response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (/\/fw\/(32|8266)\/.*\.bin$/i.test(url.pathname)) {
    event.respondWith(networkFirst(request, FIRMWARE_CACHE));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        const cache = await caches.open(CACHE_NAME);
        await cache.put("./index.html", response.clone());
        return response;
      } catch {
        return (await caches.match("./index.html")) || Response.error();
      }
    })());
    return;
  }

  if (APP_FILES.some((file) => new URL(file, self.registration.scope).href === request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      const update = fetch(request).then(async (response) => {
        if (response && response.ok) await cache.put(request, response.clone());
        return response;
      }).catch(() => cached);
      return cached || update;
    })());
  }
});
