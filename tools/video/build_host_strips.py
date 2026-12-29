#!/usr/bin/env python3
"""Cut the talking host out of the generated character strips.

Each strip is one AI generation containing three copies of the same character that
differ only in the mouth (closed, part-open, wide). Generating them together is what
keeps the face identical — generating them separately re-draws the head every time
and the swap morphs.

This script splits a strip into three states, aligns each to the first (one scale +
offset found by search, because the model pads each figure slightly differently) and
writes `video/host/host-{pose}-m{0,1,2}.png` on one shared canvas, ready to swap per
frame.

    python3 tools/video/build_host_strips.py
"""

import os
import sys

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
HOST = os.path.join(ROOT, "video", "host")

STRIPS = {
    "neutral": "gen-strip-v2.png",
    "point": "gen-strip-point.png",
    "present": "gen-strip-present.png",
}
STATES = 3          # closed, part-open, wide
PAD = 8


def column_runs(img, threshold=720):
    """Column spans that contain artwork — the gaps between figures are white."""
    px = img.load()
    runs, start = [], None
    for x in range(img.width):
        hit = any(sum(px[x, y]) < threshold for y in range(0, img.height, 3))
        if hit and start is None:
            start = x
        elif not hit and start is not None:
            runs.append((start, x))
            start = None
    if start is not None:
        runs.append((start, img.width))
    return [r for r in runs if r[1] - r[0] > img.width * 0.12]


def row_bounds(img):
    px = img.load()
    ys = [y for y in range(img.height)
          if any(sum(px[x, y]) < 720 for x in range(0, img.width, 3))]
    return (min(ys), max(ys)) if ys else (0, img.height)


def align_score(base, cand, scale, dx, dy, skip):
    """Mean abs difference, ignoring the mouth box (that is meant to differ)."""
    w = int(cand.width * scale)
    h = int(cand.height * scale)
    c = cand.resize((w, h), Image.LANCZOS).load()
    b = base.load()
    total = n = 0
    for y in range(0, base.height, 3):
        for x in range(0, base.width, 3):
            if skip[0] <= x <= skip[2] and skip[1] <= y <= skip[3]:
                continue
            sx, sy = x + dx, y + dy
            if 0 <= sx < w and 0 <= sy < h:
                total += abs(b[x, y] - c[sx, sy])
                n += 1
    return total / max(n, 1)


def head_box(img, frac=0.42):
    """Bounding box of the head: dark pixels in the top slice, hands excluded."""
    px = img.load()
    limit = int(img.height * frac)
    xs, ys = [], []
    for y in range(0, limit, 2):
        for x in range(0, img.width, 2):
            if sum(px[x, y]) < 720:
                xs.append(x); ys.append(y)
    if not xs:
        return 0, 0, img.width, limit
    return min(xs), min(ys), max(xs), max(ys)


def align_to_head(base, cand):
    """Scale and shift `cand` so its head sits exactly where the base head sits.

    A whole-panel residual search is too coarse here: two pixels of lateral drift
    is invisible in a still and reads as a twitch at 25 fps. The head box is the
    anchor that matters.
    """
    bx0, by0, bx1, by1 = head_box(base)
    cx0, cy0, cx1, cy1 = head_box(cand)
    b_w, c_w = bx1 - bx0, cx1 - cx0
    scale = (b_w / c_w) if c_w else 1.0
    scale = min(max(scale, 0.97), 1.03)
    w, h = int(cand.width * scale), int(cand.height * scale)
    scaled = cand.resize((w, h), Image.LANCZOS)
    # after scaling, find the head again and shift it onto the base head
    sx0, sy0, _, _ = head_box(scaled)
    out = Image.new("RGB", base.size, (255, 255, 255))
    out.paste(scaled, (bx0 - sx0, by0 - sy0))
    return out, scale, (bx0 - sx0, by0 - sy0)


def align(base, cand, skip):
    best = None
    for scale in (0.97, 0.98, 0.99, 1.0, 1.01, 1.02, 1.03):
        for dx in range(-12, 13, 2):
            for dy in range(-12, 13, 2):
                s = align_score(base, cand, scale, dx, dy, skip)
                if best is None or s < best[0]:
                    best = (s, scale, dx, dy)
    return best


def main():
    os.makedirs(HOST, exist_ok=True)
    for pose, name in STRIPS.items():
        path = os.path.join(HOST, name)
        if not os.path.exists(path):
            raise SystemExit(f"missing strip {path}")
        strip = Image.open(path).convert("RGB")
        runs = column_runs(strip)
        if len(runs) != STATES:
            raise SystemExit(f"{name}: found {len(runs)} figures, expected {STATES}")
        top, bottom = row_bounds(strip)

        panels = [strip.crop((x0 - PAD, top - PAD, x1 + PAD, bottom + PAD)) for x0, x1 in runs]
        # common canvas: widest panel x tallest panel
        cw = max(p.width for p in panels)
        ch = max(p.height for p in panels)
        canvases = []
        for p in panels:
            c = Image.new("RGB", (cw, ch), (255, 255, 255))
            c.paste(p, ((cw - p.width) // 2, (ch - p.height) // 2))
            canvases.append(c)

        # grey + mouth-agnostic search: the mouth sits low-centre of the head
        for i in (1, 2):
            canvases[i], scale, (dx, dy) = align_to_head(canvases[0], canvases[i])
            print(f"{pose} state {i}: scale {scale:.3f} shift ({dx},{dy})")

        for i, c in enumerate(canvases):
            out = os.path.join(HOST, f"host-{pose}-m{i}.png")
            c.save(out)
            print("wrote", os.path.relpath(out, ROOT))


if __name__ == "__main__":
    main()
