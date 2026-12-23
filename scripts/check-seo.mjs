// Checks every registered page as search engines and AI crawlers receive it: raw HTML, no JavaScript.
// npm run check:seo                             checks the local production build
// npm run check:seo -- https://www.example.com  checks a deployed site
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { pages } from "../lib/pages.ts";
import { site } from "../lib/site.ts";
import { progressProblems, readProgress, tableRows } from "./progress.mjs";
import { startServer } from "./server.mjs";

const agents = [
  "Chrome/140",
  "Googlebot/2.1",
  "Google-InspectionTool/1.0",
  "bingbot/2.0",
  "OAI-SearchBot/1.4",
  "ChatGPT-User/1.0",
  "GPTBot/1.4",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot/1.0",
  "PerplexityBot/1.0",
];

// example.com means the template is not filled in yet: TODO text and starter images are allowed.
const isTemplate = new URL(site.url).hostname.endsWith("example.com");
const starterText = ["your brand", "example.com"];
const starterFiles = {
  "app/favicon.ico": "0e6ede99fd9be8bce4fd7747b00fe3a47830518f6f4e42f52feb7f043d9e5263",
  "app/icon.png": "b39ba165c53c05e85a0a66813879c44c5c656acf9dcc614132ccc8cbe95ecbad",
  "app/apple-icon.png": "23dab7166f42784b27593daa3131cac3751662d809d813fd92cb435e9619b612",
  "public/logo.png": "b39ba165c53c05e85a0a66813879c44c5c656acf9dcc614132ccc8cbe95ecbad",
};

const liveBase = process.argv[2]?.replace(/\/$/, "");
const launching =
  Boolean(liveBase) ||
  readProgress().some((row) => row.what.startsWith("Launch") && row.status !== "not started");

// "place: problem" -> crawler names that saw it
const problems = new Map();
const fail = (where, what) => {
  const [place, agent] = where.split(" as ");
  const key = `${place}: ${what}`;
  problems.set(key, [...(problems.get(key) ?? []), ...(agent ? [agent] : [])]);
};
// Starter leftovers are normal while a project is being built. They block it from the Launch step on.
const leftovers = new Set();
const leftover = (where, what) => {
  if (isTemplate) return;
  if (launching) fail(where, what);
  else leftovers.add(`${where.split(" as ")[0]}: ${what}`);
};
const decode = (s = "") =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const textOf = (html = "") => decode(html.replace(/<!--.*?-->|<[^>]+>/gs, "")).trim();
const attr = (tag, name) => decode(tag?.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]);
const tagWith = (html, tag, name, value) =>
  (html.match(new RegExp(`<${tag}\\s[^>]*>`, "g")) ?? []).filter(
    (t) => attr(t, name) === value,
  );
const hasPhrase = (text, phrase) => {
  const lower = text.toLowerCase();
  return phrase.toLowerCase().split(/\s+/).every((word) => lower.includes(word));
};
const urlOf = (path) => (path === "/" ? site.url : site.url + path);

let base = liveBase;
let stop;

const get = (path, agent, redirect = "manual") =>
  fetch(base + path, {
    redirect,
    headers: { "user-agent": `Mozilla/5.0 (compatible; ${agent})` },
  });

/** Every page must be prerendered, in the way lib/pages.ts says. */
function checkRendering() {
  const { routes } = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
  for (const page of pages) {
    const route = routes[page.path];
    if (!route) fail(page.path, "is not prerendered; it must be SSG or ISR");
    else {
      const actual = route.initialRevalidateSeconds === false ? "SSG" : "ISR";
      if (actual !== page.rendering)
        fail(page.path, `is built as ${actual}, but lib/pages.ts says ${page.rendering}`);
    }
  }
}

/** Every page needs a row in KEYWORDS.md with the same main phrase. */
function checkKeywordMap() {
  const rows = tableRows("KEYWORDS.md");
  for (const page of pages)
    if (!rows.some(([path, phrase]) => path === `\`${page.path}\`` && phrase === page.phrase))
      fail(page.path, `no row in KEYWORDS.md with the phrase "${page.phrase}"`);
}

/** Every plan must answer for all sections of the rulebook and of the design laws. */
function checkPlans() {
  const sections = [
    ...readFileSync("SEO_AEO_GEO.md", "utf8").matchAll(/^## ([A-Z])\. /gm),
    ...readFileSync("DESIGN.md", "utf8").matchAll(/^## (\d+)\. /gm),
  ].map((m) => m[1]);
  for (const file of readdirSync("plans").filter((f) => f.endsWith(".md") && f !== "TEMPLATE.md")) {
    const rows = tableRows(`plans/${file}`);
    for (const id of sections) {
      const answer = rows.find(([name]) => name.startsWith(`${id}. `))?.[1] ?? "";
      if (!answer || /\bTODO\b/.test(answer))
        fail(`plans/${file}`, `rule section ${id} is not answered`);
    }
  }
}

/** START_HERE.md must name every guide, so an agent that reads its list misses nothing. */
function checkReadingList() {
  const list = readFileSync("START_HERE.md", "utf8");
  for (const file of readdirSync(".").filter((f) => f.endsWith(".md") && f !== "START_HERE.md"))
    if (!list.includes(`\`${file}\``)) fail("START_HERE.md", `does not list ${file}`);
}

/** One step at a time, and every page has its row. */
function checkProgress() {
  const rows = readProgress();
  for (const problem of progressProblems(rows)) fail("PROGRESS.md", problem);
  const tokens = rows.find((row) => row.what.startsWith("Design tokens"));
  for (const page of pages) {
    // The starter's own placeholder home page needs no row until it is really built.
    if (page.path === "/" && (isTemplate || !launching)) continue;
    if (!rows.some((row) => row.page === page.path)) fail("PROGRESS.md", `has no row for the page ${page.path}`);
    if (tokens?.status !== "approved") fail(page.path, "was built before the design tokens were approved");
  }
}

/** A real project needs its own design and its own repository. */
function checkRealProject() {
  if (/\bTODO\b/.test(readFileSync("DESIGN_CONCEPT.md", "utf8").replace(/^One per project.*$/m, "")))
    leftover("DESIGN_CONCEPT.md", "is not finished");
  for (const folder of ["app", "components"])
    for (const file of readdirSync(folder, { recursive: true }))
      if (/\.tsx$/.test(file) && readFileSync(`${folder}/${file}`, "utf8").includes("STARTER LAYOUT"))
        leftover(`${folder}/${file.replaceAll("\\", "/")}`, "still has the starter layout");
  let remotes = "";
  try {
    remotes = execFileSync("git", ["remote", "-v"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {} // not a git repository yet
  if (/\/public-pages-starter-?(\.git)?\s/.test(remotes))
    fail("git remote", "points at the starter; this project needs its own repository");
}

/** Checks one page for one crawler and returns its HTML. */
async function checkPage(page, agent) {
  const where = `${page.path} as ${agent}`;
  const response = await get(page.path, agent);
  const html = await response.text();
  if (response.status !== 200) {
    fail(where, `status ${response.status}, expected 200`);
    return html;
  }
  const head = html.slice(0, html.indexOf("</head>"));
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");

  const titles = head.match(/<title>.*?<\/title>/gs) ?? [];
  if (titles.length !== 1) fail(where, `${titles.length} titles in head, expected 1`);
  else {
    const title = textOf(titles[0]);
    if (title !== `${page.title} | ${site.name}`) fail(where, `title is "${title}"`);
    if (!hasPhrase(title, page.phrase)) fail(where, "title lacks the phrase words");
  }

  const descriptions = tagWith(head, "meta", "name", "description");
  if (descriptions.length !== 1 || attr(descriptions[0], "content") !== page.description)
    fail(where, "description missing from head, repeated or different from lib/pages.ts");

  if (!isTemplate && !hasPhrase(page.description, page.phrase))
    fail(where, "description lacks the phrase words");

  const canonicals = tagWith(head, "link", "rel", "canonical");
  const canonical = attr(canonicals[0], "href").replace(/\/$/, "");
  if (canonicals.length !== 1 || canonical !== urlOf(page.path))
    fail(where, `canonical is "${canonical}", expected "${urlOf(page.path)}"`);

  const h1s = visible.match(/<h1[\s>].*?<\/h1>/gs) ?? [];
  if (h1s.length !== 1) fail(where, `${h1s.length} h1 headings, expected 1`);
  else if (!hasPhrase(textOf(h1s[0]), page.phrase)) fail(where, "h1 lacks the phrase words");

  let level = 0;
  for (const [, next] of visible.matchAll(/<h([1-6])[\s>]/g)) {
    if (Number(next) > level + 1) fail(where, `heading jumps from h${level} to h${next}`);
    level = Number(next);
  }

  if (/<div hidden id="S:/.test(html)) fail(where, "content is sent hidden (rule H3)");
  if (/noindex/i.test(head) || /noindex/i.test(response.headers.get("x-robots-tag") ?? ""))
    fail(where, "page is noindex");
  if (tagWith(head, "meta", "name", "keywords").length) fail(where, "keywords meta tag (rule B4)");
  if (!new RegExp(`<html[^>]*\\slang="${site.lang}"`).test(html)) fail(where, "wrong html lang");
  if (/\bTODO\b/.test(html)) leftover(where, "TODO text is still on the page");
  for (const img of visible.match(/<img\s[^>]*>/g) ?? [])
    if (!/\salt=/.test(img)) fail(where, `image without alt: ${img.slice(0, 80)}`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) fail(where, "no JSON-LD");
  for (const [, json] of blocks) {
    try {
      JSON.parse(json);
    } catch {
      fail(where, "JSON-LD does not parse");
    }
  }
  return html;
}

try {
  if (!liveBase) {
    ({ base, stop } = await startServer());
    checkRendering();
  }
  checkKeywordMap();
  checkPlans();
  checkReadingList();
  checkProgress();
  if (!isTemplate) checkRealProject();

  // Registry
  for (const key of ["path", "title", "description", "phrase"]) {
    const seen = new Set();
    for (const page of pages) {
      const value = page[key].toLowerCase();
      if (seen.has(value)) fail(page.path, `same ${key} as another page`);
      seen.add(value);
    }
  }
  const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
  for (const page of pages)
    for (const date of [page.updated, page.article?.published].filter((d) => d !== undefined))
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || date > tomorrow)
        fail(page.path, `date "${date}" is invalid or in the future`);

  // Pages, for every crawler
  const htmlByPath = new Map();
  await Promise.all(
    pages.map(async (page) => {
      const results = await Promise.all(agents.map((agent) => checkPage(page, agent)));
      htmlByPath.set(page.path, results[0]);
    }),
  );

  // Links: every internal target works, and every page is reachable from the home page
  const linksOf = (html) =>
    (html.match(/<a\s[^>]*>/g) ?? [])
      .map((a) => attr(a, "href"))
      .filter(Boolean)
      .map((href) => new URL(href, `${site.url}/`))
      .filter((url) => url.origin === new URL(site.url).origin);
  const reached = new Set(["/"]);
  for (const path of reached)
    for (const link of linksOf(htmlByPath.get(path) ?? "")) reached.add(link.pathname);
  for (const page of pages)
    if (!reached.has(page.path)) fail(page.path, "not reachable by links from the home page");
  await Promise.all(
    [...reached].map(async (path) => {
      const { status } = await get(path, agents[0]);
      if (status !== 200) fail(path, `linked, but returns ${status}`);
    }),
  );
  for (const [path, html] of htmlByPath)
    for (const link of linksOf(html)) {
      const target = htmlByPath.get(link.pathname);
      if (link.hash && target && !target.includes(` id="${decodeURIComponent(link.hash.slice(1))}"`))
        fail(path, `link to ${link.pathname}${link.hash} has no matching section`);
    }

  // Unknown addresses
  await Promise.all(
    agents.map(async (agent) => {
      const { status } = await get("/this-page-does-not-exist", agent);
      if (status !== 404) fail(`unknown address as ${agent}`, `status ${status}, expected 404`);
    }),
  );

  // robots.txt and sitemap
  const robots = await (await get("/robots.txt", agents[0])).text();
  if (/^disallow:\s*\/\s*$/im.test(robots)) fail("robots.txt", "blocks a whole crawler group");
  if (!robots.includes(`Sitemap: ${site.url}/sitemap.xml`)) fail("robots.txt", "no sitemap line");
  const sitemap = await (await get("/sitemap.xml", agents[0])).text();
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((m) => decode(m[1]).replace(/\/$/, ""))
    .sort();
  if (listed.join() !== pages.map((p) => urlOf(p.path)).sort().join())
    fail("sitemap.xml", "does not match lib/pages.ts");

  // Images named in metadata and JSON-LD
  const assets = new Set([site.logo]);
  for (const [path, html] of htmlByPath) {
    const image = attr(tagWith(html, "meta", "property", "og:image")[0], "content");
    if (image) {
      const { pathname, search } = new URL(image);
      assets.add(pathname + search);
    } else fail(path, "no social image");
  }
  if (pages.some((p) => p.article)) assets.add("/opengraph-image");
  await Promise.all(
    [...assets].map(async (path) => {
      const response = await get(path, agents[0]);
      if (response.status !== 200 || !response.headers.get("content-type")?.startsWith("image/"))
        fail(path, `not a working image (status ${response.status})`);
    }),
  );

  // Starter values left in a real project
  if (isTemplate) {
    if (liveBase) fail("lib/site.ts", "still has the example.com address");
  } else {
    for (const [path, html] of htmlByPath)
      for (const text of starterText)
        if (html.toLowerCase().includes(text)) leftover(path, `still contains "${text}"`);
    for (const [file, hash] of Object.entries(starterFiles))
      if (
        existsSync(file) &&
        createHash("sha256").update(readFileSync(file)).digest("hex") === hash
      )
        leftover(file, "is still the starter image");
  }

  // Deployed site only: the other host must redirect permanently
  if (liveBase) {
    const url = new URL(site.url);
    const other = url.host.startsWith("www.") ? url.host.slice(4) : `www.${url.host}`;
    try {
      const response = await fetch(`https://${other}/`, { redirect: "manual" });
      const target = response.headers.get("location") ?? "";
      if (![301, 308].includes(response.status) || !target.startsWith(site.url))
        fail(other, `returns ${response.status} "${target}", expected 301 or 308 to ${site.url}`);
    } catch {
      fail(other, `cannot be reached; it should redirect to ${site.url}`);
    }
  }

  if (leftovers.size) {
    console.log("Still to do before the Launch step (not a failure yet):");
    for (const item of leftovers) console.log(`  - ${item}`);
  }
  if (problems.size) {
    console.error(`SEO check failed with ${problems.size} problem(s):`);
    for (const [problem, seenBy] of problems)
      console.error(
        `  - ${problem}${seenBy.length && seenBy.length < agents.length ? ` (${seenBy.join(", ")})` : ""}`,
      );
    process.exitCode = 1;
  } else {
    console.log(`SEO check passed: ${pages.length} page(s), ${agents.length} crawler names, ${base}`);
    if (isTemplate) console.log("TEMPLATE ONLY, not ready to publish: fill in lib/site.ts and replace every TODO.");
  }
} finally {
  stop?.();
}
