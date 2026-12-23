// Usage: npm run new:page -- pricing "search phrase" [--article]
// Write the path without a leading slash: Git Bash on Windows turns "/pricing" into a disk path.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const article = args.includes("--article");
const [slug = "", phrase] = args.filter((a) => a !== "--article");
const path = `/${slug.replace(/^\//, "")}`;

if (!phrase || !/^(\/[a-z0-9]+(-[a-z0-9]+)*)+$/.test(path)) {
  console.error('Usage: npm run new:page -- pricing "search phrase" [--article]');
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

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map((n) => String(n).padStart(2, "0"))
  .join("-");
const entry = `  {
    path: "${path}",
    name: "TODO short link name",
    phrase: ${JSON.stringify(phrase)},
    title: "TODO title that contains the phrase naturally",
    description: "TODO one or two true sentences that make this page worth opening.",
    updated: "${today}",${article ? `\n    article: { author: "TODO real author name", published: "${today}" },` : ""}
  },
`;

const component = `import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/seo";

const path = "${path}";

export const metadata = pageMetadata(path);

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16">
      <PageHeader path={path} h1="TODO heading that contains the phrase naturally" />
      <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
        TODO Answer the main question directly in two or three sentences.
      </p>
      <section className="mt-12 max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight">
          TODO a question people really ask
        </h2>
        <p className="mt-4 leading-7 text-zinc-700">
          TODO A true answer with facts of our own: numbers, screenshots, steps.
        </p>
      </section>
    </main>
  );
}
`;

mkdirSync(`app${path}`, { recursive: true });
writeFileSync(file, component);
writeFileSync(registry, source.replace(marker, entry + marker));
console.log(`Created ${file} and its entry in ${registry}.`);
console.log("Next: replace every TODO, add the phrase to KEYWORDS.md, then run npm run verify.");
