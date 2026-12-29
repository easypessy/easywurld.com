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
  · every story sheet carries frame, hook_type, hook_line, loop, payoff_at,
    interrupt; the hook is beat 1 and is at most 14 words
    (docs/brain/04_SPECIALIST_SKILLS/storytelling-and-hooks.md §6)

Run: python3 tools/content/build_pack_jan01.py
"""

import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import story_rules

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


TIMINGS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                           "..", "..", "docs", "renders")


def load_timings(record_id):
    """The measured beat positions, if this film has been voiced yet."""
    path = os.path.join(TIMINGS_DIR, f"{record_id}-timings.json")
    if os.path.exists(path):
        return json.load(open(path, encoding="utf-8"))
    return None


def rec(slot, time_wat, segment, hook, beats, caption, first_comment, cta, strip, rust, elements,
        poses=None, premise="", turn="", six=None, retell="", approved=False,
        frame="", hook_type="", hook_line="", loop="", roles=None, micro_hooks="", payload=""):
    record_id = f"JAN-01-S{slot}"
    story = {
        "premise": premise,
        "turn": turn,
        "six_beats": six or [],
        "retell_in_one_sentence": retell,
        "approved": approved,
        # required by 04_SPECIALIST_SKILLS/storytelling-and-hooks.md §6
        "frame": frame,
        "hook_type": hook_type,
        "hook_line": hook_line,
        "loop": loop,
        "micro_hooks": micro_hooks,
        "payload": payload,
        # what each line is FOR. The beat count comes from the script; the percentages
        # are measured from the audio. Neither is typed by hand.
        "roles": roles or [],
        "beats_text": list(beats),
    }
    story.update(story_rules.build_structure(
        {"story": story, "beats": [{"text": b} for b in beats]}, load_timings(record_id)))
    return {
        "id": record_id,
        **DAY,
        "slot": slot,
        "time_wat": time_wat,
        "segment": segment,
        "hook": hook,
        "beats": [{"text": b, "pidgin": False} for b in beats],
        "caption": caption,
        "first_comment": first_comment,
        "cta": cta,
        "status": ("story sheet issued 2026-12-29 — framework approved WITH CONDITIONS 29 Dec; "
                   "content not approved"),
        # THE GATE: nothing is voiced, drawn or rendered until the owner replies "approve".
        "story": story,
        "render_status": ("BLOCKED — awaiting owner approval of the story sheet"
                          if not approved else "approved — may be voiced and rendered"),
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
         "HARD PART", "40 MILLION", "SEEN IS CHEAP", "UNDERSTOOD"],
        [["easywurld", "romantic"], ["money"], ["laptop"], ["pay"],
         ["customers"], ["hard part"], ["forty million", "six in ten"],
         ["cheap"], ["understood", "ten seconds"]],
        [("box", "40,000,000 SMALL BUSINESSES · NBS/SMEDAN", 0.62),
         ("box", "6 IN 10 ON BROADBAND · NCC OCT 2026", 0.70),
         ("pill", "SEEN IS CHEAP", 0.78),
         ("pill", "UNDERSTOOD IN 10 SECONDS", 0.88)],
        ["neutral", "neutral", "point", "present", "point", "present", "neutral", "neutral", "point"],
        premise="A founder with no salary and one laptop, looking for the thing people always pay for.",
        turn="Getting customers was never the hard part. Being understood in ten seconds is.",
        six=["who: a founder starting with a laptop and nothing waiting for him",
             "wanted: money that did not depend on a salary",
             "obstacle: no salary, no backup, nothing else",
             "tried: went looking for the thing people always pay for",
             "changed: found it was customers, then found reaching them was not the bottleneck",
             "means now: forty million businesses, six in ten online, clarity is the scarce thing"],
        retell="A broke founder looked for what people always pay for, found customers, and "
               "discovered the real shortage is being understood in ten seconds.",
        frame="six-sentence", hook_type="contradiction of self",
        hook_line="I started Easywurld for the least romantic reason possible.",
        loop="why would a founder admit that, and what did it teach him?",
        roles=["hook", "stakes", "setup", "setup", "payoff_small", "turn", "proof", "setup", "payoff"],
        micro_hooks="the laptop arrives, then customers, then the two numbers, then the reversal, then the payoff",
        payload="A: the reversal corrected — being seen is cheap, being understood is scarce",
    ),
    rec(
        2, "10:00", "THE BUSINESS TEARDOWN",
        "Read this with me. Then tell me what the business does.",
        [
            "Read this with me. Then tell me what the business does.",
            "A dynamic, customer-centric solutions provider.",
            "Take your time.",
            "Nothing. Three adjectives are not a sentence.",
            "It never says what is sold, to whom, or what happens next.",
            "Here is the same business, said properly.",
            "We install solar inverters in Lekki and Ajah.",
            "Now somebody can say yes, or no, and mean it.",
            "That first bio is invented. Yours is not, and it is free to check.",
        ],
        "Read that again: \u201cA dynamic, customer-centric solutions provider.\u201d Now tell me what "
        "the business does.\n\n"
        "Three adjectives are not a sentence. The line never says what is sold, to whom, or what "
        "happens next, and a customer cannot say yes to something they cannot picture.\n\n"
        "The same business, said properly: \u201cWe install solar inverters in Lekki and Ajah.\u201d One "
        "line. Now somebody can decide.\n\n"
        "The first bio is an invented example, on screen and in the film. Yours is real, and the "
        "three-point review is free: easywurld.com.ng/free-review\n\n"
        "No client work is quoted anywhere in this post.\n\n"
        "#LagosBusiness #SmallBusinessNigeria #Easywurld",
        "The test is simple: read your own bio, then ask what you sell, who for, and what happens "
        "after they send. If that takes more than one line, the customer is guessing.",
        "easywurld.com.ng/free-review",
        ["READ WITH ME", "THE BIO", "TAKE TIME", "NOTHING", "NEVER SAYS",
         "SAID RIGHT", "SOLAR LEKKI", "YES OR NO", "FREE CHECK"],
        [["easywurld"], ["dynamic", "customer-centric"], [],
         ["adjectives"], ["never says"], ["properly"], ["solar", "lekki"],
         ["yes"], ["invented", "free"]],
        [("pill", "INVENTED EXAMPLE", 0.06),
         ("box", "WHAT? WHO FOR? THEN WHAT?", 0.38),
         ("box", "SOLAR INVERTERS \u00b7 LEKKI \u00b7 AJAH", 0.66),
         ("pill", "ONE LINE", 0.82)],
        ["neutral", "neutral", "present", "point", "neutral", "present", "point", "present", "point"],
        premise="A business that describes itself in adjectives and cannot be pictured.",
        turn="The problem is not fancy words. It is that nobody can say yes to something they "
             "cannot picture.",
        six=["who: a business page",
             "wanted: to sound credible",
             "obstacle: three adjectives and no sentence",
             "tried: called itself a dynamic, customer-centric solutions provider",
             "changed: said it plainly, we install solar inverters in Lekki and Ajah",
             "means now: one line, and a customer can say yes or no"],
        retell="A vague bio hides what the business sells, until one plain sentence replaces it.",
        frame="cold open", hook_type="question trap",
        hook_line="Read this with me. Then tell me what the business does.",
        loop="can you tell what this business sells? (you cannot)",
        roles=["hook", "setup", "stakes", "turn", "proof", "setup", "payoff_small", "payoff", "close"],
        micro_hooks="the bio appears, the read fails, the plain sentence replaces it, the swap lands",
        payload="D: the plain sentence that answers it, shown on screen",
    ),
    rec(
        3, "13:00", "THE AI & AUTOMATION DESK",
        "Your phone answered the same question again today.",
        [
            "Your phone answered the same question again today.",
            "How much? Do you deliver? Where exactly are you?",
            "Nobody is being rude. Everybody is waiting.",
            "That is not a receptionist. That is a queue with your name on it.",
            "Four in ten informal businesses earn under ten thousand a day.",
            "Every answer you retype comes out of that.",
            "So write it once: price, delivery, address, hours.",
            "Automate the repeating. Keep the judgement with a person.",
            "That is the difference between a robot and a business that answers.",
        ],
        "Your phone answered the same three questions again today: how much, do you deliver, "
        "where exactly are you.\n\n"
        "Nobody is being rude. Everybody is waiting, and a queue is not a receptionist.\n\n"
        "Moniepoint's 2025 Nigerian Informal Economy Report found 38% of informal businesses "
        "earning under \u20a610,000 a day \u2014 so every retyped answer is paid for out of that.\n\n"
        "Write the answers once. Automate the repeating. Keep the judgement with a person.\n\n"
        "Free three-point review: easywurld.com.ng/free-review\n\n"
        "Source: Moniepoint, 2025 Nigerian Informal Economy Report\n\n"
        "#LagosBusiness #SmallBusinessNigeria #Easywurld",
        "Automation is not a robot receptionist. It is the four answers you keep retyping, "
        "written down once and answered in the same minute, every time.",
        "easywurld.com.ng/free-review",
        ["SAME QUESTION", "HOW MUCH", "WAITING", "A QUEUE", "FOUR IN TEN",
         "PAID FROM THAT", "WRITE ONCE", "KEEP JUDGEMENT", "ANSWERS"],
        [["same question"], ["how much", "deliver"], ["waiting"], ["queue"],
         ["four in ten", "ten thousand"], ["retype"], ["write it once"],
         ["judgement"], ["answers"]],
        [("box", "MONIEPOINT 2025 \u00b7 38% UNDER \u20a610,000/DAY", 0.44),
         ("pill", "WRITE IT ONCE", 0.66),
         ("pill", "KEEP THE JUDGEMENT", 0.84)],
        ["neutral", "present", "neutral", "point", "neutral", "present", "point", "present", "point"],
        premise="An owner answering the same three questions all day.",
        turn="That is not customer service. It is a queue, paid for out of a thin margin.",
        six=["who: an informal business owner",
             "wanted: to serve customers well",
             "obstacle: the same questions, retyped all day",
             "tried: answered every one by hand",
             "changed: wrote the answers once and automated only the repeating",
             "means now: judgement stays with a person, the queue goes"],
        retell="An owner retyping the same answers is running a queue, not a business, until "
               "the answers are written once.",
        frame="PAS", hook_type="specific number",
        hook_line="Your phone answered the same question again today.",
        loop="how many times, and what is that costing?",
        roles=["hook", "setup", "stakes", "turn", "proof", "proof", "payoff", "setup", "close"],
        micro_hooks="the question repeats, the count climbs, the saved reply appears, the distinction lands",
        payload="C: the same question answered once, written down, shown",
    ),
    rec(
        4, "16:30", "THE DOCUMENTATION DESK",
        "If it is not written down, it did not happen.",
        [
            "If it is not written down, it did not happen.",
            "Most businesses keep everything in one person's head.",
            "That person travels. Or resigns.",
            "Then the address, the hours, the prices go with them.",
            "So the handover is the business.",
            "Ours is nine points. Public. Free to read.",
            "A US survey found three in four trust only the last three months.",
            "Read ours before you pay anybody.",
            "Including us.",
        ],
        "If it is not written down, it did not happen.\n\n"
        "Most businesses keep the address, the hours, the prices and the promises in one person's "
        "head. That person travels, or resigns, and the business leaves with them.\n\n"
        "So the handover is the business. Ours is nine points, public and free to read.\n\n"
        "In BrightLocal's 2026 survey of 1,002 US adults, 74% said they only trust reviews from "
        "the last three months \u2014 which is why a document you cannot check is worth less than one "
        "you can.\n\n"
        "Read ours before you pay anybody. Including us.\n\n"
        "Source: BrightLocal Local Consumer Review Survey 2026 (US, n=1,002)\n\n"
        "#LagosBusiness #SmallBusinessNigeria #Easywurld",
        "The nine-point handover is public on purpose. If a supplier will not show you theirs "
        "before you pay, that is the answer.",
        "easywurld.com.ng/free-review",
        ["WRITTEN DOWN", "ONE HEAD", "TRAVELS", "GOES WITH THEM", "THE HANDOVER",
         "NINE POINTS", "THREE IN FOUR", "READ OURS", "INCLUDING US"],
        [["written down"], ["one person"], ["resigns"], ["prices"],
         ["handover"], ["nine points"], ["three in four"], ["read"], ["including us"]],
        [("box", "9-POINT HANDOVER \u00b7 PUBLIC \u00b7 FREE", 0.58),
         ("box", "BRIGHTLOCAL \u00b7 US \u00b7 2026 \u00b7 74%", 0.70),
         ("pill", "INCLUDING US", 0.88)],
        ["neutral", "neutral", "point", "present", "point", "present", "neutral", "point", "neutral"],
        premise="A business whose details live in one person's head.",
        turn="The handover is not paperwork. The handover is the business.",
        six=["who: a business with one knowledgeable person",
             "wanted: continuity",
             "obstacle: everything is in one head",
             "tried: kept it there",
             "changed: wrote the nine points down, publicly",
             "means now: the business survives the person leaving"],
        retell="If the details live in one head, the business leaves when that person does, so "
               "write the handover down.",
        frame="ABT", hook_type="belief flip",
        hook_line="If it is not written down, it did not happen.",
        loop="what happens when the one person who knows leaves?",
        roles=["hook", "setup", "stakes", "stakes", "turn", "proof", "proof", "payoff", "close"],
        micro_hooks="the chair empties, the details go with the person, the nine points appear",
        payload="A: the belief reversed — the business is the written handover, not the person",
    ),
    rec(
        5, "20:00", "THE COMMERCIAL CAROUSEL",
        "Ten seconds. That is all a stranger gives you.",
        [
            "Ten seconds. That is all a stranger gives you.",
            "Not because they are unkind. Because there are forty million of you.",
            "So answer four things before they scroll.",
            "One. What you sell, in one line.",
            "Two. The price, or why there isn't one.",
            "Three. What happens after they send.",
            "Four. Where you actually work.",
            "In a US survey, half of them checked the website next.",
            "Five thousand naira, one gap each. That is the January guides.",
        ],
        "Ten seconds is what a stranger gives your page before deciding whether to read on.\n\n"
        "Answer four things: what you sell, in one line; the price, or why there isn't one; what "
        "happens after they send; and where you actually work.\n\n"
        "The path is longer than most owners think. In BrightLocal's 2026 survey of 1,002 US "
        "adults, 54% visited the business's website after reading positive reviews \u2014 up from 32% "
        "in 2019. The review earns the click. The page has to keep it.\n\n"
        "The January guides take one gap each and close it. \u20a65,000, complete. All nine: "
        "easywurld.com.ng/offers\n\n"
        "Source: BrightLocal Local Consumer Review Survey 2026 (US, n=1,002)\n\n"
        "#LagosBusiness #SmallBusinessNigeria #Easywurld",
        "All nine guides, \u20a65,000 each, nothing hidden: easywurld.com.ng/offers",
        "easywurld.com.ng/offers",
        ["TEN SECONDS", "FORTY MILLION", "FOUR THINGS", "WHAT YOU SELL", "THE PRICE",
         "AFTER SEND", "WHERE", "HALF CHECK", "FIVE THOUSAND"],
        [["ten seconds"], ["forty million"], ["four things"], ["one line"], ["price"],
         ["after"], ["where"], ["half"], ["five thousand"]],
        [("box", "WHAT \u00b7 PRICE \u00b7 THEN WHAT \u00b7 WHERE", 0.30),
         ("box", "BRIGHTLOCAL \u00b7 US \u00b7 2026 \u00b7 54%", 0.78),
         ("pill", "5,000 NAIRA EACH", 0.90)],
        ["neutral", "neutral", "present", "point", "present", "point", "present", "neutral", "point"],
        premise="A stranger giving ten seconds to a page.",
        turn="The review earns the click. The page loses the job.",
        six=["who: a stranger with a phone",
             "wanted: to know what this business does",
             "obstacle: ten seconds",
             "tried: scanned for four answers",
             "changed: half of them checked the website next",
             "means now: the page decides, not the advert"],
        retell="A stranger gives ten seconds and four questions, then checks the website, which "
               "is where the decision is won or lost.",
        frame="six-sentence", hook_type="data drop",
        hook_line="Ten seconds. That is all a stranger gives you.",
        loop="what four things must be answered inside ten seconds?",
        roles=["hook", "stakes", "payoff_small", "proof", "proof", "proof", "proof", "proof", "close"],
        micro_hooks="the four answers arrive one per line, the survey lands, the guides close it",
        payload="D: the four questions, named and answered, not sold",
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
        # storytelling-and-hooks.md §6/§7 — enforced, not suggested.
        # Frame and hook must exist in tools/content/story_rules.py, which mirrors the skill.
        st = r.get("story", {})
        problems.extend(story_rules.check_sheet(r["id"], st))
        if st and st.get("hook_line"):
            words = len(st["hook_line"].split())
            if words > 14:
                problems.append(f"{r['id']}: hook is {words} words, limit is 14")
            if st["hook_line"].strip() != r["beats"][0]["text"].strip():
                problems.append(f"{r['id']}: hook line is not beat 1 — the hook must be spoken, not promised")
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
