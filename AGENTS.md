# Read this before every task

New session or new project: read `START_HERE.md` and every file it lists first. **The first message is only context: read, reply, wait. Build nothing.**

After that, do one step of `PROGRESS.md` at a time and wait for the owner's yes after each: measurements, design idea, design tokens, then one page at a time, and big pages one section at a time.

This is the starter for the public pages of every project. SEO, AEO, GEO and original, persuasive design are equally required, and the rules are mandatory whatever the brand.

1. Read `AGENT_RULES.md` in full. It is mandatory. Section 0 has two modes: normally, you propose the next step, do it and wait. If the owner says "you are the coder agent", confirm and wait for their prompt, phase or plan. The same rules apply in both.
2. Read the sections of `SEO_AEO_GEO.md` that apply to the task, and always "Never do". For anything visible, read `DESIGN.md`: never a template, always an original idea, agreed in `DESIGN_CONCEPT.md` before styling.
3. Before using any library API, look it up: `node_modules/next/dist/docs/` for Next.js, Context7 for everything else, then a web search for what they do not answer. Never rely on memory.
4. Brand facts live only in `lib/site.ts`; pages are registered only in `lib/pages.ts`. Create pages with `npm run new:page -- path "search phrase"`.
5. Map each page to one phrase in `KEYWORDS.md` before writing it.
6. If anything is unclear, ask the owner; never guess. If keyword research is weak, ask for Semrush data (section 10 of `AGENT_RULES.md`).
7. Never invent facts, numbers, reviews or customers.
8. If `lib/site.ts` still says `example.com`, get the real brand facts and main phrases from the owner before writing content (no website address yet is fine), and work in the project's own repository, never in the starter.
9. Run `npm run verify` before every commit, and `npm run check:lighthouse` for changed pages. Do not push or deploy unless told to.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
