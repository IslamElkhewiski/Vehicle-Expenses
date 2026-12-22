/* Offline cache. The network is tried first; bump VERSION when the file list changes. */
const VERSION = "v3";
const CACHE = "vehicle-expenses-" + VERSION;
const FILES = ["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "vendor/jspdf.plugin.autotable.min.js", "vendor/jspdf.umd.min.js", "vendor/xlsx.full.min.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("vehicle-expenses-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => fetch(req.url, { cache: "no-cache" })
    .then(r => { if (r.ok) c.put(req, r.clone()); return r; })
    .catch(async () => (await c.match(req)) || (req.mode === "navigate" ? c.match("index.html") : Response.error()))));
});
