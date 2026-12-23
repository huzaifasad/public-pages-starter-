// STARTER LAYOUT: unstyled on purpose. Design this project's own layout under DESIGN.md, then delete this line.
import { JsonLd } from "@/components/json-ld";
import { homeJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata("/");

// Replace every TODO with true, checkable text. Delete a section you cannot fill honestly.
const features = [
  {
    name: "TODO feature one",
    text: "TODO what it does and who it helps, in one or two sentences.",
  },
  {
    name: "TODO feature two",
    text: "TODO what it does and who it helps, in one or two sentences.",
  },
  {
    name: "TODO feature three",
    text: "TODO what it does and who it helps, in one or two sentences.",
  },
];

// Real questions from calls, messages and email. The first sentence gives the answer.
const questions = [
  {
    q: `TODO Who is ${site.name} for?`,
    a: "TODO a direct answer first, then the detail.",
  },
  {
    q: `TODO How much does ${site.name} cost?`,
    a: "TODO the real price, or what it depends on.",
  },
  { q: `TODO How do I start with ${site.name}?`, a: "TODO the real steps." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <main>
        <section>
          <h1>TODO main search phrase, for whom and where</h1>
          <p>
            {site.name} is TODO what it is, who it is for and where, in two
            plain sentences that a chatbot could quote.
          </p>
          <div>
            <a href={`mailto:${site.email}`}>Email us</a>
            {site.phone && (
              <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>
                Call {site.phone}
              </a>
            )}
          </div>
        </section>

        <section id="features">
          <h2>What can you do with {site.name}?</h2>
          <ul>
            {features.map((feature) => (
              <li key={feature.name}>
                <h3>{feature.name}</h3>
                <p>{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="questions">
          <h2>Questions people ask</h2>
          <div>
            {questions.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact {site.name}</h2>
          <address>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.whatsapp && (
              <a href={site.whatsapp}>Message us on WhatsApp</a>
            )}
            {site.address && (
              <span>
                {site.address.street}, {site.address.city},{" "}
                {site.address.country}
              </span>
            )}
          </address>
        </section>
      </main>
    </>
  );
}
