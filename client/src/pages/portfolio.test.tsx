/**
 * Every project in the portfolio has to open.
 *
 * The owner's instruction was exact: all 49 examples, all linked, and "each of
 * them should be able to open like the old one". So this walks the whole set
 * rather than sampling three: each slug is rendered as its own case-study route
 * and must come back with its own title, its own problem, and a link to its
 * live build. A project that exists in the grid but 404s on click is the exact
 * failure this is here to catch.
 */
import { renderToString } from "react-dom/server";
import { Router, Route, type RouterProps } from "wouter";
import { describe, expect, it } from "vitest";
import Layout from "@/components/site/Layout";
import { allProjects, CATEGORIES } from "@/data";
import CaseStudy from "./CaseStudy";
import Work from "./Work";

/* wouter's useSearch reads the global location, which node does not have */
const withLocation = (search: string) => {
  (globalThis as unknown as { location: unknown }).location = {
    search,
    pathname: "/projects",
    href: `https://easywurld.com/projects${search}`,
  };
};

const renderAt = (path: string, node: React.ReactNode) => {
  const hook: RouterProps["hook"] = () => [path, () => {}];
  return renderToString(
    <Router hook={hook}>
      <Layout>{node}</Layout>
    </Router>
  );
};

const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

describe("the portfolio", () => {
  it("holds 49 projects, seven in each of the seven categories", () => {
    expect(allProjects).toHaveLength(49);
    CATEGORIES.forEach(c => {
      expect(
        allProjects.filter(p => p.category === c),
        `${c} is short`
      ).toHaveLength(7);
    });
  });

  it("links every card to its own case study", () => {
    withLocation("");
    const html = renderAt("/projects", <Work />);
    allProjects.forEach(p => {
      expect(html, `${p.slug} is not linked`).toContain(
        `href="/projects/${p.slug}"`
      );
    });
  });

  it("opens all 49 case studies, each with its own title and a way through to the build", () => {
    allProjects.forEach(p => {
      const html = renderAt(`/projects/${p.slug}`, <CaseStudy />);
      const text = plain(html);

      expect(text, `${p.slug} did not open`).toContain(p.title);
      expect(text, `${p.slug} lost its problem statement`).toContain(p.challenge.slice(0, 40));
      expect(html, `${p.slug} has no live link`).toContain(`href="${p.liveUrl}"`);

      /* the honest line sits on every case study */
      expect(html, `${p.slug} has no honest line`).toContain('class="honest-line"');
    });
  });

  it("answers a slug that does not exist with the not-found page, not a blank one", () => {
    const html = renderAt("/projects/not-a-real-project", <CaseStudy />);
    expect(plain(html).toLowerCase()).toContain("page");
    expect(html).not.toContain('class="honest-line"');
  });
});
