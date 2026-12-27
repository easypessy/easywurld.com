#!/usr/bin/env python3
"""
January 2027 content calendar — 5 posts a day, 31 days = 155 posts.

Continues the December master calendar (Dropbox:
"easywurld-december-372-topic-master-calendar.xlsx (SOURCE OF TRUTH)",
parsed to december-topics.json beside this script) at the sustainable
5-a-day pace decided in the owner brief:

  07:30  THE STORY — one Easywurld story chapter a day (replaces the
         December attention-grabber slot). Days 1-7 are the approved
         Week 1 scripts; the arc continues money-first to day 31.
  10:00 / 13:00 / 16:30 / 20:00 — the other four slots rotate through
         December's eleven remaining responsibilities on a fixed weekly
         bundle, so every responsibility appears every week and each
         post uses that day's own approved December topic.

Campaign phases continue: W1 Recognition, W2 Education,
W3 Demonstration (the 49s enter here, Wed + Sat door slot, labelled
concept), W4 Conversion. December day themes carry over with January
wording tweaks on the date-bound ones (22, 23, 24, 25, 31).

Status honesty: December rows for Dec 1-14 were owner-approved in the
source file; Dec 15-31 were reconstructed there pending approval.
January rows inherit that status and say so in the Status column.

Format for every post: 9:16 cartoon video, founder character moving
around the screen (docs/cartoon-founder-style.md). Every post closes
on easywurld.com.ng/free-review held 2s, except receipts/story-handover
chapters which close on /handover.

Outputs: docs/january-2027-content-calendar.csv + .md
Run:     python3 tools/calendar-january/build_calendar.py
"""

import csv
import json
import re
from datetime import date, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT_CSV = ROOT / "docs" / "january-2027-content-calendar.csv"
OUT_MD = ROOT / "docs" / "january-2027-content-calendar.md"

FREE = "easywurld.com.ng/free-review"
HANDOVER = "easywurld.com.ng/handover"
OFFERS_URL = "easywurld.com.ng/offers"
FORMAT = "9:16 cartoon video — founder character moves around the screen"

# ------------------------------------------------------------- story arc
STORY = [
    ("I needed money", "No backup, no salary, one laptop. No be vision. Na need. Businesses pay for customers — marketing and sales.", FREE),
    ("Every business needs the same two things", "Customers coming in, money going out properly. Ikeja shop or VI company — same problem, different budget.", FREE),
    ("We started with posting", "Social media management was the work. Then the website, then content, then the thing behind content.", FREE),
    ("I'm still learning", "Founder in progress, not a case study. Research, check, verify — then tell you what I found.", FREE),
    ("What I won't promise", "No number-one-on-Google promises. I stand behind the work handed over. Ask am who dey sign the guarantee.", FREE),
    ("The site must work without us", "Domain and hosting in your name, tested, documented. If Easywurld disappears tomorrow, you're fine.", HANDOVER),
    ("Not just a social media agency", "Social was the door. Marketing, websites, content, systems — that's the room.", FREE),
    ("No salary waiting: how the month actually runs", "Work first, spend after. The boring order that keeps a one-laptop business alive.", FREE),
    ("One laptop, many tabs: how I research before I answer", "Nothing answered from memory. Check the official page, write it down, then speak.", FREE),
    ("What a business pays for on day one", "Not a dream pitch. Customers, replies, and a page that works on a cheap phone.", FREE),
    ("The first yes — and the first no I gave myself", "Turned down work that needed a promise I could not sign. Lost the job, kept the record.", FREE),
    ("Scope before money: why I write it down first", "What is in, what is out, what finished looks like — before the first payment.", FREE),
    ("The handover habit nobody sees", "Logins, notes and backups prepared while building, not begged for at the end.", HANDOVER),
    ("What I took from the gurus — and what I left behind", "I studied the systems people preach. The income promise is the part I left behind.", FREE),
    ("Behind the counter: how a page gets tested", "Phone, slow data, every button. Tested means used, not presented.", FREE),
    ("49 builds in the open, labelled honestly", "Every build on the site says concept or sample. Nothing dressed up as a client story.", FREE),
    ("Three doors, plainly said", "Marketing and content. A website that works. The systems behind it. No big words.", FREE),
    ("What the free review actually checks", "Three points, in writing. What we look at, and what we will not pretend to fix.", FREE),
    ("Year two: the bill nobody warns you about", "Renewal costs and dates on the table from day one — that is handover point 9.", HANDOVER),
    ("If we disappear tomorrow", "Your domain, your hosting, your logins. The site runs without us. That is the design.", HANDOVER),
    ("Ask am who dey sign the guarantee", "If person promise you millions, ask am who dey sign the guarantee. (Pidgin chapter.)", FREE),
    ("No message lost: the system behind the counter", "Enquiries sorted the same day, every time — even when I am asleep.", FREE),
    ("Say what you do in ten seconds", "If a stranger cannot repeat it, the homepage is not finished.", FREE),
    ("Reports people actually finish", "Numbers in plain words, on pages a busy owner will read to the end.", FREE),
    ("One page, one thing, one button", "A landing page is not a menu. One offer, one next step.", FREE),
    ("What I turn down — and why", "Work that needs a fake result or a locked-in client. Quicker to say no at the start.", FREE),
    ("Founder in progress: the January learning log", "What I checked, what I got wrong, what changed this month.", FREE),
    ("Money first, mission second — the order again", "Need came first. Making business easier came as the surprise at the end.", FREE),
    ("Why Lagos first", "Same problem, different budget — and this is the ground I know.", FREE),
    ("Walk with me: how January was made", "The character tours the desks, shops and checklists behind this month.", FREE),
    ("January in one story — and where February goes", "Recap in one breath. The 49s, the standards, and the next chapter.", FREE),
]

# January day themes: December themes carried over, date-bound ones reworded.
THEMES = [
    "Your business is communicating, but is anyone understanding?",
    "The visibility problem", "The customer enquiry problem", "The website problem",
    "The inconsistent marketing problem", "The weak offer problem",
    "The operational bottleneck", "Understanding your customers",
    "Building a recognizable brand", "Better social media strategy",
    "Website strategy and conversion", "Copywriting that communicates value",
    "Practical AI for business", "Business documentation and communication",
    "If I were managing your social media", "If I were rewriting your messaging",
    "If I were redesigning your website", "If I were adding an AI receptionist",
    "If I were restructuring your offer", "If I were writing your professional documents",
    "If I were running your marketing strategy",
    "What to fix first this quarter", "What to automate this quarter",
    "After-hours enquiries (the evening problem)", "Presence, even on quiet days",
    "Do you actually need a website?", "Outsource vs. do it yourself",
    "Five signs you need marketing support", "What happens after you hire Easywurld",
    "Which service solves which problem", "One check before February",
]
PHASES = (["W1 Recognition"] * 7 + ["W2 Education"] * 7 +
          ["W3 Demonstration"] * 7 + ["W4 Conversion"] * 10)

# December responsibilities numbered as in the source file.
RESP = {
    2: ("THE BUSINESS DIAGNOSIS", "Character walks up to the page mock, circles the fault in rust, taps once — it fixes.",
        "What's actually wrong here, shown on a labelled mock. One fault per beat."),
    3: ("MARKETING INTELLIGENCE", "Character slides speech-bubble props across the counter as he talks; one bubble pops per beat.",
        "One customer-truth per beat. No invented statistics — principles and labelled examples only."),
    4: ("THE PRACTICAL CLASSROOM", "Character at the desk board, building the one-step prop piece by piece beside him.",
        "Teach one practical step. The viewer can do it today without buying anything."),
    5: ("THE SERVICE SPOTLIGHT", "Character opens the door prop; the service's labelled example sits inside it.",
        "Plain name of the service, what the person gets, who it is not for."),
    6: ("THE BUSINESS TEARDOWN", "Character walks around a labelled fictional page mock, circling each fault in rust.",
        "Fictional business, labelled on screen throughout. Tear down, then rebuild the one line that matters."),
    7: ("THE TRANSFORMATION", "Before mock on the left, after mock on the right; character walks between them, tapping the change.",
        "Labelled hypothetical before/after. Exactly one deliberate change highlighted. No invented results."),
    8: ("THE AI & AUTOMATION DESK", "Character slides his chair to the phone/chat prop and taps; reply bubble appears where he points.",
        "One automation idea, shown working on a labelled mock, with the human step kept visible."),
    9: ("SEARCH-LED QUESTION", "Character pulls the search card from his pocket and pins the question big on screen.",
        "Answer the searched question first, in one line, then the detail. Keyword/volume notes from the December row."),
    10: ("THE DOCUMENTATION DESK", "Character holds the clipboard; one item ticks rust per beat, timed to the words.",
        "The document, checklist or handover item itself, shown and ticked off. Receipt energy, in writing."),
    11: ("THE TRUST BUILDER", "Character holds up the checklist card and walks the list; page mock shrinks as the list grows.",
        "Belief or process point, proven by showing the checklist/standard — the receipt move."),
    12: ("THE COMMERCIAL CAROUSEL", "Character fans offer cards from his pocket, one per beat, ends pointing at the URL pill.",
        "The offer, plainly: what is inside, price in writing, who it is not for."),
}
# Weekly bundles for slots 2-5 (December responsibility numbers).
BUNDLES = {
    "Monday":    [2, 4, 5, 12],
    "Tuesday":   [3, 6, 8, 9],
    "Wednesday": [2, 10, 7, 5],
    "Thursday":  [4, 11, 9, 5],
    "Friday":    [6, 8, 10, 12],
    "Saturday":  [3, 7, 11, 5],
    "Sunday":    [2, 4, 6, 12],
}
TIMES = ["07:30", "10:00", "13:00", "16:30", "20:00"]
STORY_ACTION = ("Founder walks in from left, stops centre, points at each beat's "
                "prop; map strip fills left→right; walks off toward the closing pill.")


def project_titles():
    titles = []
    for name in ["aiAutomation", "copywriting", "digitalMarketing",
                 "landingPages", "reports", "socialMedia", "webDesign"]:
        text = (ROOT / "client/src/data" / f"{name}.ts").read_text()
        titles += re.findall(r'^    title: "([^"]+)"', text, re.M)
    return titles


def main():
    dec = json.loads((HERE / "December-topics.json").read_text()) \
        if (HERE / "December-topics.json").exists() else \
        json.loads((HERE / "december-topics.json").read_text())
    by_day_slot = {(r["day"], r["slot"]): r for r in dec}
    projects = project_titles()
    assert len(projects) == 49
    start = date(2027, 1, 1)
    rows = []
    proj_i = 0

    for day in range(1, 32):
        d = start + timedelta(days=day - 1)
        weekday = d.strftime("%A")
        theme, phase = THEMES[day - 1], PHASES[day - 1]
        dec_status = "approved in December source" if day <= 14 else \
            "December topic carried over — owner approval pending (per source file)"

        # Slot 1 — THE STORY
        title, beats, cta = STORY[day - 1]
        rows.append({
            "Date": d.isoformat(), "Weekday": weekday, "Day": day, "Slot": 1,
            "Time_WAT": TIMES[0], "Segment": "THE STORY", "Campaign_phase": phase,
            "Day_theme": theme, "Title_Hook": title, "Beats": beats,
            "Cartoon_Action": STORY_ACTION, "CTA_URL": cta,
            "Caption": f"{title}.\n\n{beats}\n\nStart here: {cta}\n\n#FounderStory #LagosBusiness #Easywurld",
            "Format": FORMAT, "Status": "planned (story script)"})

        # Slots 2-5 — December responsibilities on the weekday bundle
        for i, resp_no in enumerate(BUNDLES[weekday]):
            slot = i + 2
            seg, action, beat_rule = RESP[resp_no]
            src = by_day_slot[(day, resp_no)]
            hook, beats = src["topic"], beat_rule
            hook = hook.replace("before January 1", "before February 1")
            cta = OFFERS_URL if resp_no == 12 else FREE
            status = f"planned — topic {dec_status}"
            if resp_no in (10, 11):
                cta = HANDOVER
            # Week 3+: Wed/Sat door slot becomes One of the 49 (labelled concept)
            if slot == 5 and day >= 15 and weekday in ("Wednesday", "Saturday"):
                hook = f"One of the 49: {projects[proj_i % 49]} (concept build)"
                proj_i += 1
                seg = "THE DOOR — ONE OF THE 49"
                beats = ("Walk the character through this labelled concept build: "
                         "the decision, what it shows, what it does not claim.")
                action = ("Character pulls the project card from his pocket, walks "
                          "through the labelled concept mock pointing at each decision.")
                cta = FREE
                status += "; concept label on screen throughout"
            if src.get("keyword"):
                beats += f" Mapped keyword: {src['keyword']} (verified US vol: {src['volume']})."
            rows.append({
                "Date": d.isoformat(), "Weekday": weekday, "Day": day, "Slot": slot,
                "Time_WAT": TIMES[i + 1], "Segment": seg, "Campaign_phase": phase,
                "Day_theme": theme, "Title_Hook": hook, "Beats": beats,
                "Cartoon_Action": action, "CTA_URL": cta,
                "Caption": f"{hook}.\n\n{beats}\n\nStart here: {cta}\n\n#LagosBusiness #SmallBusinessNigeria #Easywurld",
                "Format": FORMAT, "Status": status})

    assert len(rows) == 155
    fields = list(rows[0].keys())
    with OUT_CSV.open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)

    lines = [
        "# Easywurld — January 2027 content calendar (5 posts a day, 155 posts)",
        "",
        "Continues the December master calendar (`easywurld-december-372-topic-",
        "master-calendar.xlsx`, SOURCE OF TRUTH in Dropbox) at 5 posts a day.",
        "Same campaign phases and day themes; January topics are December's own",
        "approved topics for that day. Format: **9:16 cartoon video — the founder",
        "character moves around the screen.** Spec: `docs/cartoon-founder-style.md`.",
        "",
        "## Daily rhythm (Africa/Lagos)",
        "",
        "| Time | Slot | Segment |",
        "|---|---|---|",
        "| 07:30 | 1 | **THE STORY** — one Easywurld story chapter a day (31) |",
        "| 10:00 | 2 | December responsibilities, weekday bundle (see below) |",
        "| 13:00 | 3 | December responsibilities, weekday bundle |",
        "| 16:30 | 4 | December responsibilities, weekday bundle |",
        "| 20:00 | 5 | December responsibilities / the door (offers, free review; **one of the 49** Wed+Sat from Week 3) |",
        "",
        "Slots 2–5 rotate December's responsibilities on a fixed weekly bundle",
        "(Mon: Diagnosis/Classroom/Spotlight/Carousel · Tue: Intel/Teardown/AI/SEO ·",
        "Wed: Diagnosis/Documentation/Transformation · Thu: Classroom/Trust/SEO ·",
        "Fri: Teardown/AI/Documentation/Carousel · Sat: Intel/Transformation/Trust ·",
        "Sun: Diagnosis/Classroom/Teardown) — every responsibility appears weekly.",
        "",
        "**Phases:** W1 Recognition (1–7 Jan) · W2 Education (8–14) ·",
        "W3 Demonstration (15–21 — the 49s enter, labelled concept) ·",
        "W4 Conversion (22–31).",
        "",
        "**Status honesty:** December topics for days 1–14 were owner-approved",
        "in the source file; days 15–31 were reconstructed there pending owner",
        "approval. January inherits that flag per row in the CSV `Status` column.",
        "",
        "Every post closes on `easywurld.com.ng/free-review` held two seconds",
        "(documentation/trust/story-handover posts close on `/handover`).",
        "Money first, mission second. **Production rhythm:** Sunday evening",
        "approve the week's 35 scripts; render Monday; review + send daily.",
        "Full captions, beats and cartoon actions are in the CSV.",
        "",
    ]
    for week in range(1, 6):
        d0, d1 = (week - 1) * 7 + 1, min(week * 7, 31)
        lines += [f"## Week {week} — {d0}–{d1} Jan · {PHASES[d0-1]}", "",
                  "| Day | Date | Time | Segment | Hook / topic | CTA |",
                  "|---|---|---|---|---|---|"]
        for r in rows:
            if d0 <= r["Day"] <= d1:
                lines.append(
                    f"| {r['Day']} | {r['Date']} | {r['Time_WAT']} | {r['Segment']} "
                    f"| {r['Title_Hook']} | {r['CTA_URL']} |")
        lines.append("")
    lines += ["## Rules printed above the desk", "",
              "1. Never \"conglomerate\"; never \"ecosystem\" on camera — say what the person gets.",
              "2. No \"helped N businesses\", no income/ranking promises, nothing guaranteed.",
              "3. Concept work labelled concept on screen, every time — the 49 included.",
              "4. Teardowns fictional + labelled; transformations hypothetical + labelled; mocks labelled mock.",
              "5. No client name/logo without written permission; no invented numbers — verified keywords only, as in December.",
              "6. Prices as ranges, with what is included.",
              ""]
    OUT_MD.write_text("\n".join(lines))
    print(f"{OUT_CSV.name}: 155 rows, {proj_i} project posts")
    print(f"{OUT_MD.name}: {OUT_MD.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
