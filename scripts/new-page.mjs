// Usage: npm run new:page -- pricing "search phrase" [--article] [--isr]
// Write the path without a leading slash: Git Bash on Windows turns "/pricing" into a disk path.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { progressFile, progressProblems, readProgress } from "./progress.mjs";

const args = process.argv.slice(2);
const article = args.includes("--article");
const isr = args.includes("--isr");
const unknown = args.filter((a) => a.startsWith("--") && !["--article", "--isr"].includes(a));
const [slug = "", phrase] = args.filter((a) => !a.startsWith("--"));
const path = `/${slug.replace(/^\//, "")}`;

if (unknown.length || !phrase || !/^(\/[a-z0-9]+(-[a-z0-9]+)*)+$/.test(path)) {
  console.error('Usage: npm run new:page -- pricing "search phrase" [--article] [--isr]');
  console.error("Example paths: pricing, blog/my-article. Lowercase letters, numbers and single hyphens, no leading slash.");
  process.exit(1);
}

const registry = "lib/pages.ts";
const marker = "  // new-page: entries are added above this line";
const source = readFileSync(registry, "utf8");
const file = `app${path}/page.tsx`;
if (!source.includes(marker)) throw new Error(`Marker line missing in ${registry}`);
if (existsSync(file) || source.includes(`path: "${path}"`)) {
  console.error(`${path} already exists.`);
  process.exit(1);
}

// One page at a time, and none before the design tokens and shared parts are approved.
const progress = readProgress();
const launch = progress.find((row) => row.what.startsWith("Launch"));
const blockers = progressProblems(progress);
for (const row of progress)
  if (row !== launch && row.status !== "approved")
    blockers.push(`step ${row.step} (${row.what}) is "${row.status}", not approved by the owner`);
if (blockers.length) {
  console.error(`No page was created. ${progressFile} says:`);
  for (const blocker of blockers) console.error(`  - ${blocker}`);
  process.exit(1);
}

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map((n) => String(n).padStart(2, "0"))
  .join("-");
const entry = `  {
    path: "${path}",
    name: "TODO short link name",
    phrase: ${JSON.stringify(phrase)},
    title: "TODO title that contains the phrase naturally",
    description: "TODO one or two true sentences that use the phrase naturally.",
    updated: "${today}",
    rendering: "${isr ? "ISR" : "SSG"}",${article ? `\n    article: { author: "TODO real author name", published: "${today}" },` : ""}
  },
`;

const cacheImport = isr ? `import { cacheLife, cacheTag } from "next/cache";\n` : "";
const loader = isr
  ? `// Rebuilt in the background about once a day, or sooner through POST /api/revalidate.
async function getContent() {
  "use cache";
  cacheLife("days");
  cacheTag(path);
  // TODO load the real data here. Let errors throw instead of returning empty content.
  return { text: "TODO content from the data source" };
}

`
  : "";
const signature = isr
  ? `export default async function Page() {
  // Await here, never inside <Suspense>, so crawlers get the full text (rule H3).
  const content = await getContent();`
  : "export default function Page() {";
const loaded = isr ? `\n      <p>{content.text}</p>` : "";

const component = `// STARTER LAYOUT: unstyled on purpose. Design this project's own layout under DESIGN.md, then delete this line.
${cacheImport}import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/seo";

const path = "${path}";

export const metadata = pageMetadata(path);

${loader}${signature}
  return (
    <main>
      <PageHeader path={path} h1="TODO heading that contains the phrase naturally" />
      <p>
        TODO Answer the main question directly in two or three sentences.
      </p>
      <section>
        <h2>
          TODO a question people really ask
        </h2>
        <p>
          TODO A true answer with facts of our own: numbers, screenshots, steps.
        </p>
      </section>${loaded}
    </main>
  );
}
`;

mkdirSync(`app${path}`, { recursive: true });
writeFileSync(file, component);
writeFileSync(registry, source.replace(marker, () => entry + marker));
// Add the page's row just before Launch.
const launchLine = /^\| *\d+ *\| *Launch\b.*$/m;
writeFileSync(
  progressFile,
  readFileSync(progressFile, "utf8").replace(launchLine, (line) =>
    `| ${launch.step} | Page: ${path} | building | |\n${line.replace(/\d+/, launch.step + 1)}`,
  ),
);
console.log(`Created ${file} and its entry in ${registry}.`);
console.log("Big page? Replace its row in PROGRESS.md with one row per section and build only the first.");
console.log("Next: add the phrase to KEYWORDS.md, replace every TODO, then run npm run verify.");
