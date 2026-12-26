/* Easywurld — Website redesign, design review PDF.
   Vector renderer: real typography, no raster, no browser.
   Route used: Core A -> 01 -> 06 -> 03 -> 02 -> 12 -> 13 -> 10 -> 11 (routing map 4.14). */

const fs = require("fs");
const path = require("path");
const { PDFDocument, rgb, LineCapStyle } = require("pdf-lib");
const fontkit = require("@pdf-lib/fontkit");

const DIR = __dirname;
const read = (p) => fs.readFileSync(path.join(DIR, p));

/* ---------- palette ---------- */
const C = {
  paper:   "#FBFAF7",
  ink:     "#111111",   // flagged: brand file also carries #14170f
  muted:   "#6E6A62",
  faint:   "#9C978D",
  line:    "#E4E0D8",
  accent:  "#1F4A3F",
  accentT: "#EDF1EE",
  deck:    "#EDEAE3",
  white:   "#FFFFFF",
  chrome:  "#F4F2ED",
};

const hex = (h) => {
  const n = parseInt(h.replace("#", ""), 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

/* ---------- text helpers ---------- */
let F = {};   // fonts, filled after embed

function wrap(text, font, size, maxW) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (font.widthOfTextAtSize(test, size) <= maxW || !line) line = test;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  return lines;
}

/* draw text; y is distance from page top to the TOP of the text box */
function T(page, str, x, yTop, o = {}) {
  const font = o.font || F.body;
  const size = o.size || 16;
  const lh = o.lh || size * 1.55;
  const color = hex(o.color || C.ink);
  const maxW = o.maxW || 9999;
  const lines = wrap(str, font, size, maxW);
  let y = yTop;
  for (const ln of lines) {
    page.drawText(ln, { x, y: page.h - y - size * 0.74, size, font, color });
    y += lh;
  }
  return y;
}
function textHeight(str, font, size, maxW, lh) {
  return wrap(str, font, size, maxW).length * (lh);
}

/* rounded rect drawn from top-left, y downward */
function rr(page, x, yTop, w, h, r, o = {}) {
  const p = `M ${r},0 H ${w - r} A ${r},${r} 0 0 1 ${w},${r} V ${h - r} A ${r},${r} 0 0 1 ${w - r},${h} H ${r} A ${r},${r} 0 0 1 0,${h - r} V ${r} A ${r},${r} 0 0 1 ${r},0 Z`;
  page.drawSvgPath(p, {
    x, y: page.h - yTop,
    color: o.fill ? hex(o.fill) : undefined,
    borderColor: o.stroke ? hex(o.stroke) : undefined,
    borderWidth: o.strokeW || 1,
  });
}
function line(page, x1, y1, x2, y2, color = C.line, w = 1) {
  page.drawLine({
    start: { x: x1, y: page.h - y1 }, end: { x: x2, y: page.h - y2 },
    thickness: w, color: hex(color), lineCap: LineCapStyle.Butt,
  });
}

/* ---------- components ---------- */
function button(page, label, x, yTop, o = {}) {
  const size = o.size || 15;
  const padX = o.padX || 24;
  const h = o.h || 52;
  const w = o.w || F.body.widthOfTextAtSize(label, size) + padX * 2;
  rr(page, x, yTop, w, h, 6, { fill: o.fill || C.accent });
  const tw = F.body.widthOfTextAtSize(label, size);
  page.drawText(label, {
    x: x + (w - tw) / 2, y: page.h - yTop - h / 2 - size * 0.36,
    size, font: F.bodySemi, color: hex(o.text || C.white),
  });
  return w;
}

function eyebrow(page, str, x, yTop, color = C.accent) {
  T(page, str.toUpperCase(), x, yTop, { font: F.bodySemi, size: 11.5, color, lh: 14 });
  return yTop + 14;
}

/* phone frame with a fixed internal drawing surface */
function phone(page, x, yTop, draw) {
  const w = 390, h = 812, chromeH = 26;
  rr(page, x - 8, yTop - 8, w + 16, h + 16, 44, { fill: "#111214" });
  rr(page, x, yTop, w, h, 36, { fill: C.paper });
  const inner = {
    w,
    h,
    /* helper that maps phone-local coords to page */
    page,
    pad: 24,
  };
  // home indicator
  rr(page, x + w / 2 - 52, yTop + h - 22, 104, 5, 3, { fill: "#D5D0C6" });
  draw(inner, x, yTop + chromeH);
}

/* =================== document =================== */
(async () => {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  F.body = await pdf.embedFont(read("fonts/Inter-Regular.ttf"), { subset: true });
  F.bodySemi = await pdf.embedFont(read("fonts/Inter-SemiBold.ttf"), { subset: true });
  F.head = await pdf.embedFont(read("fonts/Lora-Regular.ttf"), { subset: true });
  F.headSemi = await pdf.embedFont(read("fonts/Lora-SemiBold.ttf"), { subset: true });

  pdf.setTitle("Easywurld — Website Redesign, Design Review");
  pdf.setAuthor("Easywurld");
  pdf.setSubject("Desktop and mobile design review. Not live.");

  const PW = 1440, PH = 940;
  const newPage = (w = PW, h = PH, bg = C.deck) => {
    const p = pdf.addPage([w, h]);
    p.h = h;
    p.drawRectangle({ x: 0, y: 0, width: w, height: h, color: hex(bg) });
    return p;
  };

  /* ---------------- COVER ---------------- */
  {
    const p = newPage(PW, PH, C.paper);
    p.drawRectangle({ x: 0, y: 0, width: 10, height: PH, color: hex(C.accent) });
    T(p, "EASYWURLD", 96, 84, { font: F.headSemi, size: 26, color: C.ink });
    T(p, "Lagos", 96, 124, { font: F.body, size: 14, color: C.muted });

    T(p, "A modern website,", 96, 300, { font: F.headSemi, size: 62, lh: 74 });
    T(p, "built by the system.", 96, 374, { font: F.headSemi, size: 62, lh: 74 });

    T(p, "Design review — desktop and mobile. Nothing here is live yet.", 96, 500,
      { font: F.body, size: 19, color: C.muted, maxW: 620 });

    line(p, 96, 560, 700, 560);
    T(p, "BUILT FROM", 96, 588, { font: F.bodySemi, size: 11.5, color: C.faint });
    const route = ["Core A method", "01 Strategy", "06 Copywriting", "03 Landing structure",
      "02 Web design", "13 Search", "12 Design", "10 Copyright gate", "11 Production gate"];
    let ry = 616;
    route.forEach((r, i) => {
      T(p, r, 96, ry, { font: F.body, size: 14, color: C.ink });
      if (i < route.length - 1) {
        const rx = 96 + F.body.widthOfTextAtSize(r, 14) + 14;
        T(p, "→", rx, ry, { font: F.body, size: 14, color: C.faint });
      }
      ry += 26;
    });
    T(p, "No course was skipped. Every section below can be traced to one of them.", 96, ry + 10,
      { font: F.body, size: 13.5, color: C.muted, maxW: 560 });

    /* right: type + palette specimen */
    const cx = 800, cw = 544;
    rr(p, cx, 200, cw, 560, 10, { fill: C.white, stroke: C.line });
    T(p, "TYPOGRAPHY", cx + 40, 240, { font: F.bodySemi, size: 11.5, color: C.faint });
    T(p, "Lora", cx + 40, 268, { font: F.headSemi, size: 46 });
    T(p, "Headlines. Serif, editorial, calm.", cx + 40, 322, { font: F.body, size: 14, color: C.muted });
    T(p, "Inter", cx + 40, 366, { font: F.bodySemi, size: 40 });
    T(p, "Body. Neutral, legible on a phone.", cx + 40, 416, { font: F.body, size: 14, color: C.muted });
    T(p, "Lora headings + Inter body — pending your confirmation (ruling 4).", cx + 40, 448,
      { font: F.body, size: 12, color: C.faint, maxW: cw - 80 });

    line(p, cx + 40, 486, cx + cw - 40, 486);
    T(p, "PALETTE", cx + 40, 510, { font: F.bodySemi, size: 11.5, color: C.faint });
    const sw = [["Paper", C.paper], ["Ink", C.ink], ["Muted", C.muted],
      ["Accent", C.accent], ["Wash", C.accentT], ["Rule", C.line]];
    sw.forEach(([name, col], i) => {
      const bx = cx + 40 + (i % 3) * 164, by = 538 + Math.floor(i / 3) * 96;
      rr(p, bx, by, 140, 60, 6, { fill: col, stroke: col === C.paper || col === C.line ? C.line : col });
      T(p, name, bx, by + 66, { font: F.body, size: 12, color: C.muted });
    });
    T(p, "The accent is used for action only. Nothing decorative.", cx + 40, 726,
      { font: F.body, size: 12, color: C.faint, maxW: cw - 80 });

    T(p, "Design review · 26 December 2026 · version EW-SITE-1226-A", 96, PH - 56,
      { font: F.body, size: 12.5, color: C.faint });
  }

  /* ---------------- DESKTOP SCREENS ---------------- */
  /* Each page = one viewport state (1440 × 860) of a continuous page. */
  const VW = 1360, VH = 860, MX = 40, MY = 40;
  const desktop = (label, draw) => {
    const p = newPage(PW, PH, C.deck);
    // browser chrome
    rr(p, MX, MY, VW, VH, 10, { fill: C.white, stroke: "#DBD6CB" });
    p.drawRectangle({ x: MX, y: p.h - MY - 44, width: VW, height: 44, color: hex(C.chrome) });
    ["#E3B4A6", "#E6D3A3", "#B9CDBA"].forEach((c, i) =>
      p.drawCircle({ x: MX + 26 + i * 20, y: p.h - MY - 22, size: 5.5, color: hex(c) }));
    rr(p, MX + 120, MY + 12, 420, 22, 11, { fill: C.white, stroke: "#DFDACF" });
    T(p, "easywurld.com", MX + 138, MY + 16, { font: F.body, size: 11.5, color: C.faint });
    const lw = F.body.widthOfTextAtSize(label, 11.5);
    T(p, label, MX + VW - 24 - lw, MY + 16, { font: F.body, size: 11.5, color: C.faint });
    // content surface
    const ax = MX + 96, aw = VW - 192;   // 1168 content width
    return { p, ax, aw, top: MY + 44 };
  };

  /* nav, shared */
  function nav(p, ax, aw, top) {
    const y = top + 26;
    T(p, "Easywurld", ax, y - 22, { font: F.headSemi, size: 22 });
    const links = ["Services", "How it works", "Pricing", "About"];
    let lx = ax + 300;
    links.forEach((l) => {
      T(p, l, lx, y - 16, { font: F.body, size: 13.5, color: C.muted });
      lx += F.body.widthOfTextAtSize(l, 13.5) + 34;
    });
    button(p, "WhatsApp us", ax + aw - 132, y - 34, { h: 42, size: 13.5, padX: 20 });
    line(p, ax, y + 24, ax + aw, y + 24);
    return y + 24;
  }

  /* --- screen 1: hero --- */
  {
    const { p, ax, aw, top } = desktop("1 / 5 — Hero");
    const y0 = nav(p, ax, aw, top);
    let y = y0 + 78;
    y = eyebrow(p, "Websites for Lagos businesses", ax, y) + 32;
    y = T(p, "Your website should be finished.", ax, y, { font: F.headSemi, size: 54, lh: 64, maxW: 1160 });
    y = T(p, "And you should still be able to reach", ax, y, { font: F.headSemi, size: 54, lh: 64, color: C.muted, maxW: 1160 });
    y = T(p, "the person who built it.", ax, y, { font: F.headSemi, size: 54, lh: 64, maxW: 1160 });
    y += 20;
    y = T(p, "We write the words first, then the design, then the build. Every week you get a written update — before you have to ask.",
      ax, y, { font: F.body, size: 19, color: C.muted, maxW: 700, lh: 30 });
    y += 30;
    button(p, "Message us on WhatsApp", ax, y);
    T(p, "You will get a written reply with a price range and a date. Not a sales call.",
      ax + 250, y + 18, { font: F.body, size: 13, color: C.faint });

    /* promise strip anchored to the bottom of the viewport */
    const sy = MY + VH - 132;
    T(p, "Four things you can check before you pay", ax, sy - 34,
      { font: F.bodySemi, size: 11.5, color: C.faint });
    line(p, ax, sy, ax + aw, sy, C.line);
    const cw = aw / 4;
    [["A written scope", "Included, excluded, and what happens if either of us is late."],
      ["A weekly update", "What was done, what is next, what we need. Unasked."],
      ["Your own logins", "Domain, hosting and accounts in your name."],
      ["A price range first", "In the first reply, not after a sales call."]].forEach((c, i) => {
      const x = ax + i * cw;
      T(p, c[0], x, sy + 26, { font: F.headSemi, size: 19, maxW: cw - 40 });
      T(p, c[1], x, sy + 58, { font: F.body, size: 13.5, color: C.muted, maxW: cw - 44, lh: 21 });
      if (i > 0) line(p, x - 20, sy + 20, x - 20, sy + 108, C.line);
    });
  }

  /* --- screen 2: who this is for --- */
  {
    const { p, ax, aw, top } = desktop("2 / 5 — Who this is for");
    const y0 = nav(p, ax, aw, top);
    let y = y0 + 84;
    y = eyebrow(p, "Fit", ax, y) + 30;
    y = T(p, "We are probably right for you. Or we are not.", ax, y,
      { font: F.headSemi, size: 46, lh: 56, maxW: 1120 });
    y += 22;
    y = T(p, "Saying this at the start saves us both a meeting. If you are in the second column, we will tell you and point you somewhere better.",
      ax, y, { font: F.body, size: 17, color: C.muted, maxW: 760, lh: 27 });

    const colW = (aw - 60) / 2, cy = 442;
    /* left */
    rr(p, ax, cy, colW, 284, 10, { fill: C.white, stroke: C.line });
    T(p, "RIGHT FOR YOU IF", ax + 32, cy + 30, { font: F.bodySemi, size: 11, color: C.accent });
    let ly = cy + 62;
    ["You are a Lagos business with a real service and real customers.",
      "Your current site is old, slow on a phone, or was never finished.",
      "You can answer one WhatsApp message within a working day.",
      "You want the words and the build handled together, by one person you can reach."].forEach((t) => {
      p.drawCircle({ x: ax + 36, y: p.h - ly - 6, size: 2.4, color: hex(C.accent) });
      ly = T(p, t, ax + 54, ly, { font: F.body, size: 15, maxW: colW - 90, lh: 23 }) + 12;
    });

    /* right */
    const rx = ax + colW + 60;
    rr(p, rx, cy, colW, 284, 10, { fill: C.paper, stroke: C.line });
    T(p, "PROBABLY NOT IF", rx + 32, cy + 30, { font: F.bodySemi, size: 11, color: C.muted });
    let ry2 = cy + 62;
    ["You need it live in a week. We will not skip the writing.",
      "You want a template filled in for the lowest price. That is a different business, and it is honest work — it is just not this.",
      "You are not yet sure what you sell, or to whom. Start with Course 01 thinking, not a website."].forEach((t) => {
      p.drawCircle({ x: rx + 36, y: p.h - ry2 - 6, size: 2.4, color: hex(C.faint) });
      ry2 = T(p, t, rx + 54, ry2, { font: F.body, size: 15, color: C.muted, maxW: colW - 90, lh: 23 }) + 12;
    });

    line(p, ax, 758, ax + aw, 758, C.line);
    T(p, "Every no in this column is a real one. We would rather lose the job than take it and fail it.",
      ax, 780, { font: F.body, size: 14, color: C.muted, maxW: 900 });
  }

  /* --- screen 3: services --- */
  {
    const { p, ax, aw, top } = desktop("3 / 5 — Services");
    const y0 = nav(p, ax, aw, top);
    let y = y0 + 76;
    y = eyebrow(p, "Services", ax, y) + 26;
    y = T(p, "What we do.", ax, y, { font: F.headSemi, size: 46, lh: 54 });
    T(p, "Every service pulls the courses it needs. Nothing is sold as pixels alone.", ax + 620, y0 + 126,
      { font: F.body, size: 15, color: C.muted, maxW: 480, lh: 24 });
    const cardW = (aw - 24) / 2, ch = 186;
    const svc = [
      ["Websites & landing pages", "Copy, design and build as one job. Splitting them is how sites end up beautiful and empty."],
      ["Copywriting", "Pages, offers and emails that say one thing clearly. Written before the design, not after."],
      ["Social & content", "A presence with a destination. Not a posting schedule pretending to be a strategy."],
      ["Systems that catch enquiries", "Saved replies, follow-ups with an end, and a log — so the enquiry you paid for does not go quiet."],
    ];
    svc.forEach((s, i) => {
      const x = ax + (i % 2) * (cardW + 24), yy = 300 + Math.floor(i / 2) * (ch + 24);
      rr(p, x, yy, cardW, ch, 10, { fill: C.white, stroke: C.line });
      T(p, s[0], x + 30, yy + 32, { font: F.headSemi, size: 24, maxW: cardW - 60 });
      T(p, s[1], x + 30, yy + 74, { font: F.body, size: 15, color: C.muted, maxW: cardW - 60, lh: 24 });
      T(p, "→", x + cardW - 44, yy + 30, { font: F.body, size: 18, color: C.accent });
      T(p, "Inside: strategy → words → structure → build → check", x + 30, yy + 148,
        { font: F.body, size: 11.5, color: C.faint, maxW: cardW - 60 });
    });
    line(p, ax, 720, ax + aw, 720, C.line);
    T(p, "Not sure which one you need? Send one message. We will tell you what we would do — including when the answer is 'none of these yet'.",
      ax, 742, { font: F.body, size: 14, color: C.muted, maxW: 1000 });
  }

  /* --- screen 4: how it works --- */
  {
    const { p, ax, aw, top } = desktop("4 / 5 — How it works");
    const y0 = nav(p, ax, aw, top);
    let y = y0 + 84;
    y = eyebrow(p, "How it works", ax, y) + 28;
    y = T(p, "Four steps. You always know where you are.", ax, y, { font: F.headSemi, size: 46, lh: 56, maxW: 1000 });
    y += 24;
    const steps = [
      ["01", "Message us", "Tell us what the business does and what the site must do. Two sentences is enough to start."],
      ["02", "We agree the scope", "One page, in writing, before any money moves. Included, excluded, and what happens if either of us is late."],
      ["03", "We build, you get updates", "A written update every week — what was done, what is next, what we need. You should never have to ask."],
      ["04", "Launch and handover", "Files, logins and a short page on what to do if something breaks."],
    ];
    steps.forEach((s, i) => {
      const yy = y + i * 132;
      line(p, ax, yy, ax + aw, yy, C.line);
      T(p, s[0], ax, yy + 26, { font: F.bodySemi, size: 13, color: C.accent });
      T(p, s[1], ax + 80, yy + 22, { font: F.headSemi, size: 26, maxW: 380, lh: 32 });
      T(p, s[2], ax + 500, yy + 34, { font: F.body, size: 15, color: C.muted, maxW: 660, lh: 24 });
    });
    line(p, ax, y + 4 * 132, ax + aw, y + 4 * 132, C.line);
  }

  /* --- screen 5: refusal, pricing, about --- */
  {
    const { p, ax, aw, top } = desktop("5 / 5 — Proof, pricing, about");
    const y0 = nav(p, ax, aw, top);
    let y = y0 + 70;
    y = eyebrow(p, "Proof", ax, y) + 24;
    y = T(p, "We are not going to show you", ax, y, { font: F.headSemi, size: 40, lh: 50, maxW: 1000 });
    y = T(p, "a wall of five-star quotes.", ax, y, { font: F.headSemi, size: 40, lh: 50, maxW: 1000 });
    y += 18;
    y = T(p, "We are new. Inventing proof is not a thing we do. Here is what we offer instead — all of it checkable before you pay.",
      ax, y, { font: F.body, size: 17, color: C.muted, maxW: 620, lh: 27 });

    /* pricing panel */
    const px = ax + aw - 420;
    rr(p, px, y0 + 88, 420, 250, 10, { fill: C.accent });
    T(p, "WHAT IT COSTS", px + 34, y0 + 120, { font: F.bodySemi, size: 11, color: "#B9CFC6" });
    T(p, "A range in the first reply.", px + 34, y0 + 148, { font: F.headSemi, size: 25, color: C.white, maxW: 350, lh: 32 });
    T(p, "Price depends on scope. Send one message and you get a range and a date. Deposit before work starts; the balance follows the written scope.",
      px + 34, y0 + 226, { font: F.body, size: 14, color: "#D6E3DD", maxW: 350, lh: 23 });
    T(p, "Price range shown. Exact price by direct contact.", px + 34, y0 + 400,
      { font: F.body, size: 11.5, color: C.faint });

    /* about */
    let ay = 470;
    line(p, ax, ay, ax + aw - 460, ay, C.line);
    T(p, "ABOUT", ax, ay + 26, { font: F.bodySemi, size: 11, color: C.faint });
    T(p, "Easywurld. A Lagos studio doing the words, the design and the build as one job.",
      ax, ay + 52, { font: F.headSemi, size: 24, maxW: 660, lh: 32 });
    T(p, "We are new, and we would rather say that than borrow someone else's results.",
      ax, ay + 118, { font: F.body, size: 15, color: C.muted, maxW: 640, lh: 24 });

    /* footer */
    const fy = 690;
    line(p, ax, fy, ax + aw, fy, C.line);
    T(p, "Easywurld", ax, fy + 26, { font: F.headSemi, size: 18 });
    T(p, "Websites · Landing pages · Copywriting · Social · Systems", ax + 200, fy + 30,
      { font: F.body, size: 13, color: C.muted });
    button(p, "Message us on WhatsApp", ax + aw - 210, fy + 18, { h: 44, size: 13.5, padX: 20 });
    T(p, "© 2026 Easywurld · all enquiries answered in writing · Lagos, Nigeria", ax, fy + 72,
      { font: F.body, size: 11.5, color: C.faint });
  }

  /* ---------------- MOBILE ---------------- */
  const MH = 1010;
  const sticky = (ph, ox, oy) => {
    T(ph.page, "Easywurld", ox + ph.pad, oy + 16, { font: F.headSemi, size: 16 });
    T(ph.page, "≡", ox + ph.w - 40, oy + 10, { font: F.body, size: 20, color: C.muted });
    line(ph.page, ox + ph.pad, oy + 48, ox + ph.w - ph.pad, oy + 48, C.line);
  };

  const mobilePage = (label, screens) => {
    const p = newPage(PW, MH, C.deck);
    T(p, label, 60, 54, { font: F.bodySemi, size: 13, color: C.faint });
    T(p, "Mobile — 390 × 812. Type and spacing re-set for one column, not squeezed.",
     60, 76, { font: F.body, size: 15, color: C.muted });
    screens.forEach((s, i) => phone(p, 86 + i * 442, 132, s));
    return p;
  };

  const mq = {
    /* small mobile card used by every screen */
    card(p, x, y, w, h, fill = C.white) { rr(p, x, y, w, h, 10, { fill, stroke: fill === C.white ? C.line : fill }); },
  };

  /* m-screen 1: hero */
  mobilePage("1 / 3 — Hero", [
    (ph, ox, oy) => {
      const x = ox + ph.pad, w = ph.w - ph.pad * 2;
      let y = oy + 26;
      T(ph.page, "Easywurld", x, y, { font: F.headSemi, size: 19 });
      T(ph.page, "≡", ox + ph.w - 44, y - 4, { font: F.body, size: 22, color: C.muted });
      y += 52;
      y = eyebrow(ph.page, "Lagos businesses", x, y) + 18;
      y = T(ph.page, "Your website should be finished.", x, y, { font: F.headSemi, size: 30, lh: 37, maxW: w });
      y = T(ph.page, "And you should still be able to reach the person who built it.", x, y,
        { font: F.headSemi, size: 30, lh: 37, color: C.muted, maxW: w });
      y += 18;
      y = T(ph.page, "Words first, then design, then build. A written update every week.",
        x, y, { font: F.body, size: 15, color: C.muted, maxW: w, lh: 24 });
      y += 22;
      button(ph.page, "Message us on WhatsApp", x, y, { h: 48, size: 14.5, padX: 18 });
      y += 62;
      T(ph.page, "Written reply with a price range and a date. Not a sales call.", x, y,
        { font: F.body, size: 12, color: C.faint, maxW: 300, lh: 18 });
      y += 44;
      rr(ph.page, x, y, w, 168, 10, { fill: C.accentT });
      T(ph.page, "WHAT YOU GET", x + 20, y + 22, { font: F.bodySemi, size: 10.5, color: C.accent });
      let iy = y + 48;
      ["A written scope before you pay", "A weekly written update",
        "Your logins, in your name", "A price range in the first reply"].forEach((t) => {
        ph.page.drawCircle({ x: x + 24, y: ph.page.h - iy - 5, size: 2.2, color: hex(C.accent) });
        iy = T(ph.page, t, x + 40, iy, { font: F.body, size: 13, maxW: w - 60, lh: 20 }) + 6;
      });
    },
    /* m-screen 2: who this is for */
    (ph, ox, oy) => {
      const x = ox + ph.pad, w = ph.w - ph.pad * 2;
      sticky(ph, ox, oy);
      let y = oy + 74;
      y = eyebrow(ph.page, "Fit", x, y) + 14;
      y = T(ph.page, "We are probably right for you. Or we are not.", x, y,
        { font: F.headSemi, size: 26, lh: 33, maxW: w });
      y += 18;
      y = T(ph.page, "Saying this now saves us both a meeting.", x, y,
        { font: F.body, size: 14, color: C.muted, maxW: w, lh: 22 }) + 20;

      rr(ph.page, x, y, w, 210, 10, { fill: C.white, stroke: C.line });
      T(ph.page, "RIGHT FOR YOU IF", x + 20, y + 22, { font: F.bodySemi, size: 10.5, color: C.accent });
      let ly = y + 50;
      ["A Lagos business with real customers.",
        "A site that is old, slow, or was never finished.",
        "You can answer a WhatsApp message in a working day.",
        "You want words and build handled together."].forEach((t) => {
        ph.page.drawCircle({ x: x + 24, y: ph.page.h - ly - 5, size: 2.2, color: hex(C.accent) });
        ly = T(ph.page, t, x + 40, ly, { font: F.body, size: 12.5, maxW: w - 60, lh: 20 }) + 6;
      });
      y += 228;

      rr(ph.page, x, y, w, 214, 10, { fill: C.paper, stroke: C.line });
      T(ph.page, "PROBABLY NOT IF", x + 20, y + 22, { font: F.bodySemi, size: 10.5, color: C.muted });
      let ry = y + 50;
      ["You need it live in a week — we will not skip the writing.",
        "You want a template filled in for the lowest price.",
        "You are not yet sure what you sell, or to whom."].forEach((t) => {
        ph.page.drawCircle({ x: x + 24, y: ph.page.h - ry - 5, size: 2.2, color: hex(C.faint) });
        ry = T(ph.page, t, x + 40, ry, { font: F.body, size: 12.5, color: C.muted, maxW: w - 60, lh: 20 }) + 8;
      });
    },
  ]);

  /* m-screen 3: services + steps */
  mobilePage("2 / 3 — Services and steps", [
    (ph, ox, oy) => {
      const x = ox + ph.pad, w = ph.w - ph.pad * 2;
      sticky(ph, ox, oy);
      let y = oy + 74;
      y = eyebrow(ph.page, "Services", x, y) + 14;
      y = T(ph.page, "What we do.", x, y, { font: F.headSemi, size: 28, lh: 34 }) + 22;
      [["Websites & landing pages", "Copy, design and build as one job."],
        ["Copywriting", "Written before the design, not after."],
        ["Social & content", "A presence with a destination."],
        ["Systems that catch enquiries", "Replies, follow-ups and a log."]].forEach((s) => {
        mq.card(ph.page, x, y, w, 108);
        T(ph.page, s[0], x + 20, y + 24, { font: F.headSemi, size: 18, maxW: w - 40 });
        T(ph.page, s[1], x + 20, y + 54, { font: F.body, size: 13, color: C.muted, maxW: w - 40, lh: 20 });
        T(ph.page, "→", x + w - 34, y + 22, { font: F.body, size: 15, color: C.accent });
        y += 120;
      });
    },
    (ph, ox, oy) => {
      const x = ox + ph.pad, w = ph.w - ph.pad * 2;
      sticky(ph, ox, oy);
      let y = oy + 74;
      y = eyebrow(ph.page, "How it works", x, y) + 14;
      y = T(ph.page, "Four steps. You always know where you are.", x, y,
        { font: F.headSemi, size: 26, lh: 33, maxW: w });
      y += 26;
      [["01", "Message us", "Two sentences is enough to start."],
        ["02", "We agree the scope", "One page, in writing, before money moves."],
        ["03", "We build, you get updates", "Weekly, written, unasked."],
        ["04", "Launch and handover", "Files, logins, and what to do if it breaks."]].forEach((s) => {
        line(ph.page, x, y, x + w, y, C.line);
        y += 18;
        T(ph.page, s[0], x, y, { font: F.bodySemi, size: 11.5, color: C.accent });
        T(ph.page, s[1], x, y + 20, { font: F.headSemi, size: 19, maxW: w });
        y = T(ph.page, s[2], x, y + 48, { font: F.body, size: 13, color: C.muted, maxW: w, lh: 20 }) + 22;
      });
      line(ph.page, x, y, x + w, y, C.line);
    },
  ]);

  /* m-screen 4: refusal, price, about */
  mobilePage("3 / 3 — Proof, price, contact", [
    (ph, ox, oy) => {
      const x = ox + ph.pad, w = ph.w - ph.pad * 2;
      sticky(ph, ox, oy);
      let y = oy + 74;
      y = eyebrow(ph.page, "Proof", x, y) + 14;
      y = T(ph.page, "We are not going to show you a wall of five-star quotes.", x, y,
        { font: F.headSemi, size: 25, lh: 32, maxW: w });
      y += 18;
      y = T(ph.page, "We are new. Inventing proof is not a thing we do. Here is what we offer instead — all of it checkable before you pay.",
        x, y, { font: F.body, size: 14, color: C.muted, maxW: w, lh: 22 });
      y += 24;
      rr(ph.page, x, y, w, 206, 10, { fill: C.accent });
      T(ph.page, "WHAT IT COSTS", x + 22, y + 24, { font: F.bodySemi, size: 10.5, color: "#B9CFC6" });
      T(ph.page, "A range in the first reply.", x + 22, y + 48, { font: F.headSemi, size: 23, color: C.white, maxW: w - 44 });
      T(ph.page, "Price depends on scope. One message gets you a range and a date. Deposit before work starts; the balance follows the written scope.",
        x + 22, y + 92, { font: F.body, size: 13, color: "#D6E3DD", maxW: w - 44, lh: 21 });
      T(ph.page, "Price range shown. Exact price by direct contact.", x + 22, y + 178,
        { font: F.body, size: 10.5, color: "#B9CFC6" });
      y += 228;
      T(ph.page, "ABOUT", x, y, { font: F.bodySemi, size: 10.5, color: C.faint });
      y = T(ph.page, "Easywurld. A Lagos studio doing the words, the design and the build as one job.",
        x, y + 24, { font: F.headSemi, size: 19, maxW: w, lh: 26 });
      y = T(ph.page, "We are new, and we would rather say that than borrow someone else's results.",
        x, y + 8, { font: F.body, size: 13, color: C.muted, maxW: w, lh: 20 });
      y += 18;
      button(ph.page, "Message us on WhatsApp", x, y, { h: 44, size: 13.5, padX: 16 });
    },
    /* m-screen 5: contact */
    (ph, ox, oy) => {
      const x = ox + ph.pad, w = ph.w - ph.pad * 2;
      sticky(ph, ox, oy);
      let y = oy + 74;
      y = eyebrow(ph.page, "Start", x, y) + 14;
      y = T(ph.page, "One message is enough to start.", x, y,
        { font: F.headSemi, size: 27, lh: 34, maxW: w });
      y += 16;
      y = T(ph.page, "Tell us what the business does and what the site must do. Two sentences is enough — a draft does the rest.",
        x, y, { font: F.body, size: 14, color: C.muted, maxW: w, lh: 22 }) + 24;

      [["We reply with a range, a date and one question.", "No call to learn a number."],
        ["Nothing is charged before the scope is agreed.", "One page, in writing."],
        ["If we are not right, we say so.", "And we point you somewhere better."]].forEach((t) => {
        line(ph.page, x, y, x + w, y, C.line);
        y += 16;
        y = T(ph.page, t[0], x, y, { font: F.body, size: 14, maxW: w, lh: 21 }) + 2;
        y = T(ph.page, t[1], x, y, { font: F.body, size: 12, color: C.faint, maxW: w, lh: 18 }) + 18;
      });
      line(ph.page, x, y, x + w, y, C.line);
      y += 22;
      button(ph.page, "Message us on WhatsApp", x, y, { h: 50, size: 14.5, padX: 18, w });
      y += 66;
      T(ph.page, "Replies during working hours, Monday to Friday. Lagos, Nigeria.",
        x, y, { font: F.body, size: 12, color: C.faint, maxW: w, lh: 18 });

      /* footer block */
      const fy = oy + 620;
      line(ph.page, x, fy, x + w, fy, C.line);
      T(ph.page, "Easywurld", x, fy + 22, { font: F.headSemi, size: 17 });
      T(ph.page, "Websites · Landing pages · Copywriting · Social · Systems", x, fy + 50,
        { font: F.body, size: 11.5, color: C.muted, maxW: w, lh: 17 });
      T(ph.page, "© 2026 Easywurld", x, fy + 92, { font: F.body, size: 11, color: C.faint });
    },
  ]);

  /* ---------------- NOTES / WHAT THE SYSTEM DID ---------------- */
  {
    const NH = 1040;
    const p = newPage(PW, NH, C.paper);
    T(p, "What the system did — and what is blocked", 96, 80, { font: F.headSemi, size: 34 });
    line(p, 96, 136, PW - 96, 136);

    const col = (x, title, items, w) => {
      T(p, title, x, 176, { font: F.bodySemi, size: 11.5, color: C.accent });
      let y = 204;
      items.forEach((it) => {
        p.drawCircle({ x: x + 3, y: p.h - y - 5, size: 2.2, color: hex(C.faint) });
        y = T(p, it, x + 18, y, { font: F.body, size: 14, color: C.ink, maxW: w, lh: 22 }) + 12;
      });
    };

    col(96, "DECIDED BY THE COURSES", [
      "Opened on the buyer's fear — abandonment after payment — not on aesthetics. That comes from Course 01's diagnosis and the pain research (PAIN-005, 015, 016).",
      "Copy before layout. Course 06 wrote the argument; Course 02 and 12 served it.",
      "No testimonials, no client counts, no results, no years of experience. Course 10 M5–M6 and Course 11 M4 forbid all four, and there is no proof yet.",
      "The absence of proof is turned into the reason to trust — four checkable promises instead of five stars.",
      "One action on every screen: one WhatsApp message. No forms, no carousels, no pop-ups (Course 03).",
      "No price figures on the page. Ruling 15: price range shown, exact price by direct contact.",
      "Ruling 3 respected: the word AI appears only in The Everyday AI Prompt Desk.",
    ], 580);

    col(760, "BLOCKED — NEEDS YOUR DECISION", [
      "1. Who is the second person to sign the publication gate? Without one, the 24-hour rule applies (Course 10 M12).",
      "2. Do we promise client-held domain, hosting and logins? Screen 1 and 2 depend on it.",
      "3. Do we promise a weekly written update? It is the strongest claim on the page.",
      "4. Do we promise a price range in the first reply?",
      "5. Ink: #111111 or #14170f? Both appear in the brand files.",
      "6. Which WhatsApp number — and is it answered in working hours?",
      "7. Lora and Inter are still pending your confirmation (ruling 4).",
    ], 580);

    /* traceability table */
    T(p, "TRACEABILITY — EVERY SCREEN TO THE COURSE THAT DECIDED IT", 96, 600,
      { font: F.bodySemi, size: 11.5, color: C.accent });
    const rows = [
      ["Screen 1 · Hero", "01 M4 diagnosis (the fear is abandonment) · 06 M9 headline · 06 M4 one message"],
      ["Screen 2 · Who this is for", "01 M4 diagnosis and refusal to fit everyone · 14 M5 qualifying honestly · 06 M7 saying the unwelcome thing clearly"],
      ["Screen 3 · Services", "Routing map §4 — each service names the courses it pulls, so nothing is sold as pixels alone"],
      ["Screen 4 · Steps", "04 M4 SOP discipline · 02 M13 build stages · 07 M7 the weekly rhythm"],
      ["Screen 5 · Refusal and price", "10 M5–M6 no borrowed proof · 11 M4 every claim traced or removed · ruling 15 no figures"],
    ];
    let ty = 632;
    rows.forEach((r) => {
      line(p, 96, ty, PW - 96, ty, C.line);
      T(p, r[0], 96, ty + 14, { font: F.bodySemi, size: 13.5, color: C.ink });
      T(p, r[1], 360, ty + 14, { font: F.body, size: 13.5, color: C.muted, maxW: 900 });
      ty += 46;
    });
    line(p, 96, ty, PW - 96, ty, C.line);

    T(p, "NOT INCLUDED, ON PURPOSE", 96, ty + 34, { font: F.bodySemi, size: 11.5, color: C.faint });
    T(p, "No stock photography, no illustrated people, no gradients, no drop shadows, no logo mark invented for you. With no photographs and no proof, the page has to hold itself up on typography, space and specificity — which is also why it will still look deliberate in two years.",
      96, ty + 58, { font: F.body, size: 14.5, color: C.muted, maxW: 1180, lh: 24 });
    T(p, "This is a design, not the live site. Nothing in the repository was changed; this PDF is the review artefact.",
      96, NH - 48, { font: F.body, size: 12.5, color: C.faint });
  }

  const bytes = await pdf.save();
  const out = path.join(DIR, "..", "..", "docs", "brain", "07_CASE_STUDIES", "easywurld-site-redesign-review.pdf");
  fs.writeFileSync(out, bytes);
  console.log("WROTE", out, (bytes.length / 1024).toFixed(0) + " KB", "pages:", pdf.getPageCount());
})();
