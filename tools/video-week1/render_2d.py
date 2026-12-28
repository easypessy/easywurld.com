#!/usr/bin/env python3
"""Full-2D renderer: flat illustrated scene per beat (founder drawn IN the
illustration, no pasted sprite), caption card in the eye-rest zone
(upper-middle of frame), same VO timing/music/close as render.py.

Usage:
    .venv-video/bin/python tools/video-week1/render_2d.py \
        --voice-dir tmp/voice --out tmp/2d-proof --only S01
"""
import argparse
import json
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
_illus_cache = {}

# eye-rest zone: caption card top edge at 33% of frame height
CARD_X0, CARD_X1 = 48, W - 48
CARD_Y0 = 640
CARD_MAX_Y1 = 1580


def load_illus(name):
    if name not in _illus_cache:
        _illus_cache[name] = Image.open(IMAGES_DIR / f"illus-{name}.jpg").convert("RGB")
    return _illus_cache[name]


# focal points tuned for the illustrations (fx, fy); fy biased up so the
# caption card (y 640+) never buries faces
FOCAL = {
    ("S01", 0): (0.42, 0.30), ("S01", 1): (0.30, 0.32),
    ("S01", 2): (0.32, 0.34), ("S01", 3): (0.48, 0.32),
    ("S01", 4): (0.55, 0.32), ("S01", 5): (0.58, 0.34),
    ("S01", 6): (0.55, 0.34),
}


def draw_pills(d, story, idx, total_beats):
    eb = font("Inter-SemiBold.ttf", 30)
    label1 = "EASYWURLD"
    w1 = d.textlength(label1, font=eb) + 48
    d.rounded_rectangle([36, 36, 36 + w1, 96], radius=18, fill=CREAM)
    d.text((60, 52), label1, font=eb, fill=GREEN)
    label2 = f"{story['id']} · {story['segment']}"
    w2 = d.textlength(label2, font=eb) + 48
    d.rounded_rectangle([36, 112, 36 + w2, 172], radius=18, fill=INK)
    d.text((60, 128), label2, font=eb, fill=CREAM)
    counter = f"{idx + 1} / {total_beats}"
    wc = d.textlength(counter, font=eb) + 48
    d.rounded_rectangle([W - 36 - wc, 36, W - 36, 96], radius=18, fill=RUST)
    d.text((W - 36 - wc + 24, 52), counter, font=eb, fill=(255, 255, 255))


def illus_beat_frame(story, beat, idx, total_beats):
    fx, fy = FOCAL.get(
        (story["id"], idx),
        (beat.get("fx", 0.5), beat.get("fy", 0.5) * 0.62),
    )
    img = cover_crop(load_illus(beat["scene"]), W, H, fx, fy)
    d = ImageDraw.Draw(img)
    draw_pills(d, story, idx, total_beats)

    pidgin = beat.get("pidgin", False)
    first = idx == 0
    size = 72 if first else 62
    fname = "Lora-Bold.ttf" if first else "Lora-SemiBold.ttf"
    pad_x, pad_y = 56, 46
    text_w = (CARD_X1 - CARD_X0) - pad_x * 2 - (36 if pidgin else 0)
    fnt = font(fname, size)
    lines = wrap(d, beat["text"], fnt, text_w)
    line_h = int(size * 1.22)
    while (CARD_Y0 + pad_y * 2 + line_h * len(lines) > CARD_MAX_Y1 or len(lines) > 4) and size > 44:
        size -= 4
        fnt = font(fname, size)
        lines = wrap(d, beat["text"], fnt, text_w)
        line_h = int(size * 1.22)

    card_h = pad_y * 2 + line_h * len(lines)
    # flat offset shadow, then the card
    d.rounded_rectangle([CARD_X0 + 10, CARD_Y0 + 12, CARD_X1 + 10, CARD_Y0 + card_h + 12],
                        radius=36, fill=INK)
    d.rounded_rectangle([CARD_X0, CARD_Y0, CARD_X1, CARD_Y0 + card_h],
                        radius=36, fill=PAPER, outline=LINE, width=2)
    text_x = CARD_X0 + pad_x
    text_y = CARD_Y0 + pad_y
    if pidgin:
        d.rectangle([text_x - 28, text_y - 2, text_x - 18, text_y - 2 + line_h * len(lines)], fill=RUST)
        text_x += 8
    y = text_y
    for line in lines:
        d.text((text_x, y), line, font=fnt, fill=RUST if pidgin else INK)
        y += line_h

    # bottom progress bar (solid ink = readable on any illustration)
    bar_y0, bar_y1 = H - 184, H - 56
    d.rounded_rectangle([CARD_X0, bar_y0, CARD_X1, bar_y1], radius=24, fill=INK)
    tick_y = bar_y0 + 34
    inner_w = (CARD_X1 - CARD_X0) - 80
    tick_w = (inner_w - (total_beats - 1) * 14) // total_beats
    for i in range(total_beats):
        x = CARD_X0 + 40 + i * (tick_w + 14)
        d.rectangle([x, tick_y, x + tick_w, tick_y + 10],
                    fill=RUST if i <= idx else (120, 124, 110))
    small = font("Inter-Regular.ttf", 28)
    d.text((CARD_X0 + 40, tick_y + 26), story["hook"], font=small, fill=(232, 228, 214))
    return img


def illus_end_frame(story, close):
    base = cover_crop(load_illus("end"), W, H, 0.5, 0.42)
    wash = Image.new("RGB", (W, H), GREEN_DEEP)
    img = Image.blend(base, wash, 0.10)
    d = ImageDraw.Draw(img)
    # close copy sits inside the illustration's cream shape (founder points at it);
    # shape is widest around y 300-550, so the whole block lives in that band
    fnt = font("Lora-Bold.ttf", 78)
    lines = wrap(d, close["line"], fnt, 690)
    y = 250
    for line in lines:
        d.text((92, y), line, font=fnt, fill=GREEN_DEEP)
        y += int(78 * 1.22)
    d.rectangle([92, y + 24, 292, y + 35], fill=RUST)
    url_font = font("Inter-SemiBold.ttf", 37)
    d.text((88, y + 54), close["url"], font=url_font, fill=RUST)
    sub = font("Inter-Regular.ttf", 28)
    d.text((88, y + 106), "Free 3-point review of your website.", font=sub, fill=(64, 70, 56))
    # footer over the dark skyline, ink-shadowed for contrast
    foot = font("Inter-Regular.ttf", 30)
    txt = "Lagos, Nigeria · info@easywurld.com.ng"
    d.text((92, H - 158), txt, font=foot, fill=INK)
    d.text((90, H - 160), txt, font=foot, fill=CREAM)
    return img


def render_story_2d(story, close, voice_path, music_path, workdir, outdir):
    slug = f"{story['id'].lower()}-{story['title'].lower().replace(' ', '-').replace(chr(39), '')}"
    slug = re.sub(r"[^a-z0-9-]", "", slug)
    vo_dur = duration_of(voice_path)
    beats = story["beats"]
    last = beats[-1]
    last_est = max(story["nominalSeconds"] - last["at"], len(last["text"].split()) / 2.4, 2.5)
    scale = vo_dur / (last["at"] + last_est)
    starts = [b["at"] * scale for b in beats]
    ends = starts[1:] + [vo_dur]

    frames_dir = (workdir / slug).resolve()
    frames_dir.mkdir(parents=True, exist_ok=True)
    segments = []
    for i, (beat, start, end) in enumerate(zip(beats, starts, ends)):
        illus_beat_frame(story, beat, i, len(beats)).save(frames_dir / f"beat-{i:02d}.png")
        segments.append((frames_dir / f"beat-{i:02d}.png", max(0.4, end - start)))
    end_img = frames_dir / "end.png"
    illus_end_frame(story, close).save(end_img)
    segments.append((end_img, close["holdSeconds"]))

    total_dur = vo_dur + close["holdSeconds"]
    silent = frames_dir / "silent.mp4"
    cmd = [FFMPEG, "-y"]
    for path, dur in segments:
        cmd += ["-loop", "1", "-t", f"{dur:.3f}", "-i", str(path)]
    concat_in = "".join(f"[{i}:v]" for i in range(len(segments)))
    cmd += ["-filter_complex", f"{concat_in}concat=n={len(segments)}:v=1:a=0,fps=25[v]",
            "-map", "[v]", "-c:v", "libx264", "-preset", "medium", "-crf", "22",
            "-pix_fmt", "yuv420p", str(silent)]
    subprocess.run(cmd, check=True, capture_output=True, text=True)

    outdir.mkdir(parents=True, exist_ok=True)
    dest = outdir / f"{slug}-2d.mp4"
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
    (outdir / f"{slug}-2d.srt").write_text("\n".join(srt) + "\n")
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
        voice = next((voice_dir / f"{story['id']}.{e}" for e in ("mp3", "wav", "m4a", "ogg")
                      if (voice_dir / f"{story['id']}.{e}").exists()), None)
        if voice is None:
            print(f"SKIP {story['id']}: no voice file in {voice_dir}", file=sys.stderr)
            continue
        dest, vo_dur = render_story_2d(story, data["close"], voice, music, workdir, outdir)
        made += 1
        print(f"OK {story['id']}  VO {vo_dur:.1f}s -> {dest} ({dest.stat().st_size // 1024} KB)")
    return 0 if made else 1


if __name__ == "__main__":
    raise SystemExit(main())
