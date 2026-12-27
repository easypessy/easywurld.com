/**
 * The three devices that make the site stick: the docket, the honest line and
 * the footer strip — plus the one-glyph naira font.
 *
 * The naira checks exist because that failure was silent: Inter, Lora and
 * JetBrains Mono (Latin subsets) have no U+20A6, so every price printed as
 * "5,000" with a hole in front of it and nothing anywhere said so. A missing
 * glyph is not an error in any browser or PDF tool; it is just gone. So the
 * files and the unicode-range declaration are asserted here.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Docket from "@/components/site/Docket";
import HonestLine from "@/components/site/HonestLine";

const root = path.resolve(__dirname, "../../..");

const docket = renderToString(
  <Docket
    no="02"
    line="Seven services, written the same way."
    held="All seven."
    next="One message."
    terms="No hourly rate."
  />
);

describe("the docket", () => {
  it("carries its number, so the site reads as a series", () => {
    /* React marks the interpolation boundary with a comment node in SSR */
    expect(docket).toContain('class="docket-no"');
    expect(docket.replace(/<!-- -->/g, "")).toContain("No. 02");
  });

  it("restates the page in three parts: line, held, next", () => {
    expect(docket).toContain("Seven services, written the same way.");
    expect(docket).toContain("On this page");
    expect(docket).toContain("Next");
    expect(docket).toContain("No hourly rate.");
  });

  it("hides the barcode from screen readers", () => {
    expect(docket).toContain('class="docket-code" aria-hidden="true"');
  });

  it("is an aside with an accessible name, not a floating decoration", () => {
    expect(docket).toContain('aria-label="Docket"');
  });
});

describe("the honest line", () => {
  it("is one sentence in the same element every time", () => {
    const html = renderToString(<HonestLine>If you do not need us yet, we will say so.</HonestLine>);
    expect(html).toBe(
      '<p class="honest-line">If you do not need us yet, we will say so.</p>'
    );
  });
});

describe("the naira sign", () => {
  const css = readFileSync(path.join(root, "src/index.css"), "utf8");

  it("has a fallback font that declares U+20A6 only", () => {
    expect(css).toContain('font-family: "Easywurld Naira"');
    expect(css).toMatch(/unicode-range:\s*U\+20A6/);
  });

  it("sits in all three family stacks, straight after the real face", () => {
    expect(css).toMatch(/--fh: "Lora", "Easywurld Naira"/);
    expect(css).toMatch(/--fb: "Inter", "Easywurld Naira"/);
    expect(css).toMatch(/--fm: "JetBrains Mono", "Easywurld Naira"/);
  });

  it("ships the two subset files the CSS points at", () => {
    ["DejaVuNaira-regular.woff2", "DejaVuNaira-bold.woff2"].forEach(f => {
      const p = path.join(root, "public/fonts", f);
      expect(existsSync(p), `${f} is missing`).toBe(true);
      /* a woff2 that is empty is a woff2 that quietly falls back again */
      expect(readFileSync(p).byteLength).toBeGreaterThan(1000);
    });
  });

  it("keeps the licence notice beside the files", () => {
    const notice = readFileSync(path.join(root, "public/fonts/DejaVu-copyright.txt"), "utf8");
    expect(notice).toContain("Bitstream");
  });
});
