# Tools and Skills Index

**Version:** EW-TOOL-1226-A
**Date:** 26 December 2026
**Status:** DRAFT — seven repositories downloaded and verified, one never found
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
| 7 | "Marketing counsel" | **NOT FOUND.** Searched GitHub; also searched inside `alirezarezvani/claude-skills` (502 skills on disk). "Counsel" appears only as generic legal-counsel wording in procurement and contract skills. No product by that name. | — | — | — |
| 8 | — | `alirezarezvani/claude-skills` — **added on request, 26 December 2026.** ~31.7k, MIT, 45 MB. See §8. | `alirezarezvani/claude-skills` | MIT | ~31.7k |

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
5. **Licence notices stay.** MIT and ISC require the copyright notice; Apache-2.0 additionally requires the NOTICE file. All seven licence files are retained in `tools/vendor/*/LICENSE`.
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

- `.git` directories removed from all seven.
- `marketing-skill/media/` removed (107 MB of demonstration media). **No text lost.**
- `claude-skills/.git` removed (13 MB of history).

Kept in full: every README, licence, skill definition, command, reference and source file.

**To restore anything removed, or to update later:**
```
git clone --depth 1 https://github.com/microsoft/playwright-mcp.git
git clone --depth 1 https://github.com/21st-dev/magic-mcp.git
git clone --depth 1 https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git
git clone --depth 1 https://github.com/vercel-labs/web-interface-guidelines.git
git clone --depth 1 https://github.com/emilkowalski/skills.git
git clone --depth 1 https://github.com/marcosmodly/marketing-skill.git
git clone --depth 1 https://github.com/alirezarezvani/claude-skills.git
```

---

## 6. Honest limits

1. **None of these seven has been run yet.** They are downloaded and read. Claiming they work before a single page has been built through them would be the same error the Academy forbids elsewhere.
2. **Star counts are not quality.** The marketing plugin has 173 stars and the UI skill reports ~172.9k. Both may be excellent; neither number says so.
3. **One name in the request did not resolve.** "Marketing counsel" has no repository that matches, in GitHub search or inside the 502-skill library. If the owner has a link, it can be added in a minute.
4. **MCP servers need a client that speaks MCP.** Playwright MCP and Magic MCP are servers, not websites; they do nothing until an MCP-capable client is configured.
5. **Tool drift.** These repositories change weekly. Every version claim in this file is dated 26 December 2026 and will be wrong eventually.

---

## 9. Third pass — the video toolkit, Ponytail and Graphite

**Added 26 December 2026, at the owner's request, after the Dropbox video was read by another session.** Twelve repositories. **Text only** — three of them are 600 MB, 152 MB and 47 MB as full clones, so each was pulled with a sparse checkout of `*.md` and the licence. Nothing was executed.

| # | Name in the video | Repo | Licence | Stars | What it is |
|---|---|---|---|---|---|
| 9 | HyperFrames | `heygen-com/hyperframes` | Apache-2.0 | ~114.4k | HTML in, video out. "Built for agents" |
| 10 | FFmpeg Skill | `kajisho5/ffmpeg-skill` | MIT | ~18.8k | One command per edit, one encode, verifies the file it wrote |
| 11 | Whisper | `openai/whisper` | MIT | ~115.8k | Speech recognition; word-level timestamps |
| 12 | yt-dlp | `yt-dlp/yt-dlp` | Unlicense | ~218.6k | Downloader. **Own content only** |
| 13 | Claude Shorts | `AgriciDaniel/claude-shorts` | MIT | ~995 | Long-form to vertical clips |
| 14 | Ghost Editor | `kurbaitaev/ghost-editor` | MIT | ~1.6k | Raw talking-head phone footage to a 1080×1920 reel |
| 15 | Motion Skills | `iart-ai/motion-skills` | MIT | ~3.8k | 56 motion-graphics skills for coding agents |
| 16 | Awesome Claude Video Skills | `zhuyansen/awesome-claude-video-skills` | NOASSERTION | ~4.3k | A curated index. Reference only |
| 17 | Three.js Skills | **UNRESOLVED** | — | — | No credible match. Best candidates are 0–36 stars |
| 18 | MotionClone | `blixvip/MotionClone` | MIT | ~779 | Rebuild a reference video as an editable project |
| 19 | **Ponytail** | `DietrichGebert/ponytail` | MIT | **~220.1k** | "Makes your agent think like the laziest senior dev" — anti-over-engineering |
| 20 | **Graphite skill** | `JPDesignTech/graphite-skill` | Apache-2.0 | ~0 | Graphite stacked-PR workflows. **Exact name match, unproven quality — 20 KB** |

**Marketing team, resolved as far as it can be:** `dgtldept/claude-marketing` — MIT, ~278 stars, **57 skills for marketing teams** plus agents and n8n workflows. The "56–57" count in the earlier report matches this repo. (`thatrebeccarae/claude-marketing` now redirects; the name on the packaging has moved.)

**"Marketing counsel" / an Alex Hormozi council: still nothing, and a recommendation against it.** There is no open-source council of named creators, and a "brain" built from someone's public content is an unlicensed imitation of a person's voice. Use their published frameworks, with attribution and a licence check — which is what Course 10 M9 already requires. **This is recorded as a refusal, not a gap.**

**Ponytail is the one that matters most, and it is not a video tool.** Its whole premise is subtraction: the laziest senior dev is the one who does not build the thing that was not asked for. That is the same instinct as §3's guardrails and page 8 of the v2 deck. 220k stars is not proof it works, but the premise is sound.

**HyperFrames vs MotionClone:** both turn a reference into video, in opposite directions. HyperFrames writes HTML and renders it. MotionClone takes a video and rebuilds it as an editable project. The second is the one to be careful with — rebuilding someone else's clip is a copyright question before it is a design question.

**Licence flags to keep in view:** yt-dlp is Unlicense (no restriction, but the *content* it fetches is not); the awesome list is NOASSERTION (unclear licence — read before reusing); Graphite skill is 20 KB from an account with no stars — treat as a code sample, not a product.

**Site v2 deck:** `07_CASE_STUDIES/easywurld-site-v2-the-ledger.pdf` — eight pages, produced from this layer's design rules. On Drive for inspection **before** any site code or commit reaches GitHub.

---

## 10. Verified from the second list — and four corrections to it

Checked against the GitHub API on 26 December 2026. **Nothing here was downloaded.** The workspace is at **102 MB of a ~128 MB budget**, so "download all" is no longer free — see §11.

| Claimed | Reality | Licence | Stars |
|---|---|---|---|
| "Impeccable (Emil Kowalski's skills)" | **Two different things, collapsed into one row.** Impeccable is `pbakaus/impeccable` — Paul Bakaus, not Emil. Emil's repo (`emilkowalski/skills`) is separate and is already row 5 | Apache-2.0 | ~131.3k |
| marketingskills (Corey Haines) | `coreyhaines31/marketingskills` — confirmed | MIT | ~68.7k |
| Taste Skill | `senlindesign/taste-skill` — **no licence file.** Unusable commercially until that changes | **none** | ~617 |
| seo-geo-claude-skills (aaron-he-zhu) | **Not found.** Nearest: `AgriciDaniel/claude-seo` (~37k) and `zubair-trabzada/geo-seo-claude` (~12.5k) | MIT both | ~37k / ~12.5k |
| claude-marketing (thatrebeccarae) | Redirects. Live copy is `dgtldept/claude-marketing` — already row 37 | MIT | ~278 |
| Figma connection | `GLips/Figma-Context-MCP` — the Figma MCP server | MIT | ~16.5k |
| Playwright | The library is `microsoft/playwright`; the MCP server is already row 1. **Neither runs in this environment** — no browser, missing system libraries | Apache-2.0 | — |
| Composio, "1,500 apps" | `ComposioHQ/composio` — its own README says **2,500+ toolkits** | MIT | ~31.8k |
| alirezarezvani marketing-skills | Already inside row 24's 502 skills | MIT | — |

**The pattern worth naming:** five of the twenty-five rows had a name, a count or an attribution that did not survive a two-minute check. A catalogue built from screens and search snippets is a hypothesis, not an inventory — which is why a status column reading "unverified" twenty-five times is worse than useless. It looks like work.


---

## 7. Next action

The first real test of this layer is **TEST-003**: rebuild one Easywurld page using Web Interface Guidelines as the checklist and Playwright MCP as the verifier, then compare it against TEST-001's design PDF. Until that runs, this index is a shelf, not a workshop.

**One item is still open on the owner's side:** the Dropbox video `17caeca578f618744e1ddc644cfb31a9.mp4` (5.7 MB, 26 Dec 23:00:54) has been **confirmed but not read**. The skill it names is unknown, so nothing from it has been added. A one-line note of the name closes it.

**And the video.** EW-VID-1226-A is a script with no shots. With `video-beat-board` available, the next step is not a camera — it is a beat board: eight beats, timed, showing what each one needs. That can be produced here as a document. **What still cannot be produced here: the recorded video itself.** No camera, no footage, no video renderer, and no way to read a finished video file's contents (no player, no transcription, and the sandbox cannot pull bytes from Dropbox).

---

## 8. Second pass — `alirezarezvani/claude-skills`

**Added 26 December 2026 at the owner's request. MIT, © 2025 Alireza Rezvani. ~31.7k stars. 45 MB after pruning.**

**Scale, stated carefully:** the README claims **435 skills, 137 agents and 7 personas across 12 agents**; counting `SKILL.md` files on disk gives **502**. Those two numbers disagree, so both are recorded and neither is treated as fact. What is measurable is the file count.

**Why this one is different from the other six — it audits itself.** The repo ships `VERIFIED.md`, generated from a test harness that checks whether a skill actually *loads* when a person asks for help in plain words, then checks that it stays quiet on a related-but-different prompt. Headline result: **152 of 389 tested skills loaded on every positive prompt and stayed silent on the unrelated one.** The rest did not pass.

That is the most useful thing in the entire tooling set: a library that publishes its own failure rate. It is the same standard Easywurld applies to claims — measure, publish, do not round up. **The unverified majority (389 − 152 = 237) is exactly where a confident wrong answer hides.**

**Coverage:** engineering, product, marketing, compliance, finance, C-suite, business operations, project management, research ops, video.

**The video skills matter for EW-VID-1226-A.** `video/skills/` holds `video-beat-board`, `video-animatic`, `video-director` and `video-conform`. A beat board is how a 50-second script becomes shots; an animatic is how timing gets tested before anything is filmed. This is the missing step between the script that exists and the video that does not.

**A name collision, recorded so nobody merges them by accident:** this repo contains its own `marketing-skill/` folder (52 `SKILL.md` files: "6 expert marketing skills" plus a `video-content-strategist`). It is **not** `marcosmodly/marketing-skill` from row 6. Two unrelated marketing plugins share a folder name.

**Guardrails unchanged.** All seven rules in §3 apply, plus one:

8. **502 skills is an inventory, not a strategy.** A library this size will always have something that sounds relevant. The routing map decides what runs; the library only supplies it.
