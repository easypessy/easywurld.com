#!/usr/bin/env python3
"""JAN27 D01 — REALISTIC CINEMATIC RENDER (make-the-film workflow, full film).
Custom Pillow/NumPy renderer over AI-generated photoreal presenter stills
(same approved EW-PRESENTER-01 character): talking-head segments with gentle
mouth-shape blending + breathing, pointing/tap shots, glass-phone close-ups,
bounded ITU glass stat panels, crossfade transitions, one warm grade with
grain/vignette/letterbox. Voice-00 nine lines (approved D01 rework script)
+ synthesized pad score on the same clock (timeline.json, 1460f @30fps).
Output: JAN27-D01-NOPRESENTER-1080.mp4 (1080x1920)."""
# v2 (owner 2 Jan): NO presenter at all. The glass phone is the subject:
# post loads -> offer missing -> rows light in text -> readable with playback off.
import json, math, os, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = "production/cinematic-proof"
FF = "production/engine/node_modules/@ffmpeg-installer/linux-x64/ffmpeg"
W, H, FPS = 1080, 1920, 30
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SANSB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
CREAM = (245, 235, 215); GOLD = (212, 175, 55); GREEN_D = (13, 52, 40)
BAR = 108

with open("production/d01-rework/timeline.json") as fh:
    TL = json.load(fh)
TOTAL = TL["totalFrames"]
def L(i): return TL["scenes"][i - 1]["start"]

def cover(name):
    im = Image.open(f"{HERE}/{name}").convert("RGB")
    s = max(W / im.width, H / im.height)
    im = im.resize((math.ceil(im.width * s), math.ceil(im.height * s)), Image.LANCZOS)
    x = (im.width - W) // 2; y = (im.height - H) // 2
    return im.crop((x, y, x + W, y + H))

IMG = {k: cover(v) for k, v in {
    "broll": "broll-glassphone.png", "wide": "nopres-wide.png"}.items()}
# blurred dark studio bg for stat panels
BG = IMG["broll"].resize((135, 240), Image.LANCZOS).resize((W, H), Image.LANCZOS)
BG = Image.eval(BG, lambda v: int(v * 0.45))

yy, xx = np.mgrid[0:H, 0:W]
rr = np.sqrt(((xx - W/2) / (W/2))**2 + ((yy - H/2) / (H/2))**2)
VIG = np.clip(1.0 - 0.30 * np.maximum(0, rr - 0.5)**2 * 2.0, 0.6, 1.0)[..., None].astype(np.float32)

def smooth(t):
    t = min(1.0, max(0.0, t)); return t * t * (3 - 2 * t)

LAST_BOX = (0, 0, W, H)
def zoomed(key, z, cx=0.5, cy=0.46, sway_t=0.0):
    global LAST_BOX
    im = IMG[key]
    cx += 0.004 * math.sin(2 * math.pi * 0.13 * sway_t)
    cy += 0.003 * math.sin(2 * math.pi * 0.17 * sway_t)
    cw, ch = int(W / z), int(H / z)
    x = int(np.clip(cx * W - cw/2, 0, W - cw)); y = int(np.clip(cy * H - ch/2, 0, H - ch))
    LAST_BOX = (x, y, cw, ch)
    return im.crop((x, y, x + cw, y + ch)).resize((W, H), Image.LANCZOS), (x, y, cw, ch)

def map_pt(box, px, py):
    x, y, cw, ch = box
    return ((px - x) / cw * W, (py - y) / ch * H)

def talk_frame(t, t0, t1, speaking=True, z0=1.0, z1=1.06):
    p = smooth((t - t0) / max(1, (t1 - t0)))
    z = z0 + (z1 - z0) * p
    z *= 1 + 0.006 * math.sin(2 * math.pi * 0.25 * t)  # breathing
    a, box = zoomed("tA", z, sway_t=t)
    if speaking:
        amp = 0.5 + 0.5 * math.sin(2 * math.pi * 1.7 * t)
        b, _ = zoomed("tB", z, sway_t=t)
        a = Image.blend(a, b, 0.18 + 0.55 * amp)
    return a, box

def phrase(t, t0, t1, t2, t3):
    if t < t0 or t > t3: return 0.0
    if t < t1: return smooth((t - t0) / (t1 - t0))
    if t < t2: return 1.0
    return 1.0 - smooth((t - t2) / (t3 - t2))

def kinetic(dr, y, text, size, color, a):
    if a <= 0.01: return
    f = ImageFont.truetype(SERIF, size)
    bbox = dr.textbbox((0, 0), text, font=f); tw = bbox[2] - bbox[0]
    x = (W - tw) / 2
    dr.text((x + 4, y + 5), text, font=f, fill=(0, 0, 0, int(150 * a)))
    dr.text((x, y), text, font=f, fill=color + (int(255 * a),))

def subtitle(dr, text, a):
    if a <= 0.01: return
    f = ImageFont.truetype(SANSB, 40)
    bbox = dr.textbbox((0, 0), text, font=f); tw = bbox[2] - bbox[0]
    x0 = (W - tw) / 2 - 40; y0 = 1688
    dr.rounded_rectangle([x0, y0, x0 + tw + 80, y0 + 84], radius=22, fill=GREEN_D + (int(238 * a),))
    dr.text(((W - tw)/2, y0 + 20), text, font=f, fill=(255, 255, 255, int(255 * a)))

SUBS = [(0, 106, "Product post loaded — offer missing"), (118, 261, "Caption: watch for details"),
        (273, 400, "Closes it. Looks for three things."), (412, 531, "Offer · Conditions · Contact"),
        (543, 735, "ITU 2026 · World 76%"), (747, 934, "Africa region 42% · bounded"),
        (946, 1086, "Figures don't explain one stall"), (1098, 1250, "Real details in readable text"),
        (1262, 1403, "Playback off: what can you read?")]
def sub_alpha(t):
    for s, e, txt in SUBS:
        if s <= t < e:
            return txt, min(smooth((t - s) / 8), smooth((e - t) / 8)) if t > s else smooth((t - s) / 8)
    return "", 0.0

def glass_rows(dr, t, lit_from):
    labels = ["OFFER", "CONDITIONS", "CONTACT"]
    sx, sy = map_pt(LAST_BOX, 400, 1040); ex, ey = map_pt(LAST_BOX, 760, 1356)
    x0, y0 = int(sx), int(sy); ww, hh, gap = int(ex - sx), int((ey - sy - 52) / 3), 26
    for i, lab in enumerate(labels):
        p = smooth((t - (lit_from + i * 34)) / 30)
        y = y0 + i * (hh + gap)
        fillc = (20, 60, 48, int(210 * max(p, 0.25))) if lit_from else (15, 25, 22, 150)
        dr.rounded_rectangle([x0, y, x0 + ww, y + hh], radius=18, fill=fillc,
                             outline=(212, 175, 55, int(255 * p)) if p > 0.01 else (200, 200, 200, 120), width=3)
        f = ImageFont.truetype(SANSB, max(24, min(40, int(36 * W / LAST_BOX[2]))))
        dr.text((x0 + 30, y + hh // 2 - 22), lab, font=f, fill=(255, 255, 255, int(120 + 135 * p)))
        if p < 0.5:
            dr.text((x0 + ww - 52, y + hh // 2 - 26), "?", font=ImageFont.truetype(SANSB, 44), fill=(220, 220, 220, 170))
        elif p > 0.6:
            dr.text((x0 + ww - 64, y + hh // 2 - 24), "✓", font=ImageFont.truetype(SANSB, 42), fill=GOLD + (255,))

def stat_panel(dr, t, big, small, source, note, a):
    if a <= 0.01: return
    x0, y0, x1, y1 = 120, 620, 960, 1200
    dr.rounded_rectangle([x0, y0, x1, y1], radius=36, fill=(10, 30, 24, int(185 * a)),
                         outline=GOLD + (int(200 * a),), width=3)
    cx = W / 2
    def ctr(y, txt, size, font, col):
        f = ImageFont.truetype(font, size); bb = dr.textbbox((0, 0), txt, font=f)
        dr.text((cx - (bb[2]-bb[0])/2, y), txt, font=f, fill=col + (int(255 * a),))
    ctr(770, big, 84, SERIF, CREAM)
    ctr(920, small, 40, SANSB, CREAM)
    ctr(995, source, 34, SANSB, (190, 210, 198))
    if note: ctr(1075, note, 32, SANSB, GOLD)

def seg_frame(seg, t, rng):
    """Render segment seg (1..9) at frame t. No presenter: the glass phone carries every beat."""
    if seg == 1:  # wide: the post loaded, the offer did not
        p = smooth((t - L(1)) / (L(2) - L(1)))
        img, _ = zoomed("wide", 1.0 + 0.12 * p, cx=0.5, cy=0.42, sway_t=t)
    elif seg == 2:  # push into the hanging video close-up
        p = smooth((t - L(2)) / (L(3) - L(2)))
        img, _ = zoomed("broll", 1.04 + 0.16 * p, cx=0.5, cy=0.40, sway_t=t)
    elif seg == 3:  # pull back: visitor looks for three things (rows unlit in overlays)
        p = smooth((t - L(3)) / (L(4) - L(3)))
        img, _ = zoomed("broll", 1.16 - 0.14 * p, cx=0.5, cy=0.47, sway_t=t)
    elif seg in (4,):  # rows light up in sequence
        p = smooth((t - L(4)) / (L(5) - L(4)))
        img, _ = zoomed("broll", 1.0 + 0.07 * p, cx=0.5, cy=0.47, sway_t=t)
    elif seg in (5, 6):
        img = BG.copy()
    elif seg == 7:  # wide again, dimmed: figures cannot explain one stall
        p = smooth((t - L(7)) / (L(8) - L(7)))
        img, _ = zoomed("wide", 1.10 - 0.08 * p, cx=0.5, cy=0.42, sway_t=t)
        img = img.point(lambda v: int(v * 0.68))
    elif seg == 8:  # phone bright, rows light again in text, pulse on the first row
        p = smooth((t - L(8)) / (L(9) - L(8)))
        img, box = zoomed("broll", 1.0 + 0.08 * p, cx=0.5, cy=0.47, sway_t=t)
        img = img.point(lambda v: min(255, int(v * 1.10)))
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        dr = ImageDraw.Draw(layer)
        gx, gy = map_pt(box, 0.54 * W, 0.565 * H)
        pulse = 0.6 + 0.4 * math.sin(2 * math.pi * 1.4 * t / FPS)
        for r, al in [(58, 25), (40, 50), (24, 90)]:
            rr2 = r * pulse
            dr.ellipse([gx - rr2, gy - rr2, gx + rr2, gy + rr2], outline=GOLD + (al,), width=5)
        img = Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB")
    elif seg == 9:  # bright wide ending: everything readable, playback off
        p = smooth((t - L(9)) / (TOTAL - L(9)))
        img, _ = zoomed("wide", 1.0 + 0.06 * p, cx=0.5, cy=0.44, sway_t=t)
        img = img.point(lambda v: min(255, int(v * 1.08)))
    else:
        img, _ = zoomed("wide", 1.0, sway_t=t)
    return img

def overlays(dr, t):
    # kinetics per segment
    if t < L(2):
        kinetic(dr, 165, "Your product post loaded.", 58, CREAM, phrase(t, 8, 26, 44, 58))
        kinetic(dr, 245, "The offer did not.", 66, GOLD, phrase(t, 56, 74, 96, 112))
    elif t < L(3):
        kinetic(dr, 175, "The video hangs.", 66, CREAM, phrase(t, 136, 156, 230, 255))
    elif t < L(4):
        kinetic(dr, 165, "Looking for three things.", 56, CREAM, phrase(t, 290, 312, 375, 400))
        glass_rows(dr, t, lit_from=10**9)  # dashed unlit rows (looking for them)
    elif t < L(5):
        kinetic(dr, 175, "Three things.", 60, GOLD, phrase(t, 425, 447, 510, 532))
        glass_rows(dr, t, lit_from=L(4) + 6)
    elif t < L(6):
        kinetic(dr, 165, "World: 76%", 64, CREAM, phrase(t, 560, 582, 700, 730))
        a = min(smooth((t - (L(5) + 12)) / 30), 1 - smooth((t - (L(6) - 26)) / 26) if t > L(6) - 26 else 1)
        stat_panel(dr, t, "WORLD 76%", "internet use · 2026", "ITU · FACTS AND FIGURES 2026", "population estimate", a)
    elif t < L(7):
        kinetic(dr, 165, "Africa region: 42%", 58, CREAM, phrase(t, 764, 786, 900, 930))
        a = min(smooth((t - (L(6) + 12)) / 30), 1 - smooth((t - (L(7) - 26)) / 26) if t > L(7) - 26 else 1)
        stat_panel(dr, t, "AFRICA 42%", "ITU Africa region · 2026", "ITU · NOT NIGERIA ALONE", "Not buyers · not connection quality", a)
    elif t < L(8):
        kinetic(dr, 165, "Those figures cannot tell you why.", 52, CREAM, phrase(t, 962, 984, 1060, 1085))
    elif t < L(9):
        kinetic(dr, 165, "Put it in text.", 70, GOLD, phrase(t, 1112, 1136, 1220, 1248))
        glass_rows(dr, t, lit_from=L(8) + 16)
    else:
        kinetic(dr, 165, "Playback off.", 62, CREAM, phrase(t, 1274, 1296, 1328, 1350))
        kinetic(dr, 245, "What can you read?", 62, GOLD, phrase(t, 1352, 1374, 1400, 1430))
        # self-check pills
        labs = ["Offer is readable", "Conditions are readable", "Contact route is monitored"]
        for i, lab in enumerate(labs):
            p = smooth((t - (1370 + i * 24)) / 16)
            if p <= 0.01: continue
            y = 1000 + i * 104
            f = ImageFont.truetype(SANSB, 38)
            tw = dr.textbbox((0, 0), lab, font=f); tw = tw[2] - tw[0]
            ww = tw + 150; x0 = int(W / 2 - ww / 2); x1 = x0 + ww
            dr.rounded_rectangle([x0, y, x1, y + 80], radius=20, fill=(13, 52, 40, int(220 * p)))
            dr.text((x0 + 34, y + 20), lab, font=f, fill=(255, 255, 255, int(255 * p)))
            if p > 0.5:
                dr.text((x1 - 78, y + 16), "✓", font=ImageFont.truetype(SANSB, 44), fill=GOLD + (255,))
        # New Year badge
        a = smooth((t - 1360) / 24)
        if a > 0.01:
            f = ImageFont.truetype(SERIF, 32); txt = "Happy New Year 2027"
            bb = dr.textbbox((0, 0), txt, font=f); tw = bb[2] - bb[0]
            x0 = W - 60 - tw - 56; y0 = 128
            dr.rounded_rectangle([x0, y0, x0 + tw + 56, y0 + 64], radius=32,
                                 fill=(245, 235, 215, int(225 * a)), outline=GOLD + (int(255 * a),), width=3)
            dr.text((x0 + 28, y0 + 14), txt, font=f, fill=GREEN_D + (int(255 * a),))
    txt, sa = sub_alpha(t)
    if txt: subtitle(dr, txt, sa)

def seg_of(t):
    bounds = [L(i) for i in range(1, 10)]
    for i in range(9):
        nxt = bounds[i + 1] if i < 8 else TOTAL
        if bounds[i] <= t < nxt: return i + 1
    return 9

def render_frame(t, rng):
    seg = seg_of(t)
    img = seg_frame(seg, t, rng)
    # crossfade into next segment over last 12f
    bounds = [L(i) for i in range(2, 10)]
    for b in bounds:
        if b - 12 <= t < b:
            a = (t - (b - 12)) / 12
            img2 = seg_frame(seg + 1, t, rng)
            img = Image.blend(img, img2, smooth(a))
            break
    arr = np.asarray(img.convert("RGB")).astype(np.float32)
    arr[..., 0] *= 1.03; arr[..., 2] *= 0.97
    arr *= VIG
    arr = np.clip(arr + rng.normal(0, 3.0, (H, W, 1)).astype(np.float32), 0, 255).astype(np.uint8)
    base = Image.fromarray(arr).convert("RGBA")
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dr = ImageDraw.Draw(layer)
    overlays(dr, t)
    dr.rectangle([0, 0, W, BAR], fill=(0, 0, 0, 255))
    dr.rectangle([0, H - BAR, W, H], fill=(0, 0, 0, 255))
    out = Image.alpha_composite(base, layer).convert("RGB")
    a = np.asarray(out).astype(np.float32)
    if t < 9: a *= (0.12 + 0.88 * smooth(t / 9))
    if t > TOTAL - 30: a *= (1 - 0.94 * smooth((t - (TOTAL - 30)) / 30))
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))

# ---- audio ----
def decode_mp3(path):
    subprocess.run([FF, "-v", "error", "-y", "-i", path, "-f", "wav", "-ac", "1", "-ar", "44100", "/tmp/vv.wav"], check=True)
    with wave.open("/tmp/vv.wav") as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0

SR = 44100; total_s = TOTAL / FPS; total = int(total_s * SR)
tt = np.arange(total) / SR
music = np.zeros(total, dtype=np.float32)
chords = [([146.83, 174.61, 220.0, 329.63], 73.42), ([174.61, 220.0, 261.63, 329.63], 87.31), ([130.81, 196.0, 293.66, 329.63], 65.41)]
for i, (freqs, bass) in enumerate(chords):
    segm = (tt >= i * total_s / 3) & (tt < (i + 1) * total_s / 3)
    p = np.zeros(total)
    for k, f in enumerate(freqs): p += np.sin(2 * np.pi * f * tt + k * 0.7) / (k + 1.5)
    p += np.sin(2 * np.pi * bass * tt) * 0.32
    music += np.where(segm, p, 0).astype(np.float32)
music *= 0.06 * np.minimum(1, tt / 1.0) * np.minimum(1, (total_s - tt) / 2.0)
mix = music.copy()
for sc in TL["scenes"]:
    v = decode_mp3("production/d01-rework/" + sc["audio"])
    s0 = int(sc["start"] / FPS * SR); n = min(len(v), total - s0)
    mix[s0:s0+n] += v[:n] * 0.95
def blip(at_f, freq, amp, dur=0.12):
    s0 = int(at_f / FPS * SR)
    for i in range(int(dur * SR)):
        if s0 + i < total: mix[s0+i] += math.sin(2 * math.pi * freq * i / SR) * amp * math.exp(-i / SR / (dur / 3))
for b in [L(i) for i in range(2, 10)]: blip(b + 4, 520, 0.05, 0.25)          # soft transition whoosh-tone
blip(L(8) + 14, 1350, 0.10, 0.07)                                            # tap
for i in range(3): blip(1385 + i * 24, 1760, 0.07, 0.09)                     # checklist ticks
blip(1425, 1318.5, 0.06, 0.8)                                                # close chime
mix = np.tanh(mix * 1.05) / 1.05
peak = np.max(np.abs(mix)); mix *= (10 ** (-3.2 / 20)) / peak
print(f"audio peak {20*math.log10(np.max(np.abs(mix))):.1f} dBFS RMS {20*math.log10(np.sqrt(np.mean(mix**2))):.1f} dBFS")
stereo = np.stack([mix, mix], axis=1)
with wave.open("/tmp/d01cine.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(stereo, -1, 1) * 32767).astype(np.int16).tobytes())

out = f"{HERE}/JAN27-D01-NOPRESENTER-1080.mp4"
cmd = [FF, "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
       "-i", "pipe:0", "-i", "/tmp/d01cine.wav", "-c:v", "libx264", "-pix_fmt", "yuv420p",
       "-crf", "22", "-preset", "medium", "-c:a", "aac", "-b:a", "160k", "-shortest", out]
proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
rng = np.random.default_rng(11)
os.makedirs(f"{HERE}/stills-nopresenter", exist_ok=True)
still_at = {45, 190, 340, 470, 640, 830, 1000, 1150, 1330, 1435}
for t in range(TOTAL):
    fr = render_frame(t, rng)
    if t in still_at: fr.save(f"{HERE}/stills-nopresenter/f{t}.png")
    proc.stdin.write(fr.tobytes())
    if t % 300 == 0: print("frame", t, flush=True)
proc.stdin.close(); proc.wait()
print("done", out)
