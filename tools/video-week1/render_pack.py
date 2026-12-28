#!/usr/bin/env python3
"""Batch renderer for January content-pack posts (professor style).
Reads tools/calendar-january/content-pack.json, renders the requested post
ids with synthetic VO from --voice-dir, and marks them rendered in the pack.

Usage:
    .venv-video/bin/python tools/video-week1/render_pack.py \
        --ids JAN-01-S2,JAN-01-S3 --out tmp/rendered
    .venv-video/bin/python tools/video-week1/render_pack.py --next 10 --out tmp/rendered
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import render_prof as rp  # noqa: E402
from render import FFMPEG, W, H, font, duration_of, make_music, srt_time  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402

PACK = ROOT / "tools/calendar-january/content-pack.json"
CLOSE = json.loads((HERE / "stories.json").read_text())["close"]
HOST_PATTERN = ["neutral", "point", "present", "point", "neutral"]


def snap_wide(voice_path, starts, vo_dur, window=2.2):
    mids = rp.silence_midpoints(voice_path)
    snapped = [0.0]
    for s in starts[1:]:
        cands = [m for m in mids if abs(m - s) <= window and m > snapped[-1] + 0.8]
        snapped.append(min(cands, key=lambda m: abs(m - s)) if cands else s)
    for i in range(1, len(snapped)):
        snapped[i] = max(snapped[i], snapped[i - 1] + 0.9)
    if len(snapped) > 1:
        snapped[-1] = min(snapped[-1], vo_dur - 1.0)
    return snapped


def word_starts(beats, vo_dur):
    words = [len(b["text"].split()) for b in beats]
    tot = sum(words) or 1
    starts, acc = [0.0], 0
    for w in words[:-1]:
        acc += w
        starts.append(vo_dur * acc / tot)
    return starts


def sentence_png(post, beat, idx):
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(canvas)
    rust = set()
    if idx < len(post.get("rust_words", [])):
        rust = set(post["rust_words"][idx])
    if idx == 0:
        fnt = font("Inter-SemiBold.ttf", 76)
        rp.draw_rich_text(d, beat["text"], 90, 300, fnt, 920, rust)
    elif beat.get("pidgin"):
        fnt = font("Lora-Bold.ttf", 68)
        rp.draw_rich_text(d, beat["text"], 90, 310, fnt, 920, {"money"}, base=rp.RUST)
    else:
        fnt = font("Lora-SemiBold.ttf", 60)
        rp.draw_rich_text(d, beat["text"], 90, 310, fnt, 920, rust)
    bbox = canvas.getbbox()
    return canvas.crop(bbox), bbox[0], bbox[1]


def clean_label(lab):
    return re.sub(r"[^A-Za-z0-9 +'\-].*$", "", lab).strip().rstrip("-").strip() or "BEAT"


def post_elements(post, idx):
    """Generic mid-beat builds from the pack's element plan."""
    cx = W // 2
    plan = post.get("element_plan", [])
    if idx == 1 and plan:
        txt = " ".join(str(plan[0].get("text", "")).split()[:6])
        if txt:
            return [(rp.pill_el([(txt, False)]), 90, 820, 0.25)]
    if idx == 2 and len(plan) > 1:
        txt = str(plan[1].get("text", ""))[:44]
        if txt:
            b = rp.box_with_text(600, 150, [txt], seed=abs(hash(post["id"])) % 997)
            return [(b, cx - b.width // 2, 830, 0.30)]
    if idx == 3:
        words = post["beats"][idx]["text"].split()
        txt = " ".join(words[:5]).rstrip(".")
        if txt:
            return [(rp.pill_el([(txt, False)]), 90, 820, 0.30)]
    return []


def render_post(post, voice_base, music_path, workdir, outdir):
    pid = post["id"]
    slug = pid.lower()
    beats = post["beats"]
    pseudo = {"id": pid, "beats": beats, "segment": post["segment"], "hook": post["hook"]}
    rp.STRIP_LABELS[pid] = [clean_label(x) for x in post["strip_labels"]]

    tight = voice_base.parent / f"{pid}-tight.mp3"
    if not tight.exists():
        rp.tighten_voice(voice_base, tight)
    vo_dur = duration_of(tight)
    starts = snap_wide(tight, word_starts(beats, vo_dur), vo_dur)
    ends = starts[1:] + [vo_dur]

    frames_dir = (workdir / slug).resolve()
    frames_dir.mkdir(parents=True, exist_ok=True)
    seg_specs = []
    for i, (beat, start, end) in enumerate(zip(beats, starts, ends)):
        dur = max(0.4, end - start)
        base_p = frames_dir / f"beat-{i:02d}.png"
        rp.prof_beat_base(pseudo, beat, i, len(beats)).save(base_p)
        host_p = frames_dir / f"beat-{i:02d}-host.png"
        rp.host_sprite(HOST_PATTERN[i % len(HOST_PATTERN)]).save(host_p)
        els = []
        s_img, sx, sy = sentence_png(post, beat, i)
        sent_p = frames_dir / f"beat-{i:02d}-sent.png"
        s_img.save(sent_p)
        els.append((sent_p, sx, sy, 0.0, 0.30, 24))
        for j, (elim, ex, ey, frac) in enumerate(post_elements(post, i)):
            ep = frames_dir / f"beat-{i:02d}-el{j}.png"
            elim.save(ep)
            els.append((ep, ex, ey, frac * dur, 0.45, 56))
        seg_specs.append((base_p, host_p, rp.timer_clamp(els, dur), dur))
    end_p = frames_dir / "end.png"
    rp.prof_end_frame(pseudo, CLOSE).save(end_p)
    host_end = rp.host_sprite("point")
    host_end = host_end.resize((int(host_end.width * 1.28), int(host_end.height * 1.28)), Image.LANCZOS)
    host_end_p = frames_dir / "end-host.png"
    host_end.save(host_end_p)
    seg_specs.append((end_p, host_end_p, [], CLOSE["holdSeconds"]))

    total_dur = vo_dur + CLOSE["holdSeconds"]
    silent = frames_dir / "silent.mp4"
    inputs = []
    for base_p, host_p, els, dur in seg_specs:
        inputs.append((str(base_p), dur))
        inputs.append((str(host_p), dur))
        for (ep, ex, ey, app, fd, rise) in els:
            inputs.append((str(ep), dur))
    cmd = [FFMPEG, "-y"]
    for path, dur in inputs:
        cmd += ["-loop", "1", "-t", f"{dur:.3f}", "-i", path]
    filts, el_cursor, seg_outputs, in_i = [], 0, [], 0
    for si, (base_p, host_p, els, dur) in enumerate(seg_specs):
        prev = f"{in_i}:v"; in_i += 1
        host_i = in_i; in_i += 1
        filts.append(f"[{prev}][{host_i}:v]overlay=16:'H-h+24+sin(2*PI*t/2.2)*5'[hv{si}]")
        prev = f"hv{si}"
        for (ep, ex, ey, app, fd, rise) in els:
            filts.append(f"[{in_i}:v]format=rgba,fade=t=in:st={app:.3f}:d={fd:.2f}:alpha=1[el{el_cursor}]")
            yexpr = f"{ey} + {rise}*pow(1-clip((t-{app:.3f})/{fd:.2f},0,1),3)"
            filts.append(f"[{prev}][el{el_cursor}]overlay={ex}:'{yexpr}':enable='between(t,{max(app - 0.02, 0):.3f},{dur:.3f})'[v{el_cursor}]")
            prev = f"v{el_cursor}"
            el_cursor += 1
            in_i += 1
        seg_outputs.append(f"[{prev}]")
    filts.append("".join(seg_outputs) + f"concat=n={len(seg_outputs)}:v=1:a=0,fps=25[v]")
    cmd += ["-filter_complex", ";".join(filts), "-map", "[v]",
            "-c:v", "libx264", "-preset", "medium", "-crf", "20",
            "-pix_fmt", "yuv420p", str(silent)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"{pid} silent render failed:\n{r.stderr[-3000:]}")

    outdir.mkdir(parents=True, exist_ok=True)
    dest = outdir / f"{slug}.mp4"
    fade_out_at = max(0.0, total_dur - 1.6)
    filt = (
        f"[1:a]aresample=44100,asplit=2[vo_sc][vo_mix];"
        f"[2:a]aresample=44100,atrim=0:{total_dur:.2f},"
        f"afade=t=in:st=0:d=1.2,afade=t=out:st={fade_out_at:.2f}:d=1.6,volume=0.85[mus0];"
        f"[mus0][vo_sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=250[mus];"
        f"[mus][vo_mix]amix=inputs=2:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[aout]"
    )
    r = subprocess.run(
        [FFMPEG, "-y", "-i", str(silent), "-i", str(tight), "-i", str(music_path),
         "-filter_complex", filt, "-map", "0:v", "-map", "[aout]",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", f"{total_dur:.2f}",
         "-movflags", "+faststart", str(dest)],
        capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"{pid} mix failed:\n{r.stderr[-2000:]}")
    srt = [f"{i}\n{srt_time(s)} --> {srt_time(e)}\n{b['text']}\n"
           for i, (b, s, e) in enumerate(zip(beats, starts, ends), 1)]
    (outdir / f"{slug}.srt").write_text("\n".join(srt) + "\n")
    print("starts:", [round(s, 2) for s in starts])
    return dest, vo_dur


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ids", default="")
    ap.add_argument("--next", type=int, default=0)
    ap.add_argument("--voice-dir", default=str(ROOT / "tmp/voice-pack"))
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    pack = json.loads(PACK.read_text())
    by_id = {p["id"]: p for p in pack}
    if args.next:
        todo = [p for p in pack if not p["render_status"].startswith("rendered")][:args.next]
        ids = [p["id"] for p in todo]
    else:
        ids = [s.strip() for s in args.ids.split(",") if s.strip()]

    voice_dir, outdir = Path(args.voice_dir), Path(args.out)
    outdir.mkdir(parents=True, exist_ok=True)
    workdir = outdir / "_frames"
    workdir.mkdir(exist_ok=True)
    music = workdir / "music-bed.wav"
    if not music.exists():
        make_music(music)

    done = []
    for pid in ids:
        post = by_id.get(pid)
        voice = voice_dir / f"{pid}.mp3"
        if post is None or not voice.exists():
            print(f"SKIP {pid}: post or voice missing ({voice})", file=sys.stderr)
            continue
        dest, vo_dur = render_post(post, voice, music, workdir, outdir)
        post["render_status"] = "rendered — professor style"
        done.append(pid)
        print(f"OK {pid}  VO {vo_dur:.1f}s -> {dest.name} ({dest.stat().st_size // 1024} KB)")
    if done:
        PACK.write_text(json.dumps(pack, ensure_ascii=False, indent=1))
        print(f"pack updated: {len(done)} marked rendered")
    return 0 if done else 1


if __name__ == "__main__":
    raise SystemExit(main())
