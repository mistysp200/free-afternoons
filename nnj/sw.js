/* Free Afternoons service worker: opens the site at once from a saved copy, keeps that copy current, works offline,
   and shows phone notifications. One file for all four sites: edit /sw.js, tools/stamp-build.js copies it to the others.

   The saved copy is a complete set: the page and every data file it names (places-list.js?v=…, events.js?v=… and so on).
   - A return visit gets the saved page straight away, and the worker checks for a newer one behind it.
   - A newer page is kept only once all its files are here and each matches the fingerprint in its address, so an old page
     never meets new data or the other way round. Until then the old set stays, whole.
   - The page asks "am I current?" (it sends its fa-build id) and reloads itself at a safe moment when it isn't (index.html).
   - A copy not confirmed current for three days isn't trusted on sight: the network goes first, the copy is the fallback.
   Files of the version before are kept too, for a page still open on it. */
const SCOPE = self.registration.scope, PATH = new URL(SCOPE).pathname, CACHE = "fa-v4:" + PATH, HS = SCOPE + "homeschool";
const SHELL = ["manifest.webmanifest", "icon-192.png"].concat(PATH === "/" ? ["start.html"] : []);
/* libraries from other sites that the page needs (fixed versions, checked by the page) */
const LIBS = ["https://cdn.jsdelivr.net/", "https://unpkg.com/"];
const TRUST = 3 * 864e5, DAY = 864e5, WAIT = 4000;

const open = () => caches.open(CACHE);
const files = html => [...html.matchAll(/(?:src|content)="([\w-]+\.js\?v=[0-9a-f]+)"/g)].map(m => new URL(m[1], SCOPE).href);
const driveV = html => (html.match(/<meta name="fa-data" content="([0-9a-f]+)"/) || [])[1] || "";
const buildId = html => (html.match(/<meta name="fa-build" content="([0-9a-f]+)"/) || [])[1] || "";
const vOf = u => (u.match(/\?v=([0-9a-f]+)/) || [])[1] || "";
/* a town (12), a village (v12) or places' neighbors (n12); only the first two are carried over to a new version */
const isDrive = u => /\/drive\/[nv]?\d+\.json$/.test(new URL(u).pathname), isStart = u => isDrive(u) && !/\/n\d+\.json$/.test(new URL(u).pathname);
/* the same fingerprint tools/stamp-assets.js puts in the address */
async function matches(r, u) {
  const b = new TextEncoder().encode((await r.clone().text()).replace(/\r\n?/g, "\n")), h = new Uint8Array(await crypto.subtle.digest("SHA-256", b));
  return [...h.slice(0, 5)].map(x => x.toString(16).padStart(2, "0")).join("") === vOf(u);
}
/* a data file that is really the version its address says; null if only another version can be had */
async function exact(u) {
  for (const cache of ["default", "reload"]) { const r = await fetch(u, { cache }); if (r.ok && await matches(r, u)) return r; }
  return null;
}
const timeOf = async (c, key) => { const r = await c.match(key + "?__t"), t = r ? +await r.text() : 0; return t > Date.now() ? 0 : t; };
const pageOf = url => { const p = url.pathname; return p === PATH || p === PATH + "index.html" ? SCOPE : p === PATH + "homeschool" || p === PATH + "homeschool.html" ? HS : null; };

/* bring the saved set for a page up to date; one at a time per page */
const busy = {};
const refresh = key => busy[key] || (busy[key] = update(key).finally(() => { delete busy[key]; }));
async function update(key) {
  const r = await fetch(key, { cache: "no-cache" }); if (!r.ok || r.type !== "basic") throw new Error("page " + r.status);
  const c = await open(), old = await c.match(key), html = await r.clone().text(), was = old ? await old.text() : "";
  const stamp = () => c.put(key + "?__t", new Response(String(Date.now())));
  if (html === was) return stamp();
  /* a server that hasn't caught up yet can hand out the version before: never step back */
  if (old && Date.parse(r.headers.get("last-modified")) < Date.parse(old.headers.get("last-modified"))) return;
  const got = await Promise.all(files(html).map(async u => { if (await c.match(u)) return null; const f = await exact(u); if (!f) throw new Error("not all here yet: " + u); return [u, f]; }));
  for (const g of got) if (g) await c.put(g[0], g[1]);
  /* drive times for the towns already used on this device, so they keep working offline */
  const dv = driveV(html), have = (await c.keys()).map(q => q.url).filter(isStart);
  await Promise.all([...new Set(have.map(u => u.split("?")[0]))].slice(0, 4).map(async u => { const to = u + "?v=" + dv; if (dv && !have.includes(to)) try { const f = await fetch(to); if (f.ok) await c.put(to, f); } catch (_) {} }));
  if (was) await c.put(key + "?__old", new Response(JSON.stringify([...files(was), driveV(was)])));
  await c.put(key, r); await stamp(); await prune(c);
}
async function prune(c) {
  const keep = new Set();
  for (const k of [SCOPE, HS]) {
    const p = await c.match(k), o = await c.match(k + "?__old");
    if (p) { const h = await p.text(); files(h).forEach(u => keep.add(u)); keep.add(driveV(h)); }
    if (o) (await o.json()).forEach(u => keep.add(u));
  }
  for (const q of await c.keys()) if (/\?v=/.test(q.url) && !keep.has(q.url) && !(isDrive(q.url) && keep.has(vOf(q.url)))) await c.delete(q);
}

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(open().then(c => Promise.all([refresh(SCOPE).catch(() => {}), ...SHELL.map(u => c.add(new Request(u, { cache: "no-cache" })).catch(() => {}))])));
});
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.endsWith(":" + PATH) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

const keep = (key, r) => { if (r.ok && (r.type === "basic" || r.type === "cors")) { const k = r.clone(); return open().then(c => c.put(key, k)).catch(() => {}); } };

async function page(e, key, url) {
  const c = await open(), hit = await c.match(key), age = Date.now() - await timeOf(c, key);
  /* a pull to refresh, or ?n=…, asks for the newest; so does a copy we haven't been able to confirm lately */
  const newest = age > TRUST || url.searchParams.has("n") || age > 60000 && /reload|no-cache|no-store/.test(e.request.cache);
  if (hit && !newest) { e.waitUntil(refresh(key).catch(() => {})); return hit; }
  if (hit) {
    const up = refresh(key).then(() => c.match(key)); e.waitUntil(up.catch(() => {}));
    return Promise.race([up.catch(() => hit), new Promise(r => setTimeout(r, WAIT, hit))]);
  }
  try { const r = await fetch(e.request); e.waitUntil(refresh(key).catch(() => {})); return r; }
  catch (err) { const any = await c.match(SCOPE); if (any) return any; throw err; }
}
async function versioned(e, u) {
  const c = await open(), hit = await c.match(u); if (hit) return hit;
  const r = await fetch(e.request); if (!r.ok) return r;
  if (isDrive(u) || await matches(r, u)) { e.waitUntil(keep(u, r)); return r; }
  const again = await exact(u); if (again) { e.waitUntil(keep(u, again)); return again; }
  /* the site has moved on: a page still open on the old version goes without the late file rather than take one that doesn't fit */
  return /\/places-more\.js/.test(u) ? Response.error() : r;
}
/* pictures and fonts: the saved one, renewed behind the scenes once a day */
async function still(e, key) {
  const c = await open(), hit = await c.match(key), get = () => fetch(new Request(e.request.url, { cache: "no-cache" })).then(async r => { await keep(key, r); return r; });
  if (!hit) { const r = await fetch(e.request); e.waitUntil(Promise.resolve(keep(key, r))); return r; }
  if (!(Date.now() - Date.parse(hit.headers.get("date")) < DAY)) e.waitUntil(get().catch(() => {}));
  return hit;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url), own = url.origin === location.origin;
  if (!own) {
    if (LIBS.some(p => req.url.startsWith(p))) e.respondWith(open().then(c => c.match(req.url)).then(hit => hit || fetch(req).then(r => { e.waitUntil(Promise.resolve(keep(req.url, r))); return r; })));
    return; /* weather, tides, maps and accounts always go live */
  }
  if (!url.pathname.startsWith(PATH) && !url.pathname.startsWith("/fonts/")) return; /* the shared wordmark font */
  /* the Maine worker leaves the other regions' pages to their own workers */
  if (PATH === "/" && /^\/(reddeer|nnj|nh|vt)\//.test(url.pathname)) return;
  const nav = req.mode === "navigate", key = nav && pageOf(url);
  if (key) return e.respondWith(page(e, key, url));
  if (/^\?v=[0-9a-f]+$/.test(url.search)) return e.respondWith(versioned(e, req.url));
  url.search = ""; url.hash = "";
  if (/\.(webp|jpe?g|png|svg|woff2)$/.test(url.pathname) || /^\/(fonts|vendor)\//.test(url.pathname) || url.pathname === "/start.html") return e.respondWith(still(e, url.href));
  /* every other page (places, towns, topics, help…): the network first, the saved copy when it can't be reached */
  e.respondWith((async () => {
    try { const r = await fetch(new Request(req, { cache: "no-cache" })); e.waitUntil(Promise.resolve(keep(url.href, r))); return r; }
    catch (err) { const c = await open(), hit = await c.match(url.href) || (nav ? await c.match(SCOPE) : null); if (hit) return hit; throw err; }
  })());
});

/* a page asks whether it is still the current version */
self.addEventListener("message", e => {
  const id = e.data && e.data.current, key = e.source && e.source.url && pageOf(new URL(e.source.url)); if (!id || !key) return;
  e.waitUntil((async () => {
    const c = await open(); if (busy[key] || Date.now() - await timeOf(c, key) > 20000) await refresh(key).catch(() => {}); /* waits for a check already under way */
    const p = await c.match(key), now = p ? buildId(await p.text()) : ""; if (now && now !== id) e.source.postMessage({ fresh: now });
  })());
});

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: e.data ? e.data.text() : "" }; }
  const base = self.registration.scope;
  e.waitUntil(self.registration.showNotification(d.title || "Free Afternoons", {
    body: d.body || "",
    icon: base + "icon-192.png",
    badge: "/icon-mono.png",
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
    const sc = self.registration.scope, other = /\/(reddeer|nnj|nh|vt)\//, w = wins.find(c => c.url.startsWith(sc) && (other.test(new URL(sc).pathname) || !other.test(new URL(c.url).pathname)));
    if (w) { await w.focus(); if (hash) w.postMessage({ hash }); return; }
    await self.clients.openWindow(url);
  })());
});
