# A website that works — Full Handbook

Easywurld internal training · Course 2 of 11 · Written 23 December 2026 · Draft for Shocker's approval
Replaces the shorter course map as the text you study. Sources [S1]–[S23] are listed at the end.

## Read this first

This gives a beginner the working methods of an experienced web builder, with code you can copy and tests that show whether it works. It cannot give you the judgement that comes from shipping many sites. The last section shows how to build that.
"SAMPLE" means invented for teaching. "(default, test it)" is a starting rule: try, measure, change.

## How an expert thinks: ten habits

1. A website has a job. Name it in one sentence before any design.
2. Words come before design, design before code.
3. The visitor is on a phone, outdoors, on weak data, in a hurry.
4. Every element earns its place or goes. Each one costs data, time and attention.
5. Use what the browser gives (links, buttons, forms) before writing your own.
6. Measure before fixing. Fix one thing. Measure again.
7. Assume things break: no script, slow network, long names, large text.
8. The client owns everything.
9. Write down what is excluded.
10. A site that is not looked after is already breaking.

## The diagnosis tree for "my website is not working"

Ask what "not working" means, then:
- Nobody visits: findability or no promotion. Check Search Console, Google profile, links from social and WhatsApp. A new design will not fix this.
- Visits, no contact: unclear first screen, no proof, no price signal, contact hidden, or wrong visitors. Do the five-second test.
- Contacts, no sales: not a website problem first. Check replies and price (Course 1).
- Slow: measure weight and timing (M6).
- Broken for some: test their phone, browser, text size, data saver.

## Before you start

Time: 36 weeks, 7–9 hours a week for this full version (default, test it).
Tools: laptop with 6GB RAM or less; Android phone; VS Code; Git and a GitHub account; Chrome DevTools with Lighthouse [S9]; axe [S15]; HTML validator [S16]; Search Console [S17].
Rhythm: read → type the code yourself (do not paste the first time) → break it on purpose → fix it → check on the phone → explain it aloud.
The working sample site is in the folder "sample-site" (zip saved beside this document). Demo number is a placeholder.

Prices (Easywurld, published) [S1]: landing page ₦150,000 · 5-page site ₦300,000 · site + SEO ₦450,000 · catalogue ₦650,000+ · care ₦25,000 a month · overall ₦150,000 to ₦10 million · paid 40/40/20.
Domain: third-party listings ₦3,000–₦8,500 first year for .com.ng, renewals can be higher [S10].

---

# M1. Scope and price (weeks 1–4)

## L1.1 Should this be a website at all?

Ask: What should a visitor do? How do buyers find you today? What happens if you have no site?

| Situation | Better first step |
|---|---|
| Sells only to people already on WhatsApp, little search | WhatsApp catalogue and Google profile |
| Runs adverts for one offer | One landing page |
| Buyers check you before paying much | 5-page site with proof |
| Many products changing daily | Platform or catalogue system, not hand-coded pages |

An expert sometimes says "not yet". That builds trust.

## L1.2 The brief

Questions that expose trouble early:
- "Show me a site you like. What exactly do you like?" (Often one feature.)
- "Who writes the text, by when?" (Most delays are here.)
- "Who approves? One person?"
- "What must it not look like?"
- "What happens after someone contacts you?"
Collect: logo, 10 or more real photos, prices, address or areas, hours, any registration they want shown, access to existing domain and accounts.
Red flags: no decision maker; "just copy that site"; wants guaranteed first place on Google; will not put scope in writing; asks you to show fake reviews.

## L1.3 Scope and sitemap

Each page answers one visitor question.
SAMPLE: Home (can you help me now?) · Services and prices (what will it cost?) · Areas (do you come here?) · About (can I trust you?) · Contact (how do I reach you?).
Write: pages; features; who supplies what; revision rounds; exclusions; what counts as finished.
Acceptance test example: "Done means: all 5 pages live on the client domain, contact actions tested on two phones, handover meeting held."
Change request rule: "New items are priced and dated in writing before work."

## L1.4 Estimate and proposal

Estimate by parts: content, design, each page, features, testing, launch, handover, then add 25% for the unknown (default, test it). Track real hours every job. In 5 jobs your estimates become yours.
Compare with the published price. If your hours make the job lose money, cut scope or say the price is higher; do not quietly lower quality.
Proposal order: their problem in their words; what you will build; what is excluded; timeline with their duties; price and 40/40/20; domain and hosting in their name, billed by provider [S1]; next step.
SAMPLE milestones on ₦300,000: ₦120,000 to start, ₦120,000 at midpoint, ₦60,000 at launch.
Objection "my nephew can do it for ₦50,000": "He may. Ask him who owns the domain, how it loads on mobile data, and who fixes it in June. If he covers these, that may suit you."

Module 1 test: write a one-page scope another person could build from.

---

# M2. Content and layout (weeks 5–8)

## L2.1 Page words

First screen formula: what you do + where or for whom + why trust + one action.
Weak: "Welcome to our company. We are committed to excellence."
Strong SAMPLE: "Car stopped in Ikeja? We tow it. We confirm the price before we move. Call now."
People scan; put the key words first, use headings and lists, drop boastful language [S22].
Service section pattern: who it is for → what they get → price or how price is set → proof → action.
FAQ: take real questions from chats. Answer the awkward ones: price, time, areas, payment.
Buttons say the result: "Send location on WhatsApp", not "Submit".

## L2.2 Proof

Place proof next to the doubt it answers: real photo near the service; permitted review near price; registration near payment. No proof yet: show the process and plain terms. Never invent.

## L2.3 Layout on paper

Draw 360px-wide boxes. Order by what the visitor needs, not what the owner loves.
Tow visitor order: what and where → call → WhatsApp → price rule → areas → services → proof → about.
Squint test: blur your eyes; the heading and the main button should still stand out.
Thumb rule: the main action is easy to reach and repeated at the end.

## L2.4 Visual system

Hierarchy comes from size, weight and space, not more colours.
Use: one heading face, one body face, 3–4 sizes, a spacing scale (8, 16, 24, 40px), one accent for actions only.
House pairs, calculated: #111111 on #fbe7c5 15.59:1; #144d3c on #fbe7c5 8.04:1; white on #144d3c 9.74:1. Never #111111 on #144d3c (1.94:1) or white on #fbe7c5 (1.21:1). Normal text needs 4.5:1, large text 3:1 [S8].
Common amateur signs: everything centred, five colours, tiny grey text, stretched logos, mixed corner shapes, no space.
Module 2 test: a paper prototype passes the five-second test with 3 of 3 people.

---

# M3. HTML (weeks 9–12)

## L3.1 What HTML is

HTML says what each thing is. CSS says how it looks. JavaScript says how it behaves. Keep them separate.
A browser reads top to bottom. The head holds facts about the page; the body holds what people see.
Essential lines: doctype; lang="en"; charset; viewport (without it a phone shows a shrunken desktop page) [S7]; title; meta description.

## L3.2 The complete sample home page

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Towing in Ikeja, call or send location | Sample Tow</title>
  <meta name="description" content="Concept project, sample build. Roadside help and towing around Ikeja. Call or send your location on WhatsApp.">
  <link rel="stylesheet" href="styles.css">
  <script>document.documentElement.classList.add("js");</script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="wrap top">
    <a class="brand" href="/">Sample Tow</a>
    <button type="button" id="menu-button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav aria-label="Main">
      <ul id="menu">
        <li><a href="#services">Services</a></li>
        <li><a href="#areas">Areas</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <section class="wrap">
      <p>Concept project &middot; sample build</p>
      <h1>Car stopped in Ikeja? We tow it.</h1>
      <p>Tell us where you are. We confirm the price before we move.</p>
      <p class="actions">
        <a class="button" href="tel:+2340000000000">Call&nbsp;now</a>
        <a class="button alt" href="https://wa.me/2340000000000?text=I%20need%20a%20tow.%20My%20location%3A">Send location on WhatsApp</a>
      </p>
    </section>

    <section class="wrap" id="services">
      <h2>What we do</h2>
      <ul class="cards">
        <li><h3>Towing</h3><p>Cars and small buses to your chosen mechanic.</p></li>
        <li><h3>Jump start</h3><p>Flat battery help at the roadside.</p></li>
        <li><h3>Tyre change</h3><p>We fit your spare.</p></li>
      </ul>
    </section>

    <section class="wrap" id="areas">
      <h2>Where we work</h2>
      <p>Ikeja, Ogba, Maryland and Alausa (sample list).</p>
    </section>

    <section class="wrap" id="contact">
      <h2>Contact</h2>
      <p><a href="tel:+2340000000000">+234&nbsp;000&nbsp;000&nbsp;0000</a> (placeholder number)</p>
    </section>
  </main>

  <footer class="wrap">
    <p><a href="privacy.html">Privacy</a></p>
  </footer>
  <script src="script.js" defer></script>
</body>
</html>
```

Read it like an expert:
- "Skip to content" helps keyboard users jump the menu.
- One h1. Then h2 for sections, h3 inside them. Never pick a heading for its size.
- header, nav, main, footer are landmarks screen readers can jump between.
- A link goes somewhere. A button does something. Never use a clickable div.
- tel: opens the dialler. wa.me opens WhatsApp with text already written [S13].
- The inline script in the head only marks that JavaScript is running, so the menu does not flash on load.
Break it: delete the viewport line and open on the phone. Then remove the h1 and run axe.

## L3.3 Images

Steps: crop to the point; resize to at most twice the shown width; export WebP (or JPEG); aim under 200KB (default, test it).
Pattern:

```html
<img src="truck-800.webp"
     srcset="truck-400.webp 400w, truck-800.webp 800w"
     sizes="(max-width: 40rem) 100vw, 800px"
     width="800" height="534"
     fetchpriority="high"
     alt="Flatbed truck loading a saloon car">
```

That is for the main image on the first screen only. Below the fold use loading="lazy" and no fetchpriority. Never lazy-load the main first-screen image [S18][S12].
width and height stop the page jumping. Alt text says what matters in the picture; decorative images get alt="".

## L3.4 More pages and privacy

Copy the shell, change title, description, h1 and content. Add a 404 page. The sample privacy page is true only for a demo with no form. Change it the moment you add a form or counting.
Module 3 test: from a blank file, write a valid page with headings, links, an image and a list, without copying.

---

# M4. CSS, phone first (weeks 13–16)

## L4.1 The five ideas that unlock CSS

1. Cascade: later and more specific rules win. Prefer simple class selectors.
2. Box model: content, padding, border, margin. box-sizing: border-box makes widths sane.
3. Flow: blocks stack, inline items sit in lines. Do not fight it.
4. Flexbox arranges along one line; grid arranges rows and columns.
5. Units: rem follows the user's text size; % and vw follow space; px for borders.

## L4.2 The complete sample stylesheet

```css
:root {
  --cream: #fbe7c5;
  --green: #144d3c;
  --white: #ffffff;
  --ink: #111111;
  --space: 1rem;
}
*, *::before, *::after { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--cream);
  color: var(--ink);
  font: 1.0625rem/1.55 system-ui, sans-serif;
  overflow-wrap: anywhere;
}
h1, h2, h3 { font-family: Georgia, serif; line-height: 1.2; }
h1 { font-size: clamp(2rem, 8vw, 3.25rem); }
a { color: var(--green); }
img { max-width: 100%; height: auto; }
.wrap { max-width: 60rem; margin: 0 auto; padding: var(--space); }
.skip { position: absolute; left: -999px; }
.skip:focus { left: var(--space); top: var(--space); background: var(--white); padding: .5rem; }
.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; }
.brand { font-weight: 700; }
nav { width: 100%; }
nav ul { list-style: none; margin: 0; padding: 0; }
nav a, .brand, #contact a, footer a, .back a { display: inline-block; padding: .65rem .25rem; }
button, .button {
  min-height: 48px;
  padding: .75rem 1.25rem;
  border: 2px solid var(--green);
  border-radius: 8px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
button, .button { background: var(--green); color: var(--white); }
.button { display: block; text-align: center; text-decoration: none; margin-bottom: .75rem; }
.button.alt { background: var(--white); color: var(--green); }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }
.cards { list-style: none; padding: 0; display: grid; gap: var(--space);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); }
.cards li { background: var(--white); border-radius: 8px; padding: var(--space); }
.js nav ul { display: none; }
.js nav ul.open { display: block; }
#menu-button { display: none; }
.js #menu-button { display: block; }
@media (min-width: 40rem) {
  .js #menu-button { display: none; }
  nav { width: auto; }
  nav ul, .js nav ul { display: flex; gap: var(--space); }
  .button { display: inline-block; margin-right: .75rem; }
}
```

What to notice:
- Colours live once, at the top.
- The phone layout is the default; the media query adds the wide layout [S7].
- The card grid fits as many columns as space allows without extra breakpoints.
- clamp() grows the heading smoothly between limits.
- :focus-visible keeps a clear outline for keyboard users. Never remove outlines without a replacement.

## L4.3 Controls

WCAG 2.2 asks for targets of at least 24×24 CSS px, with exceptions [S8]; the sample uses 48px height (default, test it). Give every control a normal, focus and pressed look. Never rely on colour alone to show state.

## L4.4 Debugging method

1. Say what you expected and what you see.
2. DevTools → Elements → select the thing. Which rule is crossed out?
3. Add a temporary outline: * { outline: 1px solid red; }
4. Halve the problem: remove half the code until it works.
5. Sideways scroll: find the element wider than the screen, usually a fixed width, long word or image.
Module 4 test: rebuild the sample from a screenshot; no sideways scroll at 320px; text at 200% still works.

---

# M5. Contact actions and scripts (weeks 17–20)

## L5.1 Links that earn money

Test each on a second phone. Use the full international number without + or spaces in wa.me links, and encode spaces as %20 [S13]. Map link: share from Google Maps and test from outside the area.

## L5.2 Forms

Use only when WhatsApp or a call will not do. Every extra field loses people.

```html
<form action="YOUR-FORM-SERVICE-URL" method="post">
  <label for="name">Your name</label>
  <input id="name" name="name" autocomplete="name" required>

  <label for="phone">Phone number</label>
  <input id="phone" name="phone" type="tel" autocomplete="tel" required>

  <label for="need">What do you need?</label>
  <textarea id="need" name="need" required></textarea>

  <button type="submit">Send request</button>
</form>
```

A form needs somewhere to send to: a form service or server code. The address above is a placeholder. Browser checks can be bypassed, so the receiver must check again and block spam. Say what you collect and why, beside the button [S21]. Test: empty, wrong, very long, double tap, no network. Confirm the message arrived.

## L5.3 JavaScript, only what is needed

```js
const button = document.getElementById("menu-button");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
}

button.addEventListener("click", () => {
  setMenu(button.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    button.focus();
  }
});
```

Line by line: find the button and menu; one function sets both the look and the aria-expanded state so they cannot disagree; a click toggles; choosing a link closes it; Escape closes it and returns focus. Without JavaScript the links stay visible.
Learn next: variables, functions, if, events, then fetch. Do not add a framework to a 5-page site without a reason you can write down.

## L5.4 Third-party scripts

Each chat bubble, map embed or tracker costs data and response time. Write: purpose, owner, weight before and after. If nobody reads the data, remove it.
Module 5 test: menu works by touch and keyboard; every contact route lands on a real phone.

---

# M6. Speed and access (weeks 21–24)

## L6.1 Measure properly

Lab test: Lighthouse, mobile, in a private window, run 3 times, take the middle. Field data: real visitors, in PageSpeed Insights or Search Console when there is enough traffic. Field data wins [S18].
Also the honest test: real phone, mobile data, count seconds until readable.
Targets at the 75th percentile: LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less [S18].

## L6.2 Fix LCP like an expert

LCP is the time until the largest thing on the first screen appears. Split it in four [S23]:
1. Waiting for the server's first byte. Fix: fewer redirects, static files, a host with edge caching.
2. Delay before the browser starts fetching the main image or font. Fix: put the image in the HTML, fetchpriority="high", never lazy.
3. Downloading it. Fix: smaller, right-sized, WebP or AVIF.
4. Delay before it is painted. Fix: less blocking CSS and script; do not build main content with JavaScript.
Find which part is biggest first. Compressing an image does not help if the page is waiting on a script [S23].

## L6.3 Shifts and slow taps

Layout jumps: set image sizes; reserve space for embeds; do not push banners in above content; preload only essential fonts.
Slow taps: ship less script; delay what is not needed; keep click handlers small; show a response at once.

## L6.4 Access

Who you are helping: low sight, shaky hands, screen reader users, someone in bright sun.
Manual pass, 15 minutes: unplug the mouse and Tab through; zoom to 200%; turn on TalkBack and reach the call button; turn off colour (greyscale) and check errors still make sense; read link text alone.
Then run axe. Automated tools catch only part of the problems [S15].

| Problem | Fix |
|---|---|
| Faint text | Use a tested pair |
| No label on field | label with matching for and id |
| Image button with no name | Text or alt |
| Focus invisible | focus-visible outline |
| Heading levels jump | Fix order, style with CSS |

Module 6 test: a before/after table with numbers you measured, and a keyboard-only walkthrough.

---

# M7. Publish (weeks 25–28)

## L7.1 Git in practice

```bash
git init
git add index.html styles.css script.js privacy.html
git commit -m "First version of home page"
git log --oneline
```

Commit small, with a message saying what changed. Before pushing: no passwords, customer data or private files. A deleted secret stays in history: change it.
Branch for risky changes. Undo a bad published change with git revert, which keeps history.

## L7.2 Hosting

Check the terms before the features.
- Vercel Hobby: personal or non-commercial use only [S2]. Vercel's wider definition, as quoted by third-party guides, counts advertising the sale of a product or service as commercial, so treat a business landing page as commercial: https://convika.com/compare/vercel-hobby-commercial-use/
- GitHub Pages: not for running an online business [S3].
- Netlify Free: 300 credits a month, hard limit; a production deploy costs 15 [S4][S6].
- Cloudflare Pages has a free plan; read its limits and terms [S5].
For a static site: connect the repository or upload the folder; set the output folder; deploy; open the preview; check HTTPS; practise rolling back once.

## L7.3 Domain and DNS

The domain is the address; hosting is the building; DNS is the signpost.
- A or AAAA record: points a name to a server address.
- CNAME: points a name to another name, often www.
- MX: where email goes. Do not touch it by accident.
- TXT: proofs, for example Search Console.
Before any change, screenshot all records. Register in the client's name with an accredited registrar for .ng [S19]. Turn on two-step sign-in. Put renewal in two calendars.
Troubleshoot: not loading → check records, wait for them to update, check certificate, test on mobile data and another device.

## L7.4 Email

If wanted: name the provider and yearly cost, set its records as it instructs, test send and receive, check the spam folder.
Module 7 test: deploy a change, roll it back, explain each DNS record on the account.

---

# M8. Found, and lawful (weeks 29–32)

## L8.1 Search basics

Google needs to find, read and understand a page [S11]. Use real links, unique titles and descriptions, text as text, useful pages for real questions.
Title pattern: main thing + place | name. Do not stuff words.
One strong page per service beats ten thin copies with the area name swapped.

## L8.2 Sitemap, robots, Search Console

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://example.com/</loc></url>
  <url><loc>https://example.com/services.html</loc></url>
</urlset>
```

robots.txt:

```
User-agent: *
Allow: /
Sitemap: https://example.com/sitemap.xml
```

Verify the property with the owner's account, submit the sitemap, inspect the home page [S17]. A demo site you do not want in search needs <meta name="robots" content="noindex">. Remember to remove it on a real launch; this is a classic costly mistake.

## L8.3 Local business data

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Sample Tow",
  "telephone": "+2340000000000",
  "url": "https://example.com/",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Ikeja",
    "addressRegion": "Lagos",
    "addressCountry": "NG"
  }
}
</script>
```

Only true facts that also show on the page; test with Rich Results Test [S20]. It does not guarantee a special result.

## L8.4 Privacy and counting

List every piece of data: what, why, where stored, who sees it, how long, how to object or delete [S21]. Count only what changes a decision: calls tapped, WhatsApp taps, forms sent.
Module 8 test: sitemap accepted; privacy page matches what the site really does.

---

# M9. Test, launch, hand over, care (weeks 33–36)

## L9.1 Test sheet

Columns: page, device, what I did, expected, actual, pass, fixed on.
Include: two browsers; small phone; slow network in DevTools; 200% zoom; every link and number; long names in forms; wrong address shows 404; spelling and prices checked by the client.

## L9.2 Launch day

Order: backup or tag → deploy → domain → HTTPS → remove noindex → forms and links → sitemap → Google profile and bios → watch for an hour.
Know the rollback step before you start. Do not launch late on a Friday.

## L9.3 Handover

Sheet: every account, who owns it, how to recover, renewal date and cost. Passwords go in the owner's password manager, not in the sheet or chat. The owner signs in while you watch. Record a short screen video of one text change.

## L9.4 Care

Monthly: contact actions, forms, speed against launch figure, errors, backups, renewals, one content update. Report in five lines: what was checked, what was found, what was done, what it means, what next.
When something breaks: calm message, restore first, find cause second, write what will prevent it.

---

## Practice projects and cases

Project 1: rebuild the tow sample to five pages. Project 2: a salon with a booking action. Project 3: a real business with written permission.

Answer before reading.
Case A: "My site takes 12 seconds." Home page has a 6MB slider and a video.
Expert: measure; replace slider with one sized image; video only on tap; remeasure.
Case B: "I am not on Google." Site is two weeks old.
Expert: check noindex and robots, verify Search Console, submit sitemap, inspect URL, link from profile and socials. No date can be promised.
Case C: Former developer holds the domain.
Expert: check registrar and registrant records, gather proof of business and payment, ask in writing, contact the registrar. Do not build on an address you cannot control without telling the client the risk.
Case D: Client wants a pop-up, autoplay music and a counter.
Expert: ask what each should achieve; show the cost to the visitor; offer a test or a better way.

## Assessment

All must pass:
- Written scope with exclusions and milestones.
- Five-second test 3 of 3.
- Pages valid; keyboard works; no serious axe issues; contrast passes.
- No sideways scroll at 320px; works at 200% text.
- Measured speed figures, with device and network named.
- Contact actions tested on two phones.
- Host terms allow the use; domain owned by client.
- Privacy page true.
- Handover pack and first care report.
- Explain any 10 lines of your own code.

## Common mistakes and how to spot them

- Code before content. Spot: placeholder text near launch.
- Desktop first. Spot: phone layout patched.
- Pasting code you cannot explain. Spot: fear of changing it.
- Huge images. Spot: page over 1MB.
- noindex left on. Spot: never appears in search.
- Domain in builder's name. Spot: client cannot renew.
- Form nobody receives. Spot: no test record.
- Score chasing. Spot: perfect score, unclear page.
- No exclusions. Spot: endless small requests.

## Failure log

| Date | Lesson | I expected | What happened | Evidence | Likely cause | Change | Retest date | Result |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

## The road to expert

| Level | You can | Proof |
|---|---|---|
| Learner | rebuild the sample with help | 1 demo site |
| Working | scope, build, launch alone | 3 sites in use, with permission |
| Strong | find the cause of most faults quickly and estimate within 20% | 10 sites, hours tracked, care records |
| Expert | choose when not to build, what to leave out, and recover from the unexpected | years, varied sites, lessons written down |

Weekly drill: take one small business site. In 20 minutes write its three biggest problems with evidence. Later compare with a tool and another person.

## Skills entry

SKILL: web-build — when the owner says "website", "site is slow", "build", "launch" or "domain": open the COURSE — 02 full handbook, then the Offers Master.

## Sources

Checked 23 December 2026, by topic. Code and examples are Easywurld teaching material. The sample pages passed html-validate and, in headless Chromium, axe and layout checks at 320, 360 and 1200px and at double text size; they were not tried on a physical phone.
- [S1] Easywurld Offers Master and Routing Index (Drive).
- [S2] Vercel terms: https://vercel.com/legal/terms
- [S3] GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- [S4] Netlify pricing: https://www.netlify.com/pricing/
- [S5] Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- [S6] Netlify credits: https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/
- [S7] MDN responsive design: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
- [S8] WCAG 2.2: https://www.w3.org/TR/WCAG22/
- [S9] Lighthouse: https://github.com/GoogleChrome/lighthouse
- [S10] Domain prices, third party: https://nivarix.com/insights/domain-hosting-cost-nigeria
- [S11] Google Search for developers: https://developers.google.com/search/docs/fundamentals/get-started-developers
- [S12] Responsive images: https://web.dev/learn/design/responsive-images
- [S13] WhatsApp click to chat: https://faq.whatsapp.com/5913398998672934 (page refused access; unverified)
- [S15] axe-core: https://github.com/dequelabs/axe-core
- [S16] HTML validator: https://validator.w3.org/
- [S17] Search Console: https://support.google.com/webmasters/answer/9128668
- [S18] Web Vitals: https://web.dev/articles/vitals
- [S19] NiRA: https://nira.org.ng
- [S20] LocalBusiness data: https://developers.google.com/search/docs/appearance/structured-data/local-business
- [S21] Nigeria Data Protection Act 2023: https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf
- [S22] How users read: https://www.nngroup.com/articles/how-users-read-on-the-web/
- [S23] Optimise LCP: https://web.dev/articles/optimize-lcp

GitHub checklists worth studying: https://github.com/addyosmani/web-quality-skills (MIT).
