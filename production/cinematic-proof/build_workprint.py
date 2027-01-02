#!/usr/bin/env python3
"""Cinematic proof workprint — make-the-film skill steps 2-3.
Custom Pillow/NumPy renderer: realistic generated stills + slow push-ins,
crossfade, kinetic titles, film grain, vignette, letterbox; voice-00 + synth
score mixed on the same clock in NumPy; frames piped to ffmpeg (libx264).
540x960 workprint @24fps, ~11.2s. Sources: shot1-pointing.png, shot2-tap.png,
voice clips from production/d01-rework/vo/line1.mp3 + line8.mp3."""
import math, subprocess, wave, struct
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = "production/cinematic-proof"
FF = "production/engine/node_modules/@ffmpeg-installer/linux-x64/ffmpeg"
W, H, FPS = 540, 960, 24
DUR = 11.2
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SANSB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
GREEN_DARK = (13, 52, 40)
CREAM = (245, 235, 215)
GOLD = (212, 175, 55)

def cover(path):
    im = Image.open(path).convert("RGB")
    s = max(W / im.width, H / im.height)
    im = im.resize((math.ceil(im.width * s), math.ceil(im.height * s)), Image.LANCZOS)
    x = (im.width - W) // 2; y = (im.height - H) // 2
    return im.crop((x, y, x + W, y + H))

shot1, shot2 = cover(f"{HERE}/shot1-pointing.png"), cover(f"{HERE}/shot2-tap.png")

# precomputed vignette + warm grade
yy, xx = np.mgrid[0:H, 0:W]
rr = np.sqrt(((xx - W/2) / (W/2))**2 + ((yy - H/2) / (H/2))**2)
vig = np.clip(1.0 - 0.28 * np.maximum(0, rr - 0.55)**2 * 2.2, 0.62, 1.0)[..., None]

def zoomed(im, z, cx=0.5, cy=0.46):
    cw, ch = int(W / z), int(H / z)
    x = int(np.clip(cx * W - cw/2, 0, W - cw)); y = int(np.clip(cy * H - ch/2, 0, H - ch))
    return im.crop((x, y, x + cw, y + ch)).resize((W, H), Image.LANCZOS)

def smooth(t):
    t = min(1.0, max(0.0, t)); return t * t * (3 - 2 * t)

def phrase_alpha(t, t0, t1, t2, t3):
    if t < t0 or t > t3: return 0.0
    if t < t1: return smooth((t - t0) / (t1 - t0))
    if t < t2: return 1.0
    return 1.0 - smooth((t - t2) / (t3 - t2))

def draw_text_center(dr, y, text, font, fill, alpha):
    if alpha <= 0.01: return
    bbox = dr.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    a = int(255 * alpha)
    dr.text(((W - tw)/2 + 3, y + 3), text, font=font, fill=(0, 0, 0, int(a * 0.55)))
    dr.text(((W - tw)/2, y), text, font=font, fill=fill + (a,))

def render_frame(t, rng):
    # shot timing: shot1 0-5.2 push-in; xfade 5.2-5.8; shot2 push-in to 11.2
    if t < 5.5:
        z = 1.00 + 0.07 * smooth(t / 5.5)
        base = zoomed(shot1, z)
        if t > 5.2:
            a = smooth((t - 5.2) / 0.6)
            other = zoomed(shot2, 1.02 + 0.05 * smooth((t - 5.5) / 5.7))
            base = Image.blend(base, other, a)
    else:
        z = 1.02 + 0.07 * smooth((t - 5.5) / 5.7)
        base = zoomed(shot2, z)
    arr = np.asarray(base).astype(np.float32)
    arr[..., 0] *= 1.03; arr[..., 2] *= 0.97                      # warm grade
    arr *= vig
    noise = rng.normal(0, 3.2, (H, W, 1)).astype(np.float32)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    img = Image.fromarray(arr).convert("RGBA")
    dr = ImageDraw.Draw(img)
    f_kin = ImageFont.truetype(SERIF, 29)
    f_kin2 = ImageFont.truetype(SERIF, 35)
    f_sub = ImageFont.truetype(SANSB, 19)
    # kinetic phrases (below top letterbox bar)
    a1 = phrase_alpha(t, 0.5, 1.0, 2.4, 2.9)
    draw_text_center(dr, 118 - int(14 * (1 - a1)), "Your product post loaded.", f_kin, CREAM, a1)
    a2 = phrase_alpha(t, 2.8, 3.3, 4.7, 5.2)
    draw_text_center(dr, 168 - int(14 * (1 - a2)), "The offer did not.", f_kin2, GOLD, a2)
    a3 = phrase_alpha(t, 6.2, 6.7, 9.6, 10.1)
    draw_text_center(dr, 128 - int(14 * (1 - a3)), "Put it in text.", f_kin2, GOLD, a3)
    # subtitle band above bottom letterbox
    a4 = phrase_alpha(t, 6.2, 6.6, 10.4, 10.9)
    if a4 > 0.01:
        txt = "Real details in readable text"
        bbox = dr.textbbox((0, 0), txt, font=f_sub); tw = bbox[2] - bbox[0]
        x0 = (W - tw) / 2 - 22; y0 = 852
        dr.rounded_rectangle([x0, y0, x0 + tw + 44, y0 + 46], radius=12,
                             fill=GREEN_DARK + (int(235 * a4),))
        dr.text(((W - tw)/2, y0 + 11), txt, font=f_sub, fill=(255, 255, 255, int(255 * a4)))
    # letterbox bars + close fade
    dr.rectangle([0, 0, W, 54], fill=(0, 0, 0, 255))
    dr.rectangle([0, H - 54, W, H], fill=(0, 0, 0, 255))
    if t > 10.8:
        dr.rectangle([0, 0, W, H], fill=(0, 0, 0, int(200 * smooth((t - 10.8) / 0.4))))
    return img.convert("RGB")

# ---- audio: synth pad score + voice-00 lines on the same clock ----
def decode_mp3(path):
    subprocess.run([FF, "-v", "error", "-y", "-i", path, "-f", "wav", "-ac", "1", "-ar", "44100", "/tmp/v.wav"], check=True)
    with wave.open("/tmp/v.wav") as w:
        n = w.getnframes(); raw = w.readframes(n)
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0

SR = 44100
total = int(DUR * SR)
music = np.zeros(total, dtype=np.float32)
chords = [([146.83, 174.61, 220.0, 329.63], 73.42), ([174.61, 220.0, 261.63, 329.63], 87.31), ([130.81, 196.0, 293.66, 329.63], 65.41)]
tt = np.arange(total) / SR
for i, (freqs, bass) in enumerate(chords):
    seg = (tt >= i * 3.8) & (tt < (i + 1) * 3.8 + (DUR if i == 2 else 0))
    if i == 2: seg = tt >= 7.6
    pad = sum(np.sin(2 * np.pi * f * tt[k] + k * 0.7) / (k + 1.5) for k, f in enumerate(freqs)) if False else None
    p = np.zeros(total)
    for k, f in enumerate(freqs):
        p += np.sin(2 * np.pi * f * tt + k * 0.7) / (k + 1.5)
    p += np.sin(2 * np.pi * bass * tt) * 0.32
    music += np.where(seg, p, 0).astype(np.float32)
music *= 0.055 * np.minimum(1, tt / 0.8) * np.minimum(1, (DUR - tt) / 1.2)

mix = music.copy()
def place(voice, at_s, gain=0.95):
    s0 = int(at_s * SR); n = min(len(voice), total - s0)
    mix[s0:s0+n] += voice[:n] * gain
place(decode_mp3("production/d01-rework/vo/line1.mp3"), 0.4)
place(decode_mp3("production/d01-rework/vo/line8.mp3"), 5.9)
# soft tap click at 6.15s
s0 = int(6.15 * SR)
for i in range(int(0.06 * SR)):
    mix[s0+i] += math.sin(2 * math.pi * 1350 * i / SR) * 0.12 * math.exp(-i / SR / 0.02)
mix = np.tanh(mix * 1.05) / 1.05
peak = np.max(np.abs(mix)); mix *= (10 ** (-3.2 / 20)) / peak
stereo = np.stack([mix, mix], axis=1)
pcm = (np.clip(stereo, -1, 1) * 32767).astype(np.int16)
with wave.open("/tmp/proof-audio.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print(f"audio: peak {20*math.log10(np.max(np.abs(mix))):.1f} dBFS, RMS {20*math.log10(np.sqrt(np.mean(mix**2))):.1f} dBFS")

# ---- render frames -> ffmpeg ----
out = f"{HERE}/JAN27-CINEMATIC-PROOF-WORKPRINT.mp4"
cmd = [FF, "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
       "-i", "pipe:0", "-i", "/tmp/proof-audio.wav", "-c:v", "libx264", "-pix_fmt", "yuv420p",
       "-crf", "18", "-preset", "medium", "-c:a", "aac", "-shortest", out]
proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
rng = np.random.default_rng(7)
nframes = int(DUR * FPS)
stills = {1.6: "stills", 3.8: "stills", 7.5: "stills", 10.2: "stills"}
import os; os.makedirs(f"{HERE}/stills", exist_ok=True)
for i in range(nframes):
    t = i / FPS
    fr = render_frame(t, rng)
    if any(abs(t - k) < 1/FPS for k in stills):
        fr.save(f"{HERE}/stills/f{t:.1f}s.png")
    proc.stdin.write(fr.tobytes())
proc.stdin.close(); proc.wait()
print("rendered", out, "frames", nframes)
