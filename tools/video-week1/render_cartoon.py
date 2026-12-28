#!/usr/bin/env python3
"""
Cartoon proof renderer — Week 1 S01 with a MOVING founder character.

This is the "code-rendered" format: no AI video generator anywhere.
  1. Python (Pillow/numpy) keys the cream background out of the generated
     character pose sheets -> transparent PNG sprites (point + walk, flipped).
  2. The v2 photo beat frames are rebuilt with render.py's layout.
  3. FFmpeg overlay expressions animate the sprite per beat:
     walk in (bobbing) -> stop -> point pose at the prop -> next beat.
     Positions are timed to the same scaled beat timings as the narration.
  4. Segments are concatenated and mixed with the voiceover + procedural
     music bed (sidechain ducking) exactly like render.py.

Run (voice file first, voice-01 sample):
  .venv-video/bin/python tools/video-week1/render_cartoon.py \
      --voice tmp/voice/S01.mp3 --out tmp/cartoon-proof/s01-cartoon-proof.mp4

Movement score for S01 (centre-of-frame fractions):
  beat 1 laptop night   enter left -> centre-left, point right at laptop
  beat 2 no backup      walk right along the desk, point right
  beat 3 pidgin market  enter left -> walk across market, point right
  beat 4 shopkeeper     walk to centre, flipped point left at the shopkeeper
  beat 5 customers      walk right along the queue, point right
  beat 6 honest start   walk back to centre, point right
  beat 7 bigger         walk right toward the sunrise street, point forward
  end card              walk in, point at the free-review pill area
"""

import argparse
import importlib.util
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("render", HERE / "render.py")
render = importlib.util.module_from_spec(spec)
spec.loader.exec_module(render)

FFMPEG = render.FFMPEG
SPRITES = HERE / "images" / "sprites"
CHAR_H = 560          # character height on screen (px, 1080x1920 frame)
BASE_Y = render.IMG_H - CHAR_H + 24   # feet just above the text panel rule

# (start_cx, end_cx, point_flipped) per beat, fractions of frame width
MOVES = [
    (-0.05, 0.36, False),
    (0.36, 0.60, False),
    (-0.02, 0.30, False),
    (0.30, 0.52, True),
    (0.52, 0.76, False),
    (0.76, 0.44, False),
    (0.44, 0.88, False),
]
END_MOVE = (-0.05, 0.66, False)


def make_sprite(src, dst):
    """Key the plain cream background out of a pose JPG -> transparent PNG."""
    if dst.exists():
        return dst
    img = Image.open(src).convert("RGB")
    a = np.asarray(img).astype(np.float32)
    h, w, _ = a.shape
    border = np.concatenate([
        a[0].reshape(-1, 3), a[-1].reshape(-1, 3),
        a[:, 0].reshape(-1, 3), a[:, -1].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    dist = np.sqrt(((a - bg) ** 2).sum(axis=2))
    alpha = np.clip((dist - 16) / 26, 0, 1) * 255
    rgba = np.dstack([a, alpha]).astype(np.uint8)
    out = Image.fromarray(rgba, "RGBA")
    bbox = out.getbbox()
    if bbox:
        pad = 12
        bbox = (max(0, bbox[0] - pad), max(0, bbox[1] - pad),
                min(w, bbox[2] + pad), min(h, bbox[3] + pad))
        out = out.crop(bbox)
    out.save(dst)
    return dst


def ensure_sprites():
    SPRITES.mkdir(parents=True, exist_ok=True)
    made = {}
    for name, src in [("point", "cartoon-founder-pose.jpg"),
                      ("walk", "cartoon-founder-walk.jpg")]:
        p = make_sprite(HERE / "images" / src, SPRITES / f"{name}.png")
        made[name] = p
        flip = SPRITES / f"{name}-flip.png"
        if not flip.exists():
            Image.open(p).transpose(Image.FLIP_LEFT_RIGHT).save(flip)
        made[name + "_flip"] = flip
    return made


def segment(base_png, walk_png, point_png, dur, start_cx, end_cx,
            walk_dur, out_mp4, base_y=BASE_Y):
    """One beat: walking sprite crosses, then pointing sprite takes over."""
    p = f"min(t/{walk_dur:.2f},1)"
    smooth = f"({p}*{p}*(3-2*{p}))"
    x_walk = f"main_w*({start_cx:.3f}+({end_cx - start_cx:.3f})*{smooth})-overlay_w/2"
    x_point = f"main_w*{end_cx:.3f}-overlay_w/2"
    y_walk = f"{base_y}-(lt(t,{walk_dur:.2f})*abs(sin(t*9))*10)"
    filt = (
        f"[1:v]scale=-1:{CHAR_H},format=rgba[walk];"
        f"[2:v]scale=-1:{CHAR_H},format=rgba[point];"
        f"[0:v][walk]overlay=x='{x_walk}':y='{y_walk}':"
        f"enable='between(t,0,{walk_dur:.2f})':eof_action=pass[v1];"
        f"[v1][point]overlay=x='{x_point}':y='{base_y}':"
        f"enable='gte(t,{walk_dur:.2f})':eof_action=pass[vout]"
    )
    cmd = [FFMPEG, "-y",
           "-loop", "1", "-framerate", "25", "-t", f"{dur:.3f}", "-i", str(base_png),
           "-loop", "1", "-framerate", "25", "-t", f"{dur:.3f}", "-i", str(walk_png),
           "-loop", "1", "-framerate", "25", "-t", f"{dur:.3f}", "-i", str(point_png),
           "-filter_complex", filt, "-map", "[vout]",
           "-c:v", "libx264", "-preset", "medium", "-crf", "19",
           "-pix_fmt", "yuv420p", "-r", "25", str(out_mp4)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"segment failed: {r.stderr[-1500:]}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--story", default="S01")
    args = ap.parse_args()

    data = json.loads((HERE / "stories.json").read_text())
    story = next(s for s in data["stories"] if s["id"] == args.story)
    close = data["close"]
    sprites = ensure_sprites()
    print({k: v.name for k, v in sprites.items()})

    voice = Path(args.voice)
    vo_dur = render.duration_of(voice)
    beats = story["beats"]
    assert len(MOVES) == len(beats)
    last = beats[-1]
    last_est = max(story["nominalSeconds"] - last["at"],
                   len(last["text"].split()) / 2.4, 2.5)
    scale = vo_dur / (last["at"] + last_est)
    starts = [b["at"] * scale for b in beats]
    ends = starts[1:] + [vo_dur]

    work = Path(args.out).parent / "_cartoon_frames"
    work.mkdir(parents=True, exist_ok=True)
    seg_paths = []
    for i, (beat, start, end) in enumerate(zip(beats, starts, ends)):
        dur = max(0.5, end - start)
        base = work / f"beat-{i:02d}.png"
        render.beat_frame(story, beat, i, len(beats)).save(base)
        s_cx, e_cx, p_flip = MOVES[i]
        walk_png = sprites["walk_flip"] if e_cx < s_cx else sprites["walk"]
        point_png = sprites["point_flip"] if p_flip else sprites["point"]
        seg = work / f"seg-{i:02d}.mp4"
        segment(base, walk_png, point_png, dur, s_cx, e_cx,
                min(1.4, dur * 0.45), seg)
        seg_paths.append(seg)
        print(f"beat {i+1}: {dur:.1f}s {start_cx if False else ''}cx {s_cx}->{e_cx} point_flip={p_flip}")

    # end card: walk in and point at the pill side
    end_base = work / "end.png"
    render.end_frame(story, close).save(end_base)
    end_seg = work / "seg-end.mp4"
    segment(end_base, sprites["walk"], sprites["point"],
            close["holdSeconds"], END_MOVE[0], END_MOVE[1], 1.2, end_seg,
            base_y=render.H - CHAR_H - 110)
    seg_paths.append(end_seg)

    list_path = work / "concat.txt"
    list_path.write_text(
        "".join(f"file '{p.resolve()}'\n" for p in seg_paths))
    silent = work / "silent.mp4"
    subprocess.run([FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", str(list_path),
                    "-c:v", "libx264", "-preset", "medium", "-crf", "19",
                    "-pix_fmt", "yuv420p", "-r", "25", str(silent)],
                   check=True, capture_output=True, text=True)

    total = vo_dur + close["holdSeconds"]
    music = work / "music-bed.wav"
    if not music.exists():
        render.make_music(music)
    fade_at = max(0.0, total - 1.6)
    filt = (
        f"[1:a]aresample=44100,asplit=2[vo_sc][vo_mix];"
        f"[2:a]aresample=44100,atrim=0:{total:.2f},"
        f"afade=t=in:st=0:d=1.2,afade=t=out:st={fade_at:.2f}:d=1.6,volume=0.85[mus0];"
        f"[mus0][vo_sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=250[mus];"
        f"[mus][vo_mix]amix=inputs=2:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[aout]"
    )
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    r = subprocess.run([FFMPEG, "-y", "-i", str(silent), "-i", str(voice),
                        "-i", str(music), "-filter_complex", filt,
                        "-map", "0:v", "-map", "[aout]", "-c:v", "copy",
                        "-c:a", "aac", "-b:a", "160k", "-t", f"{total:.2f}",
                        "-movflags", "+faststart", str(out)],
                       capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(r.stderr[-2000:])
    print(f"OK {out} ({out.stat().st_size // 1024} KB, VO {vo_dur:.1f}s + close)")
    # beat mids for a contact strip
    mids = [round(s + (e - s) * 0.7, 2) for s, e in zip(starts, ends)]
    print("beat mids:", mids)


if __name__ == "__main__":
    main()
