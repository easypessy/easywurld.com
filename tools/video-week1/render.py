#!/usr/bin/env python3
"""
Easywurld Week 1 renderer — "Money first, mission second".

Input:  stories.json (approved scripts, beat timings from the brief)
        + one synthetic-voice MP3 per story in --voice-dir (S01.mp3 ...)
Output: a scheduling pack in --out:
        S01-origin/S01-origin.mp4 + Caption.txt + S01-origin.srt
        captions-all.md, schedule.csv, README.txt

Design (brand tokens from client/src/index.css):
  cream #fbe7c5 page · ink #14170f · green #144d3c / deep #0a4937
  rust #9e4e2c rule + pidgin lines · Lora headings · Inter body · JetBrains Mono labels
  1080x1920 (9:16), fixed eyebrow header on every beat, rust close line held 2.5s.

Beat timings: the brief's beat starts are scaled proportionally to the real
voiceover duration, so on-screen text tracks the narration. Check the first
render of each story before scheduling.

Audio: procedural music bed (generated here, no samples) sidechain-ducked
under the voice with ffmpeg, then loud-normalised to -14 LUFS.

Setup:  python3 -m venv .venv-video && .venv-video/bin/pip install pillow imageio-ffmpeg
Run:    .venv-video/bin/python tools/video-week1/render.py --voice-dir tmp/voice --out tmp/week1-pack
"""

import argparse
import json
import math
import re
import subprocess
import sys
import wave
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parents[2]
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FONTS = ROOT / "tools" / "render" / "fonts"
HERE = Path(__file__).resolve().parent

W, H = 1080, 1920
CREAM = (251, 231, 197)
PAPER = (251, 249, 244)
INK = (20, 23, 15)
GREEN = (20, 77, 60)
GREEN_DEEP = (10, 73, 55)
RUST = (158, 78, 44)
MUTED = (95, 102, 89)
LINE = (219, 211, 196)
IMAGES_DIR = HERE / "images"
IMG_H = 1220  # photo zone height in the 1080x1920 frame; text panel below
_scene_cache = {}


def load_scene(name):
    if name not in _scene_cache:
        _scene_cache[name] = Image.open(IMAGES_DIR / f"scene-{name}.jpg").convert("RGB")
    return _scene_cache[name]


def cover_crop(img, tw, th, fx=0.5, fy=0.5):
    """Crop img to fill tw x th, centred on focal point (fx, fy in 0..1)."""
    sw, sh = img.size
    scale = max(tw / sw, th / sh)
    nw, nh = int(sw * scale + 0.5), int(sh * scale + 0.5)
    resized = img.resize((nw, nh), Image.LANCZOS)
    x = int(min(max((nw - tw) * fx, 0), nw - tw))
    y = int(min(max((nh - th) * fy, 0), nh - th))
    return resized.crop((x, y, x + tw, y + th))


def photo_beat_frame(story, beat, idx, total_beats):
    """Visual version: invented scene photo on top, brand text panel below."""
    img = Image.new("RGB", (W, H), PAPER)
    photo = cover_crop(
        load_scene(beat["scene"]), W, IMG_H,
        beat.get("fx", 0.5), beat.get("fy", 0.5),
    )
    img.paste(photo, (0, 0))
    d = ImageDraw.Draw(img)
    d.rectangle([0, IMG_H, W, IMG_H + 10], fill=RUST)

    # eyebrow pills over the photo (solid cream = readable on any scene)
    eb = font("Inter-SemiBold.ttf", 30)
    label1 = "EASYWURLD"
    w1 = d.textlength(label1, font=eb) + 48
    d.rounded_rectangle([36, 36, 36 + w1, 96], radius=18, fill=CREAM)
    d.text((60, 52), label1, font=eb, fill=GREEN)
    label2 = f"{story['id']} · {story['segment']}"
    w2 = d.textlength(label2, font=eb) + 48
    d.rounded_rectangle([36, 112, 36 + w2, 172], radius=18, fill=(20, 23, 15))
    d.text((60, 128), label2, font=eb, fill=CREAM)
    counter = f"{idx + 1} / {total_beats}"
    wc = d.textlength(counter, font=eb) + 48
    d.rounded_rectangle([W - 36 - wc, 36, W - 36, 96], radius=18, fill=RUST)
    d.text((W - 36 - wc + 24, 52), counter, font=eb, fill=(255, 255, 255))

    pidgin = beat.get("pidgin", False)
    first = idx == 0
    size = 74 if first else 62
    fname = "Lora-Bold.ttf" if first else "Lora-SemiBold.ttf"
    fnt = font(fname, size)
    lines = wrap(d, beat["text"], fnt, W - 180)
    max_panel_h = 430
    while (len(lines) * int(size * 1.22) > max_panel_h or len(lines) > 5) and size > 42:
        size -= 4
        fnt = font(fname, size)
        lines = wrap(d, beat["text"], fnt, W - 180)
    line_h = int(size * 1.22)
    y = IMG_H + 64
    text_x = 90
    if pidgin:
        d.rectangle([90, y - 6, 98, y - 6 + line_h * len(lines)], fill=RUST)
        text_x = 122
    for line in lines:
        d.text((text_x, y), line, font=fnt, fill=RUST if pidgin else INK)
        y += line_h

    tick_y = H - 200
    tick_w = (W - 180 - (total_beats - 1) * 14) // total_beats
    for i in range(total_beats):
        x = 90 + i * (tick_w + 14)
        d.rectangle([x, tick_y, x + tick_w, tick_y + 10], fill=RUST if i <= idx else LINE)
    small = font("Inter-Regular.ttf", 30)
    d.text((90, tick_y + 32), story["hook"], font=small, fill=MUTED)
    return img


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=fnt) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def beat_frame(story, beat, idx, total_beats):
    if beat.get("scene"):
        return photo_beat_frame(story, beat, idx, total_beats)
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    # top band: cream strip + mono eyebrow + rust rule (the "fixed open")
    d.rectangle([0, 0, W, 240], fill=CREAM)
    d.rectangle([0, 240, W, 248], fill=RUST)
    eyebrow = font("Inter-SemiBold.ttf", 34)
    d.text((90, 92), "EASYWURLD", font=eyebrow, fill=GREEN)
    d.text((90, 148), f"{story['id']} · {story['segment']}", font=eyebrow, fill=MUTED)
    # beat counter, top right in mono-style (Inter)
    counter = f"{idx + 1} / {total_beats}"
    cw = d.textlength(counter, font=eyebrow)
    d.text((W - 90 - cw, 92), counter, font=eyebrow, fill=RUST)

    pidgin = beat.get("pidgin", False)
    first = idx == 0
    size = 84 if first else 72
    fname = "Lora-Bold.ttf" if first else "Lora-SemiBold.ttf"
    fnt = font(fname, size)
    colour = RUST if pidgin else INK
    lines = wrap(d, beat["text"], fnt, W - 180)
    # shrink if it would overflow the middle zone
    while len(lines) > 6 and size > 48:
        size -= 6
        fnt = font(fname, size)
        lines = wrap(d, beat["text"], fnt, W - 180)

    line_h = int(size * 1.22)
    total_h = line_h * len(lines)
    y = (H - total_h) // 2 + 60
    if pidgin:
        d.rectangle([90, y - 18, 98, y - 18 + total_h], fill=RUST)
    for line in lines:
        d.text((90, y), line, font=fnt, fill=colour)
        y += line_h

    # bottom: beat ticks + hook reminder in mono
    tick_y = H - 210
    tick_w = (W - 180 - (total_beats - 1) * 14) // total_beats
    for i in range(total_beats):
        x = 90 + i * (tick_w + 14)
        d.rectangle([x, tick_y, x + tick_w, tick_y + 10], fill=RUST if i <= idx else LINE)
    small = font("Inter-Regular.ttf", 30)
    d.text((90, tick_y + 34), story["hook"], font=small, fill=MUTED)
    return img


def end_frame(story, close):
    # sunrise Lagos street scene under a deep-green wash (same close, now visual)
    base = cover_crop(load_scene("street"), W, H, 0.5, 0.5)
    wash = Image.new("RGB", (W, H), GREEN_DEEP)
    img = Image.blend(base, wash, 0.82)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 248], fill=GREEN)
    # soften the header into the wash
    for yy in range(248, 340):
        t = (yy - 248) / 92
        d.rectangle([0, yy, W, yy + 1], fill=tuple(
            int(GREEN[i] + (GREEN_DEEP[i] - GREEN[i]) * t) for i in range(3)))
    d.rectangle([0, 248, W, 256], fill=RUST)
    eyebrow = font("Inter-SemiBold.ttf", 34)
    d.text((90, 92), "EASYWURLD", font=eyebrow, fill=CREAM)
    d.text((90, 148), f"{story['id']} · {story['segment']}", font=eyebrow, fill=(210, 220, 205))

    fnt = font("Lora-Bold.ttf", 88)
    lines = wrap(d, close["line"], fnt, W - 180)
    y = 760
    for line in lines:
        d.text((90, y), line, font=fnt, fill=(251, 249, 244))
        y += int(88 * 1.22)
    d.rectangle([90, y + 30, 290, y + 40], fill=RUST)
    url_font = font("Inter-SemiBold.ttf", 46)
    d.text((90, y + 80), close["url"], font=url_font, fill=CREAM)
    sub = font("Inter-Regular.ttf", 32)
    d.text((90, y + 150), "Free 3-point review of your website.", font=sub, fill=(210, 220, 205))
    d.text((90, H - 170), "Lagos, Nigeria · info@easywurld.com.ng", font=sub, fill=(170, 190, 175))
    return img


def duration_of(path):
    out = subprocess.run(
        [FFMPEG, "-i", str(path)], capture_output=True, text=True
    ).stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", out)
    if not m:
        raise RuntimeError(f"could not read duration of {path}")
    return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))


def make_music(path, seconds=40, sr=44100):
    """Warm procedural pad: Am7 - F - C - G, soft sine partials, slow swells."""
    chords = [
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 349.23],
        [196.0, 261.63, 329.63, 392.0],
        [196.0, 246.94, 293.66, 392.0],
    ]
    chord_len = 4.0
    n = int(sr * seconds)
    frames = bytearray()
    for i in range(n):
        t = i / sr
        ci = int(t // chord_len) % len(chords)
        local = (t % chord_len) / chord_len
        env = math.sin(math.pi * min(1.0, local * 1.15)) ** 1.5
        val = 0.0
        for f in chords[ci]:
            val += math.sin(2 * math.pi * f * t) * 0.16
            val += math.sin(2 * math.pi * f * 2 * t) * 0.045
        # gentle picked top note every half second
        step = int(t * 2) % 4
        pick_t = (t * 2) % 1.0
        pick_f = chords[ci][step] * 2
        val += math.sin(2 * math.pi * pick_f * t) * math.exp(-pick_t * 4) * 0.05
        val *= 0.55 * env
        v = int(max(-1.0, min(1.0, val)) * 32767)
        frames += int(v).to_bytes(2, "little", signed=True) * 2
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(bytes(frames))


def srt_time(s):
    h = int(s // 3600)
    m = int(s % 3600 // 60)
    sec = s % 60
    return f"{h:02d}:{m:02d}:{sec:05.2f}".replace(".", ",")


def render_story(story, close, voice_path, music_path, workdir, outdir):
    slug = f"{story['id'].lower()}-{story['title'].lower().replace(' ', '-').replace(chr(39), '')}"
    slug = re.sub(r"[^a-z0-9-]", "", slug)
    vo_dur = duration_of(voice_path)
    beats = story["beats"]
    last = beats[-1]
    last_est = max(
        story["nominalSeconds"] - last["at"],
        len(last["text"].split()) / 2.4,
        2.5,
    )
    content_nominal = last["at"] + last_est
    scale = vo_dur / content_nominal
    starts = [b["at"] * scale for b in beats]
    ends = starts[1:] + [vo_dur]

    frames_dir = (workdir / slug).resolve()
    frames_dir.mkdir(parents=True, exist_ok=True)
    segments = []  # (image path, seconds)
    for i, (beat, start, end) in enumerate(zip(beats, starts, ends)):
        img = beat_frame(story, beat, i, len(beats))
        p = frames_dir / f"beat-{i:02d}.png"
        img.save(p)
        segments.append((p, max(0.4, end - start)))
    end_img = frames_dir / "end.png"
    end_frame(story, close).save(end_img)
    segments.append((end_img, close["holdSeconds"]))

    total_dur = vo_dur + close["holdSeconds"]
    silent = frames_dir / "silent.mp4"
    cmd = [FFMPEG, "-y"]
    for path, dur in segments:
        cmd += ["-loop", "1", "-t", f"{dur:.3f}", "-i", str(path)]
    concat_in = "".join(f"[{i}:v]" for i in range(len(segments)))
    cmd += [
        "-filter_complex", f"{concat_in}concat=n={len(segments)}:v=1:a=0,fps=25[v]",
        "-map", "[v]", "-c:v", "libx264", "-preset", "medium", "-crf", "22",
        "-pix_fmt", "yuv420p", str(silent),
    ]
    subprocess.run(cmd, check=True, capture_output=True, text=True)

    out_dir = outdir / f"{story['id']} {story['segment'].title()} — {story['title']}"
    out_dir.mkdir(parents=True, exist_ok=True)
    dest = out_dir / f"{slug}.mp4"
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

    (out_dir / "Caption.txt").write_text(story["caption"] + "\n")
    srt = []
    for i, (beat, start, end) in enumerate(zip(beats, starts, ends), 1):
        srt.append(
            f"{i}\n{srt_time(start)} --> {srt_time(end)}\n{beat['text']}\n"
        )
    (out_dir / f"{slug}.srt").write_text("\n".join(srt) + "\n")
    (out_dir / "script.txt").write_text(
        f"{story['id']} · {story['segment']} — {story['title']}\n"
        f"Hook: {story['hook']}\n\n"
        + "\n".join(b["text"] for b in beats)
        + "\n"
    )
    return dest, out_dir, slug, vo_dur


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice-dir", required=True, help="folder with S01.mp3 .. S07.mp3")
    ap.add_argument("--out", required=True, help="pack output folder")
    ap.add_argument("--only", default=None, help="comma list, e.g. S01,S06")
    args = ap.parse_args()

    data = json.loads((HERE / "stories.json").read_text())
    voice_dir = Path(args.voice_dir)
    outdir = Path(args.out)
    outdir.mkdir(parents=True, exist_ok=True)
    workdir = outdir / "_frames"
    workdir.mkdir(exist_ok=True)
    music = workdir / "music-bed.wav"
    if not music.exists():
        make_music(music)

    wanted = set(args.only.split(",")) if args.only else None
    made = []
    for story in data["stories"]:
        if wanted and story["id"] not in wanted:
            continue
        voice = None
        for ext in ("mp3", "wav", "m4a", "ogg"):
            cand = voice_dir / f"{story['id']}.{ext}"
            if cand.exists():
                voice = cand
                break
        if voice is None:
            print(f"SKIP {story['id']}: no voice file in {voice_dir}", file=sys.stderr)
            continue
        dest, folder, slug, vo_dur = render_story(
            story, data["close"], voice, music, workdir, outdir
        )
        made.append((story, folder, slug, vo_dur))
        print(f"OK {story['id']}  VO {vo_dur:.1f}s  -> {dest}  ({dest.stat().st_size // 1024} KB)")

    if not made:
        print("Nothing rendered. Generate the voice files first (see README in this folder).", file=sys.stderr)
        return 1

    # combined captions + schedule
    cap = ["# Easywurld Week 1 — captions (copy-paste ready)", "",
           "Money first, mission second. Post in this order, one per day.",
           "Every video closes on the same line: easywurld.com.ng/free-review", ""]
    sched = ["Day,Video,Hook,Suggested title,File,Caption file,Status"]
    for day, (story, folder, slug, vo_dur) in enumerate(made, 1):
        cap += [f"---\n\n## Day {day} · {story['id']} {story['segment']} — \"{story['title']}\"",
                f"File: `{folder.name}/{slug}.mp4` · Voiceover {vo_dur:.0f}s + {data['close']['holdSeconds']:.0f}s close", "",
                "**Caption (copy-paste):**", "", story["caption"], "",
                f"**First comment:** {story['firstComment']}", ""]
        sched.append(
            f"{day},{story['id']},{story['hook']},\"{story['title']}\",{folder.name}/{slug}.mp4,{folder.name}/Caption.txt,ready"
        )
    (outdir / "captions-all.md").write_text("\n".join(cap) + "\n")
    (outdir / "schedule.csv").write_text("\n".join(sched) + "\n")
    (outdir / "README.txt").write_text(
        "EASYWURLD — WEEK 1: MONEY FIRST, MISSION SECOND\n"
        "==============================================\n\n"
        "Post in order, one per day: S01 to S07.\n"
        "Each folder has the video, Caption.txt (copy-paste), an .srt subtitle\n"
        "file and script.txt. captions-all.md has everything in one place.\n\n"
        "Every video ends the same way: rust line + easywurld.com.ng/free-review,\n"
        "held 2.5 seconds.\n\n"
        "S06 points to the published nine-point handover standard:\n"
        "easywurld.com.ng/handover\n\n"
        "BEFORE SCHEDULING\n"
        "- Watch each video once with sound. On-screen beat timings are scaled\n"
        "  from the approved script timings to the narration length, so check\n"
        "  that text and voice line up.\n"
        "- Setup: .venv-video/bin/python tools/video-week1/render.py \\\n"
        "    --voice-dir tmp/voice --out tmp/week1-pack\n\n"
        "RED LINES (from the brief)\n"
        "- Never say \"conglomerate\" or \"ecosystem\" on camera.\n"
        "- No \"we've helped N businesses\", no income or ranking promises.\n"
        "- No client name or logo without written permission.\n"
        "- No Iman Gadzhi name-drop in these videos.\n"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
