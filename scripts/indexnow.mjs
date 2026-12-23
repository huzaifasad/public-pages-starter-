// Tells Bing and the other IndexNow engines about changed pages. Google is not named in the IndexNow documentation we read.
// npm run indexnow -- --init        creates the key file once per project, then deploy
// npm run indexnow -- home pricing  sends pages that were really added, changed or removed, after the deploy
import { randomBytes } from "node:crypto";
import { readdirSync, writeFileSync } from "node:fs";
import { site } from "../lib/site.ts";

const args = process.argv.slice(2);
const keyFile = readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f));

if (args[0] === "--init") {
  if (keyFile) console.log(`Key file already exists: public/${keyFile}`);
  else {
    const key = randomBytes(16).toString("hex");
    writeFileSync(`public/${key}.txt`, key);
    console.log(`Created public/${key}.txt. Commit and deploy it before sending pages.`);
  }
  process.exit();
}

const stop = (message) => {
  console.error(message);
  process.exit(1);
};
if (!args.length || args.some((a) => !/^[a-z0-9][a-z0-9/-]*$/.test(a)))
  stop("Usage: npm run indexnow -- home pricing   (no leading slash; --init the first time)");
if (!keyFile) stop("No key yet. Run: npm run indexnow -- --init");

const key = keyFile.replace(".txt", "");
const keyLocation = `${site.url}/${keyFile}`;
const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key)
  stop(`The key file is not live at ${keyLocation}. Deploy first. Nothing was sent.`);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(site.url).host,
    key,
    keyLocation,
    urlList: args.map((path) => (path === "home" ? site.url : `${site.url}/${path}`)),
  }),
});
if (![200, 202].includes(response.status))
  stop(`IndexNow refused the request: ${response.status} ${await response.text()}`);
console.log(`Received (${response.status}). This does not promise indexing; check Bing Webmaster Tools.`);
