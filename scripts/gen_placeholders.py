#!/usr/bin/env python3
"""Generate espresso-toned placeholder images for the DJ EDN site."""
import math
import os
from PIL import Image, ImageDraw, ImageFont

# Palette (RGB)
NIGHT = (20, 16, 14)
ESPRESSO = (58, 37, 25)
AMBER = (232, 163, 61)
BRICK = (196, 80, 46)
SAND = (240, 229, 208)

OUT = os.path.join(os.path.dirname(__file__), "..", "public")
os.makedirs(OUT, exist_ok=True)


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def load_font(size):
    candidates = [
        "/System/Library/Fonts/Supplemental/Futura.ttc",
        "/System/Library/Fonts/HelveticaNeue.ttc",
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/SFNS.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                continue
    return ImageFont.load_default()


def diagonal_gradient(w, h, c1, c2):
    """Diagonal gradient from c1 (top-left) to c2 (bottom-right)."""
    base = Image.new("RGB", (w, h), c1)
    px = base.load()
    maxd = w + h
    for y in range(h):
        for x in range(0, w, 2):  # step 2 for speed, then we won't notice
            t = (x + y) / maxd
            col = lerp(c1, c2, t)
            px[x, y] = col
            if x + 1 < w:
                px[x + 1, y] = col
    return base


def add_vignette(img):
    w, h = img.size
    vign = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(vign)
    cx, cy = w / 2, h / 2
    maxr = math.hypot(cx, cy)
    # radial darkening towards edges
    step = 4
    for y in range(0, h, step):
        for x in range(0, w, step):
            r = math.hypot(x - cx, y - cy) / maxr
            val = int(140 * (r ** 2))
            d.rectangle([x, y, x + step, y + step], fill=val)
    dark = Image.new("RGB", (w, h), NIGHT)
    return Image.composite(dark, img, vign)


def waveform(draw, w, h, color, amp_ratio=0.06, y_ratio=0.5, alpha=90):
    midy = int(h * y_ratio)
    amp = int(h * amp_ratio)
    pts = []
    for x in range(0, w + 1, 4):
        phase = x / w * math.pi * 8
        y = midy + int(math.sin(phase) * amp * (0.5 + 0.5 * math.sin(x / w * math.pi)))
        pts.append((x, y))
    line_img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ld = ImageDraw.Draw(line_img)
    ld.line(pts, fill=color + (alpha,), width=max(2, h // 360))
    return line_img


def make(name, w, h, c1, c2, label, label_size_ratio=0.16, accent=AMBER,
         show_wave=True, label_alpha=42):
    img = diagonal_gradient(w, h, c1, c2)
    img = add_vignette(img)
    if show_wave:
        wave = waveform(None, w, h, accent, alpha=70)
        img = Image.alpha_composite(img.convert("RGBA"), wave).convert("RGB")
    # label
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    fsize = int(min(w, h) * label_size_ratio)
    font = load_font(fsize)
    bbox = od.textbbox((0, 0), label, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = (w - tw) / 2 - bbox[0]
    ty = (h - th) / 2 - bbox[1]
    od.text((tx, ty), label, font=font, fill=SAND + (label_alpha,))
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    path = os.path.join(OUT, name)
    img.save(path, "JPEG", quality=82, optimize=True)
    print("wrote", os.path.relpath(path))


def main():
    # Hero — wide cinematic
    make("hero.jpg", 1920, 1080, NIGHT, ESPRESSO, "EDN", label_size_ratio=0.34,
         label_alpha=34)
    # About — portrait
    make("about.jpg", 1000, 1250, ESPRESSO, NIGHT, "EDN", label_size_ratio=0.30,
         label_alpha=40)
    # Open Graph
    make("og.jpg", 1200, 630, NIGHT, ESPRESSO, "EDN — HOUSE DJ",
         label_size_ratio=0.10, label_alpha=70, accent=AMBER)
    # Gallery — alternate accents and gradient directions
    combos = [
        (NIGHT, ESPRESSO, AMBER),
        (ESPRESSO, NIGHT, BRICK),
        (NIGHT, (44, 28, 20), AMBER),
        (ESPRESSO, NIGHT, AMBER),
        ((44, 28, 20), NIGHT, BRICK),
        (NIGHT, ESPRESSO, AMBER),
        (ESPRESSO, (30, 20, 15), AMBER),
        (NIGHT, (50, 32, 22), BRICK),
        ((40, 26, 18), NIGHT, AMBER),
    ]
    for i, (a, b, acc) in enumerate(combos, start=1):
        make(f"gallery-{i}.jpg", 900, 900, a, b, "EDN", label_size_ratio=0.22,
             label_alpha=26, accent=acc)


if __name__ == "__main__":
    main()
