/* Free Afternoons service worker: phone notifications only. It caches nothing, so the site always loads fresh. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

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
