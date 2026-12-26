# Tools and Skills Index

**Version:** EW-TOOL-1226-A
**Date:** 26 December 2026
**Status:** DRAFT — six repositories downloaded and verified, two never found
**What this folder is:** the tooling layer under the Academy. The courses decide *what* is right; these decide *how it gets built*.

---

## 1. What was asked for, and what actually exists

The owner named a set of tools, skills and plugins, all said to be on GitHub. Six were found and downloaded. Two could not be verified anywhere, and are recorded as **NOT FOUND** rather than guessed at.

| # | What the owner called it | What it actually is | Repo | Licence | Stars at check |
|---|---|---|---|---|---|
| 1 | Playwright MCP | **Playwright MCP** — browser automation MCP server, official Microsoft | `microsoft/playwright-mcp` | Apache-2.0 | ~41.5k |
| 2 | 21st.dev Magic MCP server | **Magic MCP** — the 21st.dev MCP server, "give your agent taste" | `21st-dev/magic-mcp` | ISC | ~7.3k |
| 3 | UI/UX Pro Max skill | **UI UX Pro Max** — design-intelligence skill across stacks | `nextlevelbuilder/ui-ux-pro-max-skill` | MIT | ~172.9k |
| 4 | Web design guidelines skill | **Web Interface Guidelines** — Vercel Labs' living list of interface decisions | `vercel-labs/web-interface-guidelines` | MIT | ~1.5k |
| 5 | Emil Kolawski design skill | **Skills for Designers and Engineers** — by **Emil Kowalski** (the spelling in the request was close: Kolawski / Kowalski) | `emilkowalski/skills` | MIT | ~68.4k |
| 6 | Marketing team Claude plugin | **Marketing Skills** — open-source marketing studio for Claude Code, 14 composable skills | `marcosmodly/marketing-skill` | MIT | ~173 |
| 7 | "Marketing counsel" | **NOT FOUND.** Searched; only unrelated personal sites and 0-star repositories. | — | — | — |
| 8 | — | A second candidate for a marketing plugin exists and was **not** downloaded: `alirezarezvani/claude-skills` (~31.7k, MIT, 410 skills). Large and general; ask before adding. | — | — | — |

**Per-repo star counts are as reported by the GitHub API on 26 December 2026 and change daily.** They are recorded to show scale, not quality. A high star count is not evidence that a tool works.

---

## 2. What each one actually does

### 1. Playwright MCP — `microsoft/playwright-mcp`
Browser automation through structured accessibility snapshots rather than pixels. The agent drives a real browser: navigate, click, type, read the page.
**Install:** `npx @playwright/mcp@latest`
**What it changes for Easywurld:** the production gate stops being a promise and becomes a check. Course 11 M7 requires every link opened and every number called; this is the tool that opens them. It is also how TEST-002 onward can screenshot a live page for comparison against the design PDF.

### 2. Magic MCP — `21st-dev/magic-mcp`
The 21st.dev server. Endpoint `https://21st.dev/api/mcp`. Generates and searches UI components in the editor.
**Install:** `npx -y @21st-dev/magic@latest` (per its README)
**What it changes:** speed on components. **What it must not change:** the design principles in Course 12. A component library is a vocabulary, not a style. Without the restraint rules (two typefaces, one accent, one spacing rhythm) a component library produces the exact "template with a client's name on it" that Course 02 M1 exists to prevent.

### 3. UI UX Pro Max — `nextlevelbuilder/ui-ux-pro-max-skill`
A design-intelligence skill covering multiple platforms and frameworks, with a CLI (`npx ui-ux-pro-max-cli`) and a large reference set.
**What it changes:** the distance between a thin brief and a professional-looking result — which is precisely Course 11 M10.
**What it must not change:** the decision of what the page is *for*. Layout intelligence cannot choose an audience.

### 4. Web Interface Guidelines — `vercel-labs/web-interface-guidelines`
A living, non-exhaustive list of interface decisions: interactions, keyboard, forms, motion, typography. Framework-agnostic, some React/Next.js specifics. Includes `command.md` and `install.sh`.
**What it changes:** the items that make a site feel professional and are invisible when right — focus states, keyboard behaviour, no layout shift, no motion that ignores reduced-motion settings.
**This is the closest thing in the set to a checklist, and checklists are what Course 11 runs on.**

### 5. Skills for Designers and Engineers — `emilkowalski/skills`
Emil Kowalski's own skills repo, MIT, installable with `npx skills@latest`. Skill set includes `ask-emil`, `learn-taste`, `apple-design`, `animate`, `animation-performance`, `fix-layout-shift`, `gestures`, `mobile-native`, `pick-ui-library`, `remove-animations`, `improve-animations`, and more.
**What it changes:** animation and interaction quality — the difference between "modern" and "animated". `learn-taste` and `remove-animations` are the two that matter most here, because restraint is the thing amateurs cannot do (Course 12).

### 6. Marketing Skills — `marcosmodly/marketing-skill`
An open-source marketing studio for Claude Code: competitor research, content, ads, positioning, with 14 composable skills plus commands and references.
**What it changes:** volume and structure on the research-and-draft side.
**What it must not change:** the source rules. Course 10 M11 and Course 11 M4 stand: a claim without a trace is deleted, and a generated competitor insight is not a finding until it is checked. This plugin drafts; it does not verify.

---

## 3. Guardrails — non-negotiable, and they override any tool

These tools are faster than the Academy's checks, not exempt from them.

1. **No tool may produce evidence.** No testimonial, review, result, client story, certificate or case study may be generated by any of these. Course 10 M5–M6, Course 11 M4.
2. **No tool decides the strategy.** Audience, offer, position and stop rule come from Course 01. A component library cannot choose who the page is for.
3. **Every tagline, claim or statistic that a tool writes is verified before publication** — Course 11 M7, seven checks, signed.
4. **The six-gate check still gates everything** — Course 10 M12. A generated page that passes a linter has passed nothing.
5. **Licence notices stay.** MIT and ISC require the copyright notice; Apache-2.0 additionally requires the NOTICE file. All five licence files are retained in `tools/vendor/*/LICENSE`.
6. **Nothing here is used to copy a competitor.** Course 10 M9: inspiration sets a standard, never a template.
7. **The word "AI" still appears only in The Everyday AI Prompt Desk** (ruling 3). These tools are internal; they do not license the word onto a public page.

---

## 4. How this maps onto the routing map

| Route | New tool in the loop | Where it plugs in |
|---|---|---|
| §4.1 Web design | Playwright MCP, UI UX Pro Max, Web Interface Guidelines, Emil skills, Magic MCP | Structure → build → verify. Playwright opens every link; the guidelines list becomes the pre-gate checklist |
| §4.2 Landing page | Playwright MCP, Web Interface Guidelines | Form and focus behaviour, plus a real click-through before sign-off |
| §4.3 Social / §4.12 Video | Emil skills (motion), Marketing Skills (drafting) | Motion restraint; draft volume only |
| §4.4 Copywriting | Marketing Skills | Draft volume and structure. Facts still traced |
| §4.9 Brand and identity | UI UX Pro Max, Emil skills | Type, spacing, motion vocabulary |
| §4.13 Sales | Marketing Skills (competitor research) | Research first, then verification |
| All services | Playwright MCP | Course 11 M7 verification and the publication gate |

**One rule that matters more than the tooling:** the routing map decides the order. A tool may speed a step; it may never move a step.

---

## 5. What was pruned, and how to restore it

Downloaded as shallow clones, then pruned to keep the repository light:

- `.git` directories removed from all six.
- `marketing-skill/media/` removed (107 MB of demonstration media). **No text lost.**

Kept in full: every README, licence, skill definition, command, reference and source file.

**To restore anything removed, or to update later:**
```
git clone --depth 1 https://github.com/microsoft/playwright-mcp.git
git clone --depth 1 https://github.com/21st-dev/magic-mcp.git
git clone --depth 1 https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git
git clone --depth 1 https://github.com/vercel-labs/web-interface-guidelines.git
git clone --depth 1 https://github.com/emilkowalski/skills.git
git clone --depth 1 https://github.com/marcosmodly/marketing-skill.git
```

---

## 6. Honest limits

1. **None of these six has been run yet.** They are downloaded and read. Claiming they work before a single page has been built through them would be the same error the Academy forbids elsewhere.
2. **Star counts are not quality.** The marketing plugin has 173 stars and the UI skill reports ~172.9k. Both may be excellent; neither number says so.
3. **Two names in the request did not resolve.** "Marketing counsel" has no repository that matches. If the owner has a link, it can be added in a minute.
4. **MCP servers need a client that speaks MCP.** Playwright MCP and Magic MCP are servers, not websites; they do nothing until an MCP-capable client is configured.
5. **Tool drift.** These repositories change weekly. Every version claim in this file is dated 26 December 2026 and will be wrong eventually.

---

## 7. Next action

The first real test of this layer is **TEST-003**: rebuild one Easywurld page using Web Interface Guidelines as the checklist and Playwright MCP as the verifier, then compare it against TEST-001's design PDF. Until that runs, this index is a shelf, not a workshop.
