# Start here

Give any AI agent this message at the start of a session:

> Read START_HERE.md and every file it lists, in order. Then tell me the project, the mode, and the SEO, AEO, GEO and design rules that matter most for it, and wait for my go.

For coder mode, add: "You are the coder agent."

## Read in this order

| # | File | What it gives you |
|---|---|---|
| 1 | `AGENTS.md` | The short list of orders, and the Next.js notes |
| 2 | `AGENT_RULES.md` | Working modes, truth, research, rendering, checks, reports |
| 3 | `SEO_AEO_GEO.md` | The sourced search and AI visibility rules, sections A to Q, and the bot list |
| 4 | `DESIGN.md` | The laws of design: originality, human perception, usability, honest persuasion |
| 5 | `DESIGN_CONCEPT.md` | This project's own idea and its tokens. All TODO means nothing is decided yet |
| 6 | `KEYWORDS.md` | Keyword research steps, phrase map, AI answer log |
| 7 | `plans/TEMPLATE.md` | The plan every piece of work starts from, then any newer plan in `plans/` |
| 8 | `README.md` | Commands, new project steps, launch steps |
| 9 | `lib/site.ts` and `lib/pages.ts` | Brand facts and the page list |

`CLAUDE.md` only loads `AGENTS.md` for Claude Code.

Read all files in full once per session. Later, return to the sections that apply.

## Before you answer

1. If `lib/site.ts` still says `example.com`, this is the empty starter. Ask which project it is for, and make sure the work is in that project's **own repository**, not in the starter (section 9 of `AGENT_RULES.md`).
2. Do not claim to have read a file you did not open.
3. Look up every library in Context7, and everything else on the web, before relying on it.
