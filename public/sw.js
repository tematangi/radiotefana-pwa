// Service worker de Radio Tefana : garde les pages en cache pour un
// démarrage rapide. Le flux audio n'est jamais mis en cache.
const CACHE = "tefana-v2";
const PAGES = ["/", "/histoire", "/communiques", "/dons", "/mentions-legales"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PAGES)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((cles) =>
      Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // Uniquement les requêtes GET de notre propre site (pas le flux, pas les vidéos)
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (req.headers.get("range")) return;

  // Pages : réseau d'abord, cache si hors ligne
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((r) => {
          const copie = r.clone();
          caches.open(CACHE).then((c) => c.put(req, copie));
          return r;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("/"))),
    );
    return;
  }

  // Fichiers du site (_next/static, icônes) : cache d'abord
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icone")) {
    e.respondWith(
      caches.match(req).then(
        (r) =>
          r ||
          fetch(req).then((rep) => {
            const copie = rep.clone();
            caches.open(CACHE).then((c) => c.put(req, copie));
            return rep;
          }),
      ),
    );
  }
});
