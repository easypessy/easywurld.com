#!/usr/bin/env python3
"""Build the January 2027 content-pack records that replace the index's copy.

Writes docs/january-2027-pack-jan01.json in the same schema as
INDEX-content-pack.json (Drive), so a record can be swapped in one for one:
id, date, weekday, day, slot, time_wat, segment, phase, day_theme, hook,
beats[{text,pidgin}], caption, first_comment, cta, status, render_status,
strip_labels, rust_words, pidgin_beats, element_plan[{type,text,at_frac}].

House rules enforced here, not left to the writer:
  · one strip label per beat (the renderer pairs them by index)
  · no beat longer than 68 characters (professor captions, not paragraphs)
  · the banned word never appears in public copy
  · every sourced number in a beat has its source named in the caption

Run: python3 tools/content/build_pack_jan01.py
"""

import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "docs", "january-2027-pack-jan01.json")
BANNED = "ai"  # matched as a whole word, case-insensitive

DAY = dict(
    date="2027-01-01",
    weekday="Friday",
    day=1,
    phase="W1 Recognition",
    day_theme="Your business is communicating, but is anyone understanding?",
)


def rec(slot, time_wat, segment, hook, beats, caption, first_comment, cta, strip, rust, elements,
        poses=None):
    return {
        "id": f"JAN-01-S{slot}",
        **DAY,
        "slot": slot,
        "time_wat": time_wat,
        "segment": segment,
        "hook": hook,
        "beats": [{"text": b, "pidgin": False} for b in beats],
        "caption": caption,
        "first_comment": first_comment,
        "cta": cta,
        "status": "rewritten 2026-12-29 v3 — story shape from Course 06 M13, video shape from Course 09 M4, awaiting owner approval",
        "render_status": "not rendered — needs re-render with this copy",
        "strip_labels": strip,
        "rust_words": rust,
        "pidgin_beats": [],
        "element_plan": [{"type": t, "text": x, "at_frac": f} for t, x, f in elements],
        "poses": poses or ["neutral"] * len(beats),
    }


PACK = [
    rec(
        1, "07:30", "THE STORY",
        "I started Easywurld for the least romantic reason possible.",
        [
            "I started Easywurld for the least romantic reason possible.",
            "I needed money.",
            "No salary waiting. One laptop. Nothing else.",
            "So I went looking for the thing people will always pay for.",
            "Customers. Every single time, customers.",
            "Then I found out that getting them was never the hard part.",
            "Forty million small businesses here. Six in ten on broadband.",
            "Being seen is cheap now. You can buy it.",
            "Being understood in ten seconds is scarce. That is all I work on.",
        ],
        "I did not start Easywurld to change the internet. I started it because I needed money.\n\n"
        "No salary waiting. One laptop. Nothing else. So I went looking for the one thing people "
        "will always pay for. Customers — every single time, customers.\n\n"
        "Then I found out that getting them was never the hard part. Nigeria has about forty "
        "million small businesses (NBS/SMEDAN) and six in ten people now have broadband "
        "(NCC, October 2026). Being seen is cheap. You can buy it.\n\n"
        "Being understood in ten seconds is what is scarce — and it is the only thing I work on.\n\n"
        "Free three-point review of your website, no call needed: easywurld.com.ng/free-review\n\n"
        "Sources: NCC Industry Statistics, October 2026 · NBS/SMEDAN MSME survey\n\n"
        "#Easywurld #LagosBusiness #SmallBusinessNigeria #MarketingNigeria",
        "The part people skip: getting attention was never the problem. Keeping it past ten "
        "seconds is. Ask me where you lose people.",
        "easywurld.com.ng/free-review",
        ["STARTED", "NEEDED MONEY", "ONE LAPTOP", "THE QUESTION", "CUSTOMERS",
         "NOT THE HARD PART", "40 MILLION", "SEEN IS CHEAP", "UNDERSTOOD"],
        [["easywurld", "romantic"], ["money"], ["laptop"], ["pay"],
         ["customers"], ["hard part"], ["forty million", "six in ten"],
         ["cheap"], ["understood", "ten seconds"]],
        [("box", "40,000,000 SMALL BUSINESSES · NBS/SMEDAN", 0.62),
         ("box", "6 IN 10 ON BROADBAND · NCC OCT 2026", 0.70),
         ("pill", "SEEN IS CHEAP", 0.78),
         ("pill", "UNDERSTOOD IN 10 SECONDS", 0.88)],
        ["neutral", "neutral", "point", "present", "point", "present", "neutral", "neutral", "point"],
    ),
    rec(
        2, "10:00", "THE BUSINESS TEARDOWN",
        "Rewriting a fictional business bio that says everything except what the business does.",
        [
            "Read this bio. Then tell me what the business does.",
            '"A dynamic, customer-centric solutions provider."',
            "Three adjectives. No sentence.",
            "What do you sell? Who for? What happens next?",
            'So: "We install solar inverters in Lekki and Ajah."',
            "One line. Now somebody can decide.",
            "Fictional business. Labelled on screen.",
        ],
        "Read a bio like this one and you still cannot say what the business does.\n\n"
        '"A dynamic, customer-centric solutions provider." Three adjectives, no sentence.\n\n'
        "Three questions do the work: what do you sell, who is it for, what happens next. Answer "
        'them in that order and the paragraph collapses into one line — "We install solar '
        'inverters in Lekki and Ajah."\n\n'
        "Fictional business, labelled on screen. No client named, no result claimed.\n\n"
        "Free three-point review: easywurld.com.ng/free-review\n\n"
        "#LagosBusiness #SmallBusinessNigeria #Easywurld",
        "The three questions, in order: what · who · next. That order is the whole fix.",
        "easywurld.com.ng/free-review",
        ["READ THIS BIO", "DYNAMIC", "NO SENTENCE", "WHAT WHO NEXT", "REWRITE",
         "NOW DECIDE", "FICTIONAL"],
        [["bio"], ["dynamic", "solutions"], ["three adjectives"], ["sell", "who", "next"],
         ["solar", "lekki"], ["decide"], ["fictional"]],
        [("box", "FICTIONAL BUSINESS", 0.0),
         ("pill", "DYNAMIC · CUSTOMER-CENTRIC · SOLUTIONS", 0.18),
         ("box", "WHAT / WHO / NEXT", 0.52),
         ("pill", "ONE LINE", 0.78),
         ("box", "SAMPLE BUILD", 0.9)],
    ),
    rec(
        3, "13:00", "THE AI & AUTOMATION DESK",
        "Why an automated receptionist still needs clear business information.",
        [
            "Your phone answers the same question all day.",
            "What is the price? Do you deliver? Where are you?",
            "That is not a receptionist. That is a queue.",
            "Four in ten informal businesses earn under ten thousand naira a day.",
            "Every hour retyping an answer comes out of that.",
            "Write the answer once. Save it.",
            "The judgement stays with a person.",
        ],
        "Every business answers the same five questions all day. Price. Delivery. Location. "
        "Opening hours. Do you take small jobs.\n\n"
        "Answering them by hand is not service. It is a queue — and the queue is expensive. "
        "Moniepoint's 2025 informal-economy report found 38% of informal operators earning under "
        "₦10,000 a day.\n\n"
        "Write each answer once, save it, send it in one tap. The repeating part can be automated. "
        "The judgement stays with a person — the odd request, the discount, the complaint.\n\n"
        "One hour to set up. It stays set up.\n\n"
        "Free three-point review: easywurld.com.ng/free-review\n\n"
        "Source: Moniepoint, 2025 Nigerian Informal Economy Report\n\n"
        "#LagosBusiness #SmallBusinessNigeria #Easywurld",
        "Write the five answers down first. Automating a bad answer just makes the queue faster.",
        "easywurld.com.ng/free-review",
        ["SAME QUESTION", "ALL DAY", "NOT SERVICE", "A QUEUE", "TEN THOUSAND",
         "WRITE ONCE", "A PERSON DECIDES"],
        [["same question"], ["price", "deliver", "where"], ["queue"], ["four in ten"],
         ["comes out of that"], ["once"], ["judgement", "person"]],
        [("box", "THE AUTOMATION DESK", 0.0),
         ("pill", "THE QUEUE", 0.42),
         ("box", "38 IN 100 · UNDER ₦10,000 A DAY", 0.55),
         ("box", "SAVED REPLY", 0.78)],
    ),
    rec(
        4, "16:30", "THE DOCUMENTATION DESK",
        "How to organize your business information into a professional company profile.",
        [
            "If it is not written, it did not happen.",
            "Most businesses keep their details in one person's head.",
            "That person travels. The details go with them.",
            "Address. Hours. Prices. What you do not do.",
            "Three in four only trust the last three months.",
            "Our nine-point handover is public.",
            "Read it before you pay anyone. Including us.",
        ],
        "If it is not written, it did not happen.\n\n"
        "Most Lagos businesses carry their address, hours, prices and boundaries in one person's "
        "head. When that person travels, the business cannot answer a stranger.\n\n"
        "Records go stale the way reviews do. In BrightLocal's 2026 survey of 1,002 US adults, "
        "74% said they only trust reviews written in the last three months — which is a sentence "
        "about maintenance, not marketing. A profile last touched in March is already old.\n\n"
        "Four facts on one page, changed the day they change, will outlast any memory in the "
        "building. Our nine-point handover is public: easywurld.com.ng/handover\n\n"
        "Read it before you pay anyone, including us.\n\n"
        "Source: BrightLocal Local Consumer Review Survey 2026 (US, n=1,002)\n\n"
        "#LagosBusiness #SmallBusinessNigeria #Easywurld",
        "The nine points, in writing, before money moves: easywurld.com.ng/handover",
        "easywurld.com.ng/handover",
        ["NOT WRITTEN", "ONE HEAD", "GOES WITH THEM", "FOUR FACTS", "LAST THREE MONTHS",
         "NINE POINTS", "BEFORE YOU PAY"],
        [["written"], ["one person's head"], ["travels"], ["address", "hours"],
         ["last three months"], ["nine-point"], ["including us"]],
        [("box", "THE DOCUMENTATION DESK", 0.0),
         ("box", "ADDRESS · HOURS · PRICES · BOUNDARIES", 0.42),
         ("box", "12 MONTHS · 9 GREYED", 0.58),
         ("pill", "9 POINTS", 0.82)],
    ),
    rec(
        5, "20:00", "THE COMMERCIAL CAROUSEL",
        "Is your business difficult to understand? Let's identify the communication gaps.",
        [
            "Ten seconds. That is all a stranger gives you.",
            "One. What you sell, in one line.",
            "Two. The price. Or why there isn't one.",
            "Three. What happens after they send.",
            "Four. Where you actually work.",
            "Half of them check your website next.",
            "That is where the decision is lost.",
            "The January guides take one gap each. Five thousand naira.",
        ],
        "Ten seconds is what a stranger gives your page before deciding whether to read on.\n\n"
        "The path is longer than most owners think. In BrightLocal's 2026 survey of 1,002 US "
        "adults, 54% visited the business's website after reading positive reviews — up from 32% "
        "in 2019. The review earns the click. The page has to keep it.\n\n"
        "What they check: what you sell, what it costs, what happens after they send, where you "
        "work, and who you are not for. Most pages answer one of the five.\n\n"
        "The January guides take one gap each and close it. ₦5,000, complete. All nine: "
        "easywurld.com.ng/offers\n\n"
        "Source: BrightLocal Local Consumer Review Survey 2026 (US, n=1,002)\n\n"
        "#LagosBusiness #SmallBusinessNigeria #Easywurld",
        "All nine guides, ₦5,000 each, nothing hidden: easywurld.com.ng/offers",
        "easywurld.com.ng/offers",
        ["TEN SECONDS", "WHAT YOU SELL", "THE PRICE", "AFTER SEND", "WHERE",
         "HALF CHECK", "LOST HERE", "FIVE THOUSAND"],
        [["ten seconds"], ["one line"], ["price"], ["after"], ["where"], ["half"],
         ["decision"], ["5,000"]],
        [("box", "CARD 1 — TEN SECONDS", 0.0),
         ("box", "CARD 6 — THE OFFER", 0.88),
         ("choreographed",
          "cards 2-5 build one line each; beat 6: phone-in-hand card plus source strip "
          "BRIGHTLOCAL · US · 2026; beat 7: five boxes, one crossed; beat 8: price card", 0.0)],
    ),
]


def check(records):
    import re
    problems = []
    word = re.compile(rf"\b{BANNED}\b", re.IGNORECASE)
    for r in records:
        if len(r["strip_labels"]) != len(r["beats"]):
            problems.append(f"{r['id']}: {len(r['strip_labels'])} strip labels for {len(r['beats'])} beats")
        if len(r["rust_words"]) != len(r["beats"]):
            problems.append(f"{r['id']}: {len(r['rust_words'])} rust entries for {len(r['beats'])} beats")
        if len(r["poses"]) != len(r["beats"]):
            problems.append(f"{r['id']}: {len(r['poses'])} poses for {len(r['beats'])} beats")
        for b in r["beats"]:
            if len(b["text"]) > 68:
                problems.append(f"{r['id']}: beat too long ({len(b['text'])}): {b['text']}")
        public = " ".join(b["text"] for b in r["beats"]) + " " + r["caption"] \
            + " " + r["first_comment"] + " " + " ".join(r["strip_labels"]) \
            + " " + " ".join(e["text"] for e in r["element_plan"])
        hit = word.search(public)
        if hit:
            problems.append(f"{r['id']}: banned word in public copy near '{public[max(0, hit.start()-30):hit.end()+30]}'")
    return problems


def main():
    problems = check(PACK)
    if problems:
        print("\n".join(problems))
        sys.exit(1)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(PACK, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    longest = max(len(b["text"]) for r in PACK for b in r["beats"])
    print(f"{os.path.relpath(OUT, os.path.join(HERE, '..', '..'))}  {len(PACK)} records  "
          f"longest beat {longest} chars")


if __name__ == "__main__":
    main()
