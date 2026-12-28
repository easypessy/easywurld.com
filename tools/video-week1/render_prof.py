#!/usr/bin/env python3
"""Professor-style renderer (copies the AhaTok pro.glitch grammar studied from
Dropbox): dotted cream paper background, anchor host bust bottom-left with
occasional pose swaps, numbered progress strip on top, big captions with rust
keywords in the upper zone, hand-drawn sketch elements that BUILD piece by
piece mid-beat (timed fades), screenshot-style inserts. Easywurld founder is
the host. Same VO timing/music/close chain as render_2d.py.

Usage:
    .venv-video/bin/python tools/video-week1/render_prof.py \
        --voice-dir tmp/voice --out tmp/prof-proof --only S01
"""
import argparse
import json
import random
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from render import (  # noqa: E402
    FFMPEG, W, H, CREAM, PAPER, INK, GREEN, GREEN_DEEP, RUST, LINE,
    font, wrap, cover_crop, duration_of, make_music, srt_time,
)
from PIL import Image, ImageDraw  # noqa: E402

IMAGES_DIR = HERE / "images"
HOST_DIR = IMAGES_DIR / "sprites-host"
DOT = (233, 227, 212)
DIM = (150, 155, 140)
WHITE = (253, 252, 247)

# ---------------------------------------------------------------- host sprites
def key_cream(im):
    """Key a solid-cream-background portrait to transparency (border median)."""
    import numpy as np
    a = np.asarray(im.convert("RGB")).astype(np.int16)
    h, w = a.shape[:2]
    border = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]).reshape(-1, 3)
    bg = np.median(border, axis=0)
    dist = np.abs(a - bg).sum(axis=2)
    alpha = np.clip((dist - 16) / (42 - 16), 0, 1) * 255
    out = im.convert("RGBA").copy()
    out.putalpha(Image.fromarray(alpha.astype("uint8")))
    bbox = out.getbbox()
    return out.crop(bbox) if bbox else out


def host_sprite(name, height=680):
    HOST_DIR.mkdir(exist_ok=True)
    p = HOST_DIR / f"{name}.png"
    if not p.exists():
        im = Image.open(IMAGES_DIR / f"host-{name}.jpg")
        sp = key_cream(im)
        sp = sp.resize((height * sp.width // sp.height, height), Image.LANCZOS)
        sp.save(p)
    return Image.open(p).convert("RGBA")


HOST_POSE = {0: "present", 1: "neutral", 2: "point", 3: "present",
             4: "point", 5: "present", 6: "neutral"}

# ---------------------------------------------------------------- background
def paper_bg():
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    step = 38
    for yy in range(step // 2, H, step):
        for xx in range(step // 2, W, step):
            d.ellipse([xx - 2, yy - 2, xx + 2, yy + 2], fill=DOT)
    return img


STRIP_LABELS = {
    "S01": ["MONEY", "BACKUP", "A NEED", "LOOKING", "CUSTOMERS", "START", "NEXT"],
    "S02": ["THE NEED", "IN + OUT", "SAME PROBLEM", "JUST TRUE", "EASYWURLD"],
    "S03": ["START", "THE WORK", "DAY ONE", "THEN THIS", "NOT POSTING", "WHEREVER"],
    "S04": ["LEARNING", "IN PROGRESS", "TOOLKIT", "FIND OUT", "NO PRETEND", "VERIFY"],
    "S05": ["NO PROMISES", "NO FIGURES", "THE WORK", "THE GUARANTEE", "LOSE THE JOB"],
    "S06": ["THE STANDARD", "YOUR NAME", "WRITTEN", "TESTED", "HANDED OVER", "WITHOUT US", "YOU'RE FINE"],
    "S07": ["NOT JUST SOCIAL", "THE ROOM", "BIGGER", "SOMEWHERE TO GO", "HONEST START", "AMBITIOUS"],
}
RUST_WORDS = {
    ("S01", 0): {"money"}, ("S01", 1): {"backup", "salary", "laptop"},
    ("S01", 2): {"vision", "need"}, ("S01", 3): {"pay", "for"}, ("S01", 4): {"customers", "sales"},
    ("S01", 5): {"business", "entered", "start"}, ("S01", 6): {"bigger", "next", "part"},
    ("S02", 0): {"things"}, ("S02", 1): {"customers", "properly"}, ("S02", 2): {"same", "problem"},
    ("S02", 3): {"true"}, ("S02", 4): {"sits"},
    ("S03", 0): {"management"}, ("S03", 1): {"work"}, ("S03", 2): {"pay"},
    ("S03", 3): {"content"}, ("S03", 4): {"agency"}, ("S03", 5): {"support"},
    ("S04", 0): {"learning"}, ("S04", 1): {"case"}, ("S04", 2): {"guessing"},
    ("S04", 3): {"found"}, ("S04", 4): {"burned"}, ("S04", 5): {"verify"},
    ("S05", 0): {"google"}, ("S05", 1): {"millions"}, ("S05", 2): {"quality"},
    ("S05", 3): {"millions", "guarantee"}, ("S05", 4): {"job", "lie"},
    ("S06", 0): {"standard"}, ("S06", 1): {"name"}, ("S06", 2): {"scope"},
    ("S06", 3): {"works"}, ("S06", 4): {"handed"}, ("S06", 5): {"us"}, ("S06", 6): {"fine"},
    ("S07", 0): {"agency"}, ("S07", 1): {"room"}, ("S07", 2): {"bigger"},
    ("S07", 3): {"resources"}, ("S07", 4): {"start"}, ("S07", 5): {"going"},
}


def rust_set(story_id, idx):
    return RUST_WORDS.get((story_id, idx), set())


def draw_strip(d, story, idx):
    labels = STRIP_LABELS.get(story["id"]) or [str(i + 1) for i in range(len(story["beats"]))]
    n = len(labels)
    x0, x1, y0, y1 = 48, W - 48, 40, 112
    d.rounded_rectangle([x0, y0, x1, y1], radius=20, fill=INK)
    gap = 8
    seg_w = (x1 - x0 - gap * (n + 1)) / n
    fnt = font("Inter-SemiBold.ttf", 20)
    for i, lab in enumerate(labels):
        sx = x0 + gap + i * (seg_w + gap)
        if i < idx:
            fill, tc = GREEN, CREAM
        elif i == idx:
            fill, tc = RUST, (255, 255, 255)
        else:
            fill, tc = None, DIM
        if fill:
            d.rounded_rectangle([sx, y0 + 8, sx + seg_w, y1 - 8], radius=12, fill=fill)
        tw = d.textlength(lab, font=fnt)
        d.text((sx + (seg_w - tw) / 2, y0 + 26), lab, font=fnt, fill=tc)
    # small brand wordmark under the strip, right aligned
    bf = font("Inter-SemiBold.ttf", 26)
    bw = d.textlength("EASYWURLD", font=bf)
    d.text((W - 48 - bw, 126), "EASYWURLD", font=bf, fill=GREEN)


# ---------------------------------------------------------------- text helpers
def core(word):
    return word.lower().strip(".,!?—-—\"'")


def draw_rich_text(d, text, x, y, fnt, max_w, rust_set, base=INK, line_gap=1.18):
    """Word-wrap with per-word rust highlighting. Returns end y."""
    space_w = d.textlength(" ", font=fnt)
    lines, cur, cur_w = [], [], 0
    for word in text.split():
        ww = d.textlength(word, font=fnt)
        if cur and cur_w + space_w + ww > max_w:
            lines.append(cur); cur, cur_w = [], 0
        cur.append(word); cur_w += ww + (space_w if len(cur) > 1 else 0)
    if cur:
        lines.append(cur)
    line_h = int(fnt.size * line_gap)
    for line in lines:
        cx = x
        for word in line:
            col = RUST if core(word) in rust_set else base
            d.text((cx, y), word, font=fnt, fill=col)
            cx += d.textlength(word, font=fnt) + space_w
        y += line_h
    return y


# ---------------------------------------------------------------- elements
def _trim(im, pad=10):
    bbox = im.getbbox()
    if not bbox:
        return im
    x0 = max(0, bbox[0] - pad); y0 = max(0, bbox[1] - pad)
    x1 = min(im.width, bbox[2] + pad); y1 = min(im.height, bbox[3] + pad)
    return im.crop((x0, y0, x1, y1))


def pill_el(segments, size=40):
    """Black pill with white text; segments = [(text, rust?), ...]."""
    fnt = font("Inter-SemiBold.ttf", size)
    tmp = ImageDraw.Draw(Image.new("RGB", (10, 10)))
    tw = sum(tmp.textlength(t, font=fnt) for t, _ in segments)
    tw += tmp.textlength(" ", font=fnt) * max(0, len(segments) - 1)
    w, h = int(tw + 72), size + 44
    im = Image.new("RGBA", (w + 24, h + 24), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([12, 12, 12 + w, 12 + h], radius=h // 2, fill=INK + (255,))
    cx = 12 + 36
    for t, rust in segments:
        d.text((cx, 12 + (h - size) // 2 - 4), t, font=fnt,
               fill=RUST + (255,) if rust else CREAM + (255,))
        cx += tmp.textlength(t, font=fnt) + tmp.textlength(" ", font=fnt)
    return _trim(im)


def sketch_box(w, h, dashed=False, seed=7):
    rng = random.Random(seed)
    im = Image.new("RGBA", (w + 24, h + 24), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    x0, y0, x1, y1 = 12, 12, 12 + w, 12 + h
    d.rounded_rectangle([x0, y0, x1, y1], radius=14, fill=WHITE + (255,))
    col = RUST if dashed else INK
    for k in range(2):
        jx, jy = rng.randint(-2, 2), rng.randint(-2, 2)
        box = [x0 + jx, y0 + jy, x1 + jx, y1 + jy]
        if dashed:
            # dashed perimeter
            pts = []
            for xx in range(box[0], box[2], 26): pts.append((xx, box[1])); pts.append((xx, box[3]))
            for yy in range(box[1], box[3], 26): pts.append((box[0], yy)); pts.append((box[2], yy))
            for (px, py) in pts:
                d.line([px, py, px + 14, py + (0 if py in (box[1], box[3]) else 0) + (14 if px in (box[0], box[2]) else 0)], fill=col + (255,), width=4)
        else:
            d.rounded_rectangle(box, radius=14, outline=col + (255,), width=3)
    return im, (12, 12)


def box_with_text(w, h, lines, dashed=False, seed=7, text_size=44, align="center"):
    """Sketch box with centered text lines [(text, rust?)...] or plain strings."""
    im, (ox, oy) = sketch_box(w, h, dashed, seed)
    d = ImageDraw.Draw(im)
    fnt = font("Lora-SemiBold.ttf", text_size)
    line_h = int(text_size * 1.3)
    total = line_h * len(lines)
    y = oy + (h - total) // 2
    for ln in lines:
        if isinstance(ln, str):
            segs = [(ln, False)]
        else:
            segs = ln
        tw = sum(d.textlength(t, font=fnt) for t, _ in segs) + d.textlength(" ", font=fnt) * (len(segs) - 1)
        cx = ox + (w - tw) // 2 if align == "center" else ox + 36
        for t, rust in segs:
            d.text((cx, y), t, font=fnt, fill=RUST if rust else INK)
            cx += d.textlength(t, font=fnt) + d.textlength(" ", font=fnt)
        y += line_h
    return _trim(im)


def check_el(size=110):
    im = Image.new("RGBA", (size + 24, size + 24), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pts = [(14, size * 0.58), (size * 0.42, size * 0.82), (size + 8, size * 0.16)]
    for off in (0, 3):
        d.line([(x + off, y + off) for x, y in pts], fill=GREEN + (255,), width=13, joint="curve")
    return _trim(im)


def arrow_down_el(w=60, h=84):
    im = Image.new("RGBA", (w + 20, h + 20), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    cx = (w + 20) // 2
    d.line([cx, 8, cx, h - 6], fill=INK + (255,), width=6)
    d.polygon([(cx - 20, h - 24), (cx + 20, h - 24), (cx, h + 6)], fill=INK + (255,))
    return _trim(im)


def elements_s02(idx):
    cx = W // 2
    if idx == 0:
        return [(pill_el([("customers in", False), (" · money out", True)]), 90, 640, 0.55)]
    if idx == 1:
        b1 = box_with_text(600, 130, [[("customers ", False), ("in", True)]], seed=61)
        b2 = box_with_text(600, 130, [[("money out ", False), ("properly", True)]], seed=62)
        return [(b1, cx - b1.width // 2, 800, 0.15), (b2, cx - b2.width // 2, 990, 0.55)]
    if idx == 2:
        return [(pill_el([("a shop in Ikeja", False)]), 90, 800, 0.18),
                (pill_el([("a company in Victoria Island", False)]), 90, 975, 0.45),
                (box_with_text(680, 140, [[("same problem", True), (", different budget", False)]], dashed=True, seed=63),
                 cx - 340, 1140, 0.70)]
    if idx == 3:
        return [(pill_el([("not clever — just ", False), ("true", True)]), 90, 840, 0.30),
                (box_with_text(640, 150, ["most sellers forget it"], seed=64), cx - 320, 1040, 0.60)]
    if idx == 4:
        return [(box_with_text(680, 170, [[("EASYWURLD ", True), ("sits here", False)]], seed=65), cx - 340, 820, 0.30),
                (pill_el([("marketing + sales", False)]), cx - 260, 1060, 0.65)]
    return []


def elements_s03(idx):
    cx = W // 2
    if idx == 1:
        return [(pill_el([("posting", False)]), 90, 740, 0.12),
                (pill_el([("captions", False)]), 90, 920, 0.40),
                (pill_el([("answering DMs", False)]), 90, 1100, 0.68)]
    if idx == 2:
        b = box_with_text(760, 180, [[("what a business ", False), ("pays for", True)],
                                     [("on day one", False)]], seed=71)
        return [(b, cx - b.width // 2, 800, 0.30)]
    if idx == 3:
        els, bcx = [], cx + 110
        for i, (txt, dashed) in enumerate([("the website", False), ("the content", False), ("the thing behind the content", True)]):
            b = box_with_text(620, 140, [txt], dashed=dashed, seed=72 + i)
            els.append((b, bcx - b.width // 2, 680 + i * 240, 0.12 + i * 0.30))
            if i < 2:
                a = arrow_down_el(h=64)
                els.append((a, bcx - a.width // 2, 830 + i * 240, 0.28 + i * 0.30))
        return els
    if idx == 4:
        return [(pill_el([("not just a ", False), ("posting agency", True)]), 90, 840, 0.35)]
    if idx == 5:
        b = box_with_text(780, 170, [[("wherever the business ", False), ("needs support", True)]], dashed=True, seed=76)
        return [(b, cx - b.width // 2, 820, 0.40)]
    return []


def elements_s04(idx):
    cx = W // 2
    if idx == 1:
        return [(box_with_text(640, 150, [[("founder in ", False), ("progress", True)]], seed=81), cx - 320, 800, 0.20),
                (box_with_text(640, 150, ["not a case study"], dashed=True, seed=82), cx - 320, 990, 0.55)]
    if idx == 2:
        return [(pill_el([("research", False)]), 90, 720, 0.10),
                (pill_el([("AI tools", False)]), 90, 880, 0.32),
                (pill_el([("experimentation", False)]), 90, 1040, 0.54),
                (pill_el([("checking, not guessing", False)]), 500, 1200, 0.76)]
    if idx == 3:
        return [(box_with_text(720, 170, [[("I find out. ", False), ("Then I tell you.", True)]], seed=83), cx - 360, 820, 0.30),
                (pill_el([("what I found", False)]), cx - 200, 1060, 0.65)]
    if idx == 4:
        return [(pill_el([("pretending to know", False), (" burns clients", True)]), 90, 840, 0.35)]
    if idx == 5:
        return [(pill_el([("let me ", False), ("verify that", True)], size=52), 90, 860, 0.30)]
    return []


def elements_s05(idx):
    cx = W // 2
    if idx == 1:
        return [(pill_el([("traffic figures", False)]), 90, 740, 0.12),
                (pill_el([("sales numbers", False)]), 90, 920, 0.40),
                (pill_el([("millions", True)]), 90, 1100, 0.68)]
    if idx == 2:
        b = box_with_text(680, 160, [[("the work I hand you", True)]], seed=91)
        return [(b, cx - b.width // 2, 800, 0.25),
                (check_el(130), cx + 230, 700, 0.55),
                (pill_el([("quality I stand behind", False)]), cx - 300, 1060, 0.75)]
    if idx == 3:
        return [(pill_el([("who signs the ", False), ("guarantee?", True)]), 90, 840, 0.30)]
    if idx == 4:
        b = box_with_text(800, 180, [[("lose the job ", False), ("rather than lie", True), (" to win it", False)]], seed=93)
        return [(b, cx - b.width // 2, 840, 0.35)]
    return []


def elements_s06(idx):
    cx = W // 2
    if idx == 1:
        return [(pill_el([("domain in your name", False)]), 90, 740, 0.12),
                (pill_el([("hosting in your name", False)]), 90, 920, 0.40),
                (pill_el([("access only while we build", True)]), 90, 1100, 0.68)]
    if idx == 2:
        return [(box_with_text(560, 150, [[("written ", False), ("scope", True)]], seed=101), cx - 280, 820, 0.30),
                (pill_el([("both sides know when it is finished", False)]), 90, 1060, 0.62)]
    if idx == 3:
        b = box_with_text(720, 170, [[("tested — ", False), ("it works", True)]], seed=103)
        return [(b, cx - b.width // 2, 800, 0.25), (check_el(130), cx + 260, 700, 0.55)]
    if idx == 4:
        return [(pill_el([("logins", False)]), 90, 720, 0.10),
                (pill_el([("documentation", False)]), 90, 890, 0.32),
                (pill_el([("backup procedure", False)]), 90, 1060, 0.54),
                (pill_el([("handed to ", False), ("you", True)]), 500, 1200, 0.76)]
    if idx == 5:
        b = box_with_text(760, 180, [[("your site must run ", False), ("without us", True)]], dashed=True, seed=105)
        return [(b, cx - b.width // 2, 820, 0.35)]
    if idx == 6:
        return [(pill_el([("you are ", False), ("fine", True)], size=52), 90, 860, 0.30)]
    return []


def elements_s07(idx):
    cx = W // 2
    if idx == 1:
        b1 = box_with_text(660, 150, [[("social media was ", False), ("the door", True)]], seed=111)
        a = arrow_down_el(h=70)
        b2 = box_with_text(840, 180, ["the room: marketing · websites · content · systems"], seed=112)
        return [(b1, cx - b1.width // 2, 740, 0.15),
                (a, cx - a.width // 2, 905, 0.40),
                (b2, cx - b2.width // 2, 1000, 0.60)]
    if idx == 2:
        return [(pill_el([("bigger than ", False), ("one service", True)]), 90, 840, 0.35)]
    if idx == 3:
        return [(box_with_text(760, 170, [[("an idea + ", False), ("limited resources", True)]], seed=113), cx - 380, 800, 0.25),
                (pill_el([("somewhere to go", True)]), cx - 220, 1060, 0.60)]
    if idx == 4:
        return [(pill_el([("honest about ", False), ("where it started", True)]), 90, 840, 0.35)]
    if idx == 5:
        return [(pill_el([("ambitious about where it is ", False), ("going", True)], size=48), 90, 840, 0.35)]
    return []


def laptop_el(w=440, h=300):
    """Hand-drawn laptop sketch — a storytelling object, not a diagram."""
    img = Image.new("RGBA", (w + 40, h + 40), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    ink = (20, 23, 15, 255)
    x0, y0, x1, y1 = 30, 20, w - 30, h - 70
    for dx, dy in [(0, 0), (3, 2)]:
        d.rounded_rectangle([x0 + dx, y0 + dy, x1 + dx, y1 + dy], radius=18, outline=ink, width=7)
    for i in range(3):
        yy = y0 + 45 + i * 42
        d.line([x0 + 40, yy, x1 - 60 - i * 35, yy], fill=ink, width=6)
    by = y1 + 6
    pts = [(x0 - 18, by + 52), (x1 + 18, by + 52), (x1 - 34, by), (x0 + 34, by)]
    for i in range(4):
        d.line([pts[i], pts[(i + 1) % 4]], fill=ink, width=7)
    d.line([x0 + 70, by + 26, x1 - 70, by + 26], fill=ink, width=5)
    return img


def beat_elements(story, idx):
    """Return list of (image, x, y, appear_frac), choreographed per story."""
    cx = W // 2
    fn = {"S02": elements_s02, "S03": elements_s03, "S04": elements_s04,
          "S05": elements_s05, "S06": elements_s06, "S07": elements_s07}.get(story["id"])
    if fn:
        return fn(idx)
    if story["id"] != "S01":
        return []
    if idx == 0:
        lap = laptop_el()
        return [(lap, cx - lap.width // 2 + 80, 780, 0.55)]
    if idx == 1:
        els = []
        for i, (txt, dashed) in enumerate([("no backup", False), ("no salary waiting", False), ("ONE LAPTOP", True)]):
            b = box_with_text(600, 118, [txt], dashed=dashed, seed=11 + i)
            els.append((b, cx - b.width // 2, 790 + i * 185, 0.12 + i * 0.30))
        return els
    if idx == 2:
        p1 = pill_el([("not a ", False), ("vision", True)])
        p2 = pill_el([("a ", False), ("need.", True)])
        return [(p1, 90, 820, 0.18), (p2, 520, 1010, 0.58)]
    if idx == 3:
        b = box_with_text(720, 270, [[("what do businesses", False)],
                                     [("actually ", False), ("pay for?", True)]], seed=23)
        arr = arrow_down_el()
        p = pill_el([("I went looking", False)])
        return [(b, cx - b.width // 2, 780, 0.15),
                (arr, cx - arr.width // 2, 1090, 0.50),
                (p, cx - p.width // 2, 1200, 0.66)]
    if idx == 4:
        els = []
        ys = [660, 920, 1180]
        bcx = cx + 110  # stack right of the host so builds never cross his face
        for i, (txt, dashed) in enumerate([("1 · customers", False), ("2 · marketing", False), ("3 · sales", True)]):
            b = box_with_text(640, 150, [txt], dashed=dashed, seed=31 + i)
            els.append((b, bcx - b.width // 2, ys[i], 0.10 + i * 0.34))
            if i < 2:
                a = arrow_down_el(h=64)
                els.append((a, bcx - a.width // 2, ys[i] + 160, 0.24 + i * 0.34))
        return els
    if idx == 5:
        b = box_with_text(720, 180, [[("the business I ", False), ("entered", True)]], seed=41)
        chk = check_el(120)
        p = pill_el([("honest ", False), ("start", True)])
        return [(b, cx - b.width // 2, 800, 0.15),
                (chk, cx + 250, 700, 0.55),
                (p, cx - p.width // 2, 1080, 0.78)]
    if idx == 6:
        arr = arrow_down_el(h=70)
        b2 = box_with_text(640, 170, [[("something ", False), ("bigger?", True)]], dashed=True, seed=53)
        p = pill_el([("that's the ", False), ("next part", True)])
        return [(arr, cx - arr.width // 2, 760, 0.18),
                (b2, cx - b2.width // 2, 920, 0.45),
                (p, cx - p.width // 2, 1160, 0.68)]
    return []


# ---------------------------------------------------------------- timing aids
def tighten_voice(src, dst, keep=0.22, mincut=0.45):
    """Cut dead-air pauses longer than mincut down to `keep` seconds."""
    out = subprocess.run(
        [FFMPEG, "-i", str(src), "-af", "silencedetect=noise=-35dB:d=0.25",
         "-f", "null", "-"], capture_output=True, text=True).stderr
    sils = [(float(a), float(b)) for a, b in
            re.findall(r"silence_start: ([\d.]+).*?silence_end: ([\d.]+)", out, re.S)]
    dur = duration_of(src)
    regions, pos = [], 0.0
    for s, e in sils:
        if e - s > mincut:
            regions.append((pos, s + keep)); pos = e
    regions.append((pos, dur))
    filt = ";".join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[a{i}]"
                    for i, (a, b) in enumerate(regions))
    filt += ";" + "".join(f"[a{i}]" for i in range(len(regions))) + f"concat=n={len(regions)}:v=0:a=1[vomix]"
    r = subprocess.run([FFMPEG, "-y", "-i", str(src), "-filter_complex", filt,
                        "-map", "[vomix]", "-c:a", "libmp3lame", "-q:a", "2", str(dst)],
                       capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"tighten failed for {src}:\n{r.stderr[-1500:]}")
    return dst


def silence_midpoints(path):
    out = subprocess.run(
        [FFMPEG, "-i", str(path), "-af", "silencedetect=noise=-35dB:d=0.15",
         "-f", "null", "-"], capture_output=True, text=True).stderr
    pairs = re.findall(r"silence_start: ([\d.]+).*?silence_end: ([\d.]+)", out, re.S)
    return [(float(a) + float(b)) / 2 for a, b in pairs]


def snap_starts(voice_path, starts, vo_dur):
    """Snap beat starts to the nearest natural pause in the voiceover so text
    changes land on phrase boundaries (smooth pacing, no dead air)."""
    mids = silence_midpoints(voice_path)
    snapped = [0.0]
    for s in starts[1:]:
        cands = [m for m in mids if abs(m - s) <= 1.3 and m > snapped[-1] + 0.8]
        snapped.append(min(cands, key=lambda m: abs(m - s)) if cands else s)
    for i in range(1, len(snapped)):
        snapped[i] = max(snapped[i], snapped[i - 1] + 0.9)
    if len(snapped) > 1:
        snapped[-1] = min(snapped[-1], vo_dur - 1.0)
    return snapped


def timer_clamp(els, dur):
    """Timer scheduling: elements appear on a timed plan with a minimum gap
    between builds and a guaranteed dwell (>=0.85s) for the last element."""
    if not els:
        return els
    latest = dur - 0.85 if dur > 2.2 else dur - 0.4
    apps = [e[3] for e in els]
    for i in range(1, len(apps)):
        apps[i] = max(apps[i], apps[i - 1] + 0.22)
    if apps[-1] > latest:
        shift = apps[-1] - latest
        apps = [max(0.0, a - shift) for a in apps]
        for i in range(1, len(apps)):
            apps[i] = max(apps[i], apps[i - 1] + 0.22)
    return [(e[0], e[1], e[2], apps[i], e[4], e[5]) for i, e in enumerate(els)]


def sentence_element(story, beat, idx):
    """Caption text as a transparent PNG so it can animate in (rise+fade)."""
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(canvas)
    if idx == 0:
        fnt = font("Inter-SemiBold.ttf", 82)
        draw_rich_text(d, beat["text"], 90, 300, fnt, 920, rust_set(story["id"], 0))
    else:
        fnt = font("Lora-SemiBold.ttf", 62)
        draw_rich_text(d, beat["text"], 90, 310, fnt, 920, rust_set(story["id"], idx))
    bbox = canvas.getbbox()
    return canvas.crop(bbox), bbox[0], bbox[1]


# ---------------------------------------------------------------- frames
def prof_beat_base(story, beat, idx, total):
    img = paper_bg()
    d = ImageDraw.Draw(img)
    draw_strip(d, story, idx)
    return img


def prof_end_frame(story, close):
    img = paper_bg()
    d = ImageDraw.Draw(img)
    draw_strip(d, story, len(story["beats"]))  # all segments done
    fnt = font("Inter-SemiBold.ttf", 96)
    y = draw_rich_text(d, close["line"], 90, 400, fnt, 920, set())
    d.rectangle([90, y + 36, 310, y + 50], fill=RUST)
    uf = font("Inter-SemiBold.ttf", 54)
    d.text((90, y + 84), close["url"], font=uf, fill=RUST)
    sf = font("Inter-Regular.ttf", 34)
    d.text((90, y + 160), "Free 3-point review of your website.", font=sf, fill=(70, 76, 64))
    return img


# ---------------------------------------------------------------- render
def render_story_prof(story, close, voice_path, music_path, workdir, outdir):
    slug = f"{story['id'].lower()}-{story['title'].lower().replace(' ', '-').replace(chr(39), '')}"
    slug = re.sub(r"[^a-z0-9-]", "", slug)
    vo_dur = duration_of(voice_path)
    beats = story["beats"]
    last = beats[-1]
    last_est = max(story["nominalSeconds"] - last["at"], len(last["text"].split()) / 2.4, 2.5)
    scale = vo_dur / (last["at"] + last_est)
    starts = snap_starts(voice_path, [b["at"] * scale for b in beats], vo_dur)
    ends = starts[1:] + [vo_dur]
    print("snapped starts:", [round(s, 2) for s in starts])

    frames_dir = (workdir / slug).resolve()
    frames_dir.mkdir(parents=True, exist_ok=True)
    seg_specs = []  # (base_png, host_png, [(el_png, x, y, local_app, fade_d, rise_px)], dur)
    for i, (beat, start, end) in enumerate(zip(beats, starts, ends)):
        dur = max(0.4, end - start)
        base_p = frames_dir / f"beat-{i:02d}.png"
        prof_beat_base(story, beat, i, len(beats)).save(base_p)
        host_p = frames_dir / f"beat-{i:02d}-host.png"
        host_sprite(HOST_POSE.get(i, "neutral")).save(host_p)
        els = []
        s_img, sx, sy = sentence_element(story, beat, i)
        sent_p = frames_dir / f"beat-{i:02d}-sent.png"
        s_img.save(sent_p)
        els.append((sent_p, sx, sy, 0.0, 0.22, 40))
        for j, (elim, ex, ey, frac) in enumerate(beat_elements(story, i)):
            ep = frames_dir / f"beat-{i:02d}-el{j}.png"
            elim.save(ep)
            els.append((ep, ex, ey, frac * dur, 0.35, 90))
        seg_specs.append((base_p, host_p, timer_clamp(els, dur), dur))
    end_p = frames_dir / "end.png"
    prof_end_frame(story, close).save(end_p)
    host_end = host_sprite("point")
    host_end = host_end.resize((int(host_end.width * 1.28), int(host_end.height * 1.28)), Image.LANCZOS)
    host_end_p = frames_dir / "end-host.png"
    host_end.save(host_end_p)
    seg_specs.append((end_p, host_end_p, [], close["holdSeconds"]))

    total_dur = vo_dur + close["holdSeconds"]
    silent = frames_dir / "silent.mp4"
    inputs = []  # (path, dur) per segment: base, host, then elements
    for base_p, host_p, els, dur in seg_specs:
        inputs.append((str(base_p), dur))
        inputs.append((str(host_p), dur))
        for (ep, ex, ey, app, fd, rise) in els:
            inputs.append((str(ep), dur))
    cmd = [FFMPEG, "-y"]
    for path, dur in inputs:
        cmd += ["-loop", "1", "-t", f"{dur:.3f}", "-i", path]
    filts = []
    el_cursor = 0
    seg_outputs = []
    in_i = 0
    for si, (base_p, host_p, els, dur) in enumerate(seg_specs):
        prev = f"{in_i}:v"; in_i += 1
        host_i = in_i; in_i += 1
        # anchor host with a gentle idle bob so the frame is always alive
        filts.append(f"[{prev}][{host_i}:v]overlay=16:'H-h+24+sin(2*PI*t/1.8)*6'[hv{si}]")
        prev = f"hv{si}"
        for (ep, ex, ey, app, fd, rise) in els:
            filts.append(f"[{in_i}:v]format=rgba,fade=t=in:st={app:.3f}:d={fd:.2f}:alpha=1[el{el_cursor}]")
            yexpr = f"{ey} + {rise}*pow(1-clip((t-{app:.3f})/{fd:.2f},0,1),3)"
            filts.append(
                f"[{prev}][el{el_cursor}]overlay={ex}:'{yexpr}':enable='between(t,{max(app - 0.02, 0):.3f},{dur:.3f})'[v{el_cursor}]"
            )
            prev = f"v{el_cursor}"
            el_cursor += 1
            in_i += 1
        fd = 0.12 if dur > 0.5 else 0.05
        filts.append(f"[{prev}]fade=t=in:st=0:d={fd:.2f}:color=0xfbe7c5,fade=t=out:st={max(dur - fd, 0):.3f}:d={fd:.2f}:color=0xfbe7c5[seg{si}]")
        seg_outputs.append(f"[seg{si}]")
    concat_in = "".join(seg_outputs)
    filts.append(f"{concat_in}concat=n={len(seg_outputs)}:v=1:a=0,fps=25[v]")
    cmd += ["-filter_complex", ";".join(filts),
            "-map", "[v]", "-c:v", "libx264", "-preset", "medium", "-crf", "20",
            "-pix_fmt", "yuv420p", str(silent)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"{story['id']} silent render failed:\n{r.stderr[-3000:]}")

    outdir.mkdir(parents=True, exist_ok=True)
    dest = outdir / f"{slug}-prof.mp4"
    fade_out_at = max(0.0, total_dur - 1.6)
    filt = (
        f"[1:a]aresample=44100,asplit=2[vo_sc][vo_mix];"
        f"[2:a]aresample=44100,atrim=0:{total_dur:.2f},"
        f"afade=t=in:st=0:d=1.2,afade=t=out:st={fade_out_at:.2f}:d=1.6,volume=0.85[mus0];"
        f"[mus0][vo_sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=250[mus];"
        f"[mus][vo_mix]amix=inputs=2:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[aout]"
    )
    r = subprocess.run(
        [FFMPEG, "-y", "-i", str(silent), "-i", str(voice_path), "-i", str(music_path),
         "-filter_complex", filt, "-map", "0:v", "-map", "[aout]",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", f"{total_dur:.2f}",
         "-movflags", "+faststart", str(dest)],
        capture_output=True, text=True,
    )
    if r.returncode != 0:
        raise RuntimeError(f"{story['id']} mix failed:\n{r.stderr[-2000:]}")
    srt = [f"{i}\n{srt_time(s)} --> {srt_time(e)}\n{b['text']}\n"
           for i, (b, s, e) in enumerate(zip(beats, starts, ends), 1)]
    (outdir / f"{slug}-prof.srt").write_text("\n".join(srt) + "\n")
    print("beat mids:", [round((s + e) / 2, 2) for s, e in zip(starts, ends)])
    return dest, vo_dur


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice-dir", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--only", default=None)
    args = ap.parse_args()
    data = json.loads((HERE / "stories.json").read_text())
    voice_dir, outdir = Path(args.voice_dir), Path(args.out)
    outdir.mkdir(parents=True, exist_ok=True)
    workdir = outdir / "_frames"
    workdir.mkdir(exist_ok=True)
    music = workdir / "music-bed.wav"
    if not music.exists():
        make_music(music)
    wanted = set(args.only.split(",")) if args.only else None
    made = 0
    for story in data["stories"]:
        if wanted and story["id"] not in wanted:
            continue
        base_voice = next((voice_dir / fn for fn in
                           (f"{story['id']}.mp3", f"{story['id']}.wav",
                            f"{story['id']}.m4a", f"{story['id']}.ogg")
                           if (voice_dir / fn).exists()), None)
        if base_voice is None:
            print(f"SKIP {story['id']}: no voice file in {voice_dir}", file=sys.stderr)
            continue
        voice = voice_dir / f"{story['id']}-tight.mp3"
        if not voice.exists():
            tighten_voice(base_voice, voice)
            print(f"tightened {story['id']} voice -> {voice.name}")
        dest, vo_dur = render_story_prof(story, data["close"], voice, music, workdir, outdir)
        made += 1
        print(f"OK {story['id']}  VO {vo_dur:.1f}s -> {dest} ({dest.stat().st_size // 1024} KB)")
    return 0 if made else 1


if __name__ == "__main__":
    raise SystemExit(main())
