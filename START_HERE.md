# Start here

The owner sends this message at the start of a session:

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

1. If `lib/site.ts` still says `example.com`, this is either the empty starter or a project without a website address yet. If the owner has not said which project it is for, ask. Make sure the work is in that project's **own repository**, not in the starter (section 9 of `AGENT_RULES.md`).
2. Do not claim to have read a file you did not open.
3. If something is unclear or missing, ask, as described in section 10 of `AGENT_RULES.md`.
4. Look up every library in Context7, and everything else on the web, before relying on it.
