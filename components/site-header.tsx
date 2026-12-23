// STARTER LAYOUT: unstyled on purpose. Design this project's own layout under DESIGN.md, then delete this line.
import Link from "next/link";
import { nav } from "@/lib/pages";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header>
      <div>
        <Link href="/">{site.name}</Link>
        <nav aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
