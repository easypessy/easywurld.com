# Easywurld video style — FULL 2D ILLUSTRATED (current, user-approved 2026-12-27)

Supersedes the sprite-over-photo proof (`render_cartoon.py`), which the user
rejected ("I don't like it"). Current format = the Dropbox "professor" videos'
grammar taken further: **every frame fully illustrated**, founder drawn *inside*
each scene, no pasted characters over photos.

## Frame layout (1080×1920)

1. **Full-bleed flat illustration** per beat, drawn to show exactly what the
   narration says. Flat 2D editorial style, limited palette: deep green
   #144D3C, warm cream #FBF9F4, rust #9E4E2C, ink, warm gold accents; subtle
   paper grain; **no text baked into the illustration**.
2. **Caption card in the eye-rest zone** — cream rounded card (x 48–1032,
   top edge y≈640, i.e. 33% down; card centre ≈40% height, where the eyes rest
   while watching). Lora SemiBold/Bold ink text; pidgin lines in rust with a
   rust bar. Flat offset shadow.
3. **Brand pills** top-left (EASYWURLD cream / `S01 · ORIGIN` ink) and beat
   counter top-right (rust) — solid fills, readable on any scene.
4. **Progress bar** bottom: solid ink pill with rust ticks + hook line.
5. **Close card**: dedicated end illustration (deep green, founder pointing at
   a large cream shape); close line + rust rule + `easywurld.com.ng/free-review`
   set *inside* the shape; held 2.5s. Same close on every video.

## Canonical founder character (in-scene)

Young Nigerian man, short black hair, deep green t-shirt (#144D3C family),
dark trousers. Same character in every illustration; he acts in the scene
(walks the street, sits at the desk, stands in the market) rather than being
composited on top. No logos or text on clothes.

## Production

- Scenes: `tools/video-week1/images/illus-{night,market,shopkeeper,street,end}.jpg`
  (S01 set; more scenes generated per story as needed, same style prompt:
  "Flat 2D editorial illustration… Absolutely no text…")
- Renderer: `tools/video-week1/render_2d.py` (beat timings scaled from
  `stories.json` `at[]` to the actual voiceover; pad music sidechain-ducked;
  loudnorm −14 LUFS; H.264/AAC faststart — identical audio chain to v2).
- Per-beat focal points in `FOCAL` dict in the renderer (fractions of the
  source illustration; vertical is uncropped for 3:4 sources, so `fx` does
  the work).
- Proof: S01 full-2D rendered and frame-verified 2026-12-27
  (`tmp/2d-proof/s01-i-needed-money-2d.mp4`, Drive January folder).

## Notes / limits

- Illustrations are static per beat (cut on narration beat boundaries);
  motion comes from the cuts + music, professor-video style. No character
  animation — that was the rejected sprite approach.
- The January calendar's `Cartoon_Action` column describes the older
  moving-sprite actions; at production those beats become "founder shown
  doing X in the illustration". Wording refresh happens when each week is
  rendered, not by editing 155 rows blind.
- Style-frame photo-era assets (`cartoon-founder-pose.jpg`,
  `cartoon-style-frame.jpg`, sprites) are kept for reference only.
