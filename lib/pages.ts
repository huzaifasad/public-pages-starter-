// Every public page is registered here once. Metadata, sitemap, breadcrumbs and
// `npm run check:seo` all read this list. Add pages with `npm run new:page`.
export type Page = {
  path: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  /** The words people search for. One page per phrase; see KEYWORDS.md. */
  phrase: string;
  /** Without the brand, which is added automatically. */
  title: string;
  description: string;
  /** YYYY-MM-DD. Change it only when the content really changes. */
  updated: string;
  /** SSG: fixed at build time. ISR: also refreshed later through `use cache`. The check confirms it. */
  rendering: "SSG" | "ISR";
  /** Only for articles with a real, visible author. */
  article?: { author: string; authorUrl?: string; published: string };
};

export const pages: Page[] = [
  {
    path: "/",
    name: "Home",
    phrase: "main search phrase",
    title: "TODO Main Search Phrase",
    description:
      "TODO one or two true sentences that use the main search phrase naturally.",
    updated: "2026-12-23",
    rendering: "SSG",
  },
  // new-page: entries are added above this line
];

// Main menu. Use normal paths so crawlers can follow every link.
export const nav = [
  { href: "/#features", label: "Features" },
  { href: "/#questions", label: "Questions" },
  { href: "/#contact", label: "Contact" },
];

export function getPage(path: string): Page {
  const page = pages.find((p) => p.path === path);
  if (!page) throw new Error(`${path} is not registered in lib/pages.ts`);
  return page;
}

/** Home, then each registered parent, then the page itself. */
export function getTrail(path: string): Page[] {
  return pages
    .filter((p) => p.path === "/" || p.path === path || path.startsWith(`${p.path}/`))
    .sort((a, b) => a.path.length - b.path.length);
}
