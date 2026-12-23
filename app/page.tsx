import { JsonLd } from "@/components/json-ld";
import { homeJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata("/");

const modules = [
  {
    name: "Student records",
    text: "Keep student details, attendance, grades and performance reports in one searchable place.",
  },
  {
    name: "Fees and finance",
    text: "Handle fee collection, expenses and payroll, and produce financial reports.",
  },
  {
    name: "Timetables",
    text: "Create class, teacher and room schedules that do not clash.",
  },
  {
    name: "Learning and exams",
    text: "Share assignments and learning material, and run online exams.",
  },
  {
    name: "Admissions",
    text: "Take online applications, collect documents and approve new students step by step.",
  },
  {
    name: "Parent communication",
    text: "Send messages, announcements and progress reports to parents, students and teachers.",
  },
];

const questions = [
  {
    q: "Who is Skoolora for?",
    a: "Skoolora is for primary schools, secondary schools, colleges and universities. It is designed around schools in Pakistan, from a single campus to several branches.",
  },
  {
    q: "Do we need to buy servers or special hardware?",
    a: "No. Skoolora is cloud-based, so staff open it online and your school does not run its own server.",
  },
  {
    q: "Which languages does Skoolora support?",
    a: "Skoolora is designed with regional language options for Urdu, Sindhi and Punjabi, alongside English.",
  },
  {
    q: "How much does Skoolora cost?",
    a: "The price depends on the size of your school and the features you need. Contact us for a price for your school.",
  },
  {
    q: "Is training included?",
    a: "Skoolora provides training and help with setup through a support team in Pakistan.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <section className="py-16 sm:py-24">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            School management software for schools in Pakistan
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
            Skoolora is a school management system for schools in Pakistan. It
            brings student records, attendance, exams, timetables, fees,
            admissions and parent messages together in one online system.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 font-medium">
            <a
              className="rounded-full bg-emerald-800 px-6 py-3 text-white hover:bg-emerald-900"
              href={site.whatsapp}
            >
              Message us on WhatsApp
            </a>
            <a
              className="rounded-full border border-zinc-500 px-6 py-3 hover:bg-zinc-100"
              href={site.phoneHref}
            >
              Call {site.phone}
            </a>
          </div>
        </section>

        <section id="features" className="border-t border-zinc-200 py-16">
          <h2 className="text-3xl font-bold tracking-tight">
            What can a school manage with Skoolora?
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <li key={module.name}>
                <h3 className="text-lg font-semibold">{module.name}</h3>
                <p className="mt-2 leading-7 text-zinc-700">{module.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="questions" className="border-t border-zinc-200 py-16">
          <h2 className="text-3xl font-bold tracking-tight">
            Questions schools ask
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
            Contact Skoolora
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-zinc-700">
            Ask us about availability, a demonstration or a price for your
            school.
          </p>
          <address className="mt-6 grid gap-1 not-italic">
            <a className="w-fit py-2 underline" href={site.whatsapp}>
              WhatsApp: {site.phone}
            </a>
            <a className="w-fit py-2 underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <span className="py-2">
              {site.area}, {site.city}, {site.country}
            </span>
          </address>
        </section>
      </main>
    </>
  );
}
