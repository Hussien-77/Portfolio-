"""Generates every image and video in public/ (original artwork, no third-party media)."""
import math, random, subprocess, os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

ROOT = Path(__file__).resolve().parent.parent / "public"

def font(size, bold=True):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf" % ("-Bold" if bold else ""),
              "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
              "/System/Library/Fonts/Supplemental/Arial.ttf"]:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default(size)

def encode(path, size, fps, frames, crf=27):
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
        "-s", f"{size[0]}x{size[1]}", "-r", str(fps), "-i", "-", "-c:v", "libx264", "-crf", str(crf),
        "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(path)], stdin=subprocess.PIPE)
    for f in frames:
        p.stdin.write(f.convert("RGB").tobytes())
    p.stdin.close()
    assert p.wait() == 0

def gradient(w, h, stops):
    col = Image.new("RGB", (1, h))
    for y in range(h):
        t = y / (h - 1)
        for (a, ca), (b, cb) in zip(stops, stops[1:]):
            if a <= t <= b:
                k = (t - a) / (b - a)
                col.putpixel((0, y), tuple(int(ca[i] + (cb[i] - ca[i]) * k) for i in range(3)))
                break
    return col.resize((w, h))

def glow(base, xy, r, color, strength=1.0):
    layer = Image.new("RGB", base.size, 0)
    ImageDraw.Draw(layer).ellipse([xy[0]-r, xy[1]-r, xy[0]+r, xy[1]+r], fill=tuple(int(c*strength) for c in color))
    return ImageChops.screen(base, layer.filter(ImageFilter.GaussianBlur(r * .6)))

# ---------------------------------------------------------------- sunset street
def street():
    W, H, FPS, N = 1600, 900, 24, 240
    rnd = random.Random(7)
    vx, vy = 800, 560
    bg = gradient(W, H, [(0, (38, 18, 52)), (.3, (135, 45, 72)), (.5, (236, 98, 46)), (.62, (255, 176, 78)), (1, (60, 28, 20))])
    bg = glow(bg, (vx, 505), 190, (255, 150, 60))
    d = ImageDraw.Draw(bg)
    d.ellipse([vx-85, 420, vx+85, 590], fill=(255, 221, 150))
    x = 300
    while x < 1300:
        w, h = rnd.randint(30, 80), rnd.randint(30, 150)
        if abs(x + w/2 - vx) < 90: h = rnd.randint(15, 45)
        d.rectangle([x, vy-h, x+w, vy], fill=(128, 55, 52))
        x += w + rnd.randint(-5, 12)
    # road
    d.rectangle([0, vy, W, H], fill=(38, 20, 20))
    d.polygon([(vx-30, vy), (vx+30, vy), (1500, H), (100, H)], fill=(48, 27, 27))
    # sun reflection on the road
    refl = Image.new("RGB", (W, H), 0)
    ImageDraw.Draw(refl).polygon([(vx-25, vy), (vx+25, vy), (vx+220, H), (vx-220, H)], fill=(130, 62, 24))
    bg = ImageChops.screen(bg, refl.filter(ImageFilter.GaussianBlur(35)))
    d = ImageDraw.Draw(bg)
    for off in (-560, 560):
        d.line([(vx+off*.04, vy), (vx+off*1.25, H)], fill=(190, 120, 70), width=4)
    # side buildings in one-point perspective
    for side in (-1, 1):
        depth = [1.0, .74, .55, .40, .29, .2, .13, .08]
        for i, (near, far) in enumerate(zip(depth, depth[1:])):
            xn, xf = vx + side*850*near, vx + side*850*far
            top = rnd.randint(520, 720)
            yn, yf = vy - top*near, vy - top*far
            bn, bf = vy + 260*near, vy + 260*far
            shade = 18 + i*11
            d.polygon([(xn, yn), (xf, yf), (xf, bf), (xn, bn)], fill=(shade+8, shade//2+4, shade//2+8))
            d.line([(xn, yn), (xf, yf)], fill=(255, 150, 80), width=2)
            for col in range(4):
                for row in range(8):
                    u0, u1 = (col+.25)/4, (col+.72)/4
                    def pt(u, v):
                        X = xn + (xf-xn)*u
                        t = yn + (yf-yn)*u; b = bn + (bf-bn)*u
                        return (X, t + (b-t)*v)
                    v0, v1 = .06 + row*.095, .06 + row*.095 + .05
                    lit = rnd.random() < .28
                    c = (255, rnd.randint(160, 205), 90) if lit else (shade-4, shade//3, shade//3+6)
                    d.polygon([pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)], fill=c)
    # lamps
    for k in (.85, .5, .3, .18):
        for side in (-1, 1):
            X = vx + side*560*k; base = vy + 250*k; top = vy - 170*k
            d.line([(X, base), (X, top)], fill=(14, 8, 10), width=max(1, int(9*k)))
            d.line([(X, top), (X - side*50*k, top)], fill=(14, 8, 10), width=max(1, int(6*k)))
            bg = glow(bg, (X - side*50*k, top+6), max(6, int(26*k)), (255, 170, 80), .9)
            d = ImageDraw.Draw(bg)
    # elevated track
    deck = 392
    for px in (250, 520, 1080, 1350):
        d.rectangle([px-14, deck+34, px+14, 800], fill=(20, 11, 14))
        d.line([(px-14, deck+34), (px-14, 800)], fill=(120, 55, 40), width=3)
        d.polygon([(px-55, deck+34), (px+55, deck+34), (px+14, deck+78), (px-14, deck+78)], fill=(20, 11, 14))
    d.rectangle([0, deck, W, deck+34], fill=(22, 12, 15))
    d.line([(0, deck), (W, deck)], fill=(255, 140, 70), width=3)
    for tx in range(0, W, 40):
        d.line([(tx, deck+6), (tx+20, deck+30), (tx+40, deck+6)], fill=(70, 34, 30), width=3)

    cars = [(rnd.choice((-1, 1)), rnd.random()) for _ in range(5)]
    def frame(n):
        t = n / N
        im = bg.copy(); d = ImageDraw.Draw(im)
        # train: enters and leaves fully off screen so the loop is seamless
        car_w, count = 250, 6
        length = count*(car_w+8)
        x0 = -length + t*(W + length)
        for i in range(count):
            x = x0 + i*(car_w+8)
            if x > W or x + car_w < 0: continue
            d.rounded_rectangle([x, deck-92, x+car_w, deck-4], 14, fill=(54, 42, 52))
            d.line([(x+8, deck-89), (x+car_w-8, deck-89)], fill=(255, 176, 100), width=4)
            d.rectangle([x, deck-30, x+car_w, deck-22], fill=(214, 90, 45))
            for k in range(6):
                d.rounded_rectangle([x+14+k*39, deck-75, x+42+k*39, deck-42], 4, fill=(255, 205, 125))
        for side, phase in cars:
            k = (t + phase) % 1
            s = .05 + (k if side > 0 else 1-k)**2 * 1.1
            X = vx + side*230*s; y = vy + 330*s
            if y > H + 40: continue
            col = (255, 235, 200) if side < 0 else (255, 55, 40)
            d.rounded_rectangle([X-62*s, y-48*s, X+62*s, y+8*s], int(18*s)+1, fill=(16, 9, 12))
            for o in (-42, 42):
                r = 8*s + 1
                d.ellipse([X+o*s-r, y-20*s-r, X+o*s+r, y-20*s+r], fill=col)
        for b in range(5):
            bx = (b*67 + 260 + t*260) % W; by = 150 + b*23 % 70 + 8*math.sin(t*math.tau*2+b)
            f = 6*math.sin(t*math.tau*20 + b)
            d.line([(bx-11, by-f), (bx, by), (bx+11, by-f)], fill=(45, 18, 36), width=2)
        return im
    encode(ROOT/"video/hero.mp4", (W, H), FPS, (frame(n) for n in range(N)), 26)
    frame(120).save(ROOT/"video/hero-poster.webp", quality=82)

# ---------------------------------------------------------------- pixel neon city
def city():
    W, H, S, FPS, N = 180, 280, 4, 10, 60
    rnd = random.Random(11)
    bg = gradient(W, H, [(0, (8, 6, 24)), (.45, (36, 14, 66)), (.72, (104, 28, 96)), (1, (20, 8, 36))])
    d = ImageDraw.Draw(bg)
    for _ in range(90):
        d.point((rnd.randrange(W), rnd.randrange(110)), fill=(150, 150, 200))
    d.ellipse([122, 22, 150, 50], fill=(255, 226, 240)); d.ellipse([131, 18, 159, 46], fill=(14, 8, 34))
    windows, neon = [], [(255, 46, 147), (0, 229, 255), (255, 196, 0), (140, 90, 255)]
    for layer, (col, lo, hi, base) in enumerate([((44, 22, 78), 80, 150, 235), ((24, 13, 50), 60, 170, 248), ((10, 7, 26), 35, 120, 256)]):
        x = -4
        while x < W:
            w, h = rnd.randint(16, 32), rnd.randint(lo, hi)
            top = base - h
            d.rectangle([x, top, x+w, base], fill=col)
            if rnd.random() < .5: d.line([(x+w//2, top), (x+w//2, top-rnd.randint(5, 16))], fill=col)
            for wy in range(top+4, base-4, 5):
                for wx in range(x+3, x+w-2, 4):
                    if rnd.random() < .22:
                        c = rnd.choice([(255, 214, 120), (120, 230, 255), (255, 120, 190)])
                        k = .45 + layer*.25
                        windows.append((wx, wy, tuple(int(v*k) for v in c), rnd.random()))
            if layer and rnd.random() < .55:
                c = rnd.choice(neon); sy = top + rnd.randint(8, 30)
                d.rectangle([x+3, sy, x+9, sy+30], outline=c)
                for gy in range(sy+3, sy+28, 5):
                    d.rectangle([x+5, gy, x+5+rnd.randint(0, 2), gy+2], fill=c)
            x += w + rnd.randint(1, 4)
    d.rectangle([0, 256, W, H], fill=(9, 6, 22))
    for _ in range(170):
        x, y = rnd.randrange(W), rnd.randint(258, H-1)
        c = rnd.choice(neon)
        d.line([(x, y), (x+rnd.randint(1, 6), y)], fill=tuple(v//2 for v in c))
    d.line([(0, 256), (W, 256)], fill=(255, 46, 147))
    rain = [(rnd.randrange(W), rnd.randrange(H)) for _ in range(110)]
    def frame(n):
        im = bg.copy(); d = ImageDraw.Draw(im)
        for x, y, c, p in windows:
            if p < .08 and ((n/N + p*12) % 1) < .5: continue
            d.rectangle([x, y, x+1, y+2], fill=c)
        for x, y in rain:
            yy = (y + n*H*2//N) % H
            d.line([(x, yy), (x, yy+3)], fill=(110, 110, 175))
        cx = (n * (W+40)//N) - 20
        d.rectangle([cx, 74, cx+12, 77], fill=(200, 205, 230)); d.point((cx-1, 76), fill=(0, 229, 255)); d.line([(cx-9, 76), (cx-2, 76)], fill=(0, 110, 150))
        return im.resize((W*S, H*S), Image.NEAREST)
    encode(ROOT/"video/city.mp4", (W*S, H*S), FPS, (frame(n) for n in range(N)), 24)
    frame(0).save(ROOT/"images/city.png", optimize=True)

# ---------------------------------------------------------------- project artwork
W, H = 1280, 800
INK, LINE, DIM, WHITE = (11, 12, 16), (48, 52, 64), (135, 140, 155), (240, 242, 248)

def canvas(title, tag):
    im = Image.new("RGB", (W, H), INK); d = ImageDraw.Draw(im)
    for x in range(0, W, 40): d.line([(x, 0), (x, H)], fill=(17, 19, 25))
    for y in range(0, H, 40): d.line([(0, y), (W, y)], fill=(17, 19, 25))
    d.text((48, 36), title, font=font(30), fill=WHITE)
    d.text((48, 82), tag, font=font(16, False), fill=DIM)
    return im, d

def box(d, x, y, w, title, rows, accent):
    h = 56 + 34*len(rows)
    d.rounded_rectangle([x, y, x+w, y+h], 12, fill=(20, 22, 30), outline=LINE, width=2)
    d.rounded_rectangle([x, y, x+w, y+8], 3, fill=accent)
    d.text((x+18, y+22), title, font=font(21), fill=WHITE)
    for i, r in enumerate(rows):
        d.text((x+18, y+60+i*34), r, font=font(17, False), fill=DIM)

def flow(paths, color):
    """paths: polylines; returns a function drawing moving packets at phase t."""
    def draw(im, t):
        d = ImageDraw.Draw(im)
        for j, pts in enumerate(paths):
            segs = [(a, b, math.dist(a, b)) for a, b in zip(pts, pts[1:])]
            total = sum(s[2] for s in segs)
            for k in range(3):
                pos = ((t + k/3 + j*.13) % 1) * total
                for a, b, l in segs:
                    if pos <= l:
                        u = pos/l; x, y = a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u
                        d.ellipse([x-7, y-7, x+7, y+7], fill=color)
                        break
                    pos -= l
    return draw

def save(slug, scenes, color):
    out = ROOT/"images/projects"/slug; out.mkdir(parents=True, exist_ok=True)
    (cover, paths), (a, _), (b, _) = scenes
    anim = flow(paths, color)
    cover.save(out/"cover.webp", quality=88); a.save(out/"1.webp", quality=88); b.save(out/"2.webp", quality=88)
    def frames():
        for n in range(96):
            im = cover.copy(); anim(im, n/96); yield im
    encode(out/"preview.mp4", (W, H), 24, frames(), 28)

def pipeline(title, tag, steps, accent):
    im, d = canvas(title, tag)
    w, gap = 220, 90; x = (W - len(steps)*w - (len(steps)-1)*gap)//2
    paths = [[(x+w, 400), (W-x-w, 400)]] if len(steps) else []
    d.line(paths[0], fill=LINE, width=3)
    for i, (name, rows) in enumerate(steps):
        box(d, x+i*(w+gap), 320, w, name, rows, accent)
    paths = [[(x+i*(w+gap)+w, 400), (x+(i+1)*(w+gap), 400)] for i in range(len(steps)-1)]
    return im, paths

def table(title, tag, header, rows, accent):
    im, d = canvas(title, tag)
    cw = (W-96)//len(header)
    d.rounded_rectangle([48, 140, W-48, 140+64*(len(rows)+1)], 12, fill=(20, 22, 30), outline=LINE, width=2)
    for i, h in enumerate(header): d.text((72+i*cw, 160), h, font=font(19), fill=accent)
    for r, row in enumerate(rows):
        y = 204 + r*64
        d.line([(48, y), (W-48, y)], fill=LINE)
        for i, c in enumerate(row): d.text((72+i*cw, y+20), c, font=font(17, False), fill=DIM)
    return im, []

def warehouse():
    acc = (255, 122, 72)
    im, d = canvas("Pharmacy Data Warehouse", "STAR SCHEMA  ·  SQL SERVER  ·  illustrative diagram")
    links = [[(330, 240), (500, 240), (500, 390)], [(950, 240), (780, 240), (780, 390)], [(640, 640), (640, 520)]]
    for p in links: d.line(p, fill=LINE, width=3)
    box(d, 90, 170, 250, "DimDate", ["DateKey (SK)", "Date", "Month · Year"], acc)
    box(d, 940, 170, 250, "DimPharmacy", ["PharmacyKey (SK)", "Pharmacy attributes"], acc)
    box(d, 505, 600, 270, "DimOrderStatus", ["StatusKey (SK)", "Status"], acc)
    box(d, 475, 330, 330, "FactOrderSales", ["DateKey", "PharmacyKey", "StatusKey", "Sales measures"], (255, 190, 90))
    tables = table("Model tables", "Role of each table in the star schema", ["TABLE", "TYPE", "KEY"],
        [["FactOrderSales", "Fact", "Foreign keys to dimensions"], ["DimDate", "Dimension", "Surrogate key"],
         ["DimPharmacy", "Dimension", "Surrogate key"], ["DimOrderStatus", "Dimension", "Surrogate key"]], acc)
    load = pipeline("Loading order", "Dimensions first, then the fact table",
        [("Source", ["Order data"]), ("Dimensions", ["Assign keys"]), ("Fact", ["Look up keys"]), ("Reporting", ["Analytics"])], acc)
    save("pharmacy-data-warehouse", [(im, links), tables, load], (255, 160, 90))

def etl():
    acc = (0, 210, 180)
    cover = pipeline("ETL Pipeline", "WORK IN PROGRESS", [("Extract", ["CSV files"]), ("Transform", ["Pandas"]), ("Validate", ["Quality checks"]), ("Load", ["SQL Server"])], acc)
    save("etl-pipeline", [cover, cover, cover], acc)

def bi():
    acc = (242, 200, 17)
    def dash(seed, title):
        r = random.Random(seed)
        im, d = canvas(title, "illustrative layout with placeholder data")
        for i in range(3):
            x = 48 + i*400
            d.rounded_rectangle([x, 128, x+384, 250], 12, fill=(20, 22, 30), outline=LINE, width=2)
            d.text((x+20, 148), ["Measure A", "Measure B", "Measure C"][i], font=font(17, False), fill=DIM)
            d.rounded_rectangle([x+20, 190, x+20+r.randint(150, 320), 224], 6, fill=acc)
        d.rounded_rectangle([48, 274, 824, 752], 12, fill=(20, 22, 30), outline=LINE, width=2)
        for i in range(12):
            h = r.randint(80, 410); x = 82 + i*60
            d.rounded_rectangle([x, 730-h, x+38, 730], 6, fill=acc if i % 3 else (255, 120, 50))
        d.rounded_rectangle([848, 274, 1232, 752], 12, fill=(20, 22, 30), outline=LINE, width=2)
        a = -90
        for share, c in ((.45, acc), (.3, (255, 107, 53)), (.25, (181, 23, 158))):
            d.arc([910, 383, 1170, 643], a, a+share*360-3, fill=c, width=44); a += share*360
        return im, [[(100, 700), (260, 520), (420, 600), (580, 390), (780, 340)]]
    save("power-bi-dashboards", [dash(3, "Analytics Overview"), dash(9, "Detail View"), dash(21, "Trend View")], WHITE)

def brain():
    acc = (76, 201, 240)
    im, d = canvas("Tumor Localization", "YOLOv8m  ·  mAP@50 96.6%  ·  illustrative artwork, not patient data")
    cx, cy = 640, 455
    d.ellipse([cx-230, cy-280, cx+230, cy+270], outline=(150, 160, 185), width=12)
    r = random.Random(5)
    for side in (-1, 1):
        for i in range(26):
            y = cy - 225 + i*17; span = 185*math.sqrt(max(0, 1-((y-cy)/245)**2))
            pts = [(cx + side*(12 + span*u/10), y + 9*math.sin(u*1.4+i)) for u in range(11)]
            d.line(pts, fill=(64, 72, 98), width=4)
    d.line([(cx, cy-240), (cx, cy+230)], fill=(130, 140, 170), width=4)
    d.ellipse([cx+55, cy-100, cx+135, cy-25], fill=(214, 220, 236))
    d.rectangle([cx+40, cy-115, cx+150, cy-10], outline=acc, width=5)
    d.rectangle([cx+40, cy-145, cx+150, cy-115], fill=acc); d.text((cx+50, cy-141), "tumor", font=font(18), fill=INK)
    paths = [[(120, cy), (cx-240, cy)], [(cx+240, cy), (1160, cy)]]
    for p in paths: d.line(p, fill=LINE, width=3)
    d.text((110, cy+20), "input scan", font=font(18, False), fill=DIM); d.text((1070, cy+20), "boxes", font=font(18, False), fill=DIM)
    p1 = pipeline("Image pipeline", "From scan to localization", [("Images", ["Input"]), ("Preprocess", ["Prepare"]), ("YOLOv8m", ["Detect"]), ("Output", ["Bounding box"])], acc)
    p2 = table("Project summary", "From the CV", ["ITEM", "VALUE"], [["Model", "YOLOv8m"], ["Task", "Brain tumor localization"], ["Framework", "PyTorch"], ["mAP@50", "96.6%"]], acc)
    save("brain-tumor-detection", [(im, paths), p1, p2], acc)

if __name__ == "__main__":
    street(); city(); warehouse(); etl(); bi(); brain()
