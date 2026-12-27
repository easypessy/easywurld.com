/* Easywurld — Site v2, "The Ledger" direction.
   Standalone vector renderer. Same helper vocabulary as render.js, new composition.
   Route: Core A -> 01 -> 06 -> 03 -> 02 -> 12 (design) -> 13 (build) -> 10 -> 11 (gate). */

const fs = require("fs");
const path = require("path");
const { PDFDocument, rgb } = require("pdf-lib");
const fontkit = require("@pdf-lib/fontkit");

const DIR = __dirname;
const read = (p) => fs.readFileSync(path.join(DIR, p));

/* ---------- palette ---------- */
const C = {
  paper:  "#FBFAF7",
  ink:    "#14170F",
  muted:  "#66625A",
  faint:  "#9A958B",
  line:   "#E3DFD6",
  accent: "#1F4A3F",
  wash:   "#EDF1EE",
  deck:   "#EFEBE4",
  white:  "#FFFFFF",
  reject: "#8A3B2A",
  chrome: "#F4F2ED",
};

const hex = (h) => {
  const n = parseInt(h.replace("#", ""), 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

/* WCAG 2.1 relative luminance + contrast — computed, never guessed */
const lum = (h) => {
  const n = parseInt(h.replace("#", ""), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
};
const contrast = (a, b) => {
  const l1 = lum(a), l2 = lum(b);
  return ((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2);
};

/* ---------- text ---------- */
let F = {};

function wrap(text, font, size, maxW) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const test = cur ? cur + " " + w : w;
    if (font.widthOfTextAtSize(test, size) > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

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

function button(page, label, x, yTop, o = {}) {
  const size = o.size || 15;
  const padX = o.padX || 26;
  const h = o.h || 54;
  const w = o.w || F.body.widthOfTextAtSize(label, size) + padX * 2;
  rr(page, x, yTop, w, h, 4, { fill: o.fill || C.accent });
  const tw = F.body.widthOfTextAtSize(label, size);
  page.drawText(label, {
    x: x + (w - tw) / 2, y: page.h - yTop - h / 2 - size * 0.36,
    size, font: F.bodySemi, color: hex(o.text || C.white),
  });
  return w;
}

function eyebrow(page, str, x, yTop, color = C.accent) {
  T(page, str.toUpperCase(), x, yTop, { font: F.bodySemi, size: 11, color, lh: 13 });
  return yTop + 15;
}

/* nested page: child coordinate space inside a rectangle on the parent */
function panel(page, x, yTop, w, h, bg = C.white) {
  rr(page, x, yTop, w, h, 6, { fill: bg });
}

function phone(page, x, yTop, draw) {
  const w = 390, h = 812;
  rr(page, x - 10, yTop - 10, w + 20, h + 20, 46, { fill: "#121311" });
  rr(page, x, yTop, w, h, 36, { fill: C.paper });
  rr(page, x + w / 2 - 52, yTop + h - 20, 104, 5, 3, { fill: "#D5D0C6" });
  draw({ w, h, x, y: yTop + 24, page, pad: 24 });
}

/* =================== document =================== */
(async () => {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  F.body = await pdf.embedFont(read("fonts/Inter-Regular.ttf"), { subset: true });
  F.bodySemi = await pdf.embedFont(read("fonts/Inter-SemiBold.ttf"), { subset: true });
  F.head = await pdf.embedFont(read("fonts/Lora-Regular.ttf"), { subset: true });
  F.headSemi = await pdf.embedFont(read("fonts/Lora-SemiBold.ttf"), { subset: true });

  pdf.setTitle("Easywurld — Site v2, The Ledger direction");
  pdf.setAuthor("Easywurld");
  pdf.setSubject("Design direction for inspection. Site code unchanged.");

  const PW = 1440, PH = 940;
  const M = 96;                 // page margin
  const newPage = (w = PW, h = PH, bg = C.paper) => {
    const p = pdf.addPage([w, h]);
    p.h = h;
    p.drawRectangle({ x: 0, y: 0, width: w, height: h, color: hex(bg) });
    return p;
  };
  const footer = (p, n, label) => {
    rule(p, M, PH - 52, PW - M * 2);
    T(p, label, M, PH - 42, { size: 11.5, color: C.faint });
    const s = String(n);
    T(p, s, PW - M - F.body.widthOfTextAtSize(s, 11.5), PH - 42, { size: 11.5, color: C.faint });
  };

  /* ============================ 1 · COVER ============================ */
  {
    const p = newPage();
    p.drawRectangle({ x: 0, y: 0, width: 12, height: PH, color: hex(C.accent) });
    T(p, "EASYWURLD", M, 96, { font: F.headSemi, size: 24 });
    T(p, "Lagos, Nigeria", M, 132, { size: 13.5, color: C.muted });

    eyebrow(p, "Site direction · revision two · 26 December 2026", M, 232, C.muted);
    T(p, "The Ledger.", M, 262, { font: F.headSemi, size: 108, lh: 116 });
    T(p, "A website that reads like a well-kept record:", M, 392, { font: F.head, size: 34, lh: 46, color: C.ink, maxW: 900 });
    T(p, "hairline rules, one ink, numbers sat up straight, and nothing on the page that is not information.", M, 440, { size: 18, lh: 29, color: C.muted, maxW: 820 });

    /* palette strip, with computed contrast */
    const sw = [
      ["paper", C.paper], ["ink", C.ink], ["muted", C.muted],
      ["line", C.line], ["accent", C.accent], ["wash", C.wash],
    ];
    let sx = M;
    sw.forEach(([name, hx]) => {
      rr(p, sx, 604, 118, 118, 3, { fill: hx, stroke: C.line });
      T(p, name, sx, 736, { size: 11.5, color: C.muted });
      T(p, hx, sx, 754, { size: 10, color: C.faint });
      sx += 134;
    });

    rule(p, M, 826, PW - M * 2);
    T(p, "Presented for inspection. The site itself is untouched — no page, no section and no line of the live build has changed.", M, 842, { size: 14, color: C.muted, maxW: 1120 });
    T(p, "1", PW - M - 8, 842, { size: 14, color: C.faint });
  }

  /* ====================== 2 · WHAT CHANGED, AND WHY ====================== */
  {
    const p = newPage();
    eyebrow(p, "01 · The change", M, 92);
    T(p, "Eight decisions, not a restyle.", M, 118, { font: F.headSemi, size: 52, lh: 62 });
    T(p, "Each line says what the first direction did, what this one does instead, and what it is standing on.", M, 188, { size: 17, color: C.muted, maxW: 1040 });

    const rows = [
      ["Hero", "Centred, full-width, 54 pt, promise strip beneath", "Asymmetric: 62% type, 38% ledger card. No strip", "Course 12 M4 · Web Interface Guidelines"],
      ["Structure", "Sections stacked with no running head", "Numbered sections, hairline rules, running head", "Course 02 M1 · Course 12 M7"],
      ["Ink", "Two blacks in play (#111111 / #14170F)", "One ink, #14170F, adopted from the brand file", "Owner decision, open since v1"],
      ["Accent", "One green, plus a warm tint used ad hoc", "One green. The terracotta is rejected and shown as rejected", "Course 12 M6 · learn-taste"],
      ["Numbers", "Prices and figures set in body text", "Figures set on the baseline grid, aligned right, tabular", "Course 12 M9"],
      ["Motion", "Described as “subtle” with no spec", "Three moves only, 180 ms, ease-out, reduced-motion honoured", "Emil skills · remove-animations"],
      ["States", "Hover and focus not specified", "Focus 2 px offset ring, hover thickens the rule, no colour flash", "Web Interface Guidelines · Interactions"],
      ["Mobile", "Desktop layout, narrowed", "Thumb-zone action, 44 px minimum targets, sticky quote bar", "Web Interface Guidelines · Touch"],
    ];

    let y = 250;
    rows.forEach(([k, before, after, src], i) => {
      rule(p, M, y, PW - M * 2);
      T(p, String(i + 1).padStart(2, "0"), M, y + 14, { font: F.bodySemi, size: 12, color: C.accent });
      T(p, k, M + 46, y + 12, { font: F.bodySemi, size: 16 });
      T(p, before, M + 230, y + 13, { size: 13.5, color: C.faint, maxW: 400, lh: 19 });
      T(p, after, M + 660, y + 13, { size: 13.5, color: C.ink, maxW: 430, lh: 19 });
      T(p, src, M + 1110, y + 13, { size: 10.5, color: C.muted, maxW: 150, lh: 14 });
      y += 78;
    });
    rule(p, M, y, PW - M * 2);
    T(p, "Everything above is a look decision. None of it changes what the site says, what it costs, or who it is for.", M, y + 22, { size: 15, color: C.muted, maxW: 1100 });
    footer(p, 2, "Easywurld · Site v2 · The Ledger");
  }

  /* ========================== 3 · THE SYSTEM ========================== */
  {
    const p = newPage(PW, PH, C.deck);
    /* left column — type */
    panel(p, M, 76, 640, 800, C.paper);
    eyebrow(p, "02 · Type", M + 40, 112);
    T(p, "Lora carries the voice.", M + 40, 138, { font: F.headSemi, size: 30, maxW: 560 });
    T(p, "Aa", M + 40, 186, { font: F.headSemi, size: 96, color: C.accent });
    T(p, "Lora Bold · display only · 76 / 40 / 28", M + 40, 306, { size: 12.5, color: C.muted });
    T(p, "Inter carries the work.", M + 40, 348, { font: F.bodySemi, size: 22, maxW: 560 });
    T(p, "Aa", M + 40, 386, { font: F.bodySemi, size: 76, color: C.ink });
    T(p, "Inter Regular & SemiBold · 20 / 16 / 13 / 11", M + 40, 482, { size: 12.5, color: C.muted });

    rule(p, M + 40, 528, 560);
    const scale = [["76 / 1.06", "Display"], ["40 / 1.15", "Section"], ["20 / 1.5", "Lede"], ["16 / 1.6", "Body"], ["13 / 1.45", "Meta"]];
    let sy = 548;
    scale.forEach(([s, use]) => {
      T(p, s, M + 40, sy, { size: 13, color: C.ink });
      T(p, use, M + 240, sy, { size: 13, color: C.muted });
      sy += 32;
    });
    rule(p, M + 40, sy + 8, 560);
    T(p, "Two typefaces. No third. Weight is used to separate, never colour alone.", M + 40, sy + 26, { size: 14, color: C.muted, maxW: 560 });
    T(p, "Pending owner confirmation (ruling 4): Lora + Inter is still a proposal, not a ruling.", M + 40, sy + 82, { size: 13, color: C.faint, maxW: 560, lh: 19 });
    rule(p, M + 40, sy + 140, 560);
    T(p, "Body specimen, 16 / 1.6, measure 66 characters:", M + 40, sy + 156, { size: 11, color: C.faint });
    T(p, "A finished site is not a pile of sections. It is one argument, told in order, where every line has a job and the next step is obvious without a banner asking for it.", M + 40, sy + 180, { size: 16, color: C.ink, maxW: 520, lh: 26 });

    /* right column — colour with computed contrast */
    panel(p, M + 680, 76, 568, 380, C.paper);
    eyebrow(p, "03 · Colour, with measured contrast", M + 720, 112);
    const swatches = [
      ["ink on paper", C.ink, C.paper],
      ["muted on paper", C.muted, C.paper],
      ["accent on paper", C.accent, C.paper],
      ["white on accent", C.white, C.accent],
    ];
    let cy = 152;
    swatches.forEach(([name, fg, bg]) => {
      rr(p, M + 720, cy, 64, 44, 3, { fill: bg, stroke: C.line });
      T(p, "Aa", M + 738, cy + 12, { font: F.bodySemi, size: 18, color: fg });
      T(p, name, M + 800, cy + 8, { size: 13.5, color: C.ink });
      T(p, contrast(fg, bg) + ":1", M + 1112, cy + 8, { size: 13.5, color: C.accent });
      cy += 62;
    });
    rule(p, M + 720, cy + 4, 488);
    T(p, "Computed from the hex values above at build time. AA needs 4.5:1 for body, 3:1 for large type.", M + 720, cy + 20, { size: 12, color: C.muted, maxW: 488, lh: 17 });

    /* rejected colour */
    panel(p, M + 680, 480, 568, 190, C.paper);
    eyebrow(p, "04 · Rejected, on the record", M + 720, 512, C.reject);
    rr(p, M + 720, 540, 64, 44, 3, { fill: C.reject });
    T(p, "#8A3B2A", M + 800, 550, { size: 13, color: C.ink });
    T(p, "Warm terracotta, for Lagos. It was the obvious move and it was rejected: a second accent makes a page look designed by committee, and it would have carried the one place a reader should look — the action.", M + 720, 604, { size: 13, color: C.muted, maxW: 488, lh: 20 });

    /* spacing rhythm */
    panel(p, M + 680, 692, 568, 184, C.paper);
    eyebrow(p, "05 · Rhythm", M + 720, 724);
    T(p, "8 px base. Section steps of 96. Nothing sits off the grid — not a label, not a rule, not a card edge.", M + 720, 752, { size: 14, color: C.muted, maxW: 480, lh: 21 });
    rule(p, M + 720, 830, 480);
    T(p, "Gutter 24 · page margin 96 (desktop) · 24 (mobile) · measure capped at 66 characters", M + 720, 842, { size: 11.5, color: C.faint, maxW: 480, lh: 16 });
    footer(p, 3, "Easywurld · Site v2 · The Ledger");
  }

  /* ========================= 4 · DESKTOP HERO ========================= */
  {
    const p = newPage(PW, PH, C.deck);
    /* browser chrome */
    rr(p, 60, 60, PW - 120, PH - 150, 10, { fill: C.paper });
    rr(p, 60, 60, PW - 120, 34, 10, { fill: C.chrome });
    [C.line, C.line, C.line].forEach((c, i) => {
      p.drawCircle({ x: 84 + i * 18, y: PH - 60 - 17, size: 4.5, color: hex(c) });
    });
    rr(p, 150, 68, 420, 20, 4, { fill: C.white, stroke: C.line });
    T(p, "easywurld.com", 162, 70, { size: 11, color: C.faint });

    /* nav */
    T(p, "EASYWURLD", 108, 118, { font: F.headSemi, size: 17 });
    ["Work", "Services", "Price", "Contact"].forEach((t, i) => {
      T(p, t, 812 + i * 100, 120, { size: 13.5, color: C.muted });
    });
    button(p, "Message us", 1214, 108, { h: 42, size: 13.5, padX: 20 });
    rule(p, 108, 168, PW - 120 - 96);

    /* hero left */
    eyebrow(p, "Web design · Lagos · Since 2024", 108, 214);
    T(p, "Your website", 108, 244, { font: F.headSemi, size: 76, lh: 84, maxW: 720 });
    T(p, "should be finished.", 108, 328, { font: F.headSemi, size: 76, lh: 84, maxW: 720 });
    T(p, "And you should still be able to reach the person who built it.", 108, 432, { font: F.head, size: 30, lh: 42, color: C.muted, maxW: 660 });
    button(p, "Message on WhatsApp", 108, 552);
    T(p, "One message is enough to start.", 108, 622, { size: 13.5, color: C.faint });

    /* hero right — ledger card */
    panel(p, 850, 200, 470, 420, C.wash);
    rule(p, 850, 200, 470, C.accent, 3);
    eyebrow(p, "The record", 884, 232, C.accent);
    const rows = [
      ["Price", "Range shown.\nExact figure by direct contact."],
      ["Start", "One message.\nA written reply, not a call."],
      ["Builder", "The person who answers\nis the person who builds it."],
    ];
    let ry = 276;
    rows.forEach(([k, v], i) => {
      T(p, k, 884, ry, { font: F.bodySemi, size: 12, color: C.accent });
      T(p, v, 986, ry - 2, { size: 14, color: C.ink, maxW: 300, lh: 21 });
      ry += 108;
      if (i < 2) rule(p, 884, ry - 26, 402, "#D9E0DB");
    });

    /* footnote inside the browser */
    rule(p, 108, 726, PW - 120 - 96);
    const idx = ["1 Hero", "2 Services", "3 Price", "4 Contact"];
    idx.forEach((t, i) => {
      T(p, t, 108 + i * 150, 744, { size: 11.5, color: i === 0 ? C.accent : C.faint });
    });
    T(p, "No hourly rate. No retainer you cannot leave.", 762, 744, { size: 11.5, color: C.faint });
    footer(p, 4, "Easywurld · Site v2 · desktop 1440 × 860");
  }

  /* ==================== 5 · DESKTOP SERVICES + PRICE ==================== */
  {
    const p = newPage(PW, PH, C.deck);
    rr(p, 60, 60, PW - 120, PH - 150, 10, { fill: C.paper });
    rr(p, 60, 60, PW - 120, 34, 10, { fill: C.chrome });
    [C.line, C.line, C.line].forEach((c, i) => {
      p.drawCircle({ x: 84 + i * 18, y: PH - 60 - 17, size: 4.5, color: hex(c) });
    });
    rr(p, 150, 68, 420, 20, 4, { fill: C.white, stroke: C.line });
    T(p, "easywurld.com/services", 162, 70, { size: 11, color: C.faint });

    let y = 120;
    eyebrow(p, "01 · Services", 108, y);
    T(p, "Four things, done properly.", 108, y + 26, { font: F.headSemi, size: 40, maxW: 700 });
    rule(p, 108, y + 92, PW - 120 - 96);

    const cards = [
      ["Websites", "A finished site you own, with the logins in your name."],
      ["Landing pages", "One page, one offer, one action. Built to be read on a phone."],
      ["Copywriting", "The words, written with you, in the order a customer reads them."],
      ["Systems", "Saved replies, follow-up, records. The part that keeps working."],
    ];
    let cx = 108;
    cards.forEach(([t, d], i) => {
      const w = 292;
      rr(p, cx, y + 122, w, 216, 5, { fill: C.white, stroke: C.line });
      T(p, String(i + 1).padStart(2, "0"), cx + 24, y + 146, { font: F.bodySemi, size: 11.5, color: C.accent });
      T(p, t, cx + 24, y + 174, { font: F.headSemi, size: 23 });
      T(p, d, cx + 24, y + 218, { size: 13.5, color: C.muted, maxW: w - 48, lh: 20 });
      T(p, "Enquire", cx + 24, y + 300, { size: 12.5, color: C.accent });
      cx += 306;
    });

    /* price band */
    rule(p, 108, 520, PW - 120 - 96);
    eyebrow(p, "02 · Price", 108, 552);
    T(p, "Price range shown.", 108, 578, { font: F.headSemi, size: 40 });
    T(p, "Exact price by direct contact.", 108, 632, { font: F.head, size: 30, color: C.accent });
    T(p, "You see the range before you message, and you are told what moves it: pages, copy, and whether we build or hand over. The figure is fixed before work starts and does not move afterwards.", 108, 682, { size: 14.5, color: C.muted, maxW: 640, lh: 23 });
    T(p, "No figures are printed on this page. A price may not be stated from memory — the ranges live in the Offers Master and are set into the build from there.", 108, 762, { size: 12, color: C.faint, maxW: 640, lh: 18 });

    /* steps */
    panel(p, 880, 540, 452, 260, C.wash);
    eyebrow(p, "03 · How it runs", 916, 570);
    const steps = ["A message, and a written reply", "Scope and price agreed", "Weekly update until it is live", "Handover in your name"];
    steps.forEach((s, i) => {
      T(p, String(i + 1), 916, 606 + i * 44, { font: F.bodySemi, size: 12, color: C.accent });
      T(p, s, 946, 604 + i * 44, { size: 14, color: C.ink, maxW: 350 });
    });
    footer(p, 5, "Easywurld · Site v2 · desktop 1440 × 860");
  }

  /* ====================== 6 · DESKTOP CONTACT ====================== */
  {
    const p = newPage(PW, PH, C.deck);
    rr(p, 60, 60, PW - 120, PH - 150, 10, { fill: C.ink });

    eyebrow(p, "04 · Contact", 108, 130, "#8FB3A6");
    T(p, "One message", 108, 168, { font: F.headSemi, size: 76, lh: 84, color: C.white, maxW: 700 });
    T(p, "is enough to start.", 108, 252, { font: F.headSemi, size: 76, lh: 84, color: C.white, maxW: 700 });
    T(p, "Tell us what the site is for and who reads it. If we are not the right fit, the reply will say so — that is cheaper for both of us.", 108, 400, { size: 17, color: "#C9C6BC", maxW: 620, lh: 27 });

    button(p, "Message on WhatsApp", 108, 512, { h: 58, size: 16, fill: C.paper, text: C.ink });
    T(p, "Number confirmed here before launch — it is the only contact route on the page.", 108, 590, { size: 12.5, color: "#8A877E", maxW: 620 });

    /* the form */
    panel(p, 830, 130, 500, 700, C.paper);
    eyebrow(p, "Or write it out", 866, 168, C.accent);
    const fields = ["Name", "What the site is for", "Who reads it", "Your number or email"];
    let fy = 210;
    fields.forEach((f) => {
      T(p, f, 866, fy, { font: F.bodySemi, size: 11.5, color: C.muted });
      rr(p, 866, fy + 24, 428, 46, 4, { fill: C.white, stroke: C.line });
      fy += 96;
    });
    rr(p, 866, fy + 12, 428, 92, 4, { fill: C.white, stroke: C.line });
    T(p, "Anything else", 882, fy + 28, { size: 13, color: C.faint });
    button(p, "Send", 866, fy + 128, { h: 50, w: 428 });
    T(p, "Four fields. No account, no calendar, no call booking.", 866, fy + 188, { size: 12, color: C.faint, maxW: 420 });
    footer(p, 6, "Easywurld · Site v2 · desktop 1440 × 860");
  }

  /* ============================ 7 · MOBILE ============================ */
  {
    const PHM = 1080;
    const p = newPage(PW, PHM, C.deck);
    eyebrow(p, "05 · Mobile · 390 × 812", M, 78);
    T(p, "Same record, one column, thumb first.", M, 104, { font: F.headSemi, size: 32, maxW: 900 });

    phone(p, 240, 168, ({ x, y, page, pad, h }) => {
      T(page, "EASYWURLD", x + pad, y + 20, { font: F.headSemi, size: 14 });
      T(page, "Message", x + 390 - pad - 62, y + 22, { size: 12, color: C.accent });
      rule(page, x + pad, y + 52, 390 - pad * 2);
      eyebrow(page, "Web design · Lagos", x + pad, y + 74);
      T(page, "Your website should be finished.", x + pad, y + 98, { font: F.headSemi, size: 34, lh: 40, maxW: 330 });
      T(page, "And you should still be able to reach the person who built it.", x + pad, y + 226, { size: 15, color: C.muted, maxW: 330, lh: 23 });
      button(page, "Message on WhatsApp", x + pad, y + 316, { h: 52, w: 330, size: 14 });
      T(page, "One message is enough to start.", x + pad, y + 382, { size: 12, color: C.faint });
      panel(page, x + pad, y + 416, 330, 210, C.wash);
      rule(page, x + pad, y + 416, 330, C.accent, 3);
      eyebrow(page, "The record", x + pad + 20, y + 440);
      T(page, "Price\nRange shown. Exact figure by direct contact.", x + pad + 20, y + 470, { size: 12.5, maxW: 290, lh: 19 });
      T(page, "Start", x + pad + 20, y + 540, { font: F.bodySemi, size: 11, color: C.accent });
      T(page, "A written reply, not a call.", x + pad + 20, y + 558, { size: 12.5, maxW: 290 });
      /* sticky bar */
      rule(page, x, y + h - 92, 390);
      button(page, "Message on WhatsApp", x + pad, y + h - 78, { h: 52, w: 330, size: 14 });
    });

    /* annotations */
    const notes = [
      ["Thumb zone", "The primary action sits in the bottom bar, within reach of one hand. It does not scroll away."],
      ["44 px minimum", "Every tappable target, including the two nav words and the field labels."],
      ["One column", "The ledger card keeps its rule and its label. It loses its second column, never its meaning."],
      ["No hamburger", "Four destinations fit on one line. A menu would hide the only thing to do."],
    ];
    let ny = 200;
    notes.forEach(([t, d]) => {
      T(p, t, 720, ny, { font: F.bodySemi, size: 15 });
      rule(p, 720, ny + 26, 570);
      T(p, d, 720, ny + 40, { size: 13.5, color: C.muted, maxW: 570, lh: 21 });
      ny += 132;
    });
    rule(p, M, PHM - 52, PW - M * 2);
    T(p, "Easywurld · Site v2 · mobile", M, PHM - 42, { size: 11.5, color: C.faint });
    T(p, "7", PW - M - 8, PHM - 42, { size: 11.5, color: C.faint });
  }

  /* ================= 8 · MOTION, STATES, AND REFUSALS ================= */
  {
    const p = newPage();
    eyebrow(p, "06 · Behaviour", M, 92);
    T(p, "Motion, states, and what we refuse.", M, 118, { font: F.headSemi, size: 46, maxW: 1100 });

    /* motion */
    rule(p, M, 206, PW - M * 2);
    T(p, "Allowed motion", M, 220, { font: F.bodySemi, size: 15 });
    const mv = [
      ["Reveal", "180 ms, ease-out, 8 px rise, once"],
      ["State", "120 ms, background or border only"],
      ["Page change", "None. The page loads as it is"],
    ];
    let my = 256;
    mv.forEach(([k, v]) => {
      T(p, k, M, my, { size: 13.5, color: C.accent });
      T(p, v, M + 200, my, { size: 13.5, color: C.ink });
      my += 32;
    });
    T(p, "Reduced motion: all three drop to zero. Nothing depends on animation to be read or to work.", M, 356, { size: 13, color: C.muted, maxW: 560, lh: 20 });

    /* states */
    T(p, "States, drawn", M + 640, 220, { font: F.bodySemi, size: 15 });
    rr(p, M + 640, 252, 190, 56, 4, { fill: C.accent });
    T(p, "Rest", M + 640, 332, { size: 11.5, color: C.faint });
    rr(p, M + 856, 252, 190, 56, 4, { fill: "#183B32" });
    T(p, "Hover: 6% darker, no movement", M + 856, 332, { size: 11.5, color: C.faint });
    rr(p, M + 1072, 252, 190, 56, 4, { fill: C.accent, stroke: C.paper, strokeW: 2 });
    rr(p, M + 1066, 246, 202, 68, 6, { stroke: C.accent, strokeW: 2 });
    T(p, "Focus: 2 px ring, 3 px offset", M + 1072, 332, { size: 11.5, color: C.faint });

    /* refusal list */
    rule(p, M, 400, PW - M * 2);
    T(p, "What this direction refuses", M, 416, { font: F.bodySemi, size: 15 });
    const no = [
      "No stock person, no handshake, no laptop on a desk.",
      "No carousel. Nothing on the page rotates on its own.",
      "No parallax, no scroll-jacking, no cursor effects.",
      "No second accent colour, and no gradient pretending to be one.",
      "No emblem, badge or number that is not traceable to a source.",
    ];
    no.forEach((t, i) => T(p, t, M, 452 + i * 30, { size: 14, color: C.muted, maxW: 600 }));

    /* traceability + decisions */
    T(p, "Traceability", M + 640, 416, { font: F.bodySemi, size: 15 });
    const tr = [
      ["Hero copy", "TEST-001 deck · approved"],
      ["Price rule", "Ruling 15"],
      ["Numbered sections", "Course 02 M1 · Course 12 M7"],
      ["Contrast figures", "Computed at build, WCAG 2.1 AA"],
      ["States and motion", "Web Interface Guidelines · Emil skills"],
      ["Refusals", "Course 10 M9 · Course 12 M6"],
    ];
    let ty = 452;
    tr.forEach(([a, b]) => {
      T(p, a, M + 640, ty, { size: 12.5, color: C.ink });
      T(p, b, M + 850, ty, { size: 11.5, color: C.faint, maxW: 380 });
      ty += 27;
    });

    rule(p, M, 628, PW - M * 2);
    T(p, "Still blocked — not decided by this document", M, 644, { font: F.bodySemi, size: 15, color: C.reject });
    const blocked = [
      "WhatsApp number: the end card and the contact screen cannot ship without the number that answers.",
      "Lora + Inter: still a proposal (ruling 4). The whole system above rests on it.",
      "Ink #14170F: proposed as the single black. The brand file carries two.",
      "Second gate signer, client-held logins, weekly update wording — unchanged from the v1 review.",
    ];
    blocked.forEach((t, i) => T(p, t, M, 682 + i * 28, { size: 13, color: C.muted, maxW: 1180 }));

    rule(p, M, PH - 96, PW - M * 2);
    T(p, "Nothing on the site has been changed. This is a direction, not a deployment.", M, PH - 82, { size: 13, color: C.faint });
    T(p, "8", PW - M - 8, PH - 82, { size: 13, color: C.faint });
  }

  const bytes = await pdf.save();
  fs.writeFileSync(path.join(DIR, "../../docs/brain/07_CASE_STUDIES/easywurld-site-v2-the-ledger.pdf"), bytes);
  console.log("written", bytes.length, "bytes");
})().catch((e) => { console.error("ERR", e); process.exit(1); });
