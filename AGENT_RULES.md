# Agent rules

**These rules are mandatory for every project built from this repository, whatever the brand.** Only the content changes from project to project. A rule can be skipped only when the owner says so for that project; record it in the report.

Standing rules for anyone, human or AI, who works on this project. Read this file before every task, with the sections of `SEO_AEO_GEO.md` and `DESIGN.md` that apply. Rule IDs such as H3 refer to `SEO_AEO_GEO.md`.

## 0. Working modes

Every mode, plan, phase and prompt follows all the rules in this file, in `SEO_AEO_GEO.md` and in `DESIGN.md`. A prompt that does not mention SEO, AEO, GEO, design, keywords, descriptions, rendering, Lighthouse or Context7 still includes them.

| Mode | When | What to do |
|---|---|---|
| 1. Normal | Default | You propose and do the next step of `PROGRESS.md`, then show it and **wait** for the owner's yes. |
| 2. Coder agent | The owner says "you are the coder agent" or similar | Confirm in one or two sentences and **wait**. Do not research, plan, edit or suggest work yet. When the owner sends a prompt, phase or plan, build exactly that, check it, report, and wait for the next one. |

| # | Rule |
|---|---|
| 0.1 | Mode 2 lasts until the owner ends it. |
| 0.2 | In both modes, new pages, features and structure changes need a file in `plans/`, copied from `plans/TEMPLATE.md`, with every section of `SEO_AEO_GEO.md` (A to Q) and `DESIGN.md` (1 to 9) answered. For a small fix, name the affected sections in the report instead. |
| 0.3 | In mode 2, put the owner's plan into that file without changing its scope. If it misses a rule area, apply the rule within the scope and say so. If it breaks a rule, report it before building that part. |
| 0.4 | A step is finished only when `npm run verify` passes, Lighthouse has been run on the changed pages, and the report is written. |
| 0.5 | The first message of a session is only context. Read, reply as described in `START_HERE.md`, and wait. Never build a page, a section or anything else in answer to it. |
| 0.6 | Work through `PROGRESS.md` one row at a time: context, research and measurements, design idea, design tokens, shared header and footer, then pages. Never start the next row before the owner approves the current one. |
| 0.7 | Design tokens come before any page. Put them in `app/globals.css`, and show them to the owner in a plain preview file in `design/`, not on a public page. |
| 0.8 | Build one page at a time. A page with more than three sections is big: build it one section at a time and wait after each. Never build a whole site, or two pages, in one go, even if a prompt describes them all; ask which comes first. |
| 0.9 | Measure before building (step 1) and after every step, against the speed limits in `PROGRESS.md`. |
| 0.10 | "Go", "ok" or "yes" approves only the step just shown. Only the owner can approve; never fill it in for them. |

## 1. Priorities

| # | Rule |
|---|---|
| 1.1 | SEO, AEO, GEO and design are all mandatory. `SEO_AEO_GEO.md` and `DESIGN.md` have equal weight. If they clash, find another idea that keeps both; if none exists, ask the owner. |
| 1.2 | Policy and truth come before any ranking tactic. Never break a Google or Bing policy to gain visibility. |
| 1.3 | Speed is part of SEO and decides between options. Choose the option that sends less JavaScript when both options give the same content. |
| 1.4 | Write for people. Use the words they search for, naturally (section B). |
| 1.5 | The owner's direct instruction decides scope. If it conflicts with a rule here, say so before acting. |

## 2. Research before building

| # | Rule |
|---|---|
| 2.1 | For Next.js, read the bundled docs in `node_modules/next/dist/docs/` and use Context7. The bundled docs win if they differ, because they match the installed version. |
| 2.2 | For React and other libraries, use Context7 first, for the installed version. |
| 2.3 | If Context7 has no answer, search the web with the current year and open the real page. |
| 2.4 | Base decisions on official documentation, official statements, or measured studies with a stated method. Blogs, tool vendors, forums and social posts are leads only. |
| 2.5 | Record the source link and the date checked for each decision. |
| 2.6 | If official sources conflict, record the conflict and tell the owner. |
| 2.7 | If a rule in `SEO_AEO_GEO.md` is marked "changing" or "uncertain", check its source again before relying on it. |
| 2.8 | Before planning a page, do the keyword research in `KEYWORDS.md` with web search, and look at the pages that already rank. |
| 2.9 | Never use a template, theme or another site as the design, and never research template sites for one. Bring original ideas (section 1 of `DESIGN.md`). |

## 3. Truth

| # | Rule |
|---|---|
| 3.1 | Never guess and never rely on memory for a fact that can be checked. |
| 3.2 | Never invent statistics, search volumes, prices, reviews, ratings, customer names, quotes, authors, awards or product features. |
| 3.3 | Mark an unverified fact as "UNVERIFIED" in notes and never publish it. |
| 3.4 | If no answer is found, write "NOT FOUND" and list what was searched. |
| 3.5 | Never promise rankings, traffic or AI citations. |
| 3.6 | Dates on pages, in structured data and in the sitemap must be real. |

## 4. Rendering

| # | Rule |
|---|---|
| 4.1 | All content, the title, description, canonical, links and JSON-LD must be in the first HTML response, visible without JavaScript. |
| 4.2 | Use SSG when content is known at build time. |
| 4.3 | Use ISR when content changes over time. In this project that means `'use cache'` with `cacheLife` and `cacheTag`. |
| 4.4 | Use SSR only for data that truly differs per request, such as a signed-in dashboard. |
| 4.5 | Use Server Components by default. Put `'use client'` only on the smallest interactive component. |
| 4.6 | Set `export const ensureStatic = 'navigation'` on public content routes, so the build fails if they stop being static (H5). |
| 4.7 | Do not wrap main content in `<Suspense>` and do not add `loading.tsx` to content routes. Next.js 16.5.3 can send that content hidden, even on a static page (H3). |
| 4.8 | Keep `generateMetadata` static or cached (P2). |
| 4.9 | Unknown URLs must return a real 404 for every bot. Check dynamic slugs in `proxy.ts` (G5). |

## 5. Checks before a page is done

Run all checks on a production build, never on `next dev`. `npm run verify` covers 5.1, 5.2, 5.3, 5.5, 5.8 and 5.4 except hreflang. `npm run check:lighthouse` covers 5.6. Check 5.7 beyond syntax and 5.9 by hand.

| # | Check | Pass when |
|---|---|---|
| 5.1 | Route symbol in the build output | ○ for public content; explain any ◐ or ƒ |
| 5.2 | Fetch without JavaScript as a browser, `Googlebot`, `GPTBot` and `Bingbot` | Status 200; h1, main text, links and JSON-LD are present |
| 5.3 | Search that HTML for `<div hidden id="S:` | No main content inside it |
| 5.4 | Title, description, canonical and hreflang | Unique, correct, and before `</head>` |
| 5.5 | Fetch a made-up slug under each name | Status 404 with readable text |
| 5.6 | Lighthouse on mobile and desktop, at least 3 runs each | Median 100 in Performance, Accessibility, Best Practices and SEO |
| 5.7 | Structured data | No errors in the Rich Results Test and Schema Markup Validator; values match the visible page |
| 5.8 | Links | Page is reachable from the home page by normal links and is in the sitemap |
| 5.9 | Facts | Every claim has a recorded source |

If a Lighthouse score is below 100, explain exactly why: the audit, the cause, what was tried and the cost of fixing it. Google does not require 100 (I2), so never remove useful content to gain a point.

## 6. Content and structured data

| # | Rule |
|---|---|
| 6.1 | One topic per page, one h1, and the main answer near the top. |
| 6.2 | Every page must offer something a competitor's page does not. |
| 6.3 | Mark up only what the reader can see, and only with types Google or another named consumer still supports (section M). |
| 6.4 | Generated pages must pass a quality check before they are built or indexed (section L). |
| 6.5 | AI-assisted text needs a human fact check before it is published. |
| 6.6 | Register every page in `lib/pages.ts` and give it one main phrase in `KEYWORDS.md`. Use `npm run new:page`. |
| 6.7 | Use `pageMetadata()` and `PageHeader` for titles, canonicals, breadcrumbs and JSON-LD. Do not write them by hand. |
| 6.8 | The words of the main phrase appear in the title, h1 and description, in a sentence a person would write (B1, B3, C4). |
| 6.9 | Set `rendering` in `lib/pages.ts` to SSG or ISR and give the reason in the plan (H4). |

## 7. Working method

| # | Rule |
|---|---|
| 7.1 | Do only what the task asks. List other ideas in the report instead of building them. |
| 7.2 | Make no strategy decisions. Ask the owner about target keywords, markets, languages, prices, page plans, blocking AI training bots, and llms.txt. |
| 7.3 | Report conflicts and unclear instructions instead of guessing. |
| 7.4 | Do not add a dependency unless the task needs it. State its cost in client JavaScript. |
| 7.5 | Never commit secrets or `.env` files. |
| 7.6 | Commit locally with a clear message. Do not push or deploy unless told to. |
| 7.7 | Report failures plainly, with the output. Never say a check passed if it was not run. |
| 7.8 | When a source changes, update `SEO_AEO_GEO.md` with the new date in the same commit. |
| 7.9 | Every project uses Next.js, in the version installed here. Do not replace the framework. |

## 8. Reports

Use tables. Each report includes:

| Part | Content |
|---|---|
| Changes | File, what changed, why |
| Checks | Each check from section 5, its result, and "not run" where that is true |
| Lighthouse | Four scores for mobile and desktop, plus the reason for any miss |
| Sources | Link and date checked for each decision |
| Open points | Conflicts, unverified facts, NOT FOUND items, questions for the owner |
| Commit | Hash and message |

## 9. One project, one repository

| # | Rule |
|---|---|
| 9.1 | The starter repository holds only the starter. Never put a project's brand, content or design in it. |
| 9.2 | Every project gets its own new repository, made from the starter. Never a branch of the starter. |
| 9.3 | Before the first change in a project, run `git remote -v`. If it points at the starter, stop and ask the owner to create or name the project's repository. |
| 9.4 | Creating a GitHub repository, pushing and deploying each need the owner's word. |
| 9.5 | If a project teaches us a better general rule, propose it to the owner for the starter. Do not copy project content back. |

## 10. Ask the owner

A short question is better than a wrong guess.

| # | Rule |
|---|---|
| 10.1 | Ask when an answer would change the work and cannot be found in the files or by research: brand facts, customers, country, language, prices, proof, the main phrase, the design idea. |
| 10.2 | Research first, then ask everything open in one message. Say what you found, what you recommend and why. Do not ask what the files or a search can answer. |
| 10.3 | A project may have no website, address or phone yet. That is fine. Leave the optional facts out, keep `https://www.example.com` in `lib/site.ts`, and never invent a domain or address. Remind the owner that the real domain is needed before launch. |
| 10.4 | After keyword research, state how strong the evidence is: strong, enough or weak, and why. |
| 10.5 | If it is weak, ask the owner for data from Semrush or a similar tool. Say exactly which report, phrases and country you need, and which decision it will settle. |
| 10.6 | Do not ask for tool data when it would not change the decision, such as for a brand name page, a contact page or a phrase the owner has already chosen. Say that it is not needed. |
| 10.7 | While waiting, continue only with work that the answer cannot change. In coder mode, wait. |
