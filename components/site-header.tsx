// STARTER LAYOUT: a plain wireframe, not a design. Redesign it under DESIGN.md, then delete this line.
import Link from "next/link";
import { nav } from "@/lib/pages";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
        <Link className="py-2 text-lg font-bold tracking-wide" href="/">
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-2 text-sm font-medium">
          {nav.map((item) => (
            <Link
              key={item.href}
              className="px-2 py-3 hover:underline"
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
