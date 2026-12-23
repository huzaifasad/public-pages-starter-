# Public pages starter

A Next.js starter for public websites, with SEO, AEO (direct answers) and GEO (AI answers) built in. The rules are the same for every brand; only the content changes.

It makes a site easy to find, read and cite. It cannot promise rankings, traffic or mentions by chatbots.

## Files that matter

| File | Purpose |
|---|---|
| `AGENTS.md` | Read automatically by many AI coding tools; points them to the rules |
| `AGENT_RULES.md` | How to work: priorities, truth, rendering, checks |
| `SEO_AEO_GEO.md` | The sourced rulebook and the list of search and AI bots |
| `KEYWORDS.md` | Which search phrase belongs to which page, and the AI answer log |
| `.github/workflows/verify.yml` | Runs `npm run verify` on GitHub for every push and pull request |
| `.mcp.json` | Connects Context7 (current library docs) in Claude Code. No key needed |
| `lib/site.ts` | Brand facts, used in text, metadata and structured data |
| `lib/pages.ts` | List of all public pages and the main menu |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local development |
| `npm run new:page -- pricing "search phrase"` | Creates and registers a page. Add `--article` for an article with a real author |
| `npm run verify` | Lint, types, production build and SEO check. Must pass before every commit |
| `npm run check:seo -- https://www.example.com` | Runs the SEO check against the deployed site |
| `npm run indexnow -- --init` | Creates the IndexNow key file, once per project |
| `npm run indexnow -- home pricing` | Tells Bing and other IndexNow engines about changed pages, after a deploy |

Write page paths without a leading slash. Node.js 22.18 or later is required.

## Start a new project

1. Create a repository from this one (on GitHub, "Use this template" if it is marked as a template) and run `npm install`. Change `name` in `package.json`.
2. Fill in `lib/site.ts` with true facts only.
3. Replace `public/logo.png`, `app/favicon.ico`, `app/icon.png` and `app/apple-icon.png`.
4. Choose the search phrases in `KEYWORDS.md`, one main phrase per page.
5. Update the home entry in `lib/pages.ts` and rewrite `app/page.tsx`. Delete any public key file (`public/<32 characters>.txt`) copied from another project.
6. Add pages with `npm run new:page` and replace every TODO.
7. Run `npm run verify`. Once `url` in `lib/site.ts` is real, it fails while any TODO, example value or starter image is left.

## When the site goes live

| Step | Where |
|---|---|
| Redirect the other host (www or non-www) with 301 or 308 | Hosting or DNS provider |
| Verify the site, put the tokens in `lib/site.ts`, submit `/sitemap.xml` | Google Search Console and Bing Webmaster Tools |
| Run `npm run check:seo -- <live address>` | This repository |
| Test one page of each type | Google Rich Results Test and Schema Markup Validator |
| Run Lighthouse 3 times on mobile and desktop | Chrome |
| Add official profiles to `sameAs`; get genuine listings and reviews | `lib/site.ts` and independent sites |
| Record which questions chatbots answer with your name, monthly | `KEYWORDS.md` |

## What the SEO check covers

Every registered page is fetched as 11 crawlers, including those of Google, Bing, ChatGPT, Claude and Perplexity.

| Area | Checked |
|---|---|
| Page | Status 200, unique title and description, canonical, one h1, phrase words in title and h1, language, alt text, no hidden content, no leftover TODO |
| Structured data | Present and parses. Google's own test is still needed |
| Links | No broken internal link or section; every page reachable from the home page |
| Site | Real 404s, robots.txt, sitemap, logo and social image |
| Live site only | The other host redirects permanently |

Pages from a CMS are not in `lib/pages.ts`, so extend the sitemap and the check before adding them.
