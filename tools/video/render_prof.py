#!/usr/bin/env python3
"""Professor-style renderer — 1080x1920, 25 fps, MP4 out of code.

Implements the grammar in Professor-style-spec.md (Drive, 2026-12-27) without a
browser: dotted cream paper, progress strip across the top, oversized beat-1
headline in Inter then Lora captions with rust keywords, sketch boxes and black
keyword pills that build mid-beat, identical end card holding
easywurld.com.ng/free-review for 2.5 s.

Source of truth for copy is the pack JSON (same schema as INDEX-content-pack.json):
    docs/january-2027-pack-jan01.json

Why not HyperFrames: it renders HTML through headless Chrome. This sandbox has
no Chrome and cannot install one (no root, chrome-headless-shell download host
blocked), so the browser route cannot run here. `video/jan01/` holds the
HyperFrames project for a machine that has Chrome; this renders the same pack
here, today.

    python3 tools/video/render_prof.py JAN-01-S1
    python3 tools/video/render_prof.py JAN-01-S1 --poster

Audio is not in this pass: no voiceover, no music. The film is silent and
labelled that way.
"""

import argparse
import json
import math
import os
import shutil
import subprocess
import sys

try:  # Pillow is only needed to draw. The gate must be able to refuse without it.
    from PIL import Image, ImageDraw, ImageFont
except ModuleNotFoundError:  # pragma: no cover
    Image = ImageDraw = ImageFont = None


def require_pillow():
    if Image is None:
        raise SystemExit("Pillow is not installed: pip install --break-system-packages pillow")

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
FONTS = os.path.join(ROOT, "tools", "render", "fonts")
PACK = os.path.join(ROOT, "docs", "january-2027-pack-jan01.json")
OUT = os.path.join(ROOT, "docs", "renders")

W, H, FPS = 1080, 1920, 25
END_HOLD = 2.5
M = 90

# Course 12 M8 / Addendum B Part 3 M8: no text inside the top or bottom quarter.
# The platform overlays its own UI there, so text placed there is either covered
# or fighting the interface. These are the only text anchors the renderer may use.
SAFE_TOP = int(H * 0.25)        # 480
SAFE_BOTTOM = int(H * 0.75)     # 1440
TEXT_BOXES = []                 # every text run drawn on the current frame


def note_text(y0, height, what="text", x0=0, x1=W):
    """Record a text run and refuse to draw it outside the safe band.

    This is an assertion, not a comment: a layout change that pushes text into the
    top or bottom quarter stops the render instead of shipping a frame that breaks
    the design rule in Course 12 M8.
    """
    y1 = y0 + height
    if y0 < SAFE_TOP or y1 > SAFE_BOTTOM:
        raise SystemExit(
            f"SAFE ZONE VIOLATION — {what} occupies y {y0}–{y1}, outside the permitted "
            f"band {SAFE_TOP}–{SAFE_BOTTOM} (Course 12 M8: no text in the top or bottom quarter).")
    TEXT_BOXES.append((y0, y1, int(x0), int(x1), what))

PAPER = (251, 249, 244)
CREAM = (251, 231, 197)
INK = (20, 23, 15)
GREEN = (20, 77, 60)
RUST = (158, 78, 44)
DOT = (228, 220, 203)
STRIP = (12, 14, 10)
DIM = (46, 48, 40)

def ffmpeg_bin():
    found = shutil.which("ffmpeg")
    if found:
        return found
    try:
        import imageio_ffmpeg

        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:  # noqa: BLE001
        raise SystemExit("no ffmpeg: `pip install --break-system-packages imageio-ffmpeg`")


URL = "easywurld.com.ng/free-review"
WORDMARK = "EASYWURLD"
HONESTY_LABEL = "Illustrated scenes. Real story."


def f(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


def wrap(draw, text, font, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=font) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def paper_layer():
    require_pillow()
    """Dotted cream ground, drawn once."""
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    step, r = 44, 2
    for y in range(step, H, step):
        for x in range(step, W, step):
            d.ellipse([x - r, y - r, x + r, y + r], fill=DOT)
    return img


def load_host(path, height=None):
    """Key the flat white background out of the generated bust and scale it."""
    img = Image.open(path).convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            lum = max(r, g, b)
            if r > 244 and g > 244 and b > 244:
                px[x, y] = (r, g, b, 0)
            elif r > 236 and g > 236 and b > 236:
                px[x, y] = (r, g, b, int(255 * (244 - lum) / 8))
    if not height:
        return img          # unscaled (used when no height is given)
    ratio = height / img.height
    return img.resize((int(img.width * ratio), height), Image.LANCZOS)


def draw_strip(d, labels, active):
    # Inside the live band: the strip sits at the top of the safe area, not in the
    # status-bar zone it used to occupy.
    d.rectangle([0, SAFE_TOP, W, SAFE_TOP + 76], fill=STRIP)
    n = max(len(labels), 1)
    seg = W / n
    for i, label in enumerate(labels):
        x0 = i * seg
        if i < active:
            d.rectangle([x0 + 2, SAFE_TOP + 60, x0 + seg - 2, SAFE_TOP + 66], fill=GREEN)
        elif i == active:
            d.rectangle([x0 + 2, SAFE_TOP + 60, x0 + seg - 2, SAFE_TOP + 66], fill=RUST)
        txt = label.upper()
        size = 17
        font = f("Inter-SemiBold.ttf", size)
        while size > 11 and d.textlength(txt, font=font) > seg - 16:
            size -= 1
            font = f("Inter-SemiBold.ttf", size)
        while d.textlength(txt, font=font) > seg - 16 and len(txt) > 4:
            txt = txt[:-2] + "\u2026"
        fill = (250, 248, 242) if i <= active else (120, 122, 108)
        note_text(SAFE_TOP + 24, 21, "strip label", x0 + 2, x0 + seg - 2)
        d.text((x0 + seg / 2 - d.textlength(txt, font=font) / 2, SAFE_TOP + 24), txt, font=font, fill=fill)


def draw_caption(d, text, rust_words, size_font, top, alpha=255, rise=0, reveal=1.0):
    """Caption in the upper zone, words arriving one after another.

    Nothing appears as a block: each word fades up 10px and lands, rust keywords
    get an underline that draws itself on, left to right, as the word settles.
    """
    y = top + rise
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dl = ImageDraw.Draw(layer)
    max_w = W - 2 * M
    lines = wrap(dl, text, size_font, max_w)

    words = []
    for line in lines:
        x = M
        for word in line.split(" "):
            core = word.strip(".,:;!?").lower()
            hit = any(core == r.lower() or core.startswith(r.lower()) for r in rust_words)
            words.append((word, x, y, hit))
            x += dl.textlength(word + " ", font=size_font)
        y += size_font.size + 14

    note_text(top, max(len(lines) * (size_font.size + 14), size_font.size + 14), "caption",
              M, W - M)
    shown = reveal * len(words)
    for i, (word, x, y, hit) in enumerate(words):
        a = max(0.0, min(1.0, shown - i))
        if a <= 0:
            continue
        e = ease_out(a)
        dy = int(10 * (1 - e))
        fill = RUST + (int(alpha * a),) if hit else INK + (int(alpha * a),)
        dl.text((x, y + dy), word + " ", font=size_font, fill=fill)
        if hit:
            w = dl.textlength(word, font=size_font) * e
            base_y = y + dy + size_font.size + 8
            dl.line([x, base_y, x + w, base_y], fill=RUST + (int(alpha * a),), width=6)
    return layer


def fit_font(d, text, max_w, start=34, floor=20):
    size = start
    font = f("Inter-SemiBold.ttf", size)
    while size > floor and d.textlength(text, font=font) > max_w:
        size -= 1
        font = f("Inter-SemiBold.ttf", size)
    return font


def draw_box(d, box, text, alpha, rise, draw_frac=1.0, text_alpha=255):
    """Sketch box whose border is drawn on, then the words settle inside it."""
    x0, y0, x1, y1 = box
    y0 += rise
    y1 += rise
    a = int(alpha * min(draw_frac * 1.4, 1.0))
    segs = []
    for i in range(x0, x1, 16):  # dashed rust border, laid down as a path
        segs.append((i, y0, min(i + 9, x1), y0))
        segs.append((i, y1, min(i + 9, x1), y1))
    for i in range(y0, y1, 16):
        segs.append((x0, i, x0, min(i + 9, y1)))
        segs.append((x1, i, x1, min(i + 9, y1)))
    upto = int(len(segs) * min(draw_frac, 1.0))
    for seg in segs[:upto]:
        d.line(list(seg), fill=RUST + (a,), width=4)

    if text_alpha <= 0:
        return
    font = fit_font(d, text, x1 - x0 - 60)
    lines = wrap(d, text, font, x1 - x0 - 60)
    note_text(y0, y1 - y0, "box", x0, x1)
    ty = y0 + ((y1 - y0) - len(lines) * (font.size + 10)) / 2
    for line in lines:
        d.text((x0 + ((x1 - x0) - d.textlength(line, font=font)) / 2, ty),
               line, font=font, fill=INK + (text_alpha,))
        ty += 46


def draw_honesty_label(d):
    """'Illustrated scenes. Real story.' — held, legible, inside the safe band.

    Required by Addendum B Part 3 M7 and the story-sheet gate. It was specified in
    the SOP and never drawn by this renderer until 29 December 2026.
    """
    text = HONESTY_LABEL
    font = f("Inter-SemiBold.ttf", 32)
    tw = d.textlength(text, font=font)
    y = SAFE_BOTTOM - 60
    pad = 16
    note_text(y - pad, 32 + 2 * pad, "honesty label", M, M + tw + 2 * pad)
    d.rounded_rectangle([M, y - pad, M + tw + 2 * pad, y + 32 + pad], radius=8, fill=INK)
    d.text((M + pad, y), text, font=font, fill=CREAM)


def draw_pill(d, cx, cy, text, alpha, scale=1.0):
    """Black keyword pill that pops: grows past its size, then settles."""
    font = fit_font(d, text, W - 2 * M - 100)
    if scale != 1.0:
        font = f("Inter-SemiBold.ttf", max(int(font.size * scale), 10))
    tw = d.textlength(text, font=font)
    pad_x, pad_y = 34 * scale, 20 * scale
    hh = 34 * scale
    note_text(cy - hh - pad_y, 2 * (hh + pad_y), "pill",
              cx - tw / 2 - pad_x, cx + tw / 2 + pad_x)
    d.rounded_rectangle([cx - tw / 2 - pad_x, cy - hh - pad_y,
                         cx + tw / 2 + pad_x, cy + hh + pad_y],
                        radius=max(int(40 * scale), 4), fill=INK + (alpha,))
    d.text((cx - tw / 2, cy - hh + 10 * scale), text, font=font, fill=CREAM + (alpha,))


def ease_out(t):
    return 1 - (1 - t) ** 3


RECORD_FILM_LEN = {}
BEAT_STARTS = {}


def build_frame(base, record, beat_i, t_in_beat, beat_len, t_film, host=None, hosts=None):
    TEXT_BOXES.clear()
    img = base.copy()
    d = ImageDraw.Draw(img, "RGBA")

    if hosts:
        poses = record.get("poses") or []
        which = poses[beat_i] if beat_i < len(poses) else "neutral"
        host = hosts.get(which) or hosts.get("neutral")
    if host is not None:
        bob = 5 * math.sin(2 * math.pi * t_film / 2.2)
        # The host sits entirely below the text band, so the honesty label and the
        # caption never sit on a face (Course 12 M7: the label must be legible, held).
        img.paste(host, (-60, int(H - host.height + 280 + bob)), host)
    labels = record["strip_labels"]
    draw_strip(d, labels, beat_i)

    note_text(SAFE_TOP + 92, 24, "segment label", M, M + 420)
    d.text((M, SAFE_TOP + 92), record["segment"].upper()[:34], font=f("Inter-SemiBold.ttf", 19), fill=RUST)
    wm = f("Inter-SemiBold.ttf", 19)
    wm_x = W - M - d.textlength(WORDMARK, font=wm)
    note_text(SAFE_TOP + 92, 24, "wordmark", wm_x, W - M)
    d.text((wm_x, SAFE_TOP + 92), WORDMARK, font=wm, fill=(120, 122, 108))
    draw_honesty_label(d)

    beat = record["beats"][beat_i]["text"]
    rust = record["rust_words"][beat_i] if beat_i < len(record["rust_words"]) else []
    size = 78 if beat_i == 0 else 60
    font = f("Inter-SemiBold.ttf", size) if beat_i == 0 else f("Lora-Bold.ttf", size)

    # caption entrance: words land one by one over 0.55s, never as a block
    p = min(t_in_beat / 0.55, 1.0)
    rise = int(6 * (1 - ease_out(p)))
    layer = draw_caption(d, beat, rust, font, SAFE_TOP + 160, alpha=255, rise=rise,
                         reveal=min(p * 1.12, 1.0))
    img.paste(layer, (0, 0), layer)

    # builds: only this beat's elements, sliding up into place as they arrive
    film_len = beat_len * len(record["beats"])
    film_len = RECORD_FILM_LEN.get(record["id"], film_len)
    boxes = pills = 0
    for el in record["element_plan"]:
        at = el["at_frac"] * film_len
        owner = 0
        for i, st in enumerate(BEAT_STARTS.get(record["id"], [])):
            if at >= st - 1e-6:
                owner = i
        if owner != beat_i or t_film < at - 0.45:
            continue
        q = min((t_film - (at - 0.45)) / 0.60, 1.0)
        a = int(255 * min(q * 2.2, 1.0))
        rr = int(56 * (1 - ease_out(q)))
        text = el["text"].upper()
        if el["type"] == "pill":
            # pop: starts small, overshoots about 6%, settles
            sc = 0.84 + 0.16 * ease_out(q) + 0.06 * math.sin(math.pi * q)
            draw_pill(d, W / 2, 1160 + pills * 120, text, a, scale=sc)
            pills += 1
        elif el["type"] == "box":
            top = 960 + boxes * 180
            draw_box(d, (M + 30, top, W - M - 30, top + 150), text, a, rr,
                     draw_frac=min(q / 0.7, 1.0),
                     text_alpha=int(255 * max(0.0, min((q - 0.5) / 0.5, 1.0))))
            boxes += 1
    return img


def end_card():
    img = Image.new("RGB", (W, H), GREEN)
    d = ImageDraw.Draw(img)
    note_text(640, 210, "end card headline", M, M + 620)
    d.text((M, 640), "SIMPLIFY.", font=f("Lora-Bold.ttf", 64), fill=CREAM)
    d.text((M, 716), "OPTIMIZE.", font=f("Lora-Bold.ttf", 64), fill=CREAM)
    d.text((M, 792), "GROW.", font=f("Lora-Bold.ttf", 64), fill=CREAM)
    d.rectangle([M, 900, M + 140, 908], fill=RUST)
    note_text(980, 104, "end card CTA", M, M + 700)
    d.text((M, 980), "Free three-point review", font=f("Inter-Regular.ttf", 40), fill=(214, 226, 216))
    d.text((M, 1044), URL, font=f("Inter-SemiBold.ttf", 40), fill=CREAM)
    return img


def render(record, out_path, poster_only=False, timings=None, audio=None):
    require_pillow()
    beats = record["beats"]
    n = len(beats)
    beat_len = 3.0
    if timings:
        starts = timings["beat_starts"]
        film_len = timings["audio_len"]
        total = timings["film_len"]
        BEAT_STARTS[record["id"]] = starts
        RECORD_FILM_LEN[record["id"]] = film_len
    else:
        starts = [i * beat_len for i in range(n)]
        film_len = n * beat_len
        total = film_len + END_HOLD
    BEAT_STARTS.setdefault(record["id"], starts)
    base = paper_layer()
    card = end_card()
    hosts = {}
    for name in ("neutral", "point", "present"):
        # one still per pose. Lip sync was removed on the owner's instruction:
        # the host holds the beat, the caption and the builds carry the motion.
        for candidate in (f"host-{name}-m0.png", f"host-{name}.png"):
            hp = os.path.join(ROOT, "video", "host", candidate)
            if os.path.exists(hp):
                hosts[name] = load_host(hp, 760)
                break
    host = hosts.get("neutral")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    if poster_only:
        img = build_frame(base, record, 0, 1.0, beat_len, 1.0, host, hosts)
        img.save(out_path.replace(".mp4", "-poster.png"))
        card.save(out_path.replace(".mp4", "-end.png"))
        return out_path.replace(".mp4", "-poster.png")

    ffmpeg = subprocess.Popen([
        ffmpeg_bin(), "-y", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20",
        "-preset", "medium", "-movflags", "+faststart", out_path,
    ], stdin=subprocess.PIPE)

    frames = int(total * FPS)
    for i in range(frames):
        t = i / FPS
        if t >= film_len:
            img = card
        else:
            bi = 0
            for i, st in enumerate(starts):
                if t >= st:
                    bi = i
            nxt = starts[bi + 1] if bi + 1 < len(starts) else film_len
            img = build_frame(base, record, bi, t - starts[bi], nxt - starts[bi], t, host, hosts)
        ffmpeg.stdin.write(img.tobytes())
    ffmpeg.stdin.close()
    ffmpeg.wait()
    if ffmpeg.returncode != 0:
        raise SystemExit("ffmpeg failed")
    return out_path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("id", help="record id, e.g. JAN-01-S1")
    ap.add_argument("--poster", action="store_true", help="write a PNG still instead of a film")
    ap.add_argument("--timings", help="timings JSON from tools/video/build_audio.py")
    ap.add_argument("--mux", help="audio file to lay under the film")
    ap.add_argument("--force", action="store_true",
                    help="render even though the story sheet is unapproved (technical only)")
    args = ap.parse_args()

    if not os.path.exists(PACK):
        raise SystemExit(f"no pack at {PACK}")
    pack = json.load(open(PACK, encoding="utf-8"))
    match = [r for r in pack if r["id"] == args.id]
    if not match:
        raise SystemExit(f"{args.id} not in pack (have: {', '.join(r['id'] for r in pack)})")
    rec = match[0]

    # THE GATE: a film is not drawn until the owner has approved its story sheet.
    # `--force` exists for technical re-renders of an already-approved film, not to
    # skip approval; it prints a warning every time it is used.
    story = rec.get("story") or {}
    if not story.get("approved"):
        if not args.force:
            raise SystemExit(
                f"{rec['id']} is BLOCKED: its story sheet has no owner approval.\n"
                "Show the sheet, get 'approve', set story.approved=true in "
                "tools/content/build_pack_jan01.py, rebuild the pack, then render.")
        print(f"WARNING  {rec['id']} story sheet is NOT approved — rendering under --force")
    out = os.path.join(OUT, f"{rec['id']}.mp4")
    timings = json.load(open(args.timings, encoding="utf-8")) if args.timings else None
    path = render(rec, out, poster_only=args.poster, timings=timings,
                  audio=args.mux if not args.poster else None)
    if args.mux and not args.poster:
        mixed = out.replace(".mp4", "-sound.mp4")
        subprocess.run([ffmpeg_bin(), "-y", "-loglevel", "error", "-i", out,
                        "-i", args.mux, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                        "-shortest", "-movflags", "+faststart", mixed], check=True)
        os.replace(mixed, out)
    size = os.path.getsize(path) / 1024
    print(f"{os.path.relpath(path, ROOT)}  {size:.0f} KB")


if __name__ == "__main__":
    main()
