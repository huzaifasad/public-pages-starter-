// STARTER LAYOUT: a plain wireframe, not a design. Redesign it under DESIGN.md, then delete this line.
import Link from "next/link";
import { getPage, getTrail } from "@/lib/pages";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./json-ld";

/** Breadcrumbs, the page's only h1, dates and the matching JSON-LD, all from lib/pages.ts. */
export function PageHeader({ path, h1 }: { path: string; h1: string }) {
  const { article, updated } = getPage(path);
  const trail = getTrail(path);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(path)} />
      {article && <JsonLd data={articleJsonLd(path)} />}
      <nav aria-label="Breadcrumb" className="pt-10 text-sm text-zinc-700">
        <ol className="flex flex-wrap gap-2">
          {trail.map((page) => (
            <li key={page.path} className="flex gap-2">
              {page.path === path ? (
                <span aria-current="page">{page.name}</span>
              ) : (
                <>
                  <Link className="underline" href={page.path}>
                    {page.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
        {h1}
      </h1>
      {article && (
        <p className="mt-4 text-sm text-zinc-700">
          By{" "}
          {article.authorUrl ? (
            <a className="underline" href={article.authorUrl}>
              {article.author}
            </a>
          ) : (
            article.author
          )}
          . Published <time dateTime={article.published}>{article.published}</time>
          , updated <time dateTime={updated}>{updated}</time>.
        </p>
      )}
    </>
  );
}
