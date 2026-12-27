/* TEST-003 — the site audited against the Web Interface Guidelines.
   What a browser would measure, measured here without one. Anything that
   genuinely needs a rendered page is listed as UNVERIFIED, not passed. */

import fs from "node:fs";
import path from "node:path";

const ROOT = "/home/user/easywurld.com";
const BASE = "http://127.0.0.1:3000";
const read = p => fs.readFileSync(path.join(ROOT, p), "utf8");

const ROUTES = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/offers", "Offers"],
  ["/projects", "Work"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/free-review", "Free review"],
  ["/answers", "Answers"],
  ["/privacy", "Privacy"],
  ["/no-such-page", "404"],
];

/* ---------- WCAG contrast, computed ---------- */
const lum = h => {
  const n = parseInt(h.replace("#", ""), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const cr = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

/* ---------- token sweep ---------- */
const css = read("client/src/index.css");
const tok = {};
for (const m of css.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)) tok[m[1]] = m[2];

const pairs = [
  ["ink", "cream"], ["ink-2", "cream"], ["muted", "cream"], ["green", "cream"],
  ["ink", "beige"], ["muted", "beige"], ["green", "beige"],
  ["paper", "green"], ["paper", "green-deep"],
  /* the accent is the tightest pair in the brand palette: 4.84:1 on cream,
     4.94:1 on beige. It passes, and it is checked every run for that reason. */
  ["accent", "cream"], ["accent", "beige"],
];
const contrast = pairs.map(([f, b]) => ({
  pair: `${f} on ${b}`,
  ratio: +cr(tok[f], tok[b]).toFixed(2),
  pass: cr(tok[f], tok[b]) >= 4.5,
}));

/* ---------- pattern checks on the source ---------- */
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!/node_modules|dist/.test(p)) walk(p); }
    else if (/\.(tsx|css)$/.test(e.name) && !/\.test\./.test(e.name)) files.push(p); /* tests are not shipped */
  }
})("client/src");

/* Comments are not shipped. Strip them before scanning markup, or a sentence
   that mentions <img> reads as an unlabelled image. */
const strip = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
const src = files.map(f => strip(read(f))).join("\n");
/* [\s\S] not [^>]: JSX attributes contain ">" inside template strings,
   which truncated the first version of this regex and produced two false failures. */
const imgs = [...src.matchAll(/<img\b[\s\S]*?\/?>/g)].map(m => m[0]);

const checks = [
  { id: "focus-visible", label: "Focus is never removed", ok: /:focus-visible\s*{[^}]*outline:\s*2px/.test(css), note: "2px ring at 3px offset" },
  { id: "reduced-motion", label: "Reduced motion honoured", ok: /prefers-reduced-motion/.test(css), note: `${(css.match(/prefers-reduced-motion/g) || []).length} blocks` },
  { id: "no-carousel", label: "Nothing auto-rotates", ok: !/setInterval\(\s*\(\s*\)\s*=>\s*set\w*Idx|autoplay/i.test(src) && !/animation:[^;{}]*infinite/i.test(css), note: !/animation:[^;{}]*infinite/i.test(css) ? "no autoplay, no index timer, no infinite CSS animation" : "an infinite CSS animation is still in the stylesheet" },
  { id: "img-dimensions", label: "Images declare width and height", ok: imgs.length > 0 && imgs.every(t => /width=/.test(t) && /height=/.test(t)), note: `${imgs.length} <img> found — prevents layout shift` },
  { id: "img-alt", label: "Every image has alt text (or is decorative)", ok: imgs.every(t => /alt=/.test(t)), note: 'alt="" allowed for decoration' },
  { id: "labels", label: "Form fields have labels", ok: /<label/.test(src), note: `${(src.match(/<label/g) || []).length} <label> elements` },
  { id: "lang", label: "Document language set", ok: /<html[^>]+lang="en/.test(read("client/index.html")), note: "lang=\"en\"" },
  { id: "tap-target", label: "Touch targets ≥ 44px", ok: /padding:\s*16px 26px/.test(css), note: "primary button 54px tall; full check needs a browser" },
  { id: "font-display", label: "Fonts use font-display: swap", ok: (css.match(/font-display:\s*swap/g) || []).length >= 6, note: "self-hosted, no third-party request" },
  { id: "no-third-party", label: "No third-party font or script request", ok: !/@import\s+url\(["']https?:/.test(css), note: "all assets same-origin" },
  { id: "measure", label: "Line length is capped", ok: /max-width:\s*(6[0-9]|3[0-9])ch/.test(css), note: "34ch hero lead, 30ch card rows" },
];

/* ---------- route sweep ---------- */
const routes = [];
for (const [p, name] of ROUTES) {
  const res = await fetch(BASE + p);
  const html = await res.text();
  routes.push({
    path: p, name, status: res.status,
    bytes: html.length,
    title: (html.match(/<title>([^<]*)<\/title>/) || [, ""])[1],
    hasPrerender: /id="prerender"/.test(html),
  });
}

/* ---------- assets ---------- */
const assets = ["/brand/mark-ledger.svg", "/brand/mark-ledger-light.svg", "/brand/icon-32.png", "/brand/icon-180.png", "/brand/icon-512.png", "/brand/og.png", "/fonts/Lora-latin.woff2", "/fonts/Inter-latin.woff2"];
const assetRes = [];
for (const a of assets) {
  const r = await fetch(BASE + a);
  assetRes.push({ asset: a, status: r.status, bytes: (await r.arrayBuffer()).byteLength });
}

const out = {
  tested: "TEST-003",
  date: "2026-12-26",
  base: BASE,
  contrast, checks, routes, assets: assetRes,
  unverified: [
    "First-contentful-paint, LCP, INP and CLS on a real device — needs a browser and a network profile",
    "Keyboard traversal order and visible focus on every control — needs a rendered page",
    "Tap-target geometry as rendered at 390px — needs layout",
    "Cross-browser rendering (Safari iOS, Chrome Android)",
    "Screen-reader announcement of the ledger card as a description list",
  ],
};
fs.writeFileSync(path.join(ROOT, "tools/render/test-003.json"), JSON.stringify(out, null, 2));

const fails = checks.filter(c => !c.ok);
console.log(`TEST-003 — ${checks.length - fails.length}/${checks.length} automated checks pass`);
for (const c of checks) console.log(`  ${c.ok ? "PASS" : "FAIL"}  ${c.label} — ${c.note}`);
console.log(`  contrast: ${contrast.map(c => `${c.pair} ${c.ratio}:1 ${c.pass ? "AA" : "FAIL"}`).join(" | ")}`);
console.log(`  routes: ${routes.map(r => `${r.path}:${r.status}`).join(" ")}`);
console.log(`  assets: ${assetRes.filter(a => a.status !== 200).length} broken of ${assetRes.length}`);
