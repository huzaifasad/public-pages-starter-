# AI website builder rules for SEO, AEO and GEO

**Turn your AI coding agent into a careful website team.** This is a ready-made rule system and starter project. Your agent researches, plans, designs and builds a public website one approved step at a time, and scripts check its work.

AI agents build websites fast, but they often guess facts, copy the same look, skip SEO and build everything at once. This repository gives them rules against that, plus checks that catch many of the mistakes.

- **SEO:** be found in Google and Bing.
- **AEO** (answer engine optimization): be used as the direct answer.
- **GEO** (generative engine optimization): be used and cited by ChatGPT, Claude, Perplexity, Copilot and Google AI Overviews.

It makes a site easy to find, read and cite. It cannot promise rankings, traffic or mentions by chatbots.

## What your AI agent does differently

| Usual problem | What happens here |
|---|---|
| Builds the whole site from one prompt | Works one step at a time and waits for your yes. The page command refuses to run until the earlier steps are approved |
| Invents reviews, numbers and customers | Told never to invent facts, to record its sources, and to ask you when something is missing |
| Relies on old training data | Told to read the installed docs and Context7 before using a library |
| Makes the same generic AI design | Must bring three original ideas from your brand's own world. You choose one before any styling |
| Treats SEO as an afterthought | Researches the search phrase first, and gives each page one main phrase |
| Hides content from AI crawlers | Every page is fetched without JavaScript under 11 browser and crawler names, including those of Google, Bing, ChatGPT, Claude and Perplexity |
| Says "done" without checking | `npm run verify` tests the real build, and GitHub runs it again on every push |

## What is inside

| Part | What it gives the agent |
|---|---|
| Instructions | `AGENTS.md`, `CLAUDE.md` and `START_HERE.md`: what to read, in which order, and when to stop |
| Search and AI rulebook | 164 SEO, AEO and GEO rules with sources and check dates, and a list of 28 search and AI bots |
| Design laws | Originality, how people see and decide, usability, honest persuasion, trust and accessibility |
| Keyword and AI answer research | Steps for finding phrases, and a log of what AI assistants say about you |
| Approval tracker | `PROGRESS.md` shows where the project is and what you approved |
| Two working modes | The agent proposes each step, or you direct it as a coder agent |
| Automatic checks | Metadata, headings, links, structured data, sitemap, robots.txt, 404s, and Lighthouse on mobile and desktop |
| Website base | Next.js 16, React 19, TypeScript and Tailwind CSS 4, with metadata, JSON-LD and sitemap ready. No theme, on purpose |

It is set up for Claude Code. Other agents can use it too: the rules are plain Markdown, so tell your agent to read `START_HERE.md`.

## Quick start

1. Create your project:

```bash
npx create-next-app@latest --example "https://github.com/huzaifasad/public-pages-starter-" my-site
```

   Or press **Use this template** at the top of the [GitHub page](https://github.com/huzaifasad/public-pages-starter-), clone your new repository and run `npm install` in it.

2. Start it:

```bash
cd my-site
npm run dev
```

3. Open your AI agent in that folder and send it the message below. "Start a new project" lists every step.

Node.js 22.19 or later is required.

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
This first message is only for context. Do not build, change or research anything yet.
Reply with: what you understood, what matters most, what must be measured first, and your questions. Then wait.
After that, one step of PROGRESS.md at a time, and wait for my yes after each one.
Design tokens come first. Then one page at a time, and big pages one section at a time.
Tell me when keyword research is too weak and you need Semrush data from me.
```

For coder mode, add this line at the end: `You are the coder agent.`

Send it again in every new session.

## Files that matter

| File | Purpose |
|---|---|
| `START_HERE.md` | The message to give an agent, and the reading order |
| `DESIGN.md` | Design laws: originality, perception, HCI heuristics, honest persuasion. No tokens |
| `PROGRESS.md` | The steps, your approvals, what is measured first, and the speed limits |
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
| `npm run new:page -- pricing "search phrase"` | Creates and registers one page. Refuses until every earlier step is approved. Add `--article` for an article with a real author, `--isr` for content that changes after the build |
| `npm run verify` | Lint, types, production build and SEO check. Must pass before every commit |
| `npm run check:lighthouse` | Lighthouse, 3 runs each on mobile and desktop. Add page names to limit it: `-- home pricing` |
| `npm run check:seo -- https://www.example.com` | Runs the SEO check against the deployed site |
| `npm run indexnow -- --init` | Creates the IndexNow key file, once per project |
| `npm run indexnow -- home pricing` | Tells Bing and other IndexNow engines about changed pages, after a deploy |

Write page paths without a leading slash. Node.js 22.19 or later is required.

## Two ways to work with an AI agent

| Say | What happens |
|---|---|
| The message above | It reads everything, answers with its understanding and questions, and waits. It builds nothing |
| "Go" or "yes" | It does the next step only, shows it and waits again |
| "You are the coder agent" | The same, but you write each prompt, phase or plan yourself |

The steps are always: context, research and measurements, design idea, design tokens, header and footer, then one page at a time (big pages one section at a time), then launch.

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
8. Run `npm run verify`. While you build, it lists what is still to do. From the Launch step on, it fails while any TODO, example value, starter image, starter layout or unfinished design concept is left. It always fails if the project still points at the starter repository.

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
| Steps | Only one step is open, none was skipped, and no page was built before the tokens were approved |
| Planning | Each page has its phrase in `KEYWORDS.md`; each plan answers every rule section |
| Page | Status 200, unique title and description, canonical, one h1, phrase words in title, h1 and description, heading order, language, alt text, no hidden content, no leftover TODO |
| Structured data | Present and parses. Google's own test is still needed |
| Links | No broken internal link or section; every page reachable from the home page |
| Site | Real 404s, robots.txt, sitemap, logo and social image |
| Live site only | The other host redirects permanently |

Not built in yet: several languages (section K) and address patterns such as `/blog/[slug]` filled from a CMS (G5, H5, P5). Extend the sitemap and the check before adding them.
