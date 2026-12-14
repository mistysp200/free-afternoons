/* Free Afternoons service worker: phone notifications, plus an offline copy of the site.
   Everything is fetched fresh from the network first, so online visitors always get current
   events and places. The saved copy is used only when the network can't be reached. */
const SCOPE = self.registration.scope, PATH = new URL(SCOPE).pathname, CACHE = "fa-v2:" + PATH;
const SHELL = ["./", "places.js", "eats.js", "events.js", "towns.js", "manifest.webmanifest", "logo.svg", "icon-192.png"];
/* libraries and fonts from other sites that the page needs to draw itself */
const LIBS = ["https://cdn.jsdelivr.net/", "https://unpkg.com/", "https://fonts.googleapis.com/", "https://fonts.gstatic.com/"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: "no-cache" })).catch(() => {})))));
});
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.endsWith(":" + PATH) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url), own = url.origin === location.origin;
  if (own) {
    if (!url.pathname.startsWith(PATH) && !url.pathname.startsWith("/fonts/")) return; /* the shared wordmark font */
    /* the Maine worker leaves the other regions' pages to their own workers */
    if (PATH === "/" && /^\/(reddeer|nnj)\//.test(url.pathname)) return;
  } else if (!LIBS.some(p => req.url.startsWith(p))) return; /* weather, tides, maps and accounts always go live */
  const nav = req.mode === "navigate";
  /* the main page is saved once, whatever its address (?n=…, index.html) */
  let key = req.url;
  if (nav || own) { url.search = ""; url.hash = ""; if (url.pathname.endsWith("/index.html")) url.pathname = url.pathname.slice(0, -10); key = url.href; }
  e.respondWith((async () => {
    try {
      const r = await fetch(own ? new Request(req, { cache: "no-cache" }) : req);
      if (r.ok && (r.type === "basic" || r.type === "cors")) { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(key, c)).catch(() => {}); }
      return r;
    } catch (err) {
      const hit = await caches.match(key) || (nav ? await caches.match(SCOPE) : null);
      if (hit) return hit;
      throw err;
    }
  })());
});

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: e.data ? e.data.text() : "" }; }
  const base = self.registration.scope;
  e.waitUntil(self.registration.showNotification(d.title || "Free Afternoons", {
    body: d.body || "",
    icon: base + "icon-192.png",
    badge: base + "icon-192.png",
    tag: d.tag || undefined,
    data: { hash: d.hash || "" }
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const hash = (e.notification.data && e.notification.data.hash) || "";
  const url = self.registration.scope + hash;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const sc = self.registration.scope, w = wins.find(c => c.url.startsWith(sc) && (sc.endsWith("/reddeer/") || sc.endsWith("/nnj/") || !c.url.includes("/reddeer/") && !c.url.includes("/nnj/")));
    if (w) { await w.focus(); if (hash) w.postMessage({ hash }); return; }
    await self.clients.openWindow(url);
  })());
});
