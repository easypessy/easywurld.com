#!/usr/bin/env python3
"""
January 2027 content calendar — 5 posts a day, 31 days = 155 posts.

Daily rhythm (Africa/Lagos):
  07:30  THE STORY          — one Easywurld story chapter (cartoon founder)
  10:00  BEHIND THE COUNTER — the work, shown at the desk
  13:00  THE RECEIPT        — handover standard / proof, ticked off on screen
  16:30  ONE FIX            — one thing to fix on a Lagos business page
  20:00  THE DOOR           — offer / answer / one of the 49 / free review

Rules baked in (from the owner brief):
  - Money first, mission second. Never say "ecosystem"/"conglomerate" on camera.
  - The 49 concept projects only enter from Week 3 (day 15), always labelled concept.
  - No invented clients, results, numbers or testimonials. Mocks labelled mock.
  - Every post closes on easywurld.com.ng/free-review (held 2s) unless its door
    is /handover.
  - Cartoon format: founder character moves around the screen (see
    docs/cartoon-founder-style.md).

Outputs: docs/january-2027-content-calendar.csv + .md
Run:     python3 tools/calendar-january/build_calendar.py
"""

import csv
import re
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_CSV = ROOT / "docs" / "january-2027-content-calendar.csv"
OUT_MD = ROOT / "docs" / "january-2027-content-calendar.md"

FREE = "easywurld.com.ng/free-review"
HANDOVER = "easywurld.com.ng/handover"

# ---------------------------------------------------------------- story arc
# (title, one-line beats, cta) — days 1-7 are the approved Week 1 scripts.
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

BEHIND = [
    "Testing a page on a cheap phone, on slow data",
    "Writing the scope before touching the design",
    "Checking every button actually goes somewhere",
    "Answering DMs without losing the thread",
    "Writing captions people can finish",
    "The ten-second homepage test",
    "Google title check: does it say what you do?",
    "Speed check: the image that slows the whole page",
    "Turning a messy quote into a clean report",
    "Backup drill: can the site actually be restored? (labelled mock)",
    "WhatsApp replies that sound human, not robotic",
    "Menu tidy: seven doors is too many doors",
    "Prices on the page: ranges, in writing",
    "About page: where it started, plainly",
    "Forms: name, email, WhatsApp — nothing more",
    "The one-page proposal: problem, scope, price range",
]
BEHIND_ANGLES = ["", " — the checklist version", " — what goes wrong without it", " — your turn: check yours today"]

HANDOVER_POINTS = [
    "Domain registered in your name",
    "Hosting owned by you; we get access only while we build",
    "Written project scope",
    "Fully tested before handover — it works, not just looks nice",
    "Admin credentials and documentation handed over",
    "Backup and handover procedure documented",
    "Support period agreed before payment",
    "The site must run without Easywurld",
    "Renewal costs and dates in writing, including year two",
]
RECEIPT_ANGLES = [
    "what this protects you from",
    "what to ask your web person",
    "how we check it before handover",
]

FIXES = [
    "The homepage headline that says nothing",
    "WhatsApp button buried where nobody finds it",
    "A menu with too many doors",
    "One huge image slowing the whole page",
    "No prices anywhere on the site",
    "Contact form asking for everything at once",
    "DMs answered two days late",
    "Google profile with no opening hours",
    "About page that starts in 2019 and never lands",
    "Instagram-only: a link with nowhere to land",
    "\u201cWe are the best\u201d used as a headline",
    "No area served, no address, no way to visit",
    "Testimonials nobody can prove (fix: remove or label)",
    "An offer with no next step",
    "Slow page on a cheap Android phone",
    "Renewal date kept secret until it is due",
]
FIX_ANGLES = [" — fix it today", " — the one-tap version"]

OFFERS = [
    "The Chat-to-Customer Playbook", "The Clear Homepage Blueprint",
    "The 30-Day Content Engine", "The One-Offer Landing Page Kit",
    "The Lagos Local Visibility Starter", "The Clear Message Workbook",
    "The Everyday AI Prompt Desk", "The Proposal & Report Template Pack",
    "The Website Launch & Care Handbook",
]
SERVICES = [
    "A plan for your marketing", "A website that works",
    "One page that sells one thing", "Simple systems",
    "Posts you can keep up with", "The words", "Reports and slides",
]
ANSWERS = [
    "How much does a website cost in Lagos?", "Is Easywurld an agency?",
    "What are the \u20a65,000 guides?", "How long does it take to build a small business website?",
    "Do I need a website if I already sell on Instagram or WhatsApp?",
    "Why is my website not showing up on Google?",
    "What does SEO mean for a Nigerian small business?",
    "How do I get more WhatsApp messages from my website?",
    "What should a small business homepage say?", "Do I need a Google Business Profile?",
    "Do you write the website content, or do I?", "How do I know if my website is too slow?",
    "Do you only work with businesses in Lagos?", "What happens after the free website review?",
    "I searched for \u201cEasyworld\u201d. Is that Easywurld?",
    "What do you do with my name, email and phone number?",
]
FREE_REVIEW_ANGLES = [
    "Start with the free 3-point review — three things, in writing",
    "Send your site. Three points back. No big pitch",
    "Not sure where your page is failing? The review checks three places",
    "Free review Friday: what we look for, and what we ignore",
    "Bring the page you are apologising for. We will check three points",
]

ACTION = {
    "THE STORY": "Founder walks in from left, stops centre, points at each beat's prop; map strip fills left→right; walks off toward the closing pill.",
    "BEHIND THE COUNTER": "Character slides behind the desk/counter, taps the laptop prop; a labelled mock appears where he points; he circles one detail in rust.",
    "THE RECEIPT": "Character holds up the checklist card; one box ticks rust per beat, timed to the words; the page mock shrinks as the list grows.",
    "ONE FIX": "Character walks up to the broken page mock, circles the fault in rust, taps once — it fixes; second tap shows the fixed result.",
    "THE DOOR": "Character pulls the offer/project card from his pocket, opens the door prop beside him, points down to the URL pill (held 2s).",
}
FORMAT = "9:16 cartoon video — founder character moves around the screen"

HASHTAGS = {
    "THE STORY": "#FounderStory #LagosBusiness #Easywurld",
    "BEHIND THE COUNTER": "#BehindTheCounter #LagosBusiness #Easywurld",
    "THE RECEIPT": "#WebsiteHandover #LagosBusiness #Easywurld",
    "ONE FIX": "#SmallBusinessNigeria #LagosBusiness #Easywurld",
    "THE DOOR": "#LagosBusiness #SmallBusinessNigeria #Easywurld",
}


def project_titles():
    titles = []
    for name in ["aiAutomation", "copywriting", "digitalMarketing",
                 "landingPages", "reports", "socialMedia", "webDesign"]:
        text = (ROOT / "client/src/data" / f"{name}.ts").read_text()
        titles += re.findall(r'^    title: "([^"]+)"', text, re.M)
    return titles


def caption(hook, beats, cta, segment):
    return f"{hook}.\n\n{beats}\n\nStart here: {cta}\n\n{HASHTAGS[segment]}"


def main():
    projects = project_titles()
    assert len(projects) == 49, len(projects)
    start = date(2027, 1, 1)
    rows = []
    counters = {"behind": 0, "receipt": 0, "fix": 0, "offer": 0,
                "answer": 0, "service": 0, "project": 0, "free": 0}

    def take(key, pool, angle_pool=None):
        n = counters[key]
        counters[key] += 1
        item = pool[n % len(pool)]
        angle = ""
        if angle_pool:
            angle = angle_pool[(n // len(pool)) % len(angle_pool)]
        return item, angle

    for day in range(1, 32):
        d = start + timedelta(days=day - 1)
        weekday = d.strftime("%A")
        week = (day - 1) // 7 + 1

        # 07:30 — THE STORY (one Easywurld story post every day)
        title, beats, cta = STORY[day - 1]
        rows.append([d, weekday, day, 1, "07:30", "THE STORY", title, beats, ACTION["THE STORY"], cta])

        # 10:00 — BEHIND THE COUNTER
        topic, angle = take("behind", BEHIND, BEHIND_ANGLES)
        rows.append([d, weekday, day, 2, "10:00", "BEHIND THE COUNTER",
                     topic + angle,
                     "Show the actual desk work for this topic, one step per beat, on a labelled illustrative mock.",
                     ACTION["BEHIND THE COUNTER"], FREE])

        # 13:00 — THE RECEIPT (9 handover points × 3 angles, then recaps)
        n = counters["receipt"]; counters["receipt"] += 1
        if n < 27:
            pt = HANDOVER_POINTS[n % 9]
            hook = f"Handover point {n % 9 + 1} of 9: {pt} — {RECEIPT_ANGLES[n // 9]}"
            beats = "Tick this one box on screen. Say what happens without it, then what to ask for."
        else:
            hooks = ["All nine handover points, rapid fire",
                     "Print the nine points. Hold any web person to them — including us",
                     "The nine points, said by the character walking the whole list",
                     "Which handover point is your current site missing?"]
            hook = hooks[n - 27]
            beats = "Full list on screen as he walks it; closes on the published standard."
        rows.append([d, weekday, day, 3, "13:00", "THE RECEIPT", hook, beats,
                     ACTION["THE RECEIPT"], HANDOVER])

        # 16:30 — ONE FIX
        topic, angle = take("fix", FIXES, FIX_ANGLES)
        rows.append([d, weekday, day, 4, "16:30", "ONE FIX", topic + angle,
                     "Broken mock first, rust circle on the fault, one tap fix, result shown. Labelled mock throughout.",
                     ACTION["ONE FIX"], FREE])

        # 20:00 — THE DOOR (rotation; the 49s only from Week 3 / day 15)
        if weekday == "Friday":
            hook = FREE_REVIEW_ANGLES[counters["free"] % len(FREE_REVIEW_ANGLES)]
            beats = "Character walks the three review points on screen and points to the free-review pill. No pitch, no promise."
            counters["free"] += 1
            cta = FREE
        elif weekday == "Sunday":
            hook = f"Sunday story check: {STORY[day - 1][0]} — in one line"
            beats = "This morning's chapter retold in three beats, ending with one question for the comments."
            cta = FREE
        elif weekday in ("Wednesday", "Saturday") and day >= 15:
            title_p = projects[counters["project"] % len(projects)]
            counters["project"] += 1
            hook = f"One of the 49: {title_p} (concept build)"
            beats = "Walk the character through this labelled concept build: the decision, what it shows, what it does not claim."
            cta = FREE
        elif weekday in ("Monday", "Thursday", "Saturday"):
            name, _ = take("offer", OFFERS)
            hook = f"The \u20a65,000 door: {name}"
            beats = "What is inside, who it is for, who it is not for. Price range said plainly, nothing guaranteed."
            cta = FREE
        elif weekday == "Tuesday":
            q, _ = take("answer", ANSWERS)
            hook = f"Answer of the day: {q}"
            beats = "Short answer on screen first, then the detail. Link the matching /answers section in caption."
            cta = FREE
        else:  # remaining Wednesdays in weeks 1-2, Saturdays fallback
            svc, _ = take("service", SERVICES)
            hook = f"One of the seven doors: {svc}"
            beats = "Plain name, what the person gets, one labelled example. Say what they get — never big structure words."
            cta = FREE
        rows.append([d, weekday, day, 5, "20:00", "THE DOOR", hook, beats, ACTION["THE DOOR"], cta])

    assert len(rows) == 155
    with OUT_CSV.open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["Date", "Weekday", "Day", "Slot", "Time_WAT", "Segment",
                    "Title_Hook", "Beats", "Cartoon_Action", "Caption",
                    "CTA_URL", "Format", "Status"])
        for d, wd, day, slot, time_, seg, hook, beats, action, cta in rows:
            w.writerow([d.isoformat(), wd, day, slot, time_, seg, hook, beats,
                        action, caption(hook, beats, cta, seg), cta, FORMAT, "planned"])

    # readable markdown
    lines = [
        "# Easywurld — January 2027 content calendar (5 posts a day, 155 posts)",
        "",
        "Format for every post: **9:16 cartoon video — the founder character",
        "moves around the screen** (walk in → point at the prop → pull the next",
        "piece → walk off to the closing pill). Spec: `docs/cartoon-founder-style.md`.",
        "Reference grammar: the illustrated-host tutorial in our Dropbox study —",
        "our own character and scenes, never theirs.",
        "",
        "## Daily rhythm (Africa/Lagos)",
        "",
        "| Time | Slot | Segment | Weight |",
        "|---|---|---|---|",
        "| 07:30 | 1 | **THE STORY** — one Easywurld story chapter a day | 31 |",
        "| 10:00 | 2 | **BEHIND THE COUNTER** — the work at the desk | 31 |",
        "| 13:00 | 3 | **THE RECEIPT** — handover standard, ticked on screen | 31 |",
        "| 16:30 | 4 | **ONE FIX** — one fix for a Lagos business page | 31 |",
        "| 20:00 | 5 | **THE DOOR** — offer / answer / one of the 49 / free review | 31 |",
        "",
        "Receipt and behind-the-counter carry the most weight after the story,",
        "per the brief. **One of the 49 enters only in Week 3 (from 15 Jan)** and",
        "is labelled concept on screen every time. Every post closes on",
        "`easywurld.com.ng/free-review` held two seconds (receipts close on",
        "`/handover`). Money first, mission second — the story arc below is",
        "that order, chapter by chapter. Full captions live in the CSV.",
        "",
        "**Production rhythm:** Sunday evening approve the week's 35 scripts",
        "(writing is the bottleneck, not filming). Renderer draws the batch;",
        "daily involvement is review + press send.",
        "",
    ]
    for week in range(1, 6):
        d0 = (week - 1) * 7 + 1
        d1 = min(week * 7, 31)
        lines += [f"## Week {week} — {d0}–{d1} Jan", "",
                  "| Day | Date | Slot | Segment | Hook / title | Cartoon action | CTA |",
                  "|---|---|---|---|---|---|---|"]
        for d, wd, day, slot, time_, seg, hook, beats, action, cta in rows:
            if d0 <= day <= d1:
                short = action.split(";")[0].rstrip(".")
                lines.append(f"| {day} | {d.isoformat()} ({wd[:3]}) | {time_} | {seg} | {hook} | {short} | {cta} |")
        lines.append("")
    lines += ["## Rules printed above the desk", "",
              "1. Never \"conglomerate\"; never \"ecosystem\" on camera — say what the person gets.",
              "2. No \"helped N businesses\", no income/ranking promises, nothing guaranteed.",
              "3. Concept work labelled concept on screen, every time — the 49 included.",
              "4. No client name/logo without written permission; mocks labelled mock.",
              "5. No influencer name-drop in the story slot until the arc earns it (chapter 14 frames it).",
              "6. Prices as ranges, with what is included.",
              ""]
    OUT_MD.write_text("\n".join(lines))
    print(f"{OUT_CSV.name}: 155 rows")
    print(f"{OUT_MD.name}: {OUT_MD.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
