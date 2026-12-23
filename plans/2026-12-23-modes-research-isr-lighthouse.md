# Plan: working modes, keyword research, ISR and Lighthouse

| Item | Value |
|---|---|
| Mode | 1 (normal) |
| Goal | No prompt, plan or phase can skip a rule area |
| Pages affected | None. Starter structure only |
| Owner's decisions needed | Publish the repository to GitHub |

## Research

| Topic | Bundled docs, Context7 or web page opened | Checked on | Decision |
|---|---|---|---|
| ISR | Bundled `incremental-static-regeneration-cache-components.md`, `cacheLife.md`, `revalidateTag.md`; Context7 `/vercel/next.js` | 2026-12-23 | `use cache` with `cacheLife("days")` and `cacheTag`; `revalidateTag(tag, "max")` |
| Lighthouse | Context7 `/googlechrome/lighthouse`; https://developer.chrome.com/docs/lighthouse/performance/performance-scoring | 2026-12-23 | Lighthouse 13.9.1, median of 3; target 100, performance fails below 90, the start of "good" |
| Keyword tools | Google Trends, Autocomplete and Keyword Planner help; Bing webmaster blog | 2026-12-23 | Rules B8 to B10 |

## Rule coverage

| Section | What this plan does about it |
|---|---|
| A. Google fundamentals | Truth rules stay mandatory in both modes |
| B. Keywords and on-page text | Research steps, B8 to B10, phrase check against `KEYWORDS.md` |
| C. Titles, descriptions, headings and dates | Writing rules; checks for description phrase and heading order |
| D. Canonicals, duplicates and URLs | Not affected: already created by `pageMetadata()` and checked |
| E. Crawling, robots and indexing control | Not affected: robots.txt stays open and checked |
| F. Sitemaps, IndexNow and discovery | Not affected: built from `lib/pages.ts` and checked |
| G. Redirects, status codes, moves and pagination | Not affected: 404 check stays |
| H. JavaScript and rendering (SSG, ISR or SSR, and why) | SSG by default, ISR scaffold, build output checked against the declared type |
| I. Page experience and speed (Lighthouse) | `npm run check:lighthouse`. Lighthouse is a development tool and adds nothing to pages |
| J. Images and video | Not affected: alt text check stays |
| K. International | Not built: no project needs it yet; listed as open in the README |
| L. Programmatic pages | Not built: address patterns from a CMS are listed as open in the README |
| M. Structured data | Not affected: created from the same data and checked for syntax |
| N. AEO: answers and snippets | First paragraph and question headings are in the writing rules and the plan template |
| O. GEO: AI search visibility | Monthly AI answer log; cited sources are part of the research steps |
| P. Next.js specifics | Content awaited outside `<Suspense>`; `cacheLife` of a day |
| Q. Measurement | Search Console and Bing grounding queries feed back into `KEYWORDS.md` |

## Design coverage

One row per section of `DESIGN.md`, answered in the same way.

| Section | What this plan does about it |
|---|---|
| 1. Original, never a template | Not affected: no visible page changed |
| 2. Creative in the idea, familiar in the use | Not affected: no visible page changed |
| 3. How people see and decide | Not affected: no visible page changed |
| 4. Usability heuristics (HCI) | Not affected: no visible page changed |
| 5. Persuasion | Not affected: no visible page changed |
| 6. Trust | Not affected: no visible page changed |
| 7. Accessible to everyone | Not affected: no visible page changed |
| 8. Design serves search and AI answers | Not affected: no visible page changed |
| 9. Method and proof | Not affected: no visible page changed |

## Phases

| Phase | Work | Done when |
|---|---|---|
| 1 | Modes, plan template, keyword process | Rules and check are in place |
| 2 | ISR scaffold and refresh address | A changed source appears after a refresh, with correct access control |
| 3 | Lighthouse and stricter checks | Deliberate mistakes are caught |
