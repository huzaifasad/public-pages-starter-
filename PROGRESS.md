# Progress and approvals

The agent does **one row at a time**, from top to bottom, then stops and waits for the owner. A new session reads this file to see where the project is.

| Status | Meaning |
|---|---|
| not started | Nobody may work on it yet |
| building | The only row being worked on |
| waiting | Finished, shown to the owner, waiting for the answer |
| approved | The owner said yes. Write the date (YYYY-MM-DD) in the last column |

Only the owner's clear yes to that row counts. Never fill in an approval for them.

| Step | What | Status | Approved by owner on |
|---|---|---|---|
| 0 | Context: files read, project understood, questions asked. Nothing built or changed | not started | |
| 1 | Research and measurements | not started | |
| 2 | Design idea | not started | |
| 3 | Design tokens | not started | |
| 4 | Shared header and footer | not started | |
| 5 | Launch | not started | |

Pages go between "Shared header and footer" and "Launch", in the order the owner chooses. Write `Page: /pricing` for a small page. For a big page, write one row per section: `Page: / (hero)`, `Page: / (proof)`. `npm run new:page` adds the row for a new page.

## Measured before building

Fill in during step 1. Write "none yet" or "not measured" where that is true.

| What | Result | Tool, place and date |
|---|---|---|
| Current website: Lighthouse mobile and desktop, if there is one | | |
| Current website: pages, titles, traffic, queries and good links to keep | | |
| Main phrases and strength of the evidence (`KEYWORDS.md`) | | |
| Pages that rank now: what they answer and what they miss | | |
| What AI assistants answer today, and whom they cite | | |
| Speed of the leading competitors' pages | | |
| Empty starter: Lighthouse on this computer, as the speed baseline | | |

## Speed limits for every page and section

Measure after each step. If a limit is broken, fix it before showing the work.

| Measure | Limit |
|---|---|
| Lighthouse, mobile and desktop, median of 3 | Target 100. Explain every missing point |
| LCP, INP, CLS for real visitors | 2.5 s, 200 ms, 0.1 or better (I1) |
| Performance score compared with the last approved step | No clear drop without a reason the owner accepts |
| New JavaScript in the browser | None, unless the plan names its purpose and cost |
