#!/usr/bin/env python3
"""Mouth shapes and voice envelope for the cartoon host.

The host is a flat-shaded illustration, so the mouth is drawn into the same
artwork rather than regenerated: an open aperture in the same ink, teeth and
tongue at the same flat colours. Facial identity is untouched — only the band
between the upper lip line (y≈357) and the smile line (y≈388) changes.

Two functions do the work:

    variants(img)            -> [closed, ..., wide] six levels of one pose
    envelope(audio, fps)     -> openness 0..1 for every video frame

The envelope comes from the actual voiceover, so the mouth is driven by the
sound, not by a guessed loop. Silence reads as a closed mouth because the gate
sits above the music bed.
"""

import array
import math
import subprocess

from PIL import Image, ImageDraw

# Measured per pose from the artwork (1248x832). The three busts are not framed
# identically — the pointing pose is closer to camera — so each needs its own
# aperture box or the mouth lands beside the face.
MOUTH = {
    "neutral": (658, 742, 358),
    "point":   (508, 590, 340),
    "present": (592, 692, 320),
}
LEVELS = 6              # closed + 5 openings
GATE_DB = -30.0         # below this it is the music bed, not speech (bed peaks ≈ -32)
FULL_DB = -10.0         # at or above this the mouth is wide open (voice median sits ≈ -19)


def _shape(openness, pose="neutral"):
    x0, x1, top = MOUTH.get(pose, MOUTH["neutral"])
    bottom = top + 4 + 21 * openness
    return x0, top, x1, bottom


def draw_mouth(img, openness, pose="neutral"):
    """Return a copy of img with the mouth at `openness` (0 closed .. 1 wide)."""
    out = img.copy()
    if openness <= 0.02:
        return out
    x0, top, x1, bottom = _shape(openness, pose)
    d = ImageDraw.Draw(out)
    d.rounded_rectangle([x0, top, x1, bottom], radius=(bottom - top) / 2,
                        fill=(38, 19, 16, 255), outline=(15, 11, 10, 255), width=4)
    if openness > 0.45:     # a hint of upper teeth, never a white bar
        d.rounded_rectangle([x0 + 14, top + 4, x1 - 14, top + 9], radius=2,
                            fill=(176, 163, 148, 255))
    if bottom - top > 15:
        d.ellipse([x0 + 22, bottom - (bottom - top) * 0.40, x1 - 22, bottom - 4],
                  fill=(120, 55, 49, 255))
    return out


def variants(img, pose="neutral"):
    """One image per mouth level, closed first. Built once, swapped per frame."""
    return [draw_mouth(img, i / (LEVELS - 1), pose) for i in range(LEVELS)]


def envelope(audio_path, fps, rate=16000):
    """Per-frame openness 0..1 read from the finished mix.

    The film's own audio is decoded to mono PCM and measured in windows the
    length of one video frame, so frame N always sees the sound at frame N.
    """
    import shutil

    ff = shutil.which("ffmpeg")
    if not ff:
        import imageio_ffmpeg

        ff = imageio_ffmpeg.get_ffmpeg_exe()

    raw = subprocess.run(
        [ff, "-v", "error", "-i", audio_path, "-ac", "1", "-ar", str(rate),
         "-f", "s16le", "-"],
        capture_output=True, check=True).stdout
    samples = array.array("h")
    samples.frombytes(raw[: len(raw) - len(raw) % 2])

    win = max(int(rate / fps), 1)
    levels = []
    for start in range(0, len(samples), win):
        chunk = samples[start:start + win]
        if not chunk:
            break
        rms = math.sqrt(sum(s * s for s in chunk) / len(chunk)) / 32768.0
        db = 20 * math.log10(rms + 1e-9)
        level = (db - GATE_DB) / (FULL_DB - GATE_DB)
        levels.append(min(max(level, 0.0), 1.0))

    # light smoothing: one frame of lead-in so the mouth is open when the sound lands
    smoothed = []
    for i, v in enumerate(levels):
        nxt = levels[i + 1] if i + 1 < len(levels) else v
        smoothed.append(max(v, nxt * 0.6))
    return smoothed


def level_index(openness):
    return min(int(round(openness * (LEVELS - 1))), LEVELS - 1)
