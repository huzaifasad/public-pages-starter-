// STARTER LAYOUT: unstyled on purpose. Design this project's own layout under DESIGN.md, then delete this line.
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>This page does not exist or has moved.</p>
      <Link href="/">Go to the {site.name} home page</Link>
    </main>
  );
}
