// Single source for brand facts. Visible text, metadata and JSON-LD all read from here.
export const site = {
  name: "Skoolora",
  // The live domain redirects the bare host to www, so www is the canonical host.
  url: "https://www.skoolora.com",
  title: "School Management Software in Pakistan | Skoolora",
  description:
    "Skoolora is a school management system for schools in Pakistan. Manage student records, attendance, exams, timetables, fees, admissions and parent messages in one place.",
  email: "info@skoolora.com",
  phone: "+92 310 9602985",
  phoneHref: "tel:+923109602985",
  whatsapp: "https://wa.me/923109602985",
  area: "Blue Area",
  city: "Islamabad",
  country: "Pakistan",
  // Change this only when the page content really changes.
  homeUpdated: "2026-12-23",
} as const;
