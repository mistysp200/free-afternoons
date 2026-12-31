"""Writes vt/towns.js. Run once, in the cloud, from the repo folder:  python3 make-towns.py <vt.sqlite>
Town and village names: US Census Bureau 2024 Gazetteer (census/*.txt, typed from the two Vermont files and checked against the addresses).
Centers: a town with a village of the same name uses the Census point of that village; any other town, and every ZIP, uses the address in the
middle of its own addresses (National Address Database, public domain, in vt.sqlite). Places with under 5 addresses are left out."""
import sqlite3, re, sys, json, os, statistics as st, math
H = os.path.dirname(os.path.abspath(__file__)); c = sqlite3.connect(sys.argv[1])
A = [(t, z, la, lo) for t, z, la, lo in c.execute("select town,zip,lat,lon from a") if t]
NM = lambda s: {"Rutland City": "Rutland", "St. Albans City": "St. Albans"}.get(s, s) if not s.startswith("Saint ") else NM("St. " + s[6:])
A = [(NM(t), z, la, lo) for t, z, la, lo in A]
km = lambda a, b: math.hypot((a[0] - b[0]) * 111.2, (a[1] - b[1]) * 80.0)
def mid(L):
    m = (st.median(x[0] for x in L), st.median(x[1] for x in L)); return min(L, key=lambda p: km(p, m))
by = {}
for t, z, la, lo in A: by.setdefault(t, []).append((la, lo))
zz = {}
for t, z, la, lo in A: zz.setdefault(z, []).append((la, lo, t))
V = {}
for x in open(H + "/census/places.txt").read().strip().split(";"):
    m = re.match(r"(.+) ([\d.]+) (-[\d.]+)$", x.strip()); V[m[1]] = (float(m[2]), float(m[3]))
C = {}
for line in open(H + "/census/cousubs.txt"):
    co, rest = line.strip().split(":", 1)
    for x in rest.split(";"):
        m = re.match(r"(.+?)(?: (town|city))? ([\d.]+) (-[\d.]+)$", x); n, k = m[1], m[2]
        n = n.replace("gore", "Gore").replace("grant", "Grant")
        if k == "town" and n in ("Barre", "Newport", "Rutland", "St. Albans"): n += " Town"
        C[n] = (co, float(m[3]), float(m[4]))
T, warn = [], []
for n, (co, la, lo) in C.items():
    L = by.get(n, [])
    if len(L) < 5: warn.append(f"left out, {len(L)} addresses: {n}"); continue
    own = V.get(n) if not n.endswith(" Town") else None
    p = own or mid(L)
    d = km((la, lo), p)
    if d > 9: warn.append(f"{n}: center {d:.1f} km from the Census middle of the town")
    if own and min(km(own, q) for q in L) > 1: warn.append(f"{n}: village point is over 1 km from any of its addresses")
    T.append([n, co, round(p[0], 4), round(p[1], 4)])
T.sort(key=lambda t: t[0])
names = {t[0] for t in T}
VL = []
for n, p in V.items():
    if n in names: continue
    near = sorted(A, key=lambda a: km((a[2], a[3]), p))[:40]; tw = st.mode(a[0] for a in near)
    if km((near[0][2], near[0][3]), p) > 1.5: warn.append(f"village {n}: nearest address {km((near[0][2], near[0][3]), p):.1f} km off")
    VL.append([n, tw, p[0], p[1]])
VL.sort(key=lambda v: v[0])
Z = []
for z, L in sorted(zz.items()):
    if not re.match(r"05\d{3}$", z or "") or z.startswith("055") or len(L) < 5: warn.append(f"ZIP {z!r}: {len(L)} addresses, left out"); continue
    p = mid([(a, b) for a, b, _ in L]); most = st.mode(t for _, _, t in L)
    # the page's own nearest-town rule (nearTown in index.html)
    near = min(T, key=lambda t: (t[2] - round(p[0], 4)) ** 2 + ((t[3] - round(p[1], 4)) * .72) ** 2)[0]
    Z.append([z, round(p[0], 4), round(p[1], 4)] + ([most] if most != near and most in names else []))
COMMON = "Burlington,South Burlington,Essex Junction,Colchester,Williston,Shelburne,St. Albans,Montpelier,Barre,Waterbury,Stowe,Morristown,St. Johnsbury,Newport,Middlebury,Vergennes,Rutland,Randolph,Hartford,Woodstock,Springfield,Brattleboro,Bennington,Manchester".split(",")
assert all(x in names for x in COMMON), [x for x in COMMON if x not in names]
j = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
head = "/* Vermont towns, villages and ZIP codes, with center points. Names from the US Census Bureau 2024 Gazetteer Files (public domain): county subdivisions for the towns, cities and gores with five or more addresses, and Census places for the villages. A town with a village of the same name uses that village's Census point; any other town, and every ZIP, uses the middle one of its own addresses (National Address Database, US Department of Transportation and the State of Vermont). Where a city and a town share a name, the town is the one marked Town (Barre Town). A ZIP with a fourth item names the town most of its addresses are in, where that isn't the town nearest its middle. VT_COMMON is the quick-pick list. Add new towns and villages at the end only: drive times are filed by position. Made by tools/research-vermont-site-2026-12-31/make-towns.py. */\n"
open("vt/towns.js", "w").write(head + f"const VT_TOWNS={j(T)};\nconst VILLAGES={j(VL)};\nconst VT_ZIPS={j(Z)};\nconst VT_COMMON={j(COMMON)};\n")
print(len(T), "towns,", len(VL), "villages,", len(Z), "ZIPs,", sum(len(z) > 3 for z in Z), "with a named town"); print("\n".join(warn))
print([v[:2] for v in VL])
