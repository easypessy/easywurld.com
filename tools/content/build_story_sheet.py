#!/usr/bin/env python3
"""Generate the story sheet and production sheet for a film FROM ITS SCRIPT AND ITS AUDIO.

Why this exists: the sheet used to be typed by hand, and it drifted. It claimed the payoff
was beat 6 when the audio put the turn there and the payoff at beat 9. A document that is
written beside the work instead of derived from it will always drift.

So: the beat count comes from the script (the number of spoken lines), what each line is for
comes from the declared roles, and every percentage comes from the timings JSON written by
tools/video/build_audio.py. If there is no audio yet, the sheet says "not measured" rather
than inventing a number.

Usage:
    python3 tools/content/build_story_sheet.py            # every film in the pack
    python3 tools/content/build_story_sheet.py JAN-01-S1
"""

import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import story_rules  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
PACK = os.path.join(ROOT, "docs", "january-2027-pack-jan01.json")
RENDERS = os.path.join(ROOT, "docs", "renders")
OUT = os.path.join(ROOT, "docs", "production", "story-sheets")

ROLE_JOB = {
    "hook": "The first spoken line. It has to work with the sound off.",
    "stakes": "What this costs, right now.",
    "setup": "Narrows the situation without resolving it.",
    "proof": "Evidence: a number, an artefact, a named source.",
    "turn": "The reversal — something the viewer believed is taken away.",
    "payoff_small": "An early answer, so the promise is credible.",
    "payoff": "The loop closes.",
    "close": "The last line: a disclosure, a free check, an offer. Not a second CTA.",
}


def timings_for(record_id):
    path = os.path.join(RENDERS, f"{record_id}-timings.json")
    return json.load(open(path, encoding="utf-8")) if os.path.exists(path) else None


def sheet(record):
    rid = record["id"]
    st = record["story"]
    beats = record["beats"]
    t = timings_for(rid)
    audio = t["audio_len"] if t else None
    L = []
    a = L.append
    a(f"# Production sheet — {rid}\n")
    a(f"**{record['segment']}** · {record['date']} · record {rid}\n")
    a("**Status: BLOCKED.** Framework approved with conditions; **content not approved. Not "
      "distributed, not published.**\n")
    a("---\n")
    a("## 1. Why this is blocked\n")
    a("| # | Reason | Evidence | Who clears it |")
    a("| - | ------ | -------- | ------------- |")
    a("| 1 | `story.approved` is false, so the renderer refuses | `render_prof.py` exits 1 with the BLOCKED message | Owner, by **content** approval |")
    a("| 2 | The framework was approved, the content was not — the ruling says so explicitly | owner's message, 29 Dec | Owner |")
    a("| 3 | The phone test (2–3 audience people, sound on, a phone) has not been run | story-sheet-gate.md §4 | **Owner's job** |")
    a("| 4 | No distribution permission exists | owner's condition 6 | Owner |")
    a("\n---\n")
    a("## 2. The story\n")
    a(f"**Premise.** {st['premise']}\n")
    a(f"**Turning point.** {st['turn']}\n")
    a(f"**Retell in one sentence.** {st['retell_in_one_sentence']}\n")
    a(f"**Frame.** {st['frame']} (skill §2) · **Hook.** {st['hook_type']} · family "
      f"{story_rules.HOOKS[st['hook_type']][0]}\n")
    a(f"**Hook line** ({len(st['hook_line'].split())} words, spoken as beat 1): "
      f"“{st['hook_line']}”\n")
    a(f"**Loop.** {st['loop']}\n")
    a(f"**Payload owed.** {st['payload']}\n")
    a("---\n")
    a(f"## 3. The {st['beat_count']} beats — derived, not typed\n")
    a(f"**Beat count: {st['beat_count']}**, because the script has {st['beat_count']} spoken "
      f"lines. The count is not a house number; a film with seven lines would have seven.\n")
    a(f"**Structure source:** {st['structure_source']}.\n")
    a(f"- **Payoff:** {st['payoff_at']}")
    a(f"- **Turn / interrupt:** {st['interrupt']}")
    a(f"- **Micro-hooks:** {st['micro_hooks']}\n")
    a("| # | Role | What the line does | Spoken line | On screen |" + (" Start | % |" if t else ""))
    a("| - | ---- | ------------------ | ----------- | --------- |" + (" ----- | - |" if t else ""))
    for i, b in enumerate(beats):
        role = st["roles"][i] if i < len(st["roles"]) else "—"
        job = ROLE_JOB.get(role, "")
        row = f"| {i+1} | {role} | {job} | {b['text']} | {record['strip_labels'][i]} |"
        if t:
            pct = t["beat_starts"][i] / audio * 100
            row += f" {t['beat_starts'][i]:.2f}s | {pct:.0f}% |"
        a(row)
    if t:
        a(f"\nSpoken audio {audio:.2f} s · film {t['film_len']:.2f} s (end card held "
          f"{t['end_hold']} s). Percentages are measured against the audio, not planned.\n")
    else:
        a("\n**No audio has been built for this film, so no duration or percentage is claimed "
          "here.** The roles are declared; the measurements arrive with the voice.\n")
    a("---\n")
    a("## 4. How these beats work\n")
    a("The story has six beats — who / wanted / obstacle / tried / changed / means now. The "
      "film has as many lines as the script needs, because on a phone a beat is one spoken "
      "line and two lines of type. A turn and its proof cannot share a caption.\n")
    roles = st["roles"]
    if "turn" in roles:
        a(f"The turn is at line {roles.index('turn') + 1}. If that line does not take "
          "something away — if the viewer already believed it — the film is a summary, and the "
          "line comes out rather than being rewritten.\n")
    else:
        a("**This film has no turn.** It is a list, and the payoff is paid across the proof "
          "lines rather than delivered in one reveal. That is a decision, recorded here, not "
          "an omission.\n")
    a("**Three questions to judge it by.**\n")
    a("1. Does each line do the job its role claims, or is one of them filler?")
    a("2. Does the last line answer what the first line opened?")
    a("3. Could any line be moved, cut or swapped without changing the meaning? If yes, that "
      "beat is padding.\n")
    a("---\n")
    a("## 5. Checks\n")
    problems = story_rules.check_sheet(rid, st)
    a("**Library checks:** " + ("PASS — frame and hook are in the library, roles are valid, "
                                "payload matches the hook family." if not problems
                                else "FAIL — " + "; ".join(problems)))
    a("\n**Still failing, and listed rather than hidden:** no retention data of our own; the "
      "founder is the only witness except where a source is named; the phone test is not done; "
      "no distribution permission exists.\n")
    a("**What clears this:** the owner's word on the content of these lines. Then voice (male), "
      "mix, QC, render, Drive link — and nothing else.")
    return "\n".join(L) + "\n"


def main():
    pack = json.load(open(PACK, encoding="utf-8"))
    wanted = sys.argv[1:] or [r["id"] for r in pack]
    os.makedirs(OUT, exist_ok=True)
    for record in pack:
        if record["id"] not in wanted:
            continue
        path = os.path.join(OUT, f"{record['id']}.md")
        open(path, "w", encoding="utf-8").write(sheet(record))
        print(f"{os.path.relpath(path, ROOT)}  {record['story']['beat_count']} beats, "
              f"measured={record['story']['measured']}")


if __name__ == "__main__":
    main()
