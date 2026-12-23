import type { Metadata } from "next";
import { getPage, getTrail } from "./pages";
import { site } from "./site";

export const absoluteUrl = (path: string) =>
  path === "/" ? site.url : `${site.url}${path}`;

/** Use in every page: `export const metadata = pageMetadata("/path")`. */
export function pageMetadata(path: string): Metadata {
  const { title, description, updated, article } = getPage(path);
  const fullTitle = `${title} | ${site.name}`;
  const shared = {
    url: path,
    siteName: site.name,
    title: fullTitle,
    description,
    locale: site.locale,
    // Needed on every page: setting openGraph here drops the image inherited from app/.
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name}: ${site.tagline}`,
      },
    ],
  };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: updated,
        }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

const organizationId = `${site.url}/#organization`;

/** Home page only. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: site.url,
      logo: absoluteUrl(site.logo),
      description: site.description,
      email: site.email,
      ...(site.phone && { telephone: site.phone }),
      ...(site.address && {
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressCountry: site.address.countryCode,
        },
      }),
      ...(site.sameAs.length > 0 && { sameAs: site.sameAs }),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: site.lang,
      publisher: { "@id": organizationId },
    },
  ],
};

export function breadcrumbJsonLd(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: getTrail(path).map((page, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: page.name,
      item: absoluteUrl(page.path),
    })),
  };
}

export function articleJsonLd(path: string) {
  const { title, description, updated, article } = getPage(path);
  if (!article) throw new Error(`${path} has no article details in lib/pages.ts`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    image: absoluteUrl("/opengraph-image"),
    datePublished: article.published,
    dateModified: updated,
    author: {
      "@type": "Person",
      name: article.author,
      ...(article.authorUrl && { url: article.authorUrl }),
    },
    publisher: { "@type": "Organization", "@id": organizationId, name: site.name },
    mainEntityOfPage: absoluteUrl(path),
  };
}
