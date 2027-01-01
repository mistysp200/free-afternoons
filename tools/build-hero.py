"""Banner photos for the sites, from each site's full-size JPEG (run only when a banner photo changes; needs Pillow):
     python tools/build-hero.py
   <name>.webp    the whole photo, for tablets and computers
   <name>-m.webp  phones (600px and under): the slice a phone can show, 3:2. The slice is taken at the same percentage as the page's
                  background-position across (x below), so the photo sits exactly where the full one would."""
from PIL import Image
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
for src, x, q in [("hero-maine", .5, 80), ("nnj/hero", .68, 80), ("nh/hero", .5, 80), ("vt/hero", .5, 80), ("reddeer/hero", .5, 60)]:
    p = os.path.join(ROOT, src); im = Image.open(p + ".jpg").convert("RGB"); W, H = im.size
    im.save(p + ".webp", quality=q, method=6)
    w = round(H * 1.5); a = round(x * (W - w)); m = im.crop((a, 0, a + w, H))
    if H > 1000: m = m.resize((1500, 1000), Image.LANCZOS)
    m.save(p + "-m.webp", quality=min(q, 76), method=6)
    print(src, [os.path.getsize(p + e) // 1024 for e in (".jpg", ".webp", "-m.webp")], "KB (jpg, webp, phone)")
