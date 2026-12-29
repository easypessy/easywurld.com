#!/usr/bin/env python3
"""Easywurld — 'free website build' flyer.

Built in code, not by an image model, so every character on the sheet is the
character we meant: the phone number, the ₦0, the terms. Brand tokens come from
easywurld-brand-kit.md §2/§3, fonts from tools/render/fonts. Lora and Inter have
no naira glyph, so ₦ is drawn from Naira-Regular/Bold inside the same line.

Outputs (docs/flyers/):
  free-build-paper.png      1080x1350   feed post
  free-build-green.png      1080x1350   feed post, inverse
  free-build-a4.pdf         A4 print
  free-build-green-a4.pdf   A4 print, inverse

Run: python3 tools/flyer/make_flyer.py
"""

import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "..", "render", "fonts")
OUT = os.path.join(HERE, "..", "..", "docs", "flyers")

PAPER = (251, 249, 244)
CREAM = (251, 231, 197)
INK = (20, 23, 15)
GREEN = (20, 77, 60)
GREEN_DEEP = (10, 73, 55)
RUST = (158, 78, 44)
LINE = (219, 211, 196)

W, H = 1080, 1350
M = 76

COPY = {
    "label": "EASYWURLD  ·  LAGOS  ·  NIGERIA",
    "eyebrow": "JANUARY 2027  ·  FOR LAGOS BUSINESSES",
    "h1": ["Free website", "build."],
    "sub": (
        "You buy the domain and the hosting for one year. We design, write and "
        "build the site. Build fee: ₦0."
    ),
    "box_label": "WHAT YOU GET",
    "items": [
        "A five-page site, written for phones first",
        "The words written by us, not by you",
        "Your Google Business Profile set up properly",
        "A WhatsApp button and an enquiry form that works",
        "Pages that load on a slow mobile connection",
        "Handover: domain, hosting and logins in your name",
    ],
    "band": ["YOU PAY: DOMAIN + HOSTING", "FOR 12 MONTHS, IN YOUR OWN NAME."],
    "phone": "0905 069 0837",
    "cta": "WhatsApp the word BUILD  ·  easywurld.com.ng/free-review",
    "note": "Ten free builds in January 2027. The number, not a countdown.",
    "small": (
        "Lagos businesses only  ·  one site each  ·  you supply copy, photos and a "
        "working number  ·  nothing else is charged  ·  the renewal in year two is "
        "yours  ·  concept samples only, no result claimed"
    ),
}


def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def mixed(draw, xy, text, f_main, f_naira, fill):
    """Draw a line, swapping ₦ to a font that actually has the glyph."""
    x, y = xy
    for i, seg in enumerate(text.split("₦")):
        if i:
            d_n = f_naira.getbbox("₦")
            draw.text((x, y - 1), "₦", font=f_naira, fill=fill)
            x += draw.textlength("₦", font=f_naira) + 1
        if seg:
            draw.text((x, y), seg, font=f_main, fill=fill)
            x += draw.textlength(seg, font=f_main)
    return x


def draw_sheet(theme):
    dark = theme == "green"
    bg = GREEN_DEEP if dark else PAPER
    fg = CREAM if dark else INK
    muted = (206, 190, 162) if dark else (94, 94, 84)
    accent = CREAM if dark else RUST
    rule = (44, 110, 90) if dark else LINE
    tick = (120, 196, 156) if dark else GREEN

    img = Image.new("RGB", (W, H), bg)
    d = ImageDraw.Draw(img)

    # ---- masthead -----------------------------------------------------
    d.text((M, 56), COPY["label"], font=font("Inter-SemiBold.ttf", 21), fill=muted)
    d.line([M, 96, W - M, 96], fill=rule, width=2)

    d.text((M, 136), COPY["eyebrow"], font=font("Inter-SemiBold.ttf", 23), fill=accent)

    f_h1 = font("Lora-Bold.ttf", 96)
    y = 176
    for line in COPY["h1"]:
        d.text((M, y), line, font=f_h1, fill=fg)
        y += 106

    d.line([M, y + 4, M + 120, y + 11], fill=RUST, width=7)

    f_sub = font("Inter-Regular.ttf", 29)
    f_sub_n = font("Naira-Regular.ttf", 31)
    y += 42
    for line in wrap(d, COPY["sub"], f_sub, W - 2 * M - 10):
        mixed(d, (M, y), line, f_sub, f_sub_n, fg)
        y += 38

    # ---- what you get -------------------------------------------------
    y += 28
    pad = 26
    f_item = font("Inter-Regular.ttf", 26)
    inner_x = M + pad
    inner_w = W - 2 * M - 2 * pad - 46
    item_lines = [wrap(d, it, f_item, inner_w) for it in COPY["items"]]
    box_h = pad + 40 + sum(34 * len(ls) + 10 for ls in item_lines) + pad - 8
    d.rectangle([M, y, W - M, y + box_h], outline=fg, width=3)

    ty = y + pad
    d.text((inner_x, ty), COPY["box_label"], font=font("Inter-SemiBold.ttf", 21), fill=accent)
    ty += 40

    for lines in item_lines:
        d.line([inner_x + 2, ty + 13, inner_x + 13, ty + 24], fill=tick, width=4)
        d.line([inner_x + 13, ty + 24, inner_x + 30, ty + 1], fill=tick, width=4)
        for i, line in enumerate(lines):
            d.text((inner_x + 46, ty - 5 + i * 34), line, font=f_item, fill=fg)
        ty += 34 * len(lines) + 10

    # ---- price band ---------------------------------------------------
    y = y + box_h + 30
    band_h = 96
    d.rectangle([M, y, W - M, y + band_h], fill=RUST if dark else GREEN)
    by = y + 22
    f_band = font("Inter-SemiBold.ttf", 27)
    for line in COPY["band"]:
        d.text((M + 34, by), line, font=f_band, fill=CREAM)
        by += 38

    # ---- footer -------------------------------------------------------
    y = y + band_h + 24
    d.text((M, y), COPY["note"], font=font("Inter-Regular.ttf", 23), fill=muted)

    ph_y = H - 262
    d.text((M, ph_y), COPY["phone"], font=font("Lora-Bold.ttf", 62), fill=fg)
    d.text((M, ph_y + 86), COPY["cta"], font=font("Inter-SemiBold.ttf", 25), fill=accent)

    f_small = font("Inter-Regular.ttf", 18)
    sy = H - 128
    for line in wrap(d, COPY["small"], f_small, W - 2 * M):
        d.text((M, sy), line, font=f_small, fill=muted)
        sy += 25

    d.line([M, H - 52, W - M, H - 52], fill=rule, width=2)
    d.text((M, H - 38), "SIMPLIFY.  OPTIMIZE.  GROW.", font=font("Inter-SemiBold.ttf", 18), fill=muted)

    # layout guard: the note must not collide with the phone line
    if y + 30 > ph_y:
        raise SystemExit(f"layout overflow in '{theme}': note {y} vs phone {ph_y}")
    return img


def main():
    os.makedirs(OUT, exist_ok=True)
    paper, green = draw_sheet("paper"), draw_sheet("green")
    paper.save(os.path.join(OUT, "free-build-paper.png"))
    green.save(os.path.join(OUT, "free-build-green.png"))

    for name, img in (("free-build-a4.pdf", paper), ("free-build-green-a4.pdf", green)):
        a4 = Image.new("RGB", (1654, 2339), PAPER)
        scaled = img.resize((1600, int(H * 1600 / W)), Image.LANCZOS)
        a4.paste(scaled, (27, (2339 - scaled.height) // 2))
        a4.save(os.path.join(OUT, name), "PDF", resolution=200.0)

    for f in sorted(os.listdir(OUT)):
        p = os.path.join(OUT, f)
        print(f"{f}  {os.path.getsize(p) / 1024:.0f} KB")


if __name__ == "__main__":
    main()
