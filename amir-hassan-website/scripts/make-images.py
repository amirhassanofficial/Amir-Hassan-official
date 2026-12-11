"""Raster image generation for the site (called by build.mjs).

usage: python make-images.py <og-manifest.json> <dist-dir> <portrait-dir>

- Portrait: uses <portrait-dir>/portrait-source.(jpg|jpeg|png|webp) if present,
  otherwise renders a branded monogram placeholder. Outputs responsive WebP.
- Open Graph cards (1200x630 JPG) for every page and article.
- PNG favicons / app icons.
"""
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

BG = (8, 13, 26)
BG2 = (17, 24, 39)
CYAN = (0, 212, 255)
GOLD = (214, 168, 75)
WHITE = (255, 255, 255)
MUTED = (170, 180, 195)

FONT_DIRS = [r"C:\Windows\Fonts", "/usr/share/fonts/truetype/dejavu", "/Library/Fonts", "/System/Library/Fonts/Supplemental"]
FONTS = {
    "bold": ["segoeuib.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf", "Arial Bold.ttf"],
    "semi": ["seguisb.ttf", "segoeui.ttf", "arial.ttf", "DejaVuSans.ttf", "Arial.ttf"],
    "serif_i": ["georgiai.ttf", "timesi.ttf", "DejaVuSerif-Italic.ttf", "Georgia Italic.ttf"],
}


def font(kind, size):
    for d in FONT_DIRS:
        for name in FONTS[kind]:
            p = os.path.join(d, name)
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def glow(size, center, radius, color, alpha=110):
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x, y = center
    d.ellipse((x - radius, y - radius, x + radius, y + radius), fill=color + (alpha,))
    return layer.filter(ImageFilter.GaussianBlur(radius * 0.55))


RIDGE = [(0, 220), (80, 190), (140, 205), (210, 150), (260, 175), (330, 110), (380, 140), (430, 95), (470, 120),
         (540, 60), (600, 115), (660, 90), (720, 130), (790, 70), (850, 105), (910, 40), (960, 95), (1030, 80),
         (1090, 125), (1150, 85), (1210, 120), (1280, 100), (1350, 140), (1440, 120)]


def draw_ridge(img, top, height, width):
    sx, sy = width / 1440, height / 220
    pts = [(x * sx, top + y * sy) for x, y in RIDGE]
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.polygon(pts + [(width, img.size[1]), (0, img.size[1])], fill=(14, 22, 40, 255))
    n = len(pts) - 1
    for i in range(n):
        t = i / n
        c = tuple(int(CYAN[k] * (1 - t) + GOLD[k] * t) for k in range(3))
        a = int(220 * min(1, t * 3, (1 - t) * 3))
        d.line([pts[i], pts[i + 1]], fill=c + (a,), width=max(2, int(width / 600)))
    img.alpha_composite(layer)


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=fnt) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def monogram(img, box, stroke_w):
    """Draws the AH mark inside box=(x, y, size)."""
    x, y, s = box
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((x, y, x + s, y + s), radius=s * 0.28, outline=CYAN + (255,), width=stroke_w)
    k = s / 40
    w = max(2, int(2.2 * k))
    d.line([(x + 10 * k, y + 28 * k), (x + 17 * k, y + 12 * k), (x + 24 * k, y + 28 * k)], fill=WHITE, width=w, joint="curve")
    d.line([(x + 12.6 * k, y + 22.4 * k), (x + 21.4 * k, y + 22.4 * k)], fill=WHITE, width=w)
    d.line([(x + 25 * k, y + 12 * k), (x + 25 * k, y + 28 * k)], fill=GOLD, width=w)
    d.line([(x + 31 * k, y + 12 * k), (x + 31 * k, y + 28 * k)], fill=GOLD, width=w)
    d.line([(x + 25 * k, y + 20 * k), (x + 31 * k, y + 20 * k)], fill=GOLD, width=w)


# ─── Portrait ───
def portrait(portrait_dir, out_dir):
    src = None
    for ext in ("jpg", "jpeg", "png", "webp"):
        p = os.path.join(portrait_dir, f"portrait-source.{ext}")
        if os.path.exists(p):
            src = p
            break
    W, H = 1200, 1500
    if src:
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        im = ImageOps.fit(im, (W, H), method=Image.LANCZOS, centering=(0.5, 0.3))
    else:
        im = Image.new("RGBA", (W, H), BG2 + (255,))
        grad = Image.linear_gradient("L").resize((W, H))
        im = Image.composite(Image.new("RGBA", (W, H), BG + (255,)), im, grad)
        im.alpha_composite(glow((W, H), (W * 0.7, H * 0.25), 520, CYAN, 70))
        im.alpha_composite(glow((W, H), (W * 0.2, H * 0.85), 420, GOLD, 40))
        d = ImageDraw.Draw(im)
        f = font("serif_i", 560)
        text = "AH"
        tw = d.textlength(text, font=f)
        d.text(((W - tw) / 2, H * 0.22), text, font=f, fill=(0, 0, 0, 0), stroke_width=3, stroke_fill=GOLD + (230,))
        fs = font("bold", 46)
        label = "AMIR HASSAN"
        spaced = " ".join(label)
        lw = d.textlength(spaced, font=fs)
        d.text(((W - lw) / 2, H * 0.66), spaced, font=fs, fill=WHITE + (235,))
        fs2 = font("semi", 32)
        sub = "Founder · CEO · Gilgit-Baltistan"
        sw = d.textlength(sub, font=fs2)
        d.text(((W - sw) / 2, H * 0.66 + 76), sub, font=fs2, fill=MUTED + (255,))
        draw_ridge(im, H * 0.80, H * 0.16, W)
        im = im.convert("RGB")
    os.makedirs(os.path.join(out_dir, "images"), exist_ok=True)
    for w in (480, 800, 1200):
        im.resize((w, int(w * H / W)), Image.LANCZOS).save(
            os.path.join(out_dir, "images", f"amir-hassan-pakistani-entrepreneur-{w}.webp"), "WEBP", quality=82, method=6)
    return bool(src)


# ─── Open Graph cards ───
def og_card(card, out_path):
    W, H = 1200, 630
    im = Image.new("RGBA", (W, H), BG + (255,))
    d = ImageDraw.Draw(im)
    for x in range(0, W, 60):
        d.line([(x, 0), (x, H)], fill=(255, 255, 255, 9))
    for y in range(0, H, 60):
        d.line([(0, y), (W, y)], fill=(255, 255, 255, 9))
    im.alpha_composite(glow((W, H), (W * 0.85, H * 0.2), 330, CYAN, 80))
    im.alpha_composite(glow((W, H), (W * 0.05, H * 1.0), 260, GOLD, 45))
    draw_ridge(im, H * 0.80, H * 0.14, W)
    d = ImageDraw.Draw(im)
    monogram(im, (72, 64, 64), 3)
    d.text((156, 72), "AMIR HASSAN", font=font("bold", 26), fill=WHITE)
    d.text((156, 104), "Pakistani Entrepreneur · Gilgit-Baltistan", font=font("semi", 20), fill=MUTED)
    d.text((72, 192), card["kicker"].upper(), font=font("bold", 22), fill=GOLD)
    d.line([(72, 230), (132, 230)], fill=GOLD, width=3)
    size = 62
    while True:
        f = font("bold", size)
        lines = wrap(d, card["title"], f, W - 160)
        if len(lines) <= 3 or size <= 40:
            break
        size -= 4
    y = 256
    for line in lines[:3]:
        d.text((72, y), line, font=f, fill=WHITE)
        y += int(size * 1.18)
    im.convert("RGB").save(out_path, "JPEG", quality=86, optimize=True, progressive=True)


# ─── Icons ───
def icons(out_dir):
    base = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    d = ImageDraw.Draw(base)
    d.rounded_rectangle((0, 0, 511, 511), radius=140, fill=BG + (255,))
    monogram(base, (56, 56, 400), 14)
    for name, s in (("icon-512.png", 512), ("icon-192.png", 192), ("apple-touch-icon.png", 180), ("favicon-32.png", 32)):
        img = base.resize((s, s), Image.LANCZOS)
        if name == "apple-touch-icon.png":  # iOS needs an opaque square
            bg = Image.new("RGBA", (s, s), BG + (255,))
            bg.alpha_composite(img)
            img = bg
        img.save(os.path.join(out_dir, name))


def main():
    manifest, out_dir, portrait_dir = sys.argv[1:4]
    real = portrait(portrait_dir, out_dir)
    og_dir = os.path.join(out_dir, "images", "og")
    os.makedirs(og_dir, exist_ok=True)
    with open(manifest, encoding="utf-8") as fh:
        cards = json.load(fh)
    for c in cards:
        og_card(c, os.path.join(og_dir, f"{c['file']}.jpg"))
    icons(out_dir)
    print(f"✓ Images: portrait ({'photo' if real else 'monogram placeholder'}), {len(cards)} OG cards, icons")


if __name__ == "__main__":
    main()
