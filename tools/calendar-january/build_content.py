#!/usr/bin/env python3
"""Build the FULL January 2027 content pack from the v2 calendar:
complete beat-by-beat scripts, captions, first comments, strip labels,
rust words and element plans for all 155 posts (31 days x 5).

Story slot days 1-7 use the approved Week 1 scripts verbatim (stories.json).
Story chapters days 8-31 are written below (CHAPTERS). Slots 2-5 compose
5-beat scripts from each post's December topic (Title_Hook) using
per-segment teaching/standard templates; captions come from the calendar.

Outputs:
  tools/calendar-january/content-pack.json
  docs/january-2027-full-content.md
  docs/january-2027-full-content.csv
"""
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CAL = ROOT / "docs/january-2027-content-calendar.csv"
STORIES = ROOT / "tools/video-week1/stories.json"
OUT_JSON = ROOT / "tools/calendar-january/content-pack.json"
OUT_MD = ROOT / "docs/january-2027-full-content.md"
OUT_CSV = ROOT / "docs/january-2027-full-content.csv"

FIRST_COMMENT = {
    "free-review": "Start here — free 3-point review of your website: easywurld.com.ng/free-review",
    "handover": "The nine-point handover standard, in writing, before you pay anyone: easywurld.com.ng/handover",
    "offers": "All nine guides, from ₦5,000, each one complete: easywurld.com.ng/offers",
}
DOOR_LINE = {
    "free-review": "Start with the free review — three checks, no obligation. The link is right there.",
    "handover": "The nine-point handover standard is public. Read it before you pay anyone — including us.",
    "offers": "The guides start at five thousand naira, each one complete. They are waiting on the offers page.",
}

# ---------------------------------------------------------------- chapters 8-31
# beats: 5 spoken lines. cap: the caption's middle sentence.
CHAPTERS = {
    8: (["No salary waiting. So the month runs on what comes in — and what comes in depends on customers.",
         "That is why I stopped thinking about brand first. I think about the next customer first.",
         "Marketing is not decoration. On a month like mine, marketing is the salary.",
         "Understand the customer, and the content writes half itself.",
         "That order — money first — is the whole foundation. Mission came later, as a surprise."],
        "Understanding your customers is not theory when your rent depends on it."),
    9: (["One laptop, many tabs open. Before I answer a question, I check.",
         "Research first. Then the answer. Then, if needed, a second check.",
         "A brand is not a logo colour. It is whether people recognise your voice when you speak.",
         "Consistency is a habit, not a campaign. Same honesty, same standard, every post.",
         "That is the brand I am building: the person who checks before he answers."],
        "A brand is whether people recognise your voice when you speak."),
    10: (["On day one, a business does not pay for vision boards. It pays for customers.",
          "Posts that bring enquiries. Replies that come back fast. A page that loads on a cheap phone.",
          "Strategy starts there: what gets a business paid, and what quietly blocks it.",
          "Everything else — aesthetics, trends — comes after the money question.",
          "Day one thinking keeps the work honest. I build for the payment, not the applause."],
         "Day one thinking keeps the work honest: build for the payment, not the applause."),
    11: (["The first yes taught me more than the first no almost did.",
          "A yes means somebody believed the work was worth paying for. That belief is heavy.",
          "So I said no to myself first — no shortcuts, no copy-paste promises, no work I could not stand behind.",
          "A website strategy starts the same way: decide what you will not do, then build.",
          "Saying no early is how the yes stays worth something."],
         "Saying no early is how the yes stays worth something."),
    12: (["Before money changes hands, I write the scope down.",
          "What is included. What is not. When it is finished. In plain words.",
          "A written scope protects the customer as much as it protects me.",
          "Most confusion in business is just unwritten agreements coming back as arguments.",
          "Write it down first. Then the money conversation is a short one."],
         "Most confusion in business is unwritten agreements coming back as arguments."),
    13: (["The handover habit nobody sees is the one that saves the customer later.",
          "Logins handed over. Documentation written. Backups explained, not just done.",
          "AI can draft, check, and organise. It cannot own responsibility for your keys.",
          "Whoever builds it, you should be able to run it without them.",
          "That is the standard I work to — all nine points of it, in writing."],
         "Whoever builds it, you should be able to run it without them."),
    14: (["I studied the loud voices in marketing. I took their systems seriously.",
          "What I left behind was the promise — the guaranteed numbers, the overnight story.",
          "Systems scale. Promises expire. I kept the part that survives contact with a real business.",
          "Documentation is the unglamorous half of that: write how it works, so it works without you.",
          "Study widely. Promise carefully. That balance is the whole account."],
         "Systems scale. Promises expire. I kept the part that survives."),
    15: (["If I were managing your page, I would test it like a stranger with a cheap phone.",
          "Slow network. Small screen. Bright sunlight. That is the real testing lab.",
          "A post that only works on studio equipment fails the customer it was made for.",
          "Test behind the counter, where nobody is performing. That is where the truth is.",
          "If yours fails that test, start with the free review — it checks exactly this."],
         "Test behind the counter, where nobody is performing."),
    16: (["I am building forty-nine projects in the open — and every one is labelled a concept.",
          "Concept means imagined, not sold. Shown so you can judge the thinking, not a result.",
          "If I were rewriting your messaging, that honesty would be the first line.",
          "Say what it is. Say what it is not. People trust the second sentence more.",
          "The forty-nine are practice with the labels on. The standard is the same either way."],
         "Say what it is. Say what it is not. People trust the second sentence more."),
    17: (["There are three doors at Easywurld, and I would rather say them plainly.",
          "Marketing and content. A website that works. The systems that run behind it.",
          "If I were redesigning your website, I would start by asking which door you actually walked through.",
          "Most businesses need one door opened first, not all three at once.",
          "Pick one. We finish it properly. Then we talk about the next."],
         "Pick one door. Finish it properly. Then talk about the next."),
    18: (["People ask what the free review actually checks. Three things, plainly.",
          "Whether the site loads and reads well on a phone. Whether the message is clear in ten seconds.",
          "And whether enquiries have somewhere to go — including after hours.",
          "An AI receptionist only helps if the basics underneath it already work.",
          "That check costs you nothing but attention. Start there."],
         "That check costs you nothing but attention."),
    19: (["Year two sends a bill nobody warns you about: renewals.",
          "Domain, hosting, tools — the quiet yearly costs that surprise people.",
          "If I were restructuring your offer, I would put every renewal date and cost in writing on day one.",
          "No surprises later is a feature, not a favour.",
          "That is why the handover standard lists renewal costs before payment, not after."],
         "No surprises later is a feature, not a favour."),
    20: (["Here is the test I hold every project to: if Easywurld disappears tomorrow, does your site still work?",
          "Domain in your name. Hosting owned by you. Logins and documents in your hand.",
          "If I were writing your professional documents, that sentence would be page one.",
          "A business should never be held together by somebody else's password.",
          "It is point eight of the nine — and the one I care about most."],
         "A business should never be held together by somebody else's password."),
    21: (["If I were running your marketing strategy, the first rule is what I will not promise.",
          "No number-one-on-Google promises. No traffic figures. No millions.",
          "Strategy built on guarantees collapses at the first honest question.",
          "So if someone promises you millions, ask who signs the guarantee.",
          "I would rather lose the job than lie to win it. Strategy starts with that sentence."],
         "Strategy starts with what I will not promise."),
    22: (["This quarter, fix the lost messages first.",
          "Enquiries sitting unread are money sitting still. It is the cheapest leak to close.",
          "One inbox that gets checked. One reply habit. One place customers can reach you.",
          "Before new campaigns, before redesigns — stop the leak you already have.",
          "That is step one in the free review, and it costs less than a week to fix."],
         "Stop the leak you already have before buying anything new."),
    23: (["If a stranger cannot say what you do after ten seconds on your page, automate nothing yet.",
          "Clarity first. Automation second. A machine that repeats confusion just does it faster.",
          "This quarter, automate the repetitive replies — once the core message is clear.",
          "Ten seconds of clarity beats ten tools of noise. Every time.",
          "Fix the sentence, then buy the system. In that order."],
         "Fix the sentence, then buy the system. In that order."),
    24: (["Most enquiries I hear about arrive in the evening, after the shop closes.",
          "A monthly report nobody finishes helps nobody. Short, plain, numbers first.",
          "After-hours problem, after-hours answer: a reply that waits for you in the morning.",
          "Presence is not being awake all night. It is having a system that waits politely.",
          "Close the evening gap first. It is usually the cheapest fix on the list."],
         "Presence is a system that waits politely, not being awake all night."),
    25: (["On quiet days, one page still works: one thing offered, one button to press.",
          "Presence on a quiet day is not noise. It is a door that stays open.",
          "One page, one thing, one button. A customer should never have to hunt.",
          "Even on the quietest day, that page is earning its keep.",
          "If your presence has no door, that is the first thing the free review will flag."],
         "A customer should never have to hunt for the door."),
    26: (["Some work I turn down, and I will say why plainly.",
          "If a simple page and a phone number would serve you better, I will tell you that.",
          "A website is a tool, not a trophy. Sometimes you do not need one yet.",
          "Turning down wrong work is part of the service, not above it.",
          "Honest advice includes the words: you do not need this yet."],
         "Honest advice includes the words: you do not need this yet."),
    27: (["January, honestly logged: I am still learning, and the log is open.",
          "Research, AI tools, experimentation — and checking instead of guessing.",
          "Outsource or do it yourself is the wrong first question. The first question is what it costs you in time.",
          "Whatever you choose, write down why. Future you will thank present you.",
          "Founder in progress. The progress is the point."],
         "Outsource or DIY is the wrong first question. Ask what it costs in time."),
    28: (["Money first, mission second. I said it on day one, and the order has not changed.",
          "Five signs you need support: enquiries you miss, content you dread, a site customers cannot use.",
          "And two quieter ones: no written scope, and passwords only one person holds.",
          "Fix the money leaks first. The mission gets louder once the business is stable.",
          "That order is not greed. It is sequencing."],
         "That order is not greed. It is sequencing."),
    29: (["Why Lagos first? Because this is where I can see the work with my own eyes.",
          "A shop in Ikeja, a salon, a spare-parts counter — the problems repeat with different accents.",
          "After you hire us, the first thing is the scope, in writing. Then the work, then handover.",
          "Local first does not mean small. It means accountable.",
          "Start where you can be checked. That is a standard, not a limitation."],
         "Start where you can be checked. That is a standard, not a limitation."),
    30: (["Walk with me through January: one story a day, five posts a day, no shortcuts.",
          "Marketing and content when customers are the problem. A website when trust is the problem.",
          "Systems when follow-up is the problem. Which service solves which problem — that is the map.",
          "Every build this month was labelled honestly: concept where it was concept.",
          "Thirty chapters in, the map is clearer than the day I started drawing it."],
         "Every build this month was labelled honestly: concept where it was concept."),
    31: (["January in one story: I needed money, so I learnt what businesses pay for.",
          "Customers, replies, a page that works, systems behind the counter. That is the whole thread.",
          "One check before February: run the free review on your own site and fix the first thing it flags.",
          "February continues the same story — building in the open, labelled honestly.",
          "Money first, mission second. See you in the next chapter."],
         "One check before February: run the free review and fix the first thing it flags."),
}
PIDGIN_CHAPTER_BEATS = {}  # pure English only (pidgin removed 2026-12-28)

# ---------------------------------------------------------------- slot templates
# (B2 pattern with {t}=topic phrase, B3 fixed standard line)
SEG_TEMPLATES = {
    "DIAGNOSIS": ("Look for it directly: {t}. Then fix that one fault before anything else.",
                  "One fault at a time. Ten fixes at once is how nothing gets finished."),
    "TEARDOWN": ("Here is the teardown: take this apart, line by line, and keep only what earns its place. Today it is {t}.",
                 "Fictional business, labelled on screen. We tear down to rebuild the one line that matters."),
    "CLASSROOM": ("Work on this one thing: {t}. Slowly, in order, on paper first.",
                  "Do it on paper first. If it survives a notebook, it survives the feed."),
    "SPOTLIGHT": ("The service in the spotlight today: {t}. What it does, who it helps, and how it starts.",
                  "A spotlight is not a promise. It is a clear look at what the service actually does."),
    "TRANSFORMATION": ("Imagine it transformed: {t}. Labelled hypothetical — a picture of better, not a claim.",
                       "Hypothetical, labelled. A direction to aim at — not a result being claimed."),
    "AI": ("On the automation desk today: {t}. Automate the repetitive part, keep the human part human.",
           "AI drafts and checks. Responsibility stays with a person. Always."),
    "SEO": ("On the search desk: {t}. One honest page beats ten keyword-stuffed ones.",
            "No rankings promised here. Clear pages, honest structure, real questions answered."),
    "DOCUMENTATION": ("On the documentation desk: {t}. If it is not written, it did not happen.",
                      "Written beats remembered. Every time, in every business."),
    "TRUST": ("Trust is built in small print: {t}. Say what is true, show what is standard.",
              "Standards you can check beat claims you must believe."),
    "INTEL": ("From the intelligence desk: {t}. Watch what customers actually do, not what we assume.",
              "Observation first, opinion second. Watch, then decide."),
    "CAROUSEL": ("Swipe through it: {t}. One card, one point, no filler.",
                 "If a card cannot stand alone, it does not belong in the set."),
    "DOOR": ("Today's build from the forty-nine: {t}. Labelled concept — imagined, not sold.",
             "Concept work, labelled on screen every time. That label is the standard."),
    "ATTENTION": ("You know this feeling: {t}. Fix that first.",
                  "Relatable first, solution second. In that order."),
}
FALLBACK_TEMPLATE = ("Work on this one thing: {t}. Slowly, in order.",
                     "One thing at a time, checked properly.")


def seg_key(segment):
    s = segment.upper()
    for k in SEG_TEMPLATES:
        if k in s:
            return k
    return None


def sentence(text):
    t = text.strip()
    if t and t[0].islower():
        t = t[0].upper() + t[1:]
    if t and t[-1] not in ".?!":
        t += "."
    return t


def topic_phrase(hook):
    t = hook.strip()
    t = re.split(r"\s[:\-—]\s", t)[0]
    t = t.rstrip(".")
    return t[0].lower() + t[1:] if t else t


def core(word):
    return word.lower().strip(".,!?—-—\"'()")


STOP = {"the", "and", "for", "that", "this", "with", "your", "you", "are", "not",
        "but", "from", "what", "when", "then", "than", "into", "over", "per"}


def rust_words(text):
    words = [core(w) for w in text.split()]
    cand = sorted({w for w in words if len(w) >= 6 and w not in STOP},
                  key=len, reverse=True)
    return cand[:2]


def strip_label(text):
    words = [w for w in (core(w) for w in text.split()) if len(w) > 3 and w not in STOP]
    lab = ""
    for w in words:
        if len(lab) + len(w) + 1 > 14 and lab:
            break
        lab = (lab + " " + w).strip()
        if len(lab) >= 14:
            break
    return lab.upper() or "BEAT"


def cta_key(url):
    u = url.lower()
    if "handover" in u:
        return "handover"
    if "offers" in u:
        return "offers"
    return "free-review"


def unescape(s):
    return s.replace("\\n", "\n")


def main():
    rows = list(csv.DictReader(open(CAL)))
    stories = {s["id"]: s for s in json.load(open(STORIES))["stories"]}
    story_by_day = {i + 1: stories[f"S0{i+1}"] for i in range(7)}
    old_status = {}
    if OUT_JSON.exists():
        try:
            old_status = {p["id"]: p.get("render_status", "") for p in json.load(open(OUT_JSON))}
        except Exception:
            pass

    pack = []
    for r in rows:
        day, slot = int(r["Day"]), int(r["Slot"])
        seg = r["Segment"]
        ck = cta_key(r["CTA_URL"])
        pidgin_beats = []
        if seg == "THE STORY" and day <= 7:
            st = story_by_day[day]
            beats = [{"text": b["text"], "pidgin": bool(b.get("pidgin"))} for b in st["beats"]]
            pidgin_beats = [i for i, b in enumerate(beats) if b["pidgin"]]
            caption = st["caption"]
            first_comment = st.get("firstComment") or FIRST_COMMENT[ck]
            hook = st["hook"]
            render_status = "rendered — professor style"
        elif seg == "THE STORY":
            blines, cap_line = CHAPTERS[day]
            beats = [{"text": t, "pidgin": i in PIDGIN_CHAPTER_BEATS.get(day, [])}
                     for i, t in enumerate(blines)]
            pidgin_beats = [i for i, b in enumerate(beats) if b["pidgin"]]
            caption = (f"{r['Title_Hook']}.\n\n{cap_line}\n\n"
                       f"Start here: easywurld.com.ng/{ck}\n\n"
                       "#FounderStory #LagosBusiness #Easywurld")
            first_comment = FIRST_COMMENT[ck]
            hook = sentence(r["Title_Hook"])
            render_status = "script ready — awaiting voice batch"
        else:
            key = seg_key(seg)
            pat, std = SEG_TEMPLATES.get(key, FALLBACK_TEMPLATE)
            t = topic_phrase(r["Title_Hook"])
            beats = [
                {"text": sentence(r["Title_Hook"]), "pidgin": False},
                {"text": pat.format(t=t), "pidgin": False},
                {"text": std, "pidgin": False},
                {"text": sentence(f"this sits inside today's theme: {r['Day_theme'].lower()}"), "pidgin": False},
                {"text": DOOR_LINE[ck], "pidgin": False},
            ]
            caption = unescape(r["Caption"])
            first_comment = FIRST_COMMENT[ck]
            hook = sentence(r["Title_Hook"])
            render_status = "script ready — awaiting voice batch"

        pack.append({
            "id": f"JAN-{day:02d}-S{slot}",
            "date": r["Date"], "weekday": r["Weekday"], "day": day, "slot": slot,
            "time_wat": r["Time_WAT"], "segment": seg, "phase": r["Campaign_phase"],
            "day_theme": r["Day_theme"], "hook": hook,
            "beats": beats,
            "caption": caption,
            "first_comment": first_comment,
            "cta": f"easywurld.com.ng/{ck}",
            "status": r["Status"],
            "render_status": render_status,
            "strip_labels": [strip_label(b["text"]) for b in beats],
            "rust_words": [rust_words(b["text"]) for b in beats],
            "pidgin_beats": pidgin_beats,
            "element_plan": [
                {"type": "pill", "text": topic_phrase(hook)[:60], "at_frac": 0.30},
                {"type": "box", "text": seg.title()[:40], "at_frac": 0.62},
            ] if not (seg == "THE STORY" and day <= 7) else
            [{"type": "choreographed", "text": "see render_prof.py beat_elements for S0%d" % day, "at_frac": 0}],
        })

    for p in pack:
        if old_status.get(p["id"], "").startswith("rendered"):
            p["render_status"] = old_status[p["id"]]

    assert len(pack) == 155, len(pack)
    assert all(len(p["beats"]) >= 4 for p in pack)
    assert all(p["caption"].strip() and p["cta"] for p in pack)
    for d in range(1, 32):
        assert sum(1 for p in pack if p["day"] == d) == 5, d

    OUT_JSON.write_text(json.dumps(pack, ensure_ascii=False, indent=1))

    with open(OUT_CSV, "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["ID", "Date", "Weekday", "Time_WAT", "Slot", "Segment", "Phase",
                    "Day_theme", "Hook", "Beats", "Caption", "FirstComment", "CTA",
                    "Status", "Render_status"])
        for p in pack:
            w.writerow([p["id"], p["date"], p["weekday"], p["time_wat"], p["slot"],
                        p["segment"], p["phase"], p["day_theme"], p["hook"],
                        " | ".join(b["text"] + (" [pidgin]" if b["pidgin"] else "") for b in p["beats"]),
                        p["caption"], p["first_comment"], p["cta"], p["status"],
                        p["render_status"]])

    lines = ["# Easywurld — January 2027 FULL CONTENT PACK (155 posts)",
             "",
             "5 posts/day × 31 days, 7 days/week. Story slot 07:30 daily; slots 2–5 continue "
             "the December master calendar topics at the 5/day pace.",
             "Format: professor style (see docs/cartoon-founder-style.md). Every post ends on the "
             "fixed close: rust line + easywurld.com.ng/free-review, held 2.5s.",
             "Red lines honoured: no invented clients/results, concept labelled, prices as ranges "
             "with inclusions. Days 15–31 slots 2–5 inherit 'owner approval pending' from the "
             "December source — scripts are drafts until approved.",
             ""]
    phase = None
    for p in pack:
        if p["phase"] != phase:
            phase = p["phase"]
            lines += [f"## {phase}", ""]
        lines += [f"### {p['id']} · {p['date']} {p['weekday']} {p['time_wat']} — {p['segment']}",
                  f"*Theme: {p['day_theme']} · CTA: {p['cta']} · Render: {p['render_status']}*",
                  f"**Hook:** {p['hook']}", "", "**Script (voiceover beats):**"]
        for i, b in enumerate(p["beats"], 1):
            lines.append(f"{i}. {b['text']}" + ("  *[pidgin — rust on screen]*" if b["pidgin"] else ""))
        lines += ["", "**Caption (copy-paste):**", "", p["caption"], "",
                  f"**First comment:** {p['first_comment']}", "",
                  f"Strip labels: {' · '.join(p['strip_labels'])}", ""]
    OUT_MD.write_text("\n".join(lines))
    print(f"pack built: {len(pack)} posts -> {OUT_JSON.name}, {OUT_MD.name}, {OUT_CSV.name}")


if __name__ == "__main__":
    main()
