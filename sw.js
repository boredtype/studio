// Opens instantly and offline. VERSION is stamped by the build, so a new build replaces every file at once.
const NAME = "studio-193df166fe", FILES = ["./", "style.css", "sounds.css", "presets.js", "glow.js", "host.js", "app.js", "sounds.js", "worklet.js", "fonts/onest.woff2", "fonts/instrument.woff2", "manifest.webmanifest", "icon-180.png", "icon-192.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("studio-") && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin) e.respondWith(caches.open(NAME).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
