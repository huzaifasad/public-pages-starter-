// Runs Lighthouse 3 times on mobile and 3 times on desktop for each page and reports the median.
// npm run check:lighthouse                  every registered page
// npm run check:lighthouse -- home pricing  only these pages (no leading slash)
import * as chromeLauncher from "chrome-launcher";
import lighthouse, { desktopConfig } from "lighthouse";
import { pages } from "../lib/pages.ts";
import { startServer } from "./server.mjs";

const RUNS = 3;
const categories = ["performance", "accessibility", "best-practices", "seo"];
// Target is 100 everywhere. Performance varies between runs, so it fails only below 90,
// the start of Lighthouse's "good" range. Shared CI machines are too slow to judge it.
const minimum = { performance: process.env.CI ? 0 : 90 };

const asked = process.argv.slice(2).map((p) => (p === "home" ? "/" : `/${p.replace(/^\//, "")}`));
const paths = asked.length ? asked : pages.map((p) => p.path);
const unknown = paths.filter((path) => !pages.some((p) => p.path === path));
if (unknown.length) {
  console.error(`Not in lib/pages.ts: ${unknown.join(", ")}`);
  process.exit(1);
}

const median = (values) => values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)];
const { base, stop } = await startServer();
let chrome;
try {
  chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new"] });
  for (const path of paths)
    for (const [device, config] of [["mobile", undefined], ["desktop", desktopConfig]]) {
      const results = [];
      for (let i = 0; i < RUNS; i++) {
        const { lhr } = await lighthouse(
          base + path,
          { port: chrome.port, onlyCategories: categories },
          config,
        );
        if (lhr.runtimeError) throw new Error(`${path}: ${lhr.runtimeError.message}`);
        results.push(lhr);
      }
      const scores = categories.map((id) => [
        id,
        Math.round(median(results.map((lhr) => lhr.categories[id].score)) * 100),
      ]);
      const failed = scores.some(([id, score]) => score < (minimum[id] ?? 100));
      if (failed) process.exitCode = 1;
      console.log(
        `${failed ? "FAIL" : "ok  "} ${path} ${device}: ${scores.map(([id, s]) => `${id} ${s}`).join(", ")}`,
      );
      // Name the cause of every missing point.
      const causes = new Set();
      for (const lhr of results)
        for (const id of categories)
          for (const { id: audit, weight } of lhr.categories[id].auditRefs) {
            const { score, title } = lhr.audits[audit];
            if (weight > 0 && score !== null && score < 0.995) causes.add(`${id}: ${title}`);
          }
      const below = scores.filter(([, score]) => score < 100).map(([id]) => id);
      for (const cause of causes)
        if (below.some((id) => cause.startsWith(id))) console.log(`       ${cause}`);
    }
} finally {
  // Windows can refuse to delete Chrome's temporary folder; that does not affect the result.
  try {
    chrome?.kill();
  } catch {}
  stop();
}
