// STARTER LAYOUT: a plain wireframe, not a design. Redesign it under DESIGN.md, then delete this line.
import Link from "next/link";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

// Links every top-level page, so none is orphaned. Deeper pages are linked by their parent.
const topLevel = pages.filter((p) => /^\/[^/]+$/.test(p.path));

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200">
      <div className="mx-auto w-full max-w-5xl px-6 py-8 text-sm text-zinc-700">
        {topLevel.length > 0 && (
          <nav aria-label="Footer" className="mb-4 flex flex-wrap gap-x-6">
            {topLevel.map((page) => (
              <Link key={page.path} className="py-2 underline" href={page.path}>
                {page.name}
              </Link>
            ))}
          </nav>
        )}
        <p>
          {site.name}
          {site.address && ` is based in ${site.address.city}, ${site.address.country}`}.
          Official website:{" "}
          {new URL(site.url).host}
        </p>
      </div>
    </footer>
  );
}
