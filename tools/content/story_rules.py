#!/usr/bin/env python3
"""The storytelling library, as data, so the gate can check against it.

Source of truth: docs/brain/04_SPECIALIST_SKILLS/storytelling-and-hooks.md
  §2 — 14 frames (+2 variants)
  §3 — 44 hooks in five families
  §4 — five payload types

A frame or hook name that is not in this file cannot pass the pack build. Adding a new one
means editing the skill first and this file second, in that order — the document is the
standard, this is the check.
"""

FRAMES = {
    # Group A — causal-complete
    "six-sentence": ("A", "Once/every day/one day/because of that/until finally"),
    "story spine": ("A", "Platform/where we came from/what we wanted/what went wrong/now"),
    "ABT": ("A", "AND the situation, BUT the turn, THEREFORE the consequence"),
    "hero's journey condensed": ("A", "Ordinary world/call/struggle/transformation"),
    "kishotenketsu": ("A", "Set up/develop/twist that reframes/reconcile"),
    # Group B — persuasion
    "PAS": ("B", "Problem, agitate, solve"),
    "BAB": ("B", "Before, after, bridge"),
    "4 Ps": ("B", "Promise, picture, proof, push"),
    "PASTOR": ("B", "Problem, amplify, story, transformation, offer, response"),
    "AIDA": ("B", "Attention, interest, desire, action"),
    "FAB": ("B", "Features, advantages, benefits"),
    "StoryBrand": ("B", "Customer is hero, brand is guide, plan, call, stakes, success"),
    "thesis/antithesis/synthesis": ("B", "Accepted belief, where it breaks, stronger position"),
    # Group C — tension
    "cold open": ("C", "Mid-crisis line, stakes, rewind, escalation, turn, resolve"),
    "confession": ("C", "What I got wrong, what it cost, what changed"),
    "withheld object": ("C", "Show the thing, refuse to name it, reveal at the payoff"),
}

HOOKS = {
    # A — contradiction and tension
    "contrarian claim": ("A", "Everyone says X. X is wrong."),
    "myth-bust": ("A", "[Belief]? Not quite."),
    "belief flip": ("A", "The opposite of what you assume is true."),
    "pattern interrupt": ("A", "Unexpected first frame, no words for one second."),
    "unfinished sentence": ("A", "Cut mid-thought, jump cut."),
    "straw-man correction": ("A", "Name the bad advice, replace it."),
    "contradiction of self": ("A", "Admit the thing that argues against you."),
    # B — stakes and consequence
    "warning": ("B", "Do not [act] before [check]."),
    "negative": ("B", "Stop doing X if you want Y."),
    "loss framing": ("B", "Name what is already leaking."),
    "cost reveal": ("B", "A number that reframes value."),
    "future stakes": ("B", "What happens if nothing changes."),
    "deadline": ("B", "Something real happening on a date."),
    "consequence chain": ("B", "Small problem, bigger, biggest."),
    "reputation stake": ("B", "What the viewer's own customer sees."),
    # C — proof and credibility
    "receipt": ("C", "Show the outcome, then the how."),
    "specific number": ("C", "A number big, small or odd enough to pause."),
    "authority borrow": ("C", "Someone credible said it."),
    "social proof": ("C", "A count or a crowd."),
    "demonstration": ("C", "Open mid-action, no setup."),
    "before/after": ("C", "The end state first, then rewind."),
    "third-party story": ("C", "Someone else's result, with permission."),
    "mechanism reveal": ("C", "Show how it actually works."),
    "founder's own numbers": ("C", "Real, checkable, unglamorous."),
    # D — curiosity and structure
    "open loop": ("D", "Promise a reveal, withhold it."),
    "question trap": ("D", "A question the viewer cannot answer no to and move on."),
    "withheld object": ("D", "Show it, do not name it."),
    "listicle": ("D", "A count the brain wants to close."),
    "insider reveal": ("D", "Information not normally shared."),
    "tutorial promise": ("D", "Exact skill, exact time."),
    "timeline": ("D", "A dated change."),
    "POV": ("D", "Put the viewer inside the scene."),
    "explain-in-30": ("D", "Name the topic and the compression."),
    "data drop": ("D", "One surprisingly precise fact."),
    "fast fact stack": ("D", "Two or three facts, rapid."),
    "callback": ("D", "Part N of a series the audience follows."),
    # E — identity and address
    "callout": ("E", "Name the audience, not the topic."),
    "identity hook": ("E", "Name the role."),
    "direct address": ("E", "Speak to one person."),
    "local callout": ("E", "Place named."),
    "confrontation": ("E", "Reply to a specific criticism."),
    "challenge": ("E", "Dare the viewer to answer."),
    "silent cold open": ("E", "No speech for the first second, then the line lands."),
    "anti-hook": ("E", "No wind-up, just the claim."),
}

# §4 — the role each spoken line plays. The beat COUNT is not fixed: it is the number
# of spoken lines the script actually has. What a line does is declared here, and its
# position in the film is then READ FROM THE AUDIO, never typed by hand.
ROLES = {
    "hook": "the first spoken line; must be beat 1",
    "stakes": "what this costs the viewer or the founder, now",
    "setup": "narrows the situation without resolving it",
    "proof": "evidence: a number, an artefact, a named source",
    "turn": "the reversal — the thing the viewer believed, taken away. Optional.",
    "payoff_small": "an early answer, so the promise is credible",
    "payoff": "the loop closes",
    "close": "the last line: a disclosure, a free check, an offer. Not a second CTA",
}

# §4 — what each hook family owes the viewer at the payoff.
# A sheet's `payload` field starts with its family letter, then says what is delivered.
PAYLOADS = {
    "A": "the reversal corrected on screen",
    "B": "a concrete cost, not a vague warning",
    "C": "verifiable proof: screenshot, number, artefact, named source",
    "D": "a specific, non-obvious answer, not a pitch",
    "E": "recognition, then a next step that fits that identity",
}


def build_structure(record, timings=None):
    """Derive beat count and structural positions from the script and the audio.

    `timings` is the JSON written by tools/video/build_audio.py. When it is absent the
    positions are reported as unmeasured rather than guessed — a percentage nobody
    measured is how a sheet starts lying.
    """
    story = record.get("story") or {}
    roles = story.get("roles") or []
    beats = record.get("beats") or []
    n = len(beats)
    audio = (timings or {}).get("audio_len")
    starts = (timings or {}).get("beat_starts")

    def at(i):
        if not (audio and starts and i < len(starts)):
            return f"beat {i + 1} of {n}"
        return f"beat {i + 1} of {n} ({starts[i] / audio * 100:.0f}%)"

    idx = {r: [i for i, x in enumerate(roles) if x == r] for r in ROLES}
    if idx["payoff"]:
        payoff_at = at(idx["payoff"][0])
    elif idx["payoff_small"]:
        # A list film has no single payoff line: the promise is made early and paid by
        # the proof lines that follow. Saying so is more honest than naming a beat.
        first = idx["payoff_small"][0]
        last_proof = max(idx["proof"]) if idx["proof"] else first
        payoff_at = (f"no single payoff line — the promise is made at {at(first)} and paid "
                     f"across beats {first + 2}–{last_proof + 1} of {n}")
    else:
        payoff_at = "no payoff declared"
    if idx["turn"]:
        i = idx["turn"][0]
        interrupt = f"{at(i)} — “{beats[i]['text']}”" if i < n else at(i)
    else:
        interrupt = "no turn in this film — it is a list, not a reversal"
    return {
        "beat_count": n,
        "payoff_at": payoff_at,
        "interrupt": interrupt,
        "structure_source": ("declared roles + measured audio (" +
                             "build_audio.py timings)" if audio else
                             "declared roles; audio not built yet, so no percentages are claimed"),
        "measured": bool(audio),
    }


def payload_for(hook_type):
    """The payoff a given hook type owes, by its family."""
    if hook_type not in HOOKS:
        raise KeyError(hook_type)
    return PAYLOADS[HOOKS[hook_type][0]]


def check_sheet(record_id, story):
    """Return a list of problems for one story sheet. Empty list means it passes."""
    problems = []
    frame = story.get("frame")
    hook = story.get("hook_type")
    if not frame:
        problems.append(f"{record_id}: story sheet missing frame")
    elif frame not in FRAMES:
        problems.append(f"{record_id}: frame '{frame}' is not one of the {len(FRAMES)} in the library")
    if not hook:
        problems.append(f"{record_id}: story sheet missing hook_type")
    elif hook not in HOOKS:
        problems.append(f"{record_id}: hook '{hook}' is not one of the {len(HOOKS)} in the library")
    for field in ("hook_line", "loop", "micro_hooks", "payload"):
        if not story.get(field):
            problems.append(f"{record_id}: story sheet missing {field}")

    # --- the beat structure, derived from the script and the audio -----------------
    roles = story.get("roles") or []
    beats = story.get("beats_text") or []
    if not roles:
        problems.append(f"{record_id}: no roles declared — the beats have no declared job")
    elif beats and len(roles) != len(beats):
        problems.append(f"{record_id}: {len(roles)} roles for {len(beats)} spoken lines")
    unknown = [r for r in roles if r not in ROLES]
    if unknown:
        problems.append(f"{record_id}: unknown role(s) {unknown}")
    if roles.count("hook") != 1:
        problems.append(f"{record_id}: exactly one line must be the hook, found {roles.count('hook')}")
    elif roles[0] != "hook":
        problems.append(f"{record_id}: the hook is line {roles.index('hook') + 1} — it must be line 1")
    if roles.count("payoff") > 1 or roles.count("turn") > 1:
        problems.append(f"{record_id}: at most one turn and one payoff per film")
    if "payoff" in roles:
        if "turn" in roles and roles.index("turn") > roles.index("payoff"):
            problems.append(f"{record_id}: the turn comes after the payoff")
        if not story.get("payoff_at"):
            problems.append(f"{record_id}: payoff position missing")
    if hook in HOOKS and story.get("payload"):
        family = HOOKS[hook][0]
        if not story["payload"].strip().upper().startswith(family):
            problems.append(
                f"{record_id}: payload must start with '{family}: ' — a {family}-family hook owes "
                f"{PAYLOADS[family]}"
            )
    return problems


if __name__ == "__main__":
    print(f"{len(FRAMES)} frames, {len(HOOKS)} hooks, {len(PAYLOADS)} payload types")
