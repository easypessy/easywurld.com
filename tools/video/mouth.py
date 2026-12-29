#!/usr/bin/env python3
"""Lip sync for the host: generated mouth states, driven by the voice.

The mouth is **not drawn on top of the portrait**. Each pose has three whole
illustrations generated together in one character strip — closed, part-open,
wide — so the face is the same drawing in all three and the swap cannot morph
him. `tools/video/build_host_strips.py` cuts and aligns those states; this module
only chooses between them.

    states(pose)             -> [closed, part-open, wide] images for one pose
    envelope(audio, fps)     -> openness 0..1 for every video frame

The envelope comes from the actual voiceover, so the mouth follows the sound
rather than a guessed loop. The gate sits above the piano bed, so the mouth
closes in the pauses instead of flapping through them.
"""

import array
import math
import os
import shutil
import subprocess

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
HOST = os.path.join(ROOT, "video", "host")

LEVELS = 3              # closed, part-open, wide
GATE_DB = -30.0         # below this it is the music bed, not speech (bed peaks ≈ -32)
FULL_DB = -10.0         # at or above this the mouth is wide open (voice median ≈ -19)


def states(pose="neutral", height=760):
    """The three generated mouth states of one pose, keyed and scaled."""
    out = []
    for i in range(LEVELS):
        path = os.path.join(HOST, f"host-{pose}-m{i}.png")
        if not os.path.exists(path):
            return []
        out.append(_key_and_scale(Image.open(path).convert("RGBA"), height))
    return out


def _key_and_scale(img, height):
    """Flat white background becomes transparent; bust scaled to `height`."""
    px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, _ = px[x, y]
            if r > 244 and g > 244 and b > 244:
                px[x, y] = (r, g, b, 0)
            elif r > 236 and g > 236 and b > 236:
                px[x, y] = (r, g, b, int(255 * (244 - max(r, g, b)) / 8))
    ratio = height / img.height
    return img.resize((int(img.width * ratio), height), Image.LANCZOS)


def envelope(audio_path, fps, rate=16000):
    """Per-frame openness 0..1 read from the finished mix."""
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
        levels.append(min(max((db - GATE_DB) / (FULL_DB - GATE_DB), 0.0), 1.0))

    # one frame of lead-in so the mouth is already open when the sound lands
    smoothed = []
    for i, v in enumerate(levels):
        nxt = levels[i + 1] if i + 1 < len(levels) else v
        smoothed.append(max(v, nxt * 0.6))
    return smoothed


def level_index(openness):
    return min(int(round(openness * (LEVELS - 1))), LEVELS - 1)
