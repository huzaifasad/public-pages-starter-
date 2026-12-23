// STARTER LAYOUT: a plain wireframe, not a design. Redesign it under DESIGN.md, then delete this line.
import { JsonLd } from "@/components/json-ld";
import { homeJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata("/");

// Replace every TODO with true, checkable text. Delete a section you cannot fill honestly.
const features = [
  { name: "TODO feature one", text: "TODO what it does and who it helps, in one or two sentences." },
  { name: "TODO feature two", text: "TODO what it does and who it helps, in one or two sentences." },
  { name: "TODO feature three", text: "TODO what it does and who it helps, in one or two sentences." },
];

// Real questions from calls, messages and email. The first sentence gives the answer.
const questions = [
  { q: `TODO Who is ${site.name} for?`, a: "TODO a direct answer first, then the detail." },
  { q: `TODO How much does ${site.name} cost?`, a: "TODO the real price, or what it depends on." },
  { q: `TODO How do I start with ${site.name}?`, a: "TODO the real steps." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <section className="py-16 sm:py-24">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            TODO main search phrase, for whom and where
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
            {site.name} is TODO what it is, who it is for and where, in two
            plain sentences that a chatbot could quote.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 font-medium">
            <a
              className="rounded-full bg-emerald-800 px-6 py-3 text-white hover:bg-emerald-900"
              href={`mailto:${site.email}`}
            >
              Email us
            </a>
            {site.phone && (
              <a
                className="rounded-full border border-zinc-500 px-6 py-3 hover:bg-zinc-100"
                href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
              >
                Call {site.phone}
              </a>
            )}
          </div>
        </section>

        <section id="features" className="border-t border-zinc-200 py-16">
          <h2 className="text-3xl font-bold tracking-tight">
            What can you do with {site.name}?
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li key={feature.name}>
                <h3 className="text-lg font-semibold">{feature.name}</h3>
                <p className="mt-2 leading-7 text-zinc-700">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="questions" className="border-t border-zinc-200 py-16">
          <h2 className="text-3xl font-bold tracking-tight">
            Questions people ask
          </h2>
          <div className="mt-10 grid max-w-3xl gap-8">
            {questions.map((item) => (
              <div key={item.q}>
                <h3 className="text-lg font-semibold">{item.q}</h3>
                <p className="mt-2 leading-7 text-zinc-700">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="border-t border-zinc-200 py-16">
          <h2 className="text-3xl font-bold tracking-tight">
            Contact {site.name}
          </h2>
          <address className="mt-6 grid gap-1 not-italic">
            <a className="w-fit py-2 underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            {site.whatsapp && (
              <a className="w-fit py-2 underline" href={site.whatsapp}>
                Message us on WhatsApp
              </a>
            )}
            {site.address && (
              <span className="py-2">
                {site.address.street}, {site.address.city}, {site.address.country}
              </span>
            )}
          </address>
        </section>
      </main>
    </>
  );
}
