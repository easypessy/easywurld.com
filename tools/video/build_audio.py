#!/usr/bin/env python3
"""Assemble a voiceover track to the measured profile in docs/production/voice-direction-2027-01.md.

One clip per beat in, one mastered track out:
  · clips placed on a timeline with varied gaps (never a metronome)
  · a bed under everything at about -40 dBFS so gaps never hit digital zero
  · route chain: highpass 90, -2 dB at 250, +2 dB at 4k, gentle compression
  · two-pass loudnorm to -14 LUFS / -1 dBTP, then re-measured and printed

Writes the track, a timings JSON the renderer reads, and prints the numbers.

    python3 tools/video/build_audio.py JAN-01-S1
"""

import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
OUT = os.path.join(ROOT, "docs", "renders")

# gap in seconds AFTER each beat, authored per storyboard:
# default phrase breaths 0.18-0.30; marked holds 0.5-0.9 before a reveal.
GAPS = [0.26, 0.20, 0.28, 0.20, 0.34, 0.20, 0.18, 0.42, 0.70]
END_HOLD = 2.5
BED_DB = -40.0
TARGET_I, TARGET_TP, TARGET_LRA = -14.0, -1.0, 9.0


def ffmpeg():
    import shutil

    found = shutil.which("ffmpeg")
    if found:
        return found
    import imageio_ffmpeg

    return imageio_ffmpeg.get_ffmpeg_exe()


FF = ffmpeg()


def duration(path):
    out = subprocess.run([FF, "-i", path], capture_output=True, text=True).stderr
    m = re.search(r"Duration: (\d+):(\d+):(\d+\.\d+)", out)
    if not m:
        raise SystemExit(f"cannot read duration of {path}")
    h, mi, s = m.groups()
    return int(h) * 3600 + int(mi) * 60 + float(s)


def run(args):
    p = subprocess.run(args, capture_output=True, text=True)
    if p.returncode != 0:
        sys.stderr.write(p.stderr[-3000:])
        raise SystemExit(f"ffmpeg failed: {' '.join(args[:6])}…")
    return p.stderr


def edges(path):
    """First voiced start and last voiced end, from paired silence intervals.

    TTS clips ship with a tail of 0.34-0.55 s dead air. Left in, it stacks on top
    of the authored gap and doubles every pause between beats — the exact
    "announcement" drag the analysis measured.
    """
    err = run([FF, "-hide_banner", "-nostats", "-i", path,
               "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"])
    total = duration(path)
    events = [(float(t), kind) for kind, t in
              re.findall(r"silence_(start|end): ([\d.]+)", err)]
    events.sort()
    spans, open_at = [], None
    for t, kind in events:
        if kind == "start":
            open_at = t
        elif open_at is not None:
            spans.append((open_at, t))
            open_at = None
    if open_at is not None:
        spans.append((open_at, total))
    head, tail = 0.0, total
    if spans and spans[0][0] <= 0.02:
        head = max(spans[0][1] - 0.05, 0.0)
    if spans and spans[-1][1] >= total - 0.05:
        tail = min(spans[-1][0] + 0.06, total)
    if tail - head < 0.4:  # refuse to trim a clip into nothing
        return 0.0, total
    return head, tail


def measure_loudness(path):
    err = run([FF, "-hide_banner", "-nostats", "-i", path, "-af",
               f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA={TARGET_LRA}:print_format=json",
               "-f", "null", "-"])
    blob = err[err.rfind("{"):err.rfind("}") + 1]
    return json.loads(blob)


def main():
    rid = sys.argv[1] if len(sys.argv) > 1 else "JAN-01-S1"
    slug = rid.lower().replace("-", "")
    clips = [os.path.join(OUT, "vo", f"{slug[3:]}-b{i}.mp3") for i in range(1, 10)]
    clips = [c if os.path.exists(c) else os.path.join(OUT, "vo", f"s1-b{i}.mp3")
             for i, c in enumerate(clips, start=1)]
    missing = [c for c in clips if not os.path.exists(c)]
    if missing:
        raise SystemExit(f"missing clips: {missing}")
    if len(clips) != len(GAPS):
        raise SystemExit("GAPS must match the clip count")

    # trim dead air off both ends of every clip before it goes on the timeline
    trimmed = []
    tmpdir = os.path.join(OUT, "vo", "_trim")
    os.makedirs(tmpdir, exist_ok=True)
    for i, c in enumerate(clips, start=1):
        head, tail = edges(c)
        out = os.path.join(tmpdir, os.path.basename(c).replace(".mp3", ".wav"))
        run([FF, "-y", "-hide_banner", "-loglevel", "error", "-i", c,
             "-af", f"atrim={head:.3f}:{tail:.3f},asetpts=PTS-STARTPTS",
             "-ar", "48000", out])
        trimmed.append(out)
    clips = trimmed

    durs = [duration(c) for c in clips]
    starts, t = [], 0.0
    for i, d in enumerate(durs):
        starts.append(round(t, 3))
        t += d + GAPS[i]
    audio_len = round(t, 3)
    film_len = round(audio_len + END_HOLD, 3)

    # place every clip, add the bed, mix
    inputs, filters, labels = [], [], []
    for i, c in enumerate(clips):
        inputs += ["-i", c]
    bed_index = len(clips)
    inputs += ["-f", "lavfi", "-i",
               f"anoisesrc=color=pink:sample_rate=48000:amplitude=0.05:duration={film_len}"]
    for i, s in enumerate(starts):
        ms = int(s * 1000)
        filters.append(f"[{i}:a]aresample=48000,adelay={ms}|{ms}[v{i}]")
        labels.append(f"[v{i}]")
    route = (
        "highpass=f=90,"
        "equalizer=f=250:width_type=q:w=1.0:g=-2,"
        "equalizer=f=4000:width_type=q:w=1.2:g=2,"
        "acompressor=threshold=-18dB:ratio=3:attack=12:release=180:makeup=2"
    )
    filters.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0,{route}[voice]")
    # bed: pink noise trimmed to a dull room tone, way down, faded at the very end
    bed_gain = f"volume={BED_DB}dB"
    filters.append(
        f"[{bed_index}:a]aresample=48000,lowpass=f=420,{bed_gain},"
        f"afade=t=in:st=0:d=0.4,afade=t=out:st={max(film_len - 0.8, 0):.2f}:d=0.8[bed]"
    )
    filters.append("[voice][bed]amix=inputs=2:normalize=0:duration=longest,"
                   "alimiter=limit=0.85[premix]")

    premix = os.path.join(OUT, f"{rid}-premix.wav")
    run([FF, "-y", "-hide_banner", "-loglevel", "error", *inputs,
         "-filter_complex", ";".join(filters), "-map", "[premix]",
         "-t", f"{film_len}", "-ar", "48000", premix])

    # two-pass loudness, measured on the real file afterwards
    m = measure_loudness(premix)
    final = os.path.join(OUT, f"{rid}-vo.mp3")
    norm = (f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA={TARGET_LRA}:"
            f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
            f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:"
            f"offset={m['target_offset']}:linear=true")
    run([FF, "-y", "-hide_banner", "-loglevel", "error", "-i", premix,
         "-af", norm, "-ar", "48000", "-b:a", "192k", final])
    os.remove(premix)

    after = measure_loudness(final)
    quiet = run([FF, "-hide_banner", "-nostats", "-i", final,
                 "-af", "silencedetect=noise=-38dB:d=0.15", "-f", "null", "-"])
    gaps = [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", quiet)]

    timings = {
        "id": rid,
        "audio": os.path.relpath(final, ROOT),
        "beat_starts": starts,
        "beat_durations": [round(d, 3) for d in durs],
        "gaps": GAPS,
        "audio_len": audio_len,
        "film_len": film_len,
        "end_hold": END_HOLD,
    }
    timings_path = os.path.join(OUT, f"{rid}-timings.json")
    with open(timings_path, "w", encoding="utf-8") as fh:
        json.dump(timings, fh, indent=2)
        fh.write("\n")

    print(f"voice   {sum(durs):.2f}s over {len(durs)} beats")
    print(f"gaps    median {sorted(GAPS)[len(GAPS)//2]:.2f}s  range {min(GAPS):.2f}-{max(GAPS):.2f}s")
    print(f"track   {audio_len:.2f}s + {END_HOLD}s end card = {film_len:.2f}s")
    print(f"loud    {after['input_i']} LUFS  peak {after['input_tp']} dBTP  "
          f"(target {TARGET_I} / {TARGET_TP})")
    if gaps:
        print(f"pauses  {len(gaps)} over 0.15s, median {sorted(gaps)[len(gaps)//2]:.2f}s")
    print(f"wrote   {os.path.relpath(final, ROOT)}, {os.path.relpath(timings_path, ROOT)}")


if __name__ == "__main__":
    main()
