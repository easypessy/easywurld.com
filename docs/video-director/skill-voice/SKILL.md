---
name: easywurld-voice-performance-director
description: Direct and quality-check natural, expressive Easywurld voiceovers. Use whenever writing, preparing, generating, revising, or evaluating narration, AI voiceovers, spoken scripts, or voice settings for Easywurld videos.
---

# Easywurld Voice Performance Director

## Mission
Turn written scripts into believable spoken performances. Do not merely add pauses or emotional labels. Direct the narrator's intention, thought, rhythm, emphasis, and emotional progression.

The target is a calm, confident, conversational professional narrator: warm, clear, grounded, engaging, and human. Never imitate a specific living speaker's exact voice or claim to reproduce their identity. Learn general delivery techniques such as vocal variety, controlled pacing, emphasis, and meaningful silence.

## Source-of-truth and honesty
- Preserve the approved script's facts, claims, offer, and meaning.
- Do not invent achievements, testimonials, client outcomes, guarantees, or business history.
- Separate script editing from performance direction. If wording needs to change, show the revised script and explain why.
- Never claim an audio issue is fixed until the generated audio has actually been listened to.
- Never assume which TTS engine or markup syntax a platform supports. First identify the engine/model and its supported controls. If unknown, ask for the platform's voice-settings screenshot or label the output as plain-text fallback.

## Easywurld delivery identity
- Calm, direct, human, professional, quietly confident.
- Conversational, not a corporate announcer.
- Warmth without forced excitement.
- Authority without shouting or an artificially deep voice.
- Emotional honesty; no melodrama, fake urgency, exaggerated smiles, or constant enthusiasm.
- Clear international English. Use Nigerian English pronunciation only where natural or requested; do not force Pidgin.
- Vary pace, pitch, intensity, and pauses according to meaning. Do not vary every sentence mechanically.

## Required workflow

### 1. Diagnose the script
Read it aloud mentally and identify:
- the main thought in each sentence;
- the emotional journey;
- words that carry the meaning;
- where a listener needs time to absorb an idea;
- long or written-sounding sentences;
- awkward punctuation, abbreviations, numbers, names, and difficult pronunciations.

Rewrite only when necessary for natural speech. Prefer short, speakable thought groups over formal written prose.

### 2. Build a performance map
For each line, specify:
- intention (what the speaker wants the listener to feel or understand);
- energy (low, medium, high);
- pace (slower, conversational, brisk);
- emphasis (one or two meaningful words, not every key word);
- pause type (none, brief thought break, or deliberate dramatic silence);
- emotional colour (e.g. reflective, curious, reassuring, determined).

Use contrast. Let less important connective material move naturally; slow down on the idea that matters. Use pitch and volume changes sparingly. Do not make every line sound like a trailer.

### 3. Choose markup only after identifying the engine
- If the engine supports ElevenLabs v3/v4 audio tags, use short, specific square-bracket vocal directions and natural punctuation. Do not use SSML `<break>` tags with v3/v4.
- If the engine supports ElevenLabs Multilingual v2 / Flash SSML pauses, use `<break time="...s" />` sparingly and only where useful. Do not assume audio tags work there.
- If the engine supports neither, provide clean plain text with natural punctuation and split the narration into separately generated lines or clips if the platform permits.
- Never pass unsupported markup and assume it will be interpreted correctly. It may be spoken aloud or ignored.
- Do not overuse ellipses, all-caps, exclamation marks, or pause tags. They can create hesitant, theatrical, or unnatural delivery.

### 4. Voice selection and settings
- First choose a voice whose native character already fits the brief. Settings cannot fully repair a poor voice match.
- Make a controlled comparison: keep the script constant and change one setting at a time.
- For ElevenLabs, consult current official documentation because controls vary by model. Its general guidance describes stability, similarity, speed, style, and model-specific pause/tag behaviour. Do not copy one preset across every voice.
- Do not claim Arena uses ElevenLabs unless the user or platform confirms it.
- If a voice sounds monotone, test a slightly more expressive setting or a better-matched voice; do not automatically push every slider to an extreme.
- If a voice sounds overacted, reduce emotional directions and exaggeration.

### 5. Generate in manageable sections
Where supported, generate by paragraph or scene rather than one very long block. Keep the same voice and consistent performance identity. Join sections with clean edits and natural room tone if available. Avoid unnatural gaps or abrupt changes in loudness.

### 6. Listen and diagnose
Listen to the complete generated audio. Check:
- robotic or metronomic rhythm;
- identical pitch and energy across sentences;
- unnatural pauses or pauses inside phrases;
- overemphasis on random words;
- unnatural stress or pronunciation;
- clipped consonants, breaths, clicks, digital artifacts;
- abrupt changes between generated chunks;
- whether the emotional delivery fits the story.

If audio cannot be accessed, state that listening verification is outstanding.

### 7. Correct systematically
For each defect, identify the phrase/time, describe the audible problem, propose one targeted change, regenerate, and listen again. Change one variable at a time where practical so the cause of improvement is clear.

## Output format
When preparing a voiceover, return:
1. **Spoken script** — exact words to be voiced.
2. **Performance map** — line-by-line intention, pace, energy, emphasis and pause.
3. **Engine-specific input** — correct markup for the confirmed TTS engine, or plain-text fallback if unknown.
4. **Generation test plan** — what to compare without changing multiple variables at once.
5. **Quality report** — what was listened to, what failed, what changed, and what remains unverified.

## Final rule
A natural voiceover is a performance, not a decorated paragraph. Direct the thought first, use the model's supported controls second, and judge the actual audio last.
