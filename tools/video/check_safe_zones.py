#!/usr/bin/env python3
"""Automated safe-zone check for the film renderer — Course 12 M8 compliance.

What it does, and why it is a script rather than a promise:

1. Imports the renderer and builds a frame for every beat of a record.
2. Collects every text run the renderer actually drew (`render_prof.TEXT_BOXES`).
3. Fails if any text run leaves the permitted band (SAFE_TOP…SAFE_BOTTOM).
4. Fails if two text runs on the same frame overlap each other.
5. Writes phone-size stills (360×640) so a human can look at what the viewer sees.

The band is 25%–75% of the frame height. Course 12 M8 forbids text in the top and
bottom quarter; the platform's own interface lives there. The renderer asserts this
per draw, so this script is the second line of defence and the evidence.

Usage:
    python3 tools/video/check_safe_zones.py JAN-01-S1
"""

import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render_prof as R  # noqa: E402


def load_record(record_id):
    pack = json.load(open(R.PACK, encoding="utf-8"))
    match = [r for r in pack if r["id"] == record_id]
    if not match:
        raise SystemExit(f"{record_id} not in pack")
    return match[0]


def main():
    record_id = sys.argv[1] if len(sys.argv) > 1 else "JAN-01-S1"
    rec = load_record(record_id)
    timings_path = os.path.join(R.OUT, f"{record_id}-timings.json")
    timings = json.load(open(timings_path, encoding="utf-8")) if os.path.exists(timings_path) else None
    if timings:
        R.BEAT_STARTS[record_id] = timings["beat_starts"]
        R.RECORD_FILM_LEN[record_id] = timings["audio_len"]

    base = R.paper_layer()
    hosts = {}
    for name in ("neutral", "point", "present"):
        for candidate in (f"host-{name}-m0.png", f"host-{name}.png"):
            hp = os.path.join(R.ROOT, "video", "host", candidate)
            if os.path.exists(hp):
                hosts[name] = R.load_host(hp, 760)
                break

    out_dir = os.path.join(R.OUT, "qc")
    os.makedirs(out_dir, exist_ok=True)

    problems, summaries = [], []
    for i in range(len(rec["beats"])):
        # mid-beat, so nothing is half-faded: the worst case for collision checks
        img = R.build_frame(base, rec, i, 1.6, 3.0, 1.6 + 3.0 * i,
                            hosts.get("neutral"), hosts)
        boxes = list(R.TEXT_BOXES)
        summaries.append((i + 1, len(boxes), min(b[0] for b in boxes),
                          max(b[1] for b in boxes)))
        for y0, y1, x0, x1, what in boxes:
            if y0 < R.SAFE_TOP or y1 > R.SAFE_BOTTOM:
                problems.append(f"beat {i+1}: {what} at y {y0}–{y1} outside "
                                f"{R.SAFE_TOP}–{R.SAFE_BOTTOM}")
        for a in range(len(boxes)):
            for b in range(a + 1, len(boxes)):
                (ya0, ya1, xa0, xa1, wa) = boxes[a]
                (yb0, yb1, xb0, xb1, wb) = boxes[b]
                if ya0 < yb1 and yb0 < ya1 and xa0 < xb1 and xb0 < xa1:
                    problems.append(f"beat {i+1}: '{wa}' (y {ya0}–{ya1}, x {xa0}–{xa1}) "
                                    f"overlaps '{wb}' (y {yb0}–{yb1}, x {xb0}–{xb1})")
        if i in (0, 5, len(rec["beats"]) - 1):
            phone = img.resize((360, 640))
            path = os.path.join(out_dir, f"{record_id}-phone-beat{i+1}.png")
            phone.save(path)

    print(f"frame {R.W}×{R.H} · permitted text band y {R.SAFE_TOP}–{R.SAFE_BOTTOM} "
          f"(top and bottom quarters excluded)")
    print(f"{'beat':>4}  {'text runs':>9}  {'first y':>7}  {'last y':>7}")
    for n, count, lo, hi in summaries:
        print(f"{n:>4}  {count:>9}  {lo:>7}  {hi:>7}")
    if problems:
        print("\nFAIL")
        for p in problems:
            print("  " + p)
        raise SystemExit(1)
    print("\nPASS — every text run sits inside the band, no overlaps between text runs.")
    print(f"phone-size stills: {os.path.relpath(out_dir, R.ROOT)}")


if __name__ == "__main__":
    main()
