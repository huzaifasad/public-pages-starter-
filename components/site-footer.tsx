// STARTER LAYOUT: unstyled on purpose. Design this project's own layout under DESIGN.md, then delete this line.
import Link from "next/link";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

// Links every top-level page, so none is orphaned. Deeper pages are linked by their parent.
const topLevel = pages.filter((p) => /^\/[^/]+$/.test(p.path));

export function SiteFooter() {
  return (
    <footer>
      <div>
        {topLevel.length > 0 && (
          <nav aria-label="Footer">
            {topLevel.map((page) => (
              <Link key={page.path} href={page.path}>
                {page.name}
              </Link>
            ))}
          </nav>
        )}
        <p>
          {site.name}
          {site.address &&
            ` is based in ${site.address.city}, ${site.address.country}`}
          . Official website: {new URL(site.url).host}
        </p>
      </div>
    </footer>
  );
}
