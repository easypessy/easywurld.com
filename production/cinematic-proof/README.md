# CINEMATIC PRESENTER PROOF — make-the-film workflow (2 Jan 2027)
Owner direction: *"Stop and scrap all the video render... something realistic and cinematic, still the whole style of a presenter like a cinematic futuristic kind of stuff."*
Old cartoon/vector renders scrapped to `production/_scrapped-cartoon-2027-01-02/`.

## Skill used
`make-the-film` (JamesDimachkie/make-the-film, Apache-2.0) — downloaded to `production/skills/make-the-film/` (SKILL.md + TOOLING.md + SOURCE.md).
Workflow followed: **(1)** causal arc — "the post loads but the offer never appears, *so* the presenter puts the offer into readable glass text"; **(2)** proof the biggest doubt — realistic presenter consistent with approved EW-PRESENTER-01 in a futuristic studio (`shot1-pointing.png`, `shot2-tap.png`); **(3)** workprint end-to-end with synced sound (`build_workprint.py`, Pillow/NumPy custom renderer + ffmpeg); **(4)** look/name/change — fixed title clipping, unlit-row ghosts retired with the cartoon style; **(5)** deliver verified — decode OK, 11.19s, mean −19.7 dB / max −3.2 dB, stills inspected from the workprint render.

## Workprint
`JAN27-CINEMATIC-PROOF-WORKPRINT.mp4` — 540×960, 24 fps, 11.2 s, stereo.
Voice-00 lines 1 + 8 of the approved D01 rework script over a synthesized pad score; push-ins, crossfade, grain, vignette, warm grade, letterbox.
**Honest limits:** presenter motion is camera movement over realistic stills (no walk cycle, no lip-sync — narration is voice-over by design, as before). Master would regenerate shots at full 1080×1920 detail.

## If approved — full film shot list (D01 rework script, cinematic style)
1. Push-in on stalled glass phone (shot1) — L1–L2.
2. Close push on spinner + visitor-light pulse — L3.
3. Three questions as light cards unfold beside presenter — L4.
4. Dashed rows unanswered — L5.
5. Presenter steps back (new still, concerned), glass dims — L6.
6. Tap (shot2) — rows light OFFER/CONDITIONS/CONTACT in sequence — L7–L8. ITU stat beat: glass data panels, bounded labels — L5/L6 alt order per script.
7. To-camera close, small Happy New Year 2027 — L9.
Each shot generated from the approved presenter reference for consistency, then the same custom renderer at 1080×1920/30 fps with the measured voice timeline.

## Full D01 film (2 Jan 2027, realistic talking-head direction)
Owner update: *no cartoon — realistic photoreal AI influencer, talking-head, seamless editing, on Drive.*
- Renderer: `build_d01_cinematic.py` (Pillow/NumPy, 1080x1920 @ 30 fps, 1460 frames). Timeline from `production/d01-rework/timeline.json`, voice-00 lines 1-9.
- Presenter shots: `talkA-midspk.png` (mid-speech), `talkB-wide.png` / `talkC-closed.png` (mouth variants edited from talkA for speaking motion), `shot1-pointing.png`, `shot2-tap.png`, `broll-glassphone.png` (glass phone close-up).
- Beats: talking-head segs 1/7/9 with mouth-shape blends + push-ins; pointing seg 2; glass-phone segs 3-4 (rows light OFFER -> CONDITIONS -> CONTACT); bounded ITU stat panels segs 5-6 ("WORLD 76%" / "AFRICA 42%", not Nigeria, not buyers); tap seg 8 with pulse; self-check pills + Happy New Year 2027 badge seg 9. Letterbox, grain, vignette, synthesized pad + voice.
- **Master:** `JAN27-D01-CINEMATIC-1080.mp4` — 48.69 s, H.264 1080x1920/AAC stereo, decode OK, mean -19.8 dB / max -3.2 dBFS. Drive: https://drive.google.com/file/d/19-eNHTwOhJboyTKghPBiAs7CjHRjKs0M/view?usp=drivesdk (folder `15U5UX5SzQV4gbQE3hoWzDESDiit4h6qF`).
- QA defects found and fixed before upload: stat-panel text overflow (panel widened, fonts reduced), glass rows spilling past phone (repositioned), Pillow RGBA draw replacing pixels (moved to transparent-layer composite), last-second black fade (now gradual numpy fade), self-check pill checkmarks overlapping text (dynamic pill width). Verified from decoded MP4 frames at 15.8 s / 27.5 s / 38.3 s / 44 s / 47.8 s.
- **Honest limit:** no true lip-sync/moving talking-head generation is available; motion is push-ins, breathing sway and mouth-shape blends over photoreal stills, with voice-over narration. If a real lip-sync tool is approved/available later, the same shots can be re-generated as moving video.

## v3 — NO PRESENTER (owner direction, later 2 Jan 2027)
Owner: *"Remove the full size professor [presenter] and just make the content... even with the make-the-film skill you can't still give me something good."*
Response: presenter removed entirely. The glass phone is the subject (make-the-film step 1: "post loads but offer never appears, so the visitor looks for three things, so the same phone carries them in text").
- New wide shot `nopres-wide.png` (no people: floating glass phone, spinner, empty lower screen, Lagos dusk studio). Renderer `build_d01_nopresenter.py`: wide stall -> broll push-in hang -> pull-back unlit rows (rows now mapped/glued to the phone through camera zooms) -> rows light OFFER/CONDITIONS/CONTACT -> bounded ITU panels -> dimmed wide -> rows light again with pulse (no finger) -> bright wide ending, checklist pills on the phone glass + Happy New Year 2027.
- **Master:** `JAN27-D01-NOPRESENTER-1080.mp4` — 48.69s, 1080x1920@30, decode OK, mean -19.8 dB / max -3.2 dBFS. Drive: https://drive.google.com/file/d/1-W3doFScJ6Ll6TL8Rfl4R1UhY65xQsKm/view?usp=drivesdk
- QA: contact sheets from renderer + decoded MP4 frames at 2s / 15.8s / 47.5s inspected. Motion is camera push/pull over photoreal phone stills + animated UI rows; narration voice-00.
- Supersedes the presenter talking-head cut (`JAN27-D01-CINEMATIC-1080.mp4`, Drive 19-eNHTwOhJboyTKghPBiAs7CjHRjKs0M) for review. Neither published.
