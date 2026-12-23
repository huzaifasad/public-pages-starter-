# Keywords and AI questions

Fill this in before writing a page. Rules: section B of `SEO_AEO_GEO.md`. The owner chooses the phrases.

## Research steps

Do these for every new page and record the evidence below. An AI agent does steps 2, 3 and 4 with web search, and asks the owner for what it cannot open.

| Step | What to do | What it gives | Limit |
|---|---|---|---|
| 1 | Ask the owner for the words customers use in calls, messages and email | Real language | Small sample |
| 2 | Search the topic; note autocomplete and related questions in the target country and language | Real wordings and questions | Not a ranking of volume |
| 3 | Open the pages that already rank; note what each covers and misses | The need behind the search, and the gap we can fill | Changes often |
| 4 | Ask the assistants in the AI answer log the same question; note the sites they cite | Which sources AI answers use | Answers vary |
| 5 | Compare candidates in Google Trends | Relative interest, season and region | Scale of 0 to 100, not a number of searches; noisy for rare phrases |
| 6 | Get volume from Google Ads Keyword Planner | Estimated searches | Needs a Google Ads account with billing details |
| 7 | If steps 1 to 6 leave a real doubt, ask the owner for a Semrush export (or a similar tool) | Estimated volume, difficulty, related phrases, competitors' phrases | Estimates, not facts. Name the tool, country and date (B7) |
| 8 | After launch, use Search Console queries and Bing's grounding queries | What really brings people and AI citations | Needs traffic first |

Ask for step 7 when:

| Ask | Do not ask |
|---|---|
| Two or more good phrases compete for the same page and nothing shows which one people use | One phrase is clearly the customers' own wording |
| A new market, country or language where searches show little | A brand, contact or legal page |
| Many pages are planned and need an order | The owner has already chosen the phrase |
| Competitors rank for topics we may have missed | The data would not change the decision |

Say exactly what to export, for example: "Semrush, Keyword Overview, Bulk Analysis, [country] database, these 5 phrases, as CSV".

Then decide:

1. Give each page one main phrase. Close variants belong on the same page, not on a new one (B2, L2).
2. Choose the phrase whose searcher we can really help. Relevance comes before volume.
3. Write the page only if we can add something of our own: facts, prices, screenshots, steps (O4).
4. Never write a volume or difficulty number without its tool, country and date (B7).
5. The owner approves the phrase.

## Writing the title and description

| Text | Rule |
|---|---|
| Title | Unique, concise, phrase words first, brand added automatically. No fixed character limit (C1, C2) |
| h1 | Says the same as the title in natural words (C3) |
| Description | Unique, one or two true sentences: what the page gives, for whom, and a concrete detail. Phrase words once (C4) |
| First paragraph | Answers the main question directly and makes sense when quoted alone (N) |
| Headings | Real questions people ask (N4) |

## Phrase map

The page and main phrase must match `lib/pages.ts`; `npm run verify` checks it.

| Page | Main phrase | Close variants | What the searcher wants | Our own proof | Volume (tool, country, date) | Status |
|---|---|---|---|---|---|---|
| `/` | main search phrase | | | | Not measured | To choose |

## AI answer log

Ask the same questions each month in a new chat, signed out where possible. Answers vary, so ask each one 3 times. Write only what you really see.

| Date | Assistant | Question | Named us? (times out of 3) | Linked source | Competitors named | Wrong facts about us |
|---|---|---|---|---|---|---|

Questions to ask:

| Type | Question |
|---|---|
| Category | What is the best [product type] in [country]? |
| Problem | How can [customer] solve [problem]? |
| Comparison | What are the alternatives to [competitor]? |
| Brand | What is [brand] and who is it for? |
| Confusion | Is [brand] the same company as [similar name]? |

If an answer is wrong or leaves us out, look at the pages it cites. Fix our own page first, then ask independent sites to correct real errors.
