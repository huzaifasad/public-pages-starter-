# Public pages starter

A Next.js starter for public websites, with SEO, AEO (direct answers), GEO (AI answers) and design laws built in. The rules are the same for every brand; only the content changes.

It makes a site easy to find, read and cite. It cannot promise rankings, traffic or mentions by chatbots.

## Copy this to your AI agent

First create the project's own repository (see "Start a new project"), open the agent there, fill in the brackets and send:

```text
Read START_HERE.md and every file it lists, in order and in full.
SEO, AEO, GEO and design matter most. If anything is unclear, ask me; never guess.
Project: [name]
Website: [address, or "none yet"]
What it does: [one or two sentences]
For: [customers and country]
Contact: [email, phone, street address if there is one]
Tell me if your keyword research is too weak and you need Semrush data from me.
Then show me the plan and three original design ideas, and wait for my go.
```

For coder mode, replace the last line with: `You are the coder agent.`

Send it again in every new session.

## Files that matter

| File | Purpose |
|---|---|
| `START_HERE.md` | The message to give an agent, and the reading order |
| `DESIGN.md` | Design laws: originality, perception, HCI heuristics, honest persuasion. No tokens |
| `DESIGN_CONCEPT.md` | Each project's own idea and tokens, filled in per project |
| `AGENTS.md`, `CLAUDE.md` | Read automatically by many AI coding tools; points them to the rules |
| `AGENT_RULES.md` | How to work: priorities, truth, rendering, checks |
| `SEO_AEO_GEO.md` | The sourced rulebook and the list of search and AI bots |
| `KEYWORDS.md` | Keyword research steps, which phrase belongs to which page, and the AI answer log |
| `plans/TEMPLATE.md` | Plan that must answer for every section of the rulebook |
| `.github/workflows/verify.yml` | Runs `npm run verify` on GitHub for every push and pull request |
| `.mcp.json` | Connects Context7 (current library docs) in Claude Code. No key needed |
| `lib/site.ts` | Brand facts, used in text, metadata and structured data |
| `lib/pages.ts` | List of all public pages and the main menu |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local development |
| `npm run new:page -- pricing "search phrase"` | Creates and registers a page. Add `--article` for an article with a real author, `--isr` for content that changes after the build |
| `npm run verify` | Lint, types, production build and SEO check. Must pass before every commit |
| `npm run check:lighthouse` | Lighthouse, 3 runs each on mobile and desktop. Add page names to limit it: `-- home pricing` |
| `npm run check:seo -- https://www.example.com` | Runs the SEO check against the deployed site |
| `npm run indexnow -- --init` | Creates the IndexNow key file, once per project |
| `npm run indexnow -- home pricing` | Tells Bing and other IndexNow engines about changed pages, after a deploy |

Write page paths without a leading slash. Node.js 22.19 or later is required.

## Two ways to work with an AI agent

| Say | What happens |
|---|---|
| Your request, as usual | It researches, writes a plan covering every rule area, then builds it |
| "You are the coder agent" | It confirms and waits. You send the prompt, phase or plan; it builds only that, reports and waits again |

The SEO, AEO, GEO, keyword and speed rules apply in both, even when your prompt does not mention them.

## SSG, ISR or SSR

| Type | Use for | How |
|---|---|---|
| SSG | Content known at build time | `npm run new:page` (default) |
| ISR | Content that changes between builds, such as prices from a database | `--isr`. Refreshes about daily, or after `POST /api/revalidate` with `REVALIDATE_SECRET` (see `.env.example`) |
| SSR | Only data that differs per visitor. Never for public pages | Not scaffolded |

## Start a new project

1. Create a **new repository** for the project. Never build a project inside this one. With the GitHub command line:
   `gh repo create <project> --private --template huzaifasad/public-pages-starter- --clone`
   or press "Use this template" on GitHub. Both need the starter to be marked as a template. If you downloaded a ZIP instead, unpack it into a new folder, run `git init` there and connect it to the new repository. Check with `git remote -v`, then run `npm install` and change `name` in `package.json`.
2. Fill in `lib/site.ts` with true facts only. No website address yet? Keep `https://www.example.com`: you can plan, design and build, and the check will keep saying the site is not ready to publish. Set the real address before launch.
3. Replace `public/logo.png`, `app/favicon.ico`, `app/icon.png` and `app/apple-icon.png`.
4. Choose the search phrases in `KEYWORDS.md`, one main phrase per page.
5. Agree the design in `DESIGN_CONCEPT.md`: three original ideas, the owner picks one, then the tokens. The starter has no layout or styling on purpose: design your own in every file marked STARTER LAYOUT.
6. Update the home entry in `lib/pages.ts` and rewrite `app/page.tsx`. Delete any public key file (`public/<32 characters>.txt`) copied from another project.
7. Add pages with `npm run new:page` and replace every TODO.
8. Run `npm run verify`. Once `url` in `lib/site.ts` is real, it fails while any TODO, example value, starter image, starter layout or unfinished design concept is left, or if the project still points at the starter repository.

## When the site goes live

| Step | Where |
|---|---|
| Redirect the other host (www or non-www) with 301 or 308 | Hosting or DNS provider |
| Verify the site, put the tokens in `lib/site.ts`, submit `/sitemap.xml` | Google Search Console and Bing Webmaster Tools |
| Run `npm run check:seo -- <live address>` | This repository |
| Test one page of each type | Google Rich Results Test and Schema Markup Validator |
| Run Lighthouse on the live address too | PageSpeed Insights |
| Add official profiles to `sameAs`; get genuine listings and reviews | `lib/site.ts` and independent sites |
| Record which questions chatbots answer with your name, monthly | `KEYWORDS.md` |

## What the SEO check covers

Every registered page is fetched as 11 crawlers, including those of Google, Bing, ChatGPT, Claude and Perplexity.

| Area | Checked |
|---|---|
| Rendering | Each page is really built as SSG or ISR, as declared |
| Planning | Each page has its phrase in `KEYWORDS.md`; each plan answers every rule section |
| Page | Status 200, unique title and description, canonical, one h1, phrase words in title, h1 and description, heading order, language, alt text, no hidden content, no leftover TODO |
| Structured data | Present and parses. Google's own test is still needed |
| Links | No broken internal link or section; every page reachable from the home page |
| Site | Real 404s, robots.txt, sitemap, logo and social image |
| Live site only | The other host redirects permanently |

Not built in yet: several languages (section K) and address patterns such as `/blog/[slug]` filled from a CMS (G5, H5, P5). Extend the sitemap and the check before adding them.
