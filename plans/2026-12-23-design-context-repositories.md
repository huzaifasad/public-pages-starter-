# Plan: design laws, agent context and separate repositories

| Item | Value |
|---|---|
| Mode | 1 (normal) |
| Goal | Any agent can load the full context from one file; every project gets its own design and repository |
| Pages affected | None in look; layout files gained a marker comment |
| Owner's decisions needed | Publish the starter to GitHub |

## Research

| Topic | Bundled docs, Context7 or web page opened | Checked on | Decision |
|---|---|---|---|
| Design laws | 29 sources listed in `DESIGN.md` | 2026-12-23 | Laws and house rules are labelled separately |
| Loading of `AGENTS.md` | Search of https://code.claude.com/docs/en/memory | 2026-12-23 | `CLAUDE.md` imports `AGENTS.md`, so older versions read it too |
| New repository from a template | Search of docs.github.com, and `gh repo create --help` | 2026-12-23 | Template, not fork: the new repository has no shared history |

## Rule coverage

One row per section of `SEO_AEO_GEO.md`. Write what will be done, or "Not affected:" and the reason. Never delete a row.

| Section | What this plan does about it |
|---|---|
| A. Google fundamentals | Truth and honest persuasion rules are repeated in the design laws |
| B. Keywords and on-page text | Not affected: keyword process stays as it is |
| C. Titles, descriptions, headings and dates | One h1 and ordered headings are design rule 8.7 |
| D. Canonicals, duplicates and URLs | Not affected: no address changed |
| E. Crawling, robots and indexing control | Not affected: robots.txt unchanged |
| F. Sitemaps, IndexNow and discovery | Not affected: sitemap unchanged |
| G. Redirects, status codes, moves and pagination | Not affected: no route changed |
| H. JavaScript and rendering (SSG, ISR or SSR, and why) | Design rules 8.1, 8.2 and 8.9: text in the first HTML, never hidden for an animation |
| I. Page experience and speed (Lighthouse) | Design rules 8.3 to 8.6 and 8.10: bold designs keep the same speed targets |
| J. Images and video | Design rule 8.1: words never only inside an image |
| K. International | Not affected: no language added |
| L. Programmatic pages | Not affected: no generated pages |
| M. Structured data | Not affected: structured data unchanged |
| N. AEO: answers and snippets | Design rule 5.8: pages ordered by the visitor's questions |
| O. GEO: AI search visibility | START_HERE.md gives every agent the same context |
| P. Next.js specifics | Not affected: no Next.js API changed |
| Q. Measurement | Not affected: no measurement changed |

## Design coverage

One row per section of `DESIGN.md`, answered in the same way.

| Section | What this plan does about it |
|---|---|
| 1. Original, never a template | House rules 1.1 to 1.9; layout files are marked and blocked in real projects |
| 2. Creative in the idea, familiar in the use | Resolves the conflict between originality and the finding that familiar sites are preferred |
| 3. How people see and decide | Fifteen sourced laws |
| 4. Usability heuristics (HCI) | Nielsen's ten heuristics applied to public pages |
| 5. Persuasion | Fogg and Cialdini, with allowed and forbidden uses |
| 6. Trust | Stanford and Nielsen Norman Group trust guidelines |
| 7. Accessible to everyone | WCAG 2.2 AA minimum and reduced motion |
| 8. Design serves search and AI answers | Equal weight with SEO, AEO and GEO; clashes go to the owner |
| 9. Method and proof | Steps from research to screenshots; Context7 for every library |

## Phases

| Phase | Work | Done when |
|---|---|---|
| 1 | Design laws and concept sheet | Sources opened and listed |
| 2 | START_HERE.md, CLAUDE.md, repository rules | The check confirms the reading list is complete |
| 3 | Checks for real projects | A trial project is blocked until it is done properly |

## Result

Fill in at the end, as described in section 8 of `AGENT_RULES.md`.
