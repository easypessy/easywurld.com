#!/usr/bin/env python3
"""Assemble a voiceover track to the measured profile in docs/production/voice-direction-2027-01.md.

One clip per beat in, one mastered film mix out:

  · clips placed on a timeline with varied gaps (never a metronome), dead air trimmed
  · a public-domain classical piano bed, ducked 15 dB under the voice (sidechain)
  · pencil-mark SFX on every beat start, one soft whoosh under the open and the end card
  · voice route chain: highpass 90, -2 dB at 250, +2 dB at 4k, gentle compression
  · two-pass loudnorm to -14 LUFS / -1 dBTP, then re-measured and printed

Writes the mix, a timings JSON the renderer reads, and prints the numbers.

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
# re-cut 29 Dec for the new script's rhythm: short lines get the longer hold
# ("I needed money." lands harder with silence after it than with speed).
GAPS = [0.30, 0.42, 0.26, 0.24, 0.40, 0.30, 0.26, 0.34, 0.70]
END_HOLD = 2.5
FLOOR_DB = -52.0          # noise floor: gaps never hit digital zero
TARGET_I, TARGET_TP, TARGET_LRA = -14.0, -1.0, 9.0

# Music: Chopin, Nocturne Op. 15 No. 1 — Luke Faulkner, CC0. See video/music/CREDITS.md
MUSIC = os.path.join(ROOT, "video", "music", "chopin-nocturne-op15-no1.mp3")
MUSIC_OFFSET = 6.0        # start into the piece, past the settling bars
MUSIC_UNDER_DB = 12.0     # bed sits this far under the voice's integrated loudness

SFX = {
    "tick": ("sine=frequency=1180:duration=0.055",
             "afade=t=in:st=0:d=0.004,afade=t=out:st=0.012:d=0.043,volume=0.9"),
    "whoosh": ("anoisesrc=color=pink:duration=0.60:amplitude=0.6",
               "highpass=f=600,lowpass=f=4600,afade=t=in:st=0:d=0.16,"
               "afade=t=out:st=0.20:d=0.40,volume=0.9"),
}
# kept low: a transient tick sets the true peak of the whole mix, and a peak-led
# mix cannot be pushed to -14 LUFS without breaking the -1 dBTP ceiling.
SFX_LEVEL = {"tick": 0.038, "whoosh": 0.055}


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


def build_sfx(name, out, seconds):
    src, chain = SFX[name]
    run([FF, "-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi",
         "-i", src, "-af", chain, "-t", f"{seconds}", "-ar", "48000", out])
    return out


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
    if not os.path.exists(MUSIC):
        raise SystemExit(f"missing music bed: {MUSIC}")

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

    # ---- pass 1: voice only, on the timeline, through the route chain ----
    inputs, filters, labels = [], [], []
    for i, c in enumerate(clips):
        inputs += ["-i", c]
    floor_i = len(clips)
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
        "acompressor=threshold=-18dB:ratio=3:attack=12:release=180:makeup=2,"
        # peak-taming before the master: the voice's own transients are what stop
        # the mix reaching -14 LUFS while -1 dBTP holds.
        "alimiter=limit=0.45:attack=5:release=50:level=false"
    )
    filters.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0,{route}[voice]")
    filters.append(
        f"[{floor_i}:a]aresample=48000,lowpass=f=420,volume={FLOOR_DB}dB[floor]"
    )
    filters.append("[voice][floor]amix=inputs=2:normalize=0:duration=longest[vo]")

    voice_wav = os.path.join(OUT, f"{rid}-voice.wav")
    run([FF, "-y", "-hide_banner", "-loglevel", "error", *inputs,
         "-filter_complex", ";".join(filters), "-map", "[vo]",
         "-t", f"{film_len}", "-ar", "48000", voice_wav])

    # ---- music: measure the segment, then park it a fixed distance under the voice ----
    music_wav = os.path.join(OUT, f"{rid}-music.wav")
    run([FF, "-y", "-hide_banner", "-loglevel", "error", "-stream_loop", "-1",
         "-i", MUSIC, "-af",
         f"atrim={MUSIC_OFFSET}:{MUSIC_OFFSET + film_len},asetpts=PTS-STARTPTS,"
         "aresample=48000,highpass=f=70", "-t", f"{film_len}", music_wav])
    v_lufs = float(measure_loudness(voice_wav)["input_i"])
    m_lufs = float(measure_loudness(music_wav)["input_i"])
    music_gain = (v_lufs - MUSIC_UNDER_DB) - m_lufs
    music_gain = max(min(music_gain, 6.0), -40.0)  # never louder than the voice

    # ---- sfx: pencil mark on every beat, air under the open and the close ----
    sfx_dir = os.path.join(OUT, "sfx")
    os.makedirs(sfx_dir, exist_ok=True)
    tick = build_sfx("tick", os.path.join(sfx_dir, "tick.wav"), 0.06)
    whoosh = build_sfx("whoosh", os.path.join(sfx_dir, "whoosh.wav"), 0.60)
    events = [(tick, s, "tick") for s in starts]
    events.append((whoosh, 0.0, "whoosh"))
    events.append((whoosh, max(film_len - END_HOLD - 0.25, 0.0), "whoosh"))

    sfx_inputs = [x for path, _, _ in events for x in ("-i", path)]
    OFF = 2  # input 0 is the voice, input 1 the music
    mix = [
        "[0:a]asplit=2[vo][vk]",
        f"[1:a]volume={music_gain:.2f}dB,"
        f"afade=t=in:st=0:d=1.2,"
        f"afade=t=out:st={max(film_len - 2.0, 0):.2f}:d=2.0[mus]",
        "[mus][vk]sidechaincompress=threshold=0.025:ratio=6:attack=25:release=420:"
        "makeup=1[musd]",
    ]
    sfx_labels = []
    for j, (_, at, kind) in enumerate(events):
        ms = int(at * 1000)
        mix.append(f"[{OFF + j}:a]aresample=48000,volume={SFX_LEVEL[kind]},"
                   f"adelay={ms}|{ms}[s{j}]")
        sfx_labels.append(f"[s{j}]")
    mix.append(f"{''.join(sfx_labels)}amix=inputs={len(sfx_labels)}:normalize=0:"
               f"duration=longest,apad=whole_dur={film_len}[sfx]")
    mix.append("[vo][musd][sfx]amix=inputs=3:normalize=0:duration=longest[premix]")

    mix_inputs = ["-i", voice_wav, "-i", music_wav] + sfx_inputs

    premix = os.path.join(OUT, f"{rid}-premix.wav")
    run([FF, "-y", "-hide_banner", "-loglevel", "error", *mix_inputs,
         "-filter_complex", ";".join(mix), "-map", "[premix]",
         "-t", f"{film_len}", "-ar", "48000", premix])

    voice_gaps = run([FF, "-hide_banner", "-nostats", "-i", voice_wav,
                      "-af", "silencedetect=noise=-38dB:d=0.15", "-f", "null", "-"])
    voice_gaps = [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", voice_gaps)]

    m = measure_loudness(premix)
    final = os.path.join(OUT, f"{rid}-vo.mp3")
    norm = (f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA={TARGET_LRA}:"
            f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
            f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:"
            f"offset={m['target_offset']}:linear=true")
    run([FF, "-y", "-hide_banner", "-loglevel", "error", "-i", premix,
         "-af", norm, "-ar", "48000", "-b:a", "192k", final])

    # loudnorm's linear pass lands within a few tenths; close the last gap so the
    # delivered file really is -14 LUFS, and never let the peak cross -1 dBTP.
    after = measure_loudness(final)
    for _ in range(3):
        delta = TARGET_I - float(after["input_i"])
        if abs(delta) < 0.15:
            break
        delta = min(delta, TARGET_TP - float(after["input_tp"]) + 0.0)
        if abs(delta) < 0.15:
            break
        run([FF, "-y", "-hide_banner", "-loglevel", "error", "-i", premix,
             "-af", f"{norm},volume={delta:.2f}dB,alimiter=limit=0.891:level=false",
             "-ar", "48000", "-b:a", "192k", final])
        after = measure_loudness(final)

    for tmp in (premix, music_wav, voice_wav):
        if os.path.exists(tmp):
            os.remove(tmp)
    gaps = voice_gaps

    timings = {
        "id": rid,
        "audio": os.path.relpath(final, ROOT),
        "beat_starts": starts,
        "beat_durations": [round(d, 3) for d in durs],
        "gaps": GAPS,
        "audio_len": audio_len,
        "film_len": film_len,
        "end_hold": END_HOLD,
        "music": {
            "file": os.path.relpath(MUSIC, ROOT),
            "licence": "CC0 1.0 — Luke Faulkner / Musopen, via Wikimedia Commons",
            "under_db": MUSIC_UNDER_DB,
            "offset": MUSIC_OFFSET,
        },
        "sfx": {
            "tick": sum(1 for e in events if e[2] == "tick"),
            "whoosh": sum(1 for e in events if e[2] == "whoosh"),
        },
    }
    timings_path = os.path.join(OUT, f"{rid}-timings.json")
    with open(timings_path, "w", encoding="utf-8") as fh:
        json.dump(timings, fh, indent=2)
        fh.write("\n")

    print(f"voice   {sum(durs):.2f}s over {len(durs)} beats")
    print(f"gaps    median {sorted(GAPS)[len(GAPS) // 2]:.2f}s  "
          f"range {min(GAPS):.2f}-{max(GAPS):.2f}s")
    print(f"track   {audio_len:.2f}s + {END_HOLD}s end card = {film_len:.2f}s")
    print(f"music   Chopin Nocturne Op.15/1 (CC0)  voice {v_lufs:.1f} LUFS  "
          f"music {m_lufs:.1f} LUFS  gain {music_gain:+.1f} dB "
          f"= {v_lufs - MUSIC_UNDER_DB:.1f} LUFS target")
    print(f"sfx     {timings['sfx']['tick']} ticks, {timings['sfx']['whoosh']} whooshes")
    print(f"loud    {after['input_i']} LUFS  peak {after['input_tp']} dBTP  "
          f"(target {TARGET_I} / {TARGET_TP})")
    if gaps:
        print(f"pauses  {len(gaps)} over 0.15s in the voice stem, "
              f"median {sorted(gaps)[len(gaps) // 2]:.2f}s")
    print(f"wrote   {os.path.relpath(final, ROOT)}, {os.path.relpath(timings_path, ROOT)}")


if __name__ == "__main__":
    main()
