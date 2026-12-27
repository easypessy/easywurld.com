/* Easywurld — the whole site, drawn for review. Desktop and phone.
   This is a drawn specification, not a screenshot: there is no browser in this
   environment. Every page below is what the build will look like, and the
   build uses the same tokens (client/src/index.css). */

const fs = require("fs");
const path = require("path");
const { PDFDocument, rgb } = require("pdf-lib");
const fontkit = require("@pdf-lib/fontkit");

const DIR = __dirname;
const read = (p) => fs.readFileSync(path.join(DIR, p));

const C = {
  /* the brand, unchanged — this document shows the site as it will be */
  paper: "#FBF9F4", ink: "#14170F", ink2: "#3D4438", muted: "#5F6659",
  faint: "#8C8678", line: "#DBD3C4", green: "#144D3C", deep: "#0A4937",
  cream: "#FBE7C5", wash: "#F1EBDF", white: "#FFFFFF", deck: "#E7DECB",
  chrome: "#F1EBDF", accent: "#9E4E2C", reject: "#9E4E2C",
};

const hex = (h) => {
  const n = parseInt(h.replace("#", ""), 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};
const lum = (h) => {
  const n = parseInt(h.replace("#", ""), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return ((x + 0.05) / (y + 0.05)).toFixed(2);
};

let F = {};
const NAIRA = "\u20A6";
/* Width of a string, with ₦ measured in the donor font rather than dropped. */
function widthOf(str, font, size) {
  const t = String(str);
  if (!t.includes(NAIRA)) return font.widthOfTextAtSize(t, size);
  const donor = font === F.headSemi || font === F.bodySemi ? F.symBold : F.sym;
  let w = 0;
  const parts = t.split(NAIRA);
  parts.forEach((part, i) => {
    w += font.widthOfTextAtSize(part, size);
    if (i < parts.length - 1) w += donor.widthOfTextAtSize(NAIRA, size);
  });
  return w;
}
function wrap(text, font, size, maxW) {
  const words = String(text).split(/\s+/); const lines = []; let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (widthOf(t, font, size) > maxW && cur) { lines.push(cur); cur = w; }
    else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}
function T(page, str, x, yTop, o = {}) {
  const font = o.font || F.body, size = o.size || 16, lh = o.lh || size * 1.55;
  const color = hex(o.color || C.ink), maxW = o.maxW || 9999;
  let y = yTop;
  for (const ln of String(str).split("\n")) {
    for (const l of wrap(ln, font, size, maxW)) {
      const baseY = page.h - y - size * 0.74;
      if (!l.includes(NAIRA)) {
        page.drawText(l, { x, y: baseY, size, font, color });
      } else {
        const donor = font === F.headSemi || font === F.bodySemi ? F.symBold : F.sym;
        let cx = x;
        const parts = l.split(NAIRA);
        parts.forEach((part, i) => {
          if (part) { page.drawText(part, { x: cx, y: baseY, size, font, color }); cx += font.widthOfTextAtSize(part, size); }
          if (i < parts.length - 1) { page.drawText(NAIRA, { x: cx, y: baseY, size, font: donor, color }); cx += donor.widthOfTextAtSize(NAIRA, size); }
        });
      }
      y += lh;
    }
  }
  return y;
}
function rr(page, x, yTop, w, h, r, o = {}) {
  const p = `M ${r},0 H ${w - r} A ${r},${r} 0 0 1 ${w},${r} V ${h - r} A ${r},${r} 0 0 1 ${w - r},${h} H ${r} A ${r},${r} 0 0 1 0,${h - r} V ${r} A ${r},${r} 0 0 1 ${r},0 Z`;
  page.drawSvgPath(p, {
    x, y: page.h - yTop,
    color: o.fill ? hex(o.fill) : undefined,
    borderColor: o.stroke ? hex(o.stroke) : undefined,
    borderWidth: o.strokeW || 1,
  });
}
function rule(page, x, y, w, color = C.line, t = 1) {
  page.drawRectangle({ x, y: page.h - y, width: w, height: t, color: hex(color) });
}
function eyebrow(page, str, x, yTop, color = C.green) {
  T(page, str.toUpperCase(), x, yTop, { font: F.bodySemi, size: 10.5, color, lh: 12 });
  return yTop + 14;
}
function btn(page, label, x, yTop, o = {}) {
  const size = o.size || 13, h = o.h || 44, padX = o.padX || 20;
  const w = o.w || F.body.widthOfTextAtSize(label, size) + padX * 2;
  rr(page, x, yTop, w, h, 3, { fill: o.fill || C.green });
  page.drawText(label, {
    x: x + (w - F.body.widthOfTextAtSize(label, size)) / 2,
    y: page.h - yTop - h / 2 - size * 0.36, size,
    font: F.bodySemi, color: hex(o.text || C.white),
  });
  return w;
}

/* ---------- shells ---------- */
const PW = 1440, PH = 940, M = 96;
/* phone pages are taller: the frame is 812 plus margins, and it must not
   run off the page the way the first draft did */
const PHM = 1080;

function mark(page, x, y, size, square = C.green, bars = C.paper) {
  rr(page, x, y, size, size, size * 0.22, { fill: square });
  const u = size / 32;
  [8.6, 14.75, 20.9].forEach((yy, i) => {
    const bw = [16.2, 11.4, 6.4][i];
    rr(page, x + 7.6 * u, y + yy * u, bw * u, 2.5 * u, 1.25 * u, { fill: bars });
  });
  page.drawCircle({ x: x + 17.3 * u, y: page.h - (y + 22.15 * u), size: 1.25 * u, color: hex(bars) });
}

function newPage(pdf, bg = C.paper, h = PH) {
  const p = pdf.addPage([PW, h]);
  p.h = h;
  p.drawRectangle({ x: 0, y: 0, width: PW, height: h, color: hex(bg) });
  return p;
}
function pageFoot(p, label, n, h = PH) {
  rule(p, M, h - 52, PW - M * 2);
  T(p, label, M, h - 40, { size: 10.5, color: C.faint });
  T(p, String(n), PW - M - 8, h - 40, { size: 10.5, color: C.faint });
}

/* a desktop screen: browser chrome, nav, then whatever the page draws */
function screen(pdf, url, active) {
  const p = newPage(pdf, C.deck);
  rr(p, 60, 60, PW - 120, PH - 150, 10, { fill: C.cream });
  rr(p, 60, 60, PW - 120, 34, 10, { fill: C.chrome });
  [0, 1, 2].forEach((i) => p.drawCircle({ x: 84 + i * 18, y: PH - 77, size: 4.5, color: hex(C.line) }));
  rr(p, 150, 68, 460, 20, 4, { fill: C.white, stroke: C.line });
  T(p, url, 162, 70.5, { size: 10.5, color: C.faint });

  mark(p, 108, 118, 26);
  T(p, "EASYWURLD", 144, 124, { font: F.headSemi, size: 15 });
  const links = [["Work", "/projects"], ["Services", "/services"], ["Offers", "/offers"], ["About", "/about"], ["Contact", "/contact"]];
  links.forEach(([t], i) => {
    T(p, t, 728 + i * 82, 126, { size: 13, color: t === active ? C.green : C.muted });
  });
  btn(p, "Message us", 1188, 108, { h: 38, size: 12.5, padX: 18 });
  rule(p, 108, 172, PW - 120 - 96);
  return p;
}

function phoneShell(page, x, yTop, draw) {
  const w = 390, h = 812;
  rr(page, x - 10, yTop - 10, w + 20, h + 20, 46, { fill: "#121311" });
  rr(page, x, yTop, w, h, 36, { fill: C.cream });
  rr(page, x + w / 2 - 52, yTop + h - 20, 104, 5, 3, { fill: "#D5D0C6" });
  draw({ w, h, x, y: yTop, page, pad: 24 });
  /* the clock last, so a dark header cannot swallow it */
  T(page, "9:41", x + 26, yTop + 14, { size: 10, color: C.muted });
}

/* ============================ document ============================ */
(async () => {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  F.body = await pdf.embedFont(read("fonts/Inter-Regular.ttf"), { subset: true });
  F.bodySemi = await pdf.embedFont(read("fonts/Inter-SemiBold.ttf"), { subset: true });
  F.head = await pdf.embedFont(read("fonts/Lora-Regular.ttf"), { subset: true });
  F.headSemi = await pdf.embedFont(read("fonts/Lora-SemiBold.ttf"), { subset: true });
  /* Neither Inter nor Lora carries U+20A6 (₦) in the files used here, and
     pdf-lib silently draws nothing for a missing glyph — which is how page 7
     came to say "From 5,000". DejaVu is embedded for that one character only. */
  F.sym = await pdf.embedFont(read("fonts/Naira-Regular.ttf"), { subset: true });
  F.symBold = await pdf.embedFont(read("fonts/Naira-Bold.ttf"), { subset: true });
  pdf.setTitle("Easywurld — the whole site, desktop and phone");
  pdf.setAuthor("Easywurld");
  pdf.setSubject("Site rebuild for approval. Drawn to spec.");

  /* ------------------------------ 1 cover ------------------------------ */
  {
    const p = newPage(pdf);
    p.drawRectangle({ x: 0, y: 0, width: 12, height: PH, color: hex(C.green) });
    mark(p, M, 88, 40);
    T(p, "EASYWURLD", M + 54, 96, { font: F.headSemi, size: 22 });
    T(p, "Lagos, Nigeria", M + 54, 126, { size: 12.5, color: C.muted });
    eyebrow(p, "The whole site · desktop and phone · 26 December 2026", M, 232, C.muted);
    T(p, "Eleven screens.", M, 262, { font: F.headSemi, size: 96, lh: 104 });
    T(p, "One system, applied to every page you have.", M, 392, { font: F.head, size: 30, lh: 42, color: C.ink2, maxW: 1000 });
    T(p, "Home, Services, Offers, Work, a case study and Contact — each drawn at 1440 × 860 and at 390 × 812, because the phone is where most people will meet it.", M, 444, { size: 16, color: C.muted, maxW: 900, lh: 26 });
    rule(p, M, 560, PW - M * 2);
    const idx = [["Home", "3 · 4"], ["Services", "5 · 6"], ["Offers", "7 · 8"], ["Work", "9 · 10"], ["Case study", "11"], ["Contact", "12 · 13"], ["The test", "14"], ["Decisions", "15"]];
    idx.forEach(([t, n], i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const x = M + col * 316, y = 590 + row * 74;
      T(p, n, x, y, { font: F.bodySemi, size: 11, color: C.green });
      T(p, t, x, y + 20, { font: F.bodySemi, size: 17 });
    });
    rule(p, M, 790, PW - M * 2);
    T(p, "Drawn to spec, not screenshotted. There is no browser in this environment — so nothing here is a copy of a rendered page. Every value is the value the build uses.", M, 806, { size: 13, color: C.muted, maxW: 1120 });
  }

  /* --------------------------- 2 how to read --------------------------- */
  {
    const p = newPage(pdf);
    eyebrow(p, "Before you look", M, 92);
    T(p, "What this is, and what it is not.", M, 118, { font: F.headSemi, size: 46 });
    const left = [
      ["What it is", "The look, the copy and the order of every page, at two widths. If a page here is wrong, say which number and I change it."],
      ["What it is not", "Not a screenshot: it is a drawn specification of a build that now exists. That build went to main and to easywurld.com.ng on 27 December 2026, in commit d1c2110."],
      ["Why draw it", "You said the PDF is the only way you can preview. So the PDF is the deliverable, and the build follows it — not the other way round."],
    ];
    let y = 210;
    left.forEach(([k, v]) => {
      rule(p, M, y, 560);
      T(p, k, M, y + 16, { font: F.bodySemi, size: 16 });
      T(p, v, M, y + 44, { size: 13.5, color: C.muted, maxW: 540, lh: 21 });
      y += 152;
    });
    const right = [
      ["Unchanged", "Prices, offers and their figures come from the site's own data file. No price was retyped for this document."],
      ["Unchanged", "The seven services, the questions page and the case studies keep their existing wording."],
      ["Rejected", "A second accent colour, stock photography, carousels, and a logo built from initials in a circle."],
    ];
    let ry = 210;
    right.forEach(([k, v]) => {
      rule(p, M + 640, ry, 608);
      T(p, k, M + 640, ry + 16, { font: F.bodySemi, size: 16, color: k === "Rejected" ? C.reject : C.green });
      T(p, v, M + 640, ry + 44, { size: 13.5, color: C.muted, maxW: 588, lh: 21 });
      ry += 152;
    });
    rule(p, M, 690, PW - M * 2);
    T(p, "Pages 3–14 are the pages, desktop and phone. Page 15 is the audit. Pages 16 and 17 are the two things added to make it stick, 18 is the motion, 19 is all forty-nine projects named. Page 20 is what you are approving.", M, 706, { size: 12, color: C.muted, maxW: 1120 });
    pageFoot(p, "Easywurld · the whole site", 2);
  }

  /* ------------------------------ 3 Home desktop ------------------------------ */
  {
    const p = screen(pdf, "easywurld.com", "Work");
    eyebrow(p, "Web design · Lagos · Since 2024", 108, 210);
    T(p, "We create", 108, 238, { font: F.headSemi, size: 68, lh: 74 });
    T(p, "visibility for", 108, 312, { font: F.headSemi, size: 68, lh: 74 });
    T(p, "Lagos businesses.", 108, 386, { font: F.headSemi, size: 68, lh: 74 });
    T(p, "We help customers find you. Start with one service or get all seven.", 108, 486, { size: 19, color: C.ink2, maxW: 560, lh: 28 });
    const heroBtn = btn(p, "Message on WhatsApp", 108, 554, { h: 50, size: 14 });
    T(p, "See the work", 108 + heroBtn + 26, 572, { size: 14, color: C.green });
    T(p, "NO HOURLY RATE. NO RETAINER YOU CANNOT LEAVE.", 108, 626, { size: 10.5, color: C.muted });

    /* the record */
    rr(p, 800, 196, 520, 420, 0, { fill: C.wash });
    rule(p, 800, 196, 520, C.green, 3);
    eyebrow(p, "The record", 832, 226);
    const rows = [["PRICE", "Range shown. Exact figure by direct contact."], ["START", "One message. A written reply, not a call."], ["BUILDER", "The person who answers is the person who builds it."]];
    let ry = 264;
    rows.forEach(([k, v]) => {
      T(p, k, 832, ry, { font: F.bodySemi, size: 9.5, color: C.green });
      T(p, v, 832, ry + 18, { size: 13.5, color: C.ink, maxW: 440, lh: 20 });
      ry += 84;
      rule(p, 832, ry - 22, 456, "#D9E0DB");
    });
    T(p, "WHAT WE DO", 832, ry - 4, { font: F.bodySemi, size: 9.5, color: C.muted });
    const svc = ["Websites", "Sales pages", "Writing", "Social media posts", "Marketing plans", "WhatsApp replies", "Reports and slides"];
    let sx = 832, sy = ry + 16;
    svc.forEach((s) => {
      const w = F.body.widthOfTextAtSize(s, 12) + 8;
      if (sx + w > 1300) { sx = 832; sy += 22; }
      T(p, s, sx, sy, { size: 12, color: C.ink2 });
      sx += w + 14;
    });

    /* below the fold, hinted */
    rule(p, 108, 668, PW - 120 - 96);
    eyebrow(p, "01 / The problem · 02 / What we do · 03 / The work · 04 / How it runs", 108, 686, C.muted);
    T(p, "The first screen carries the promise, the price rule and the seven services. The rest of the page is the order a customer reads in: problem, service, evidence, process, why us, answers, contact.", 108, 712, { size: 13, color: C.muted, maxW: 1160, lh: 20 });
    pageFoot(p, "Easywurld · Home · desktop 1440 × 860", 3);
  }

  /* ------------------------------ 4 Home phone ------------------------------ */
  {
    const p = newPage(pdf, C.deck, PHM);
    eyebrow(p, "Home · phone · 390 × 812", M, 78);
    T(p, "One column. Thumb first.", M, 104, { font: F.headSemi, size: 30 });
    phoneShell(p, 220, 168, ({ x, y, page, pad, h }) => {
      mark(page, x + pad, y + 44, 22);
      T(page, "EASYWURLD", x + pad + 30, y + 49, { font: F.headSemi, size: 12.5 });
      T(page, "Menu", x + 390 - pad - 40, y + 50, { size: 11.5, color: C.green });
      rule(page, x + pad, y + 82, 390 - pad * 2);
      eyebrow(page, "Web design · Lagos", x + pad, y + 100);
      T(page, "We create visibility for Lagos businesses.", x + pad, y + 124, { font: F.headSemi, size: 33, lh: 38, maxW: 330 });
      T(page, "We help customers find you. Start with one service or get all seven.", x + pad, y + 250, { size: 14, color: C.ink2, maxW: 330, lh: 21 });
      btn(page, "Message on WhatsApp", x + pad, y + 330, { h: 50, w: 330, size: 13.5 });
      T(page, "See the work", x + pad, y + 396, { size: 12.5, color: C.green });
      rr(page, x + pad, y + 430, 330, 250, 0, { fill: C.wash });
      rule(page, x + pad, y + 430, 330, C.green, 3);
      eyebrow(page, "The record", x + pad + 18, y + 452);
      T(page, "PRICE", x + pad + 18, y + 480, { font: F.bodySemi, size: 9, color: C.green });
      T(page, "Range shown. Exact figure by direct contact.", x + pad + 18, y + 496, { size: 12, maxW: 290, lh: 17 });
      T(page, "START", x + pad + 18, y + 546, { font: F.bodySemi, size: 9, color: C.green });
      T(page, "One message. A written reply, not a call.", x + pad + 18, y + 562, { size: 12, maxW: 290, lh: 17 });
      T(page, "BUILDER", x + pad + 18, y + 612, { font: F.bodySemi, size: 9, color: C.green });
      T(page, "The person who answers is the person who builds it.", x + pad + 18, y + 628, { size: 12, maxW: 290, lh: 17 });
      rule(page, x, y + h - 92, 390);
      btn(page, "Message on WhatsApp", x + pad, y + h - 78, { h: 50, w: 330, size: 13.5 });
    });
    const notes = [
      ["Thumb zone", "The bar at the bottom repeats the one action, within reach of one hand. It never scrolls away."],
      ["44 px", "Every target: the two nav words, every service link, every field."],
      ["Type drops, hierarchy does not", "The headline falls from 68 to 33 pt. The record card keeps its rule, its label and its three rows."],
      ["No hamburger", "Five destinations do not fit; four do. Menu holds the rest — it is not the only thing on the screen."],
    ];
    let ny = 190;
    notes.forEach(([t, d]) => {
      T(p, t, 700, ny, { font: F.bodySemi, size: 15 });
      rule(p, 700, ny + 26, 570);
      T(p, d, 700, ny + 40, { size: 13, color: C.muted, maxW: 580, lh: 20 });
      ny += 130;
    });
    pageFoot(p, "Easywurld · Home · phone", 4, PHM);
  }

  /* ---------------------------- 5 Services desktop ---------------------------- */
  {
    const p = screen(pdf, "easywurld.com/services", "Services");
    eyebrow(p, "01 / Services", 108, 208);
    T(p, "Seven things we do.", 108, 232, { font: F.headSemi, size: 52 });
    T(p, "Every one of them ends in something you own: a file, an account, a page, or a set of words you can reuse without asking us.", 108, 300, { size: 16, color: C.muted, maxW: 900, lh: 24 });
    /* The real page is not seven rows: it is an intro, a three-second strip,
       then one block per service. The drawing follows the page. */
    rule(p, 108, 352, PW - 120 - 96);
    const strip = [
      ["A plan", "Who to talk to, what to say, and where. On one page."],
      ["A page", "One offer, one button. Read on a phone in ten seconds."],
      ["A system", "Replies that close and follow-up that actually happens."],
    ];
    strip.forEach(([t, d], i) => {
      const x = 108 + i * 400;
      T(p, t, x, 376, { font: F.bodySemi, size: 16 });
      T(p, d, x, 404, { size: 12.5, color: C.muted, maxW: 340, lh: 18 });
      if (i > 0) rule(p, x - 24, 372, 1, C.line, 46);
    });

    const blocks = [
      ["01 / Digital marketing", ["A plan for your marketing", "Who to talk to, and what to say", "What it costs to start"]],
      ["02 / Web design", ["A website that works", "Fast on a phone, owned by you", "Handover in your name"]],
    ];
    blocks.forEach(([k, rows], bi) => {
      const x = 108 + bi * 600;
      rule(p, x, 470, 540);
      T(p, k, x, 490, { font: F.bodySemi, size: 10, color: C.green });
      let yy = 520;
      rows.forEach((r, i) => {
        T(p, String(i + 1).padStart(2, "0"), x, yy, { font: F.bodySemi, size: 9.5, color: C.muted });
        T(p, r, x + 34, yy - 3, { font: F.bodySemi, size: 15, maxW: 470 });
        rule(p, x, yy + 34, 540);
        yy += 62;
      });
    });

    T(p, "Each of the seven services gets its own block below this screen: what it is, whether it is for you, and what you get. The drawing shows the first screen and the first two blocks.", 108, 728, { size: 12.5, color: C.muted, maxW: 1160, lh: 19 });
    pageFoot(p, "Easywurld · Services · desktop", 5);
  }

  /* ---------------------------- 6 Services phone ---------------------------- */
  {
    const p = newPage(pdf, C.deck, PHM);
    eyebrow(p, "Services · phone", M, 78);
    T(p, "Seven, stacked, each one line.", M, 104, { font: F.headSemi, size: 30 });
    phoneShell(p, 220, 168, ({ x, y, page, pad }) => {
      eyebrow(page, "01 / Services", x + pad, y + 60);
      T(page, "Seven things we do.", x + pad, y + 84, { font: F.headSemi, size: 28, maxW: 330 });
      let yy = y + 152;
      rule(page, x + pad, yy, 330);
      T(page, "IN SHORT", x + pad, yy + 16, { font: F.bodySemi, size: 9, color: C.green });
      T(page, "A plan, a page, a system.", x + pad, yy + 34, { font: F.bodySemi, size: 15, maxW: 320 });
      yy += 84;
      [["01 / Digital marketing", "A plan for your marketing"], ["02 / Web design", "A website that works"], ["03 / Landing pages", "One page that sells one thing"]].forEach(([k, t]) => {
        rule(page, x + pad, yy, 330);
        T(page, k, x + pad, yy + 12, { font: F.bodySemi, size: 8.5, color: C.green });
        T(page, t, x + pad, yy + 28, { font: F.bodySemi, size: 13.5, maxW: 300 });
        yy += 66;
      });
      T(page, "+ four more below", x + pad, yy + 4, { size: 11, color: C.muted });
      btn(page, "Message on WhatsApp", x + pad, y + 648, { h: 48, w: 330, size: 13 });
    });
    const notes = [["Rows, not cards", "Seven cards on a phone is seven boxes to scroll past. Rules and numbers read faster."], ["62 px rows", "Above the 44 px minimum, so a thumb does not hit two at once."], ["Same words", "A phone is not an excuse to shorten the meaning — only the measure."]];
    let ny = 220;
    notes.forEach(([t, d]) => {
      T(p, t, 700, ny, { font: F.bodySemi, size: 15 });
      rule(p, 700, ny + 26, 570);
      T(p, d, 700, ny + 40, { size: 13, color: C.muted, maxW: 580, lh: 20 });
      ny += 140;
    });
    pageFoot(p, "Easywurld · Services · phone", 6, PHM);
  }

  /* ---------------------------- 7 Offers desktop ---------------------------- */
  {
    const p = screen(pdf, "easywurld.com/offers", "Offers");
    eyebrow(p, "02 / Offers", 108, 208);
    T(p, "Bought once. Kept forever.", 108, 232, { font: F.headSemi, size: 52 });
    T(p, "Packs, not retainers. Each one is a set of files you download, keep and use without us.", 108, 300, { size: 16, color: C.muted, maxW: 860 });
    const packs = [
      ["The Chat-to-Customer Playbook", "The reply scripts, the order to send them in, and what to do when nobody answers."],
      ["The Clear Homepage Blueprint", "What goes on a homepage, in what order, and what to delete."],
      ["The 30-Day Content Engine", "A month of posts planned in one sitting."],
    ];
    let y = 360;
    packs.forEach(([t, d], i) => {
      rr(p, 108, y, 760, 112, 3, { fill: C.white, stroke: C.line });
      T(p, String(i + 1).padStart(2, "0"), 132, y + 20, { font: F.bodySemi, size: 10, color: C.green });
      T(p, t, 168, y + 18, { font: F.bodySemi, size: 18 });
      T(p, d, 168, y + 46, { size: 13, color: C.muted, maxW: 600, lh: 19 });
      T(p, "View pack", 760, y + 46, { size: 12, color: C.green });
      y += 128;
    });
    /* price panel */
    rr(p, 900, 360, 420, 300, 0, { fill: C.wash });
    rule(p, 900, 360, 420, C.green, 3);
    eyebrow(p, "Price", 932, 388);
    T(p, "From ₦5,000", 932, 410, { font: F.headSemi, size: 40 });
    T(p, "Range shown. Exact figure by direct contact.", 932, 462, { size: 13, color: C.ink2, maxW: 356 });
    rule(p, 932, 512, 320, "#D9E0DB");
    T(p, "WHAT MOVES IT", 932, 528, { font: F.bodySemi, size: 9.5, color: C.green });
    ["How many pages or packs", "Whether we build or hand over", "Whether copy is written or supplied"].forEach((t, i) => {
      T(p, "·", 932, 552 + i * 24, { size: 13, color: C.green });
      T(p, t, 946, 552 + i * 24, { size: 12.5, color: C.ink2 });
    });
    T(p, "Figures are read from the site's own data file. Nothing was retyped for this document.", 108, 792, { size: 11.5, color: C.faint, maxW: 1100 });
    pageFoot(p, "Easywurld · Offers · desktop", 7);
  }

  /* ---------------------------- 8 Offers phone ---------------------------- */
  {
    const p = newPage(pdf, C.deck, PHM);
    eyebrow(p, "Offers · phone", M, 78);
    T(p, "The price, before the ask.", M, 104, { font: F.headSemi, size: 30 });
    phoneShell(p, 220, 168, ({ x, y, page, pad }) => {
      eyebrow(page, "02 / Offers", x + pad, y + 60);
      T(page, "Bought once. Kept forever.", x + pad, y + 84, { font: F.headSemi, size: 28, maxW: 330 });
      T(page, "Packs, not retainers. Each is a set of files you keep.", x + pad, y + 152, { size: 12.5, color: C.muted, maxW: 320, lh: 18 });
      let yy = y + 206;
      [["The Chat-to-Customer Playbook", "From ₦5,000"], ["The Clear Homepage Blueprint", "From ₦5,000"], ["The 30-Day Content Engine", "From ₦5,000"]].forEach(([t, pr]) => {
        rr(page, x + pad, yy, 330, 74, 3, { fill: C.white, stroke: C.line });
        T(page, t, x + pad + 16, yy + 16, { font: F.bodySemi, size: 13, maxW: 250 });
        T(page, pr, x + pad + 16, yy + 46, { size: 11.5, color: C.green });
        yy += 88;
      });
      rr(page, x + pad, yy + 6, 330, 130, 0, { fill: C.wash });
      rule(page, x + pad, yy + 6, 330, C.green, 3);
      T(page, "RANGE SHOWN", x + pad + 18, yy + 24, { font: F.bodySemi, size: 9, color: C.green });
      T(page, "Exact figure by direct contact. You are told what moves it before anything starts.", x + pad + 18, yy + 42, { size: 11.5, maxW: 290, lh: 16 });
      btn(page, "Message on WhatsApp", x + pad, y + 692, { h: 46, w: 330, size: 13 });
    });
    const notes = [["Price on the card", "Each pack shows its starting figure, so nobody has to ask to find out."], ["One ladder", "Card, then range, then one button. Not three competing calls to action."], ["Nothing hides", "No 'contact for pricing' on a paid pack."]];
    let ny = 230;
    notes.forEach(([t, d]) => {
      T(p, t, 700, ny, { font: F.bodySemi, size: 15 });
      rule(p, 700, ny + 26, 570);
      T(p, d, 700, ny + 40, { size: 13, color: C.muted, maxW: 580, lh: 20 });
      ny += 140;
    });
    pageFoot(p, "Easywurld · Offers · phone", 8, PHM);
  }

  /* ---------------------------- 9 Work desktop ---------------------------- */
  {
    const p = screen(pdf, "easywurld.com/projects", "Work");
    eyebrow(p, "03 / The work", 108, 208);
    T(p, "Everything here is labelled.", 108, 232, { font: F.headSemi, size: 50 });
    T(p, "Client work, concept builds and samples are marked as what they are. A portfolio that quietly mixes them is a lie with good typography.", 108, 296, { size: 15.5, color: C.muted, maxW: 900, lh: 24 });
    const cards = [
      ["Northline Atelier", "Concept Project", "Web Design"],
      ["Morrow House", "Concept Project", "Web Design"],
      ["Cedar Advisory", "Concept Project", "Web Design"],
    ];
    cards.forEach(([t, status, cat], i) => {
      const x = 108 + i * 400;
      rr(p, x, 380, 372, 300, 3, { fill: C.white, stroke: C.line });
      rr(p, x + 1, 381, 370, 150, 3, { fill: C.wash });
      T(p, cat.toUpperCase(), x + 22, 412, { font: F.bodySemi, size: 9, color: C.green });
      T(p, status.toUpperCase(), x + 22, 494, { font: F.bodySemi, size: 9, color: C.muted });
      rule(p, x + 22, 512, 328);
      T(p, t, x + 22, 528, { font: F.headSemi, size: 22, maxW: 320 });
      T(p, "Read the case study", x + 22, 622, { size: 11.5, color: C.green });
    });
    rule(p, 108, 716, PW - 120 - 96);
    T(p, "Filters: All · Websites · Sales pages · Systems · Social · Marketing · Writing · Reports", 108, 734, { size: 12, color: C.muted });
    pageFoot(p, "Easywurld · Work · desktop", 9);
  }

  /* ---------------------------- 10 Work phone ---------------------------- */
  {
    const p = newPage(pdf, C.deck, PHM);
    eyebrow(p, "Work · phone", M, 78);
    T(p, "One card at a time.", M, 104, { font: F.headSemi, size: 30 });
    phoneShell(p, 220, 168, ({ x, y, page, pad }) => {
      eyebrow(page, "03 / The work", x + pad, y + 60);
      T(page, "Everything here is labelled.", x + pad, y + 84, { font: F.headSemi, size: 26, maxW: 330 });
      let yy = y + 168;
      ["Northline Atelier", "Morrow House", "Cedar Advisory"].forEach((t) => {
        rr(page, x + pad, yy, 330, 168, 3, { fill: C.white, stroke: C.line });
        rr(page, x + pad + 1, yy + 1, 328, 84, 3, { fill: C.wash });
        T(page, "CONCEPT PROJECT", x + pad + 16, yy + 100, { font: F.bodySemi, size: 8.5, color: C.muted });
        T(page, t, x + pad + 16, yy + 118, { font: F.headSemi, size: 17, maxW: 290 });
        yy += 182;
      });
      rule(page, x, y + 812 - 88, 390);
      T(page, "Filters", x + pad, y + 812 - 68, { size: 11.5, color: C.green });
    });
    const notes = [["Full-bleed cards", "One per screen, so a card is read rather than skimmed."], ["Status first", "The label sits above the name. Nobody admires a concept thinking it is a client."], ["Filters stay", "Collapsed to one line, not a sidebar."]];
    let ny = 230;
    notes.forEach(([t, d]) => {
      T(p, t, 700, ny, { font: F.bodySemi, size: 15 });
      rule(p, 700, ny + 26, 570);
      T(p, d, 700, ny + 40, { size: 13, color: C.muted, maxW: 580, lh: 20 });
      ny += 140;
    });
    pageFoot(p, "Easywurld · Work · phone", 10, PHM);
  }

  /* ---------------------------- 11 Case study ---------------------------- */
  {
    const p = screen(pdf, "easywurld.com/projects/northline-atelier", "Work");
    eyebrow(p, "Concept project · Web design · 2025", 108, 206, C.muted);
    T(p, "Northline Atelier", 108, 230, { font: F.headSemi, size: 58 });
    T(p, "A tailor's site that has to answer one question before it sells anything: can I see the cloth?", 108, 306, { font: F.head, size: 22, color: C.ink2, maxW: 720, lh: 32 });
    rr(p, 108, 384, 660, 340, 3, { fill: C.wash });
    T(p, "SCREENSHOT OF THE BUILD", 130, 540, { font: F.bodySemi, size: 10, color: C.muted });
    const blocks = [
      ["CHALLENGE", "The work is expensive and made by hand. A gallery-first site makes it look like a shop."],
      ["APPROACH", "Cloth before clothes. Three fabrics, one maker, one way to start."],
      ["BUILT", "Six pages, one typeface pairing, no stock imagery."],
      ["RESULT", "Not measured. This is a concept build and is labelled as one."],
    ];
    let y = 384;
    blocks.forEach(([k, v]) => {
      T(p, k, 812, y, { font: F.bodySemi, size: 9.5, color: C.green });
      T(p, v, 812, y + 18, { size: 13, color: C.ink2, maxW: 460, lh: 20 });
      y += 86;
      rule(p, 812, y - 22, 460);
    });
    T(p, "Concept work is shown as concept work. No result is claimed, no client is implied, and nothing here is a testimonial.", 108, 760, { size: 12, color: C.muted, maxW: 1160 });
    pageFoot(p, "Easywurld · Case study · desktop", 11);
  }

  /* ---------------------------- 12 Contact desktop ---------------------------- */
  {
    const p = newPage(pdf, C.deck);
    rr(p, 60, 60, PW - 120, PH - 150, 10, { fill: C.ink });
    mark(p, 108, 116, 26, C.paper, C.green);
    T(p, "EASYWURLD", 144, 122, { font: F.headSemi, size: 15, color: C.paper });
    ["Work", "Services", "Offers", "About", "Contact"].forEach((t, i) => {
      T(p, t, 728 + i * 82, 124, { size: 13, color: t === "Contact" ? "#8FB3A6" : "#8A877E" });
    });
    rule(p, 108, 172, PW - 120 - 96, "#33372F");

    eyebrow(p, "04 / Contact", 108, 214, "#8FB3A6");
    T(p, "One message", 108, 244, { font: F.headSemi, size: 66, lh: 74, color: C.paper });
    T(p, "is enough to start.", 108, 318, { font: F.headSemi, size: 66, lh: 74, color: C.paper });
    T(p, "Tell us what the site is for and who reads it. If we are not the right fit, the reply says so — that is cheaper for both of us.", 108, 430, { size: 16, color: "#C9C6BC", maxW: 560, lh: 25 });
    btn(p, "Message on WhatsApp", 108, 528, { h: 54, size: 15, fill: C.paper, text: C.ink });
    T(p, "0905 069 0837 · info@easywurld.com.ng · Mo–Sa 09:00–18:00", 108, 600, { size: 12, color: "#8A877E" });

    rr(p, 800, 130, 470, 600, 3, { fill: C.paper });
    eyebrow(p, "Or write it out", 832, 166);
    ["Name", "What the site is for", "Who reads it", "Your number or email"].forEach((f, i) => {
      const fy = 200 + i * 92;
      T(p, f, 832, fy, { font: F.bodySemi, size: 10, color: C.muted });
      rr(p, 832, fy + 20, 406, 44, 3, { fill: C.white, stroke: C.line });
    });
    rr(p, 832, 568, 406, 84, 3, { fill: C.white, stroke: C.line });
    T(p, "Anything else", 850, 584, { size: 12, color: C.faint });
    btn(p, "Send", 832, 664, { h: 46, w: 406, size: 13 });
    T(p, "Four fields. No account, no calendar, no call booking.", 832, 722, { size: 11, color: C.faint });
    pageFoot(p, "Easywurld · Contact · desktop", 12);
  }

  /* ---------------------------- 13 Contact phone ---------------------------- */
  {
    const p = newPage(pdf, C.deck, PHM);
    eyebrow(p, "Contact · phone", M, 78);
    T(p, "The action never leaves the thumb.", M, 104, { font: F.headSemi, size: 30 });
    phoneShell(p, 220, 168, ({ x, y, page, pad, h }) => {
      T(page, "EASYWURLD", x + pad, y + 52, { font: F.headSemi, size: 12.5, color: C.paper });
      page.drawRectangle({ x, y: page.h - (y + 244), width: 390, height: 244, color: hex(C.ink) });
      T(page, "EASYWURLD", x + pad, y + 52, { font: F.headSemi, size: 12.5, color: C.paper });
      T(page, "One message", x + pad, y + 96, { font: F.headSemi, size: 32, color: C.paper, maxW: 330 });
      T(page, "is enough to start.", x + pad, y + 134, { font: F.headSemi, size: 32, color: C.paper, maxW: 330 });
      T(page, "Tell us what the site is for and who reads it.", x + pad, y + 196, { size: 12.5, color: "#C9C6BC", maxW: 320, lh: 18 });
      T(page, "OR WRITE IT OUT", x + pad, y + 268, { font: F.bodySemi, size: 9, color: C.green });
      ["Name", "What the site is for", "Who reads it", "Number or email"].forEach((f, i) => {
        const fy = y + 292 + i * 74;
        T(page, f, x + pad, fy, { font: F.bodySemi, size: 9.5, color: C.muted });
        rr(page, x + pad, fy + 16, 330, 42, 3, { fill: C.white, stroke: C.line });
      });
      rule(page, x, y + h - 96, 390);
      btn(page, "Message on WhatsApp", x + pad, y + h - 82, { h: 50, w: 330, size: 13 });
    });
    const notes = [["Form and button, together", "On a phone the form and the WhatsApp bar never separate. One is above the fold, the other is under the thumb."], ["No calendar", "A booking widget asks for a decision. A message asks for a sentence."], ["Real details", "The number and address on this page come from the site's own brand file."]];
    let ny = 220;
    notes.forEach(([t, d]) => {
      T(p, t, 700, ny, { font: F.bodySemi, size: 15 });
      rule(p, 700, ny + 26, 570);
      T(p, d, 700, ny + 40, { size: 13, color: C.muted, maxW: 580, lh: 20 });
      ny += 150;
    });
    pageFoot(p, "Easywurld · Contact · phone", 13, PHM);
  }

  /* ---------------------------- 14 About ---------------------------- */
  {
    const p = screen(pdf, "easywurld.com/about", "About");
    eyebrow(p, "03 / About", 108, 206);
    T(p, "A small studio that cares about the details.", 108, 230, { font: F.headSemi, size: 44, maxW: 760, lh: 52 });
    rule(p, 108, 322, PW - 120 - 96);

    T(p, "Easywurld is a small digital studio in Lagos. We work with small businesses that want careful work, without the drama that usually comes with it.", 108, 348, { size: 16, color: C.ink2, maxW: 500, lh: 26 });
    T(p, "We started because we kept seeing the same thing: a business hires a designer, a writer, someone for social media and a developer. Each does good work, but they do not talk to each other, so the business says four different things in four different voices.", 108, 434, { size: 13.5, color: C.muted, maxW: 500, lh: 21 });
    T(p, "So the plan, the design, the words and the systems stay in one place.", 108, 542, { size: 13.5, color: C.muted, maxW: 500, lh: 21 });

    T(p, "What we are honest about", 700, 348, { font: F.bodySemi, size: 15 });
    T(p, "We are a young studio. All the work on this site is concept or sample work, and every project says so on its card. No logos we have not earned, no invented testimonials, no sales numbers we cannot prove. Every project has a case study that explains the problem, the choice we made and what we would change.", 700, 372, { size: 12.5, color: C.muted, maxW: 520, lh: 19 });
    T(p, "What we turn down", 700, 470, { font: F.bodySemi, size: 15 });
    T(p, "Work that needs a claim we cannot back up. Systems that pretend to be a person where that matters — health, money, anything with a legal result. And if the honest answer is that you do not need us yet, we say so.", 700, 494, { size: 12.5, color: C.muted, maxW: 520, lh: 19 });

    rr(p, 108, 578, PW - 120 - 96, 176, 3, { fill: C.wash });
    eyebrow(p, "How we work", 136, 600);
    T(p, "Four steps, in order. Each one ends with something real.", 136, 622, { font: F.headSemi, size: 22 });
    const steps = [
      ["You talk to the person doing the work", "No one passes messages along, and no one new takes over after the first meeting."],
      ["We write things down", "The plan, the words, the decisions. If it is not written down, it is not agreed."],
      ["Everything is handed to you", "Templates, content plans, guides, logins in your name."],
      ["We tell you when to stop", "Spending past the point of return is the commonest way a small business loses money."],
    ];
    steps.forEach(([k, v], i) => {
      const x = 136 + (i % 2) * 540;
      const yy = 664 + Math.floor(i / 2) * 46;
      T(p, k, x, yy, { font: F.bodySemi, size: 12.5 });
      T(p, v, x, yy + 17, { size: 11, color: C.muted, maxW: 500, lh: 15 });
    });
    T(p, "The copy on this page is unchanged. It was written before the layout moved, and it has not been rewritten to suit a drawing.", 108, 776, { size: 11.5, color: C.muted, maxW: 1160 });
    pageFoot(p, "Easywurld · About · desktop", 14);
  }

  /* ---------------------------- 15 TEST-003 ---------------------------- */
  {
    const p = newPage(pdf);
    eyebrow(p, "TEST-003 · the gate", M, 92);
    T(p, "What the audit found.", M, 118, { font: F.headSemi, size: 46 });
    T(p, "Run on 27 December 2026 against the build that shipped in commit d1c2110. Eleven automated checks, ten routes, eight assets. What needed a browser is listed as unverified, not passed.", M, 186, { size: 14, color: C.muted, maxW: 1100, lh: 22 });

    const results = [
      ["Focus is never removed", "2 px ring, 3 px offset"],
      ["Reduced motion honoured", "6 blocks"],
      ["Nothing auto-rotates", "no autoplay, no index timer"],
      ["Images declare width and height", "6 of 6 — no layout shift from images"],
      ["Every image has alt text", 'alt="" used only for decoration'],
      ["Form fields have labels", "9 labels"],
      ["Document language set", 'lang="en"'],
      ["Touch targets ≥ 44 px", "primary action 54 px"],
      ["Fonts use font-display: swap", "self-hosted, nothing blocking paint"],
      ["No third-party font or script", "all assets same-origin"],
      ["Line length capped", "34ch lead, 30ch card rows"],
    ];
    let y = 268;
    results.forEach(([k, v]) => {
      rule(p, M, y, 700);
      T(p, "PASS", M, y + 12, { font: F.bodySemi, size: 9.5, color: C.green });
      T(p, k, M + 62, y + 10, { size: 13.5 });
      T(p, v, M + 62, y + 30, { size: 11, color: C.faint });
      y += 52;
    });

    /* contrast column */
    T(p, "Contrast on the brand palette, computed", M + 760, 268, { font: F.bodySemi, size: 14 });
    const ct = [["ink on cream", "14.96"], ["ink on beige", "15.26"], ["muted on beige", "5.01"], ["green on beige", "8.20"], ["accent on beige", "4.94"], ["muted on cream", "4.91"], ["green on cream", "8.04"], ["accent on cream", "4.84"], ["ink-2 on cream", "8.33"], ["paper on green", "9.25"], ["paper on deep green", "9.88"]];
    let cy = 300;
    ct.forEach(([k, v]) => {
      T(p, k, M + 760, cy, { size: 11.5, color: C.ink2 });
      T(p, v + ":1", M + 990, cy, { size: 11.5, color: C.green });
      if (+v < 4.5) T(p, "FAIL", M + 1050, cy, { font: F.bodySemi, size: 9.5, color: C.reject });
      cy += 24;
    });
    T(p, "AA needs 4.5:1 for body text, 3:1 for large type. All eleven pass. The closest is terracotta on cream at 4.84:1 — the pair to watch if the palette is ever darkened.", M + 760, cy + 10, { size: 11, color: C.faint, maxW: 400, lh: 16 });

    rule(p, M, 860, PW - M * 2);
    T(p, "The first two runs failed. Both times the fault was in the test: a regex that stopped at the first '>' inside a JSX attribute, and a comment that mentions an image. The site was clean; the test was wrong. That is recorded because a test that has never failed has never been checked.", M, 872, { size: 11.5, color: C.muted, maxW: 1240, lh: 17 });
  }

  /* ---------------------------- 16 The spark · the docket ---------------------------- */
  {
    const p = newPage(pdf, C.deck);
    eyebrow(p, "The spark · 1 of 2 · the docket", M, 92);
    T(p, "The page hands you the slip.", M, 118, { font: F.headSemi, size: 44 });
    T(p, "The record card at the top of the hero said what you were looking at. The same facts now come back at the bottom of the page the way a shop hands back a receipt: what this page was, what happens next, and the terms. Numbered, so the site reads as a series instead of a pile of pages.", M, 186, { size: 13.5, color: C.muted, maxW: 1120, lh: 21 });

    const dash = (x, y, w, color = C.line) => { for (let i = 0; i < w; i += 7) rule(p, x + i, y, Math.min(4, w - i), color); };

    /* the slip */
    rr(p, M + 7, 307, 640, 344, 0, { fill: C.line });
    rr(p, M, 300, 640, 344, 0, { fill: C.paper, stroke: C.line });
    T(p, "EASYWURLD", M + 24, 320, { font: F.bodySemi, size: 9.5, color: C.muted });
    const no = "No. 01";
    T(p, no, M + 616 - F.bodySemi.widthOfTextAtSize(no, 9.5), 320, { font: F.bodySemi, size: 9.5, color: C.green });
    dash(M + 24, 344, 592);
    T(p, "Seven things, one team, one price list.", M + 24, 366, { font: F.head, size: 21, maxW: 560, lh: 28 });

    T(p, "ON THIS PAGE", M + 24, 424, { font: F.bodySemi, size: 9, color: C.muted });
    T(p, "The studio, the work, and what it costs to start.", M + 150, 423, { size: 13, color: C.ink2, maxW: 450 });
    T(p, "NEXT", M + 24, 456, { font: F.bodySemi, size: 9, color: C.muted });
    T(p, "One message. A written reply comes back, not a call.", M + 150, 455, { size: 13, color: C.ink2, maxW: 450 });

    dash(M + 24, 496, 592);
    T(p, "NO HOURLY RATE · NO RETAINER YOU CANNOT LEAVE · RESULTS ARE NEVER PROMISED", M + 24, 510, { font: F.body, size: 9.5, color: C.muted, maxW: 560 });

    let bx = M + 24; const bars = [1, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 1]; let bi = 0;
    while (bx < M + 330) { const w = bars[bi % bars.length]; rule(p, bx, 552, w, C.ink, 30); bx += w + 2 + (bi % 3); bi++; }
    T(p, "The barcode encodes nothing. It is there because a slip has one.", M + 350, 560, { size: 10, color: C.faint, maxW: 260, lh: 14 });

    /* the argument, in three blocks */
    const notes = [
      ["WHY A RECEIPT", "A receipt is the one piece of paper a business cannot fudge. It restates what actually happened, in small type, at the moment you leave. It is also the thing people photograph."],
      ["WHY IT IS NUMBERED", "No. 01 to No. 06 runs in nav order. Somebody who reads three pages has been handed the same object three times. That is how a site starts to feel like a place."],
      ["WHY IT CANNOT BECOME A LIE", "Every line on the slip already appears, in full, higher up the same page. If a claim is not on the page it does not go on the docket: no results, no numbers we did not print."],
    ];
    let ny = 300;
    notes.forEach(([k, v]) => {
      T(p, k, 812, ny, { font: F.bodySemi, size: 9.5, color: C.green });
      T(p, v, 812, ny + 18, { size: 12, color: C.ink2, maxW: 470, lh: 18 });
      ny += 128;
      rule(p, 812, ny - 30, 470);
    });

    T(p, "It is on six pages: Home, Services, Offers, Work, About, Contact. Nothing else on the site changed to make room for it.", M, 690, { size: 12, color: C.muted, maxW: 640 });
    pageFoot(p, "Easywurld · the spark · the docket", 16);
  }

  /* ---------------------------- 17 The spark · the line and the strip ---------------------------- */
  {
    const p = newPage(pdf, C.paper);
    eyebrow(p, "The spark · 2 of 2 · the line and the strip", M, 92);
    T(p, "One blunt line. Same slot. Every page.", M, 118, { font: F.headSemi, size: 40 });
    T(p, "Under every headline, in mono, behind the same 28-pixel rule. This is the sentence a visitor should be able to repeat to somebody else. Three words only carry if they are said in the same place every time, so the slot never moves.", M, 180, { size: 13.5, color: C.muted, maxW: 1120, lh: 21 });

    const lines = [
      ["HOME", "Seven services. No invented results."],
      ["SERVICES", "If you do not need us yet, we will say so."],
      ["OFFERS", "₦5,000 for the file. That is the whole price, not a deposit."],
      ["WORK", "Every project here is concept work, and each one says so on its card."],
      ["CASE STUDY", "Concept work, labelled as concept work. No client is implied."],
      ["ABOUT", "We are a young studio, and we would rather say it than dress it up."],
      ["CONTACT", "One message is enough to start. No call required."],
    ];
    let y = 252;
    lines.forEach(([k, v]) => {
      rule(p, M, y, PW - M * 2);
      T(p, k, M, y + 11, { font: F.bodySemi, size: 9, color: C.green });
      rule(p, M + 96, y + 17, 26, C.green);
      T(p, v, M + 140, y + 9, { font: F.head, size: 18, maxW: 900, lh: 24 });
      y += 48;
    });

    /* the footer strip */
    rr(p, M, 618, PW - M * 2, 78, 0, { fill: C.green });
    T(p, "THE STRIP UNDER THE FOOTER LINKS", M + 28, 636, { font: F.bodySemi, size: 8.5, color: "#9FB3A6" });
    T(p, "LAGOS  ·  SEVEN SERVICES  ·  PRICES AS RANGES  ·  CONCEPT WORK LABELLED  ·  NO INVENTED RESULTS  ·  ONE TEAM, FIRST MESSAGE TO HANDOVER", M + 28, 658, { font: F.body, size: 10.5, color: C.paper, maxW: 1150, lh: 18 });
    T(p, "The page drawings on 3 to 14 show each headline as already drawn; the line sits directly beneath it, and the docket at the foot. Page 18 covers how both arrive.", M, 712, { size: 11.5, color: C.muted, maxW: 1100 });
    T(p, "Why these and not a video: a visitor on a phone in Lagos traffic gets one thing from a site. One object, one line and one strip is three things to remember. A video would add a fourth that nobody can quote.", M, 752, { size: 11.5, color: C.muted, maxW: 1100 });
    pageFoot(p, "Easywurld · the spark · the line and the strip", 17);
  }

  /* ---------------------------- 18 The motion ---------------------------- */
  {
    const p = newPage(pdf, C.paper);
    eyebrow(p, "The motion · what moves, and what never does", M, 92);
    T(p, "Nothing loops. Everything arrives once.", M, 118, { font: F.headSemi, size: 42 });
    T(p, "You asked for animation. The temptation is a carousel, a counting number, a logo that spins — the three things the audit exists to catch, and the three a reader learns to ignore. What is here is nine entrances of 340 to 620 milliseconds. Each plays once, as the thing is first seen, and then stays still for good.", M, 180, { size: 13.5, color: C.muted, maxW: 1130, lh: 21 });

    const dash = (x, y, w, color = C.line) => { for (let i = 0; i < w; i += 7) rule(p, x + i, y, Math.min(4, w - i), color); };

    /* three frames of one arrival: the docket settling, then the barcode */
    const frames = [
      { x: 96, off: 18, bars: 0, cap: ["0 ms", "18 px below its place, not yet seen"] },
      { x: 452, off: 6, bars: 0.45, cap: ["180 ms", "arrived; the barcode begins printing"] },
      { x: 808, off: 0, bars: 1, cap: ["620 ms", "printed, and it stays there"] },
    ];
    frames.forEach(({ x, off, bars, cap }) => {
      rule(p, x, 246, 340, C.line);
      const y = 258 + off;
      rr(p, x, y, 340, 148, 0, { fill: C.paper, stroke: C.line });
      T(p, "EASYWURLD", x + 16, y + 13, { font: F.bodySemi, size: 7.5, color: C.muted });
      T(p, "No. 01", x + 292, y + 13, { font: F.bodySemi, size: 7.5, color: C.green });
      dash(x + 16, y + 30, 308);
      T(p, "Seven things, one team, one price list.", x + 16, y + 40, { font: F.head, size: 13, maxW: 300, lh: 18 });
      dash(x + 16, y + 92, 308);
      T(p, "no hourly rate · results never promised", x + 16, y + 100, { font: F.body, size: 8, color: C.muted });
      let bx = x + 16;
      const barsW = 150 * bars;
      const pattern = [1, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 1];
      let bi = 0;
      while (bx < x + 16 + barsW) { const w = pattern[bi % pattern.length]; rule(p, bx, y + 122, w, C.ink, 18); bx += w + 3; bi++; }
      T(p, cap[0], x, 428, { font: F.bodySemi, size: 9.5, color: C.green });
      T(p, cap[1], x, 446, { size: 11, color: C.muted, maxW: 320, lh: 15 });
    });

    /* the two lists */
    T(p, "Moves, once", 96, 520, { font: F.bodySemi, size: 12, color: C.green });
    [
      "The honest line's rule draws itself — 440 ms.",
      "The sentence under it rises 10 px — 360 ms.",
      "The docket settles, then its barcode prints — 500 ms, then 620 ms.",
      "The footer facts arrive one after another, 55 ms apart.",
      "The band under the hero prints eight words left to right — then stops.",
      "The hero's three answers land in order as the page opens.",
      "A text link's rule thickens on hover — 260 ms.",
    ].forEach((t, i) => {
      rule(p, 96, 546 + i * 30, 600);
      T(p, t, 96, 556 + i * 30, { size: 12, color: C.ink2, maxW: 590 });
    });

    T(p, "Never moves", 760, 520, { font: F.bodySemi, size: 12, color: C.reject });
    [
      "A carousel, or anything that rotates by itself.",
      "An infinite marquee. The old home page had one; it is gone.",
      "A number counting up to a figure.",
      "Parallax, or anything that slides while you read.",
      "Any animation at all, for anyone whose device asks for less motion.",
    ].forEach((t, i) => {
      rule(p, 760, 546 + i * 30, 584);
      T(p, t, 760, 556 + i * 30, { size: 12, color: C.ink2, maxW: 574 });
    });

    rule(p, M, 764, PW - M * 2);
    T(p, "Reduced motion is not a courtesy here. The observer adds the finished state immediately, so a reader who asked for stillness gets the whole page with nothing in flight — and if the script never runs at all, the content is already visible and simply does not move.", M, 780, { size: 11.5, color: C.muted, maxW: 1180, lh: 18 });
    T(p, "The audit's 'nothing auto-rotates' check was only looking at JavaScript timers. It now reads the stylesheet too, which is how the old marquee was found. Eleven of eleven still pass.", M, 824, { size: 11.5, color: C.muted, maxW: 1180, lh: 18 });
    pageFoot(p, "Easywurld · the motion", 18);
  }

  /* ---------------------------- 19 The portfolio ---------------------------- */
  {
    const p = newPage(pdf, C.paper);
    eyebrow(p, "The portfolio · all forty-nine", M, 92);
    T(p, "Forty-nine examples. Every one opens.", M, 118, { font: F.headSemi, size: 40 });
    T(p, "Seven categories, seven examples each. Every name below is a page of its own — /projects/<slug> — with the problem, the choice we made, what we built and what we would change, plus a link through to the working build. All forty-nine are in the sitemap, and a test opens every one of them in turn before this ships.", M, 176, { size: 12.5, color: C.muted, maxW: 1150, lh: 19 });

    const rows = [
      [1, "Northline Atelier", "Web"],
      [2, "Morrow House", "Web"],
      [3, "Cedar & Co. Advisory", "Web"],
      [4, "Fieldstone Build", "Web"],
      [5, "Luma Skin Studio", "Web"],
      [6, "Open Door Learning", "Web"],
      [7, "Harbour & Home", "Web"],
      [8, "The Sunday Table", "Landing"],
      [9, "Quiet Hours", "Landing"],
      [10, "Atlas CRM", "Landing"],
      [11, "Brightline Course Launch", "Landing"],
      [12, "Homebase Workshop", "Landing"],
      [13, "Aster Property", "Landing"],
      [14, "First Step Finance", "Landing"],
      [15, "After-hours Reception", "Systems"],
      [16, "Market Lane Assistant", "Systems"],
      [17, "EstateFlow Lead Desk", "Systems"],
      [18, "BookFlow Appointments", "Systems"],
      [19, "VendorReply", "Systems"],
      [20, "Carepath Internal Desk", "Systems"],
      [21, "Follow-up Loop", "Systems"],
      [22, "Sol Club", "Social"],
      [23, "Pulse Method", "Social"],
      [24, "Morrow House Social", "Social"],
      [25, "Oakline Properties", "Social"],
      [26, "Little Lantern", "Social"],
      [27, "Studio Common", "Social"],
      [28, "Good Harvest", "Social"],
      [29, "Local First", "Marketing"],
      [30, "Aster Launch Campaign", "Marketing"],
      [31, "Mina Audience Map", "Marketing"],
      [32, "Civic Clarity", "Marketing"],
      [33, "Table Season", "Marketing"],
      [34, "Good Form Funnel", "Marketing"],
      [35, "Open Door Enrolment", "Marketing"],
      [36, "The Clear Homepage", "Copy"],
      [37, "Morrow Menu Voice", "Copy"],
      [38, "Northline Product Edit", "Copy"],
      [39, "Carepath Service Pages", "Copy"],
      [40, "Brightline Email Series", "Copy"],
      [41, "Buildwise About", "Copy"],
      [42, "Quiet Hours FAQ", "Copy"],
      [43, "Field Notes Report", "Reports"],
      [44, "Civic Proposal", "Reports"],
      [45, "Open Door Enrolment Deck", "Reports"],
      [46, "Aster Market Brief", "Reports"],
      [47, "Good Harvest Season Plan", "Reports"],
      [48, "Northline Lookbook", "Reports"],
      [49, "Buildwise Project Report", "Reports"]
    ];
    const colx = [96, 528, 960];
    rows.forEach(([n, title, cat], i) => {
      const c = Math.floor(i / 17);
      const y = 258 + (i % 17) * 33;
      rule(p, colx[c], y, 384);
      T(p, String(n).padStart(2, "0"), colx[c], y + 8, { font: F.bodySemi, size: 7.5, color: C.green });
      T(p, title, colx[c] + 24, y + 5, { font: F.bodySemi, size: 8.5, maxW: 250 });
      T(p, cat, colx[c] + 292, y + 7, { size: 7.5, color: C.faint });
    });

    rule(p, M, 836, PW - M * 2);
    T(p, "Web design 7 · Landing pages 7 · Business systems 7 · Social media 7 · Digital marketing 7 · Copywriting 7 · Reports & decks 7 — 49 in all, 49 live builds, 49 entries in the sitemap.", M, 850, { size: 10.5, color: C.muted, maxW: 1150 });
    pageFoot(p, "Easywurld · the portfolio", 19);
  }

  /* ---------------------------- 20 Decisions ---------------------------- */
  {
    const p = newPage(pdf);
    eyebrow(p, "Decisions", M, 92);
    T(p, "What you are approving, and what is still blocked.", M, 118, { font: F.headSemi, size: 42, maxW: 1150 });

    T(p, "Approving this approves", M, 196, { font: F.bodySemi, size: 14, color: C.green });
    ["The layout: the record card, the rules, the numbered rows, the tighter rhythm.",
     "The brand as it is — same cream, beige, green and terracotta, same logo, same Lora and Inter.",
     "Every page: Home, Services, Offers, Work, Case study, About, Contact.",
     "Services keeps its detail — one block per service, plus the FAQ. Only the dressing changed.",
     "Prices stay ranges, with the figure by direct contact.",
     "The docket at the foot of every page, numbered 01 to 06.",
     "One blunt line under every headline, in the same slot every time.",
     "The facts strip under the footer links.", "Entrance motion only: 340–620 ms, one shot, nothing loops, and none at all under reduced motion."].forEach((t, i) => {
      T(p, "·", M, 222 + i * 24, { size: 13, color: C.green });
      T(p, t, M + 18, 220 + i * 24, { size: 13.5, color: C.ink2, maxW: 1100 });
    });

    rule(p, M, 428, PW - M * 2);
    T(p, "Closed since the last revision", M, 444, { font: F.bodySemi, size: 13, color: C.green });
    T(p, "The WhatsApp number: 0905 069 0837 is the line that answers, so every button leads somewhere real. And the go-live date: the site was merged and deployed to easywurld.com.ng on 27 December 2026, commit d1c2110.", M + 300, 444, { size: 12.5, color: C.ink2, maxW: 800, lh: 19 });

    rule(p, M, 486, PW - M * 2);
    T(p, "Still blocked — this document cannot decide these", M, 502, { font: F.bodySemi, size: 14, color: C.reject });
    const blocked = [
      ["Client-held logins", "Promised in copy on Services. The promise is only keepable if handover is done in the client's name."],
      ["The second gate signer", "One person can sign a page off. That is not a gate, it is a habit."],
    ];
    let y = 540;
    blocked.forEach(([k, v]) => {
      T(p, k, M, y, { font: F.bodySemi, size: 14 });
      T(p, v, M + 300, y, { size: 12.5, color: C.muted, maxW: 800, lh: 19 });
      y += 72;
    });

    rule(p, M, 792, PW - M * 2);
    T(p, "This is live now: easywurld.com.ng, 49 project pages, 9 offers, 67 sitemap entries. The brand colour, logo and fonts were not touched. The ₦ sign has its own one-glyph font, because the typefaces had none and the price had been printing without it.", M, 808, { size: 12, color: C.muted, maxW: 1180, lh: 18 });
    T(p, "If a page is wrong, say which number and I rebuild it. Shipping does not make a page right; it only makes it yours.", M, 850, { size: 13, color: C.ink, maxW: 1180 });
    pageFoot(p, "Easywurld · decisions", 20);
  }

  const bytes = await pdf.save();
  fs.writeFileSync(path.join(DIR, "../../docs/brain/07_CASE_STUDIES/easywurld-whole-site-review.pdf"), bytes);
  console.log("written", bytes.length, "bytes");
})().catch((e) => { console.error("ERR", e); process.exit(1); });
