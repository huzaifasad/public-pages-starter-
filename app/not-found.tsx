// STARTER LAYOUT: a plain wireframe, not a design. Redesign it under DESIGN.md, then delete this line.
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-24">
      <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-zinc-700">
        This page does not exist or has moved.
      </p>
      <Link className="mt-6 inline-block py-2 underline" href="/">
        Go to the {site.name} home page
      </Link>
    </main>
  );
}
