/** Generates the 5-posts-per-day January 2027 calendar (planning only; no publishing/scheduling). */
import fs from 'fs';
import path from 'path';

const DAYS = [
  // d, flagship topic, sharper hook direction (for ChatGPT), short-clip angle, graphic/checklist, Q&A / answer-card topic, closing CTA post
  [1,  'When the video will not load', 'Your customer pressed play. Then nothing happened.', 'The 5-second sound-off test', 'Offer · Conditions · Contact — 3 rows', 'What is Easywurld? (small Lagos studio)', 'Start with one post today'],
  [2,  'Your homepage in five seconds', 'Your homepage looks fine — to you. On a phone, it says nothing.', 'What can they read above the fold?', 'First-screen 3-question card', 'What should a small business homepage say?', 'Ask for a free website review'],
  [3,  'Scope before price', 'You quoted a price before asking a single question. That is why they ghosted.', 'A price without scope is a guess', 'Included · Not included · Changes', 'How much does a website cost in Lagos?', 'Book a 15-minute call'],
  [4,  'Website or WhatsApp only?', 'WhatsApp-only is fine. Until someone searches for you on Google.', 'Two routes: fast vs findable', 'Chat vs Site comparison card', 'Do I need a website if I sell on WhatsApp?', 'Start with the route you already use'],
  [5,  'One offer per page', 'Seven buttons on one page is the same as no buttons.', 'Which button would a stranger tap?', 'One page, one job — 5 blocks', 'What is a landing page for?', 'See the One-Offer Landing Page Kit'],
  [6,  'What the free website review includes', "'Free review' usually means a sales call. Ours is just notes.", '4 things we actually look at', 'Review lenses: Phone · Offer · Contact · Findable', 'What happens after the free website review?', 'Send your link on WhatsApp'],
  [7,  'Easyworld vs Easywurld', 'One wrong letter sent your message to someone else.', 'Save the real contact routes', 'E-A-S-Y-W-U-R-L-D spelling card', 'I searched for "Easyworld". Is that Easywurld?', 'Save 0905 069 0837 & info@easywurld.com.ng'],
  [8,  '"Let me think"', "'Let me think' is the most misunderstood sentence in WhatsApp sales.", 'A follow-up that is not pestering', 'One honest follow-up template', 'How do I get more WhatsApp messages from my website?', 'See the Chat-to-Customer Playbook'],
  [9,  'WhatsApp Business setup', "'Hi there!' is costing you customers.", 'Your profile is your shop counter', '4-step profile setup checklist', 'Do you set up WhatsApp Business?', 'Set it once, keep it honest'],
  [10, 'The enquiry follow-up tracker', 'Three quotes sent. Three people forgotten. Not because you do not care.', 'Memory is not a system', '5 tracker columns card', 'What is included in the Playbook?', 'Use the Excel tracker this week'],
  [11, 'What to write in a quote', "'Website — ₦X' is how arguments start.", 'Four lines that stop the arguments', 'Quote: Delivered · Excluded · Time · Changes', 'Do you quote before a call?', 'Ask for a written scope'],
  [12, 'One sentence a stranger can repeat', 'Ask your customer what you do. Watch them struggle.', 'Short beats clever', 'What · Who · Where sentence frame', 'Are you an agency?', 'See the Clear Message Workbook'],
  [13, 'Three questions before website copy', 'Your homepage was written for you, not for the person paying you.', 'Use their words, not your adjectives', '3 customer interview questions', 'Do you write the website content, or do I?', 'Ask 3 buyers this week'],
  [14, 'What the ₦5,000 guides are / are not', '₦5,000 sounds suspicious. Here is exactly where the catch is not.', 'Self-guided, not done-for-you', '9 files · 1 fixed price list', 'What are the ₦5,000 guides?', 'Pick the file for your actual job'],
  [15, 'Why your site is not on Google', 'You paid for a site. Google has not heard of it.', 'Check these before paying for SEO', 'Indexed · Title · Readable text', 'Why is my website not showing up on Google?', 'Ask for a free website review'],
  [16, 'SEO in plain language', "'SEO' is three plain words pretending to be a secret.", 'Service + area + real answers', 'Plain-language SEO habits', 'What does SEO mean for a Nigerian small business?', 'See the Local Visibility Starter'],
  [17, 'Google Business Profile first', 'Your Google listing looks closed even when you are open.', 'Finish the profile before asking for reviews', '6 profile fields checklist', 'Do I need a Google Business Profile?', 'Complete one field today'],
  [18, 'Honest review asks', 'Five-star reviews that all sound alike? People can smell it.', 'Ask for real words, never scripted praise', 'An honest review ask (no incentives)', 'Do you buy or write reviews?', 'Ask one happy customer honestly'],
  [19, 'Answer engines / AEO', "People are not typing keywords anymore. They are asking questions.", '40–70 words a stranger can quote', 'Question heading + short answer shape', 'How do I appear in AI search answers?', 'Write 5 honest answers'],
  [20, 'A 30-day content engine', 'Posting every day is easy. Deciding what to post at noon is not.', 'Decide once, then show up', 'Ideas · Calendar · Honest shape', 'How do I stay consistent on social media?', 'See the 30-Day Content Engine'],
  [21, 'Hooks that tell the truth', "'One weird trick' makes people trust you less, not more.", 'Name a real moment, not fake urgency', 'Prove-it hook test: 3 questions', 'What makes a hook engaging without lying?', 'Rewrite your opening line today'],
  [22, 'What changes a website timeline', 'Two identical sites. One takes a week, one takes a month. Guess why.', 'Four things that move the date', 'Words · Photos · Features · Changes', 'How long does it take to build a small business website?', 'Arrive with words and photos ready'],
  [23, 'Who writes the words?', "'Click here' is not a website.", 'Two honest ways to work', 'Your words vs written with you', 'Who writes the website content?', 'List 3 things customers must know'],
  [24, 'Is your website too slow?', 'Your site is slow on data. New hosting might not fix it.', 'Check photos before you spend', 'Photo size · Scripts · Heavy video', 'How do I know if my website is too slow?', 'Test on a phone on mobile data'],
  [25, 'One-offer landing page order', 'A landing page is one conversation, printed in order.', 'Nothing competes with the one button', 'Promise · Who · What · Conditions · Button', 'What should a landing page include?', 'See the One-Offer Landing Page Kit'],
  [26, 'Test the contact route before launch', 'Your contact form says "Sent." Nobody received it.', 'Test like a customer on a phone', 'Form · WhatsApp · Phone · Hours', 'How do I get more WhatsApp messages from my website?', 'Submit a test enquiry today'],
  [27, 'After launch: who owns the site?', 'Six months after launch, nobody has the domain login.', 'No logins held hostage', 'Domain · Logins · Renewal dates', 'What happens after my website launches?', 'Check your renewal date this week'],
  [28, 'Hiring a web designer', 'The cheapest question to ask is before you pay the deposit.', 'Boring and specific beats glossy', '4 questions + red flags card', 'How should I choose a web designer?', 'Ask before you pay a deposit'],
  [29, 'Everyday AI prompts, verified', 'AI just wrote your reply. It also invented a price you do not charge.', 'Fast is fine. False is not.', 'True facts → draft → verify', 'Do you use AI for client work?', 'See the Everyday AI Prompt Desk'],
  [30, 'Proposals and reports people act on', 'Twelve pages. Zero decisions.', 'Owner · Action · Date', 'Four blocks + one-page summary', 'What do your reports look like?', 'See the Proposal & Report Template Pack'],
  [31, 'Month close: one honest next step', 'Thirty-one days. Three words. Readable, truthful, reachable.', 'Pick one thing, not all seven', 'Sound-off test bookend card', 'How do I get started with Easywurld?', 'Happy New Year 2027 · start with one post'],
];

const SLOTS = [
  { id: 'S1', time: '07:30', format: 'THE STORY', note: 'Nine-line film, ≤68 chars/line, tension → withhold → turn. Approved presenter + voice-00 + original music/SFX. Script written in ChatGPT using EIQE + STY.' },
  { id: 'S2', time: '10:00', format: 'THE BUSINESS TEARDOWN', note: 'Nine-line teardown of a clearly labelled fictional or illustrative example; no real client data without permission.' },
  { id: 'S3', time: '13:00', format: 'THE AI & AUTOMATION DESK', note: 'Nine-line practical systems / AI-with-verification film; no fabricated automation results.' },
  { id: 'S4', time: '16:30', format: 'THE DOCUMENTATION DESK', note: 'Nine-line evidence, records, measurement or handover film; sources and limits on screen.' },
  { id: 'S5', time: '20:00', format: 'THE COMMERCIAL CAROUSEL', note: 'Nine-line commercial / offer film or carousel; commercial CTA only when offer, scope and destination are verified, per Course 06.' },
];

const out = [];
out.push('# JANUARY 2027 — 5 POSTS PER DAY CALENDAR (PLAN ONLY)');
out.push('');
out.push('Prepared 1 Jan 2027 UTC. Status: **PLANNING CALENDAR ONLY — nothing is scheduled, published, or rendered for D02–D31.**');
out.push('');
out.push('## Why you saw one post a day before');
out.push('The earlier document (`JAN27-31-DAY-PLAN.md`) was a **one-flagship-video-per-day** production plan: 31 days × 1 produced video = 31 videos. That is why it showed a single post per date. Your existing **Easywurld — January Day 1 scripts (editable)** already use the real **five films per day** at 07:30 / 10:00 / 13:00 / 16:30 / 20:00, and you confirmed **5 times a day** — so this calendar follows that grid: 31 days × 5 = **155 posts across January**. The 12-posts-per-day 1–14 January test recorded in the Academy index is superseded by your 5/day decision.');
out.push('');
out.push('## Script ownership and governing skills');
out.push('You will have **ChatGPT write the scripts** using the brief in `EIQE-STY-SCRIPT-REWORK.md`: **Course 06 EIQE v1.0 + CTA Relevance Framework**, **STY Storytelling, hooks and retention lab**, **Course 09** (length set by the idea), **Master Visual Prompt v1.0** (platform-safe), and the editable Day 1 rules (nine lines, ≤68 characters, tension → withhold → turn, no summing up, sources on screen). The column below gives each flagship a *hook direction* and topic; send me the finished scripts and I will produce voice, visuals, audio mix, QA and Drive uploads.');
out.push('');
out.push('## The 5 daily slots (suggested windows — not scheduled)');
out.push('');
out.push('| Slot | Suggested window | Format | What it is |');
out.push('|---|---|---|---|');
for (const s of SLOTS) out.push(`| ${s.id} | ${s.time} | ${s.format} | ${s.note} |`);
out.push('');
out.push('Total for January: **31 × 5 films/posts = 155 posts**, following the nine-line film rule from the editable Day 1 scripts.');
out.push('');
out.push('## Hook brief — from STY L05–L07 (not invented here)');
out.push('Start with an **artifact the audience can picture** (a form, bio, homepage, price list, message or calendar) and a **specific friction**. Write the payoff before the hook, then hold the answer until late. Five opening families from STY L05: authority based on real process, defensible disagreement, real or labelled story, recognizable situation, and curiosity with a real answer. The 15-pattern opening bench in STY L06 includes: Missing detail, Visible contrast, Clear question, Demonstration first, Process authority, Bounded disagreement, Helpful warning, Before and after, Choice, Small story, Curiosity gap, Specific how-to, Objection, Relevant sensory cue, Useful result first.');
out.push('');
out.push('Worked example from `EIQE-STY-SCRIPT-REWORK.md` — before: "The video stalls. Where\'s your offer?" → after (Visible contrast): "Your product post loaded. The offer did not." Both are under 68 characters; the second shows two visible states and holds the payoff.');
out.push('');
out.push('Accept a ChatGPT script only when: (a) the hook names a concrete artifact and friction and the payoff arrives in the same piece; (b) every number carries source, geography, year and limits on screen; (c) nothing is invented or presented as a real client; (d) the CTA passes the Course 06 relevance test; (e) it scores ≥36/45 with no criterion below 3 on the provisional EIQE scorecard, and passes the repetition check against neighbouring days.');
out.push('');
out.push('## Month calendar — 5 posts per day');
out.push('');

const WEEKS = [
  ['WEEK 1 · 1–7 Jan · First impression & contact accuracy', 0, 7],
  ['WEEK 2 · 8–14 Jan · Messages, WhatsApp systems & the ₦5,000 guides', 7, 14],
  ['WEEK 3 · 15–21 Jan · Search, answers & honest content', 14, 21],
  ['WEEK 4 · 22–28 Jan · Build, launch, ownership & hiring', 21, 28],
  ['WEEK 5 · 29–31 Jan · AI, reports & month close', 28, 31],
];

for (const [title, a, b] of WEEKS) {
  out.push(`### ${title}`);
  out.push('');
  out.push('| Date | S1 07:30 · The Story + hook direction | S2 10:00 · Business Teardown | S3 13:00 · AI & Automation Desk | S4 16:30 · Documentation Desk | S5 20:00 · Commercial Carousel |');
  out.push('|---|---|---|---|---|---|');
  for (let i = a; i < b; i++) {
    const [d, flagship, hook, short, graphic, qa, cta] = DAYS[i];
    out.push(`| Jan ${d} | **${flagship}** — *"${hook}"* | ${short} | ${graphic} | ${qa} | ${cta} |`);
  }
  out.push('');
}

out.push('## Production status & boundaries');
out.push('- **D01 (Jan 1):** flagship video is rendered and approved (`JAN27-D01-FINAL-1080.mp4`, Drive `1XpvUPSu9NUbvxdvKJJqvyv-xqrgV31_t`). Its four companion slots can be cut from that video or built as simple cards once you confirm. A skills-based rework draft of the D01 script is in `EIQE-STY-SCRIPT-REWORK.md` (draft only, not re-rendered).');
out.push('- **D02–D31:** only topics, hook directions and format slots exist. Spoken scripts come from your ChatGPT using the EIQE + STY brief; no voice, visuals, renders or uploads have been made.');
out.push('- Every flagship uses the approved `EW-PRESENTER-01`, voice-00, audible original music + SFX, sound-off readable phrases, 72/150/240px safe areas, motivated movement with a zoom-out at the quiet beat, and explicitly labelled illustrative interfaces unless you supply genuine phone footage.');
out.push('- No publishing, scheduling, paid promotion, or spend. All times shown are suggested planning windows only.');
out.push('');

const dest = path.resolve(path.dirname(new URL(import.meta.url).pathname), 'JAN27-5X-DAILY-CALENDAR.md');
fs.writeFileSync(dest, out.join('\n'));
console.log(`Wrote ${dest} (${DAYS.length} days x ${SLOTS.length} slots = ${DAYS.length * SLOTS.length} posts)`);
