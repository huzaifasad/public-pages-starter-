// STARTER LAYOUT: unstyled on purpose. Design this project's own layout under DESIGN.md, then delete this line.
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
      <nav aria-label="Breadcrumb">
        <ol>
          {trail.map((page) => (
            <li key={page.path}>
              {page.path === path ? (
                <span aria-current="page">{page.name}</span>
              ) : (
                <>
                  <Link href={page.path}>{page.name}</Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1>{h1}</h1>
      {article && (
        <p>
          By{" "}
          {article.authorUrl ? (
            <a href={article.authorUrl}>{article.author}</a>
          ) : (
            article.author
          )}
          . Published{" "}
          <time dateTime={article.published}>{article.published}</time>, updated{" "}
          <time dateTime={updated}>{updated}</time>.
        </p>
      )}
    </>
  );
}
