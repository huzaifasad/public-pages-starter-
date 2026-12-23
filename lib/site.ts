// START HERE FOR A NEW PROJECT.
// Single source for brand facts. Visible text, metadata and JSON-LD all read from here.
// Every value must be true and checkable. Leave an optional value empty rather than guess.
type Site = {
  name: string;
  /** Final host, with or without www, no slash at the end. The other host must redirect here. */
  url: string;
  /** What it is, for whom, where. Used on the social image. */
  tagline: string;
  description: string;
  /** Language of the pages, for <html lang>. */
  lang: string;
  /** Open Graph locale, such as en_US or ur_PK. */
  locale: string;
  /** File in public/. */
  logo: string;
  email: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  area: string;
  city: string;
  country: string;
  /** Two-letter ISO country code. */
  countryCode: string;
  /** Official profiles you own (LinkedIn, Facebook, YouTube and so on). They help engines tell you apart from similar names. */
  sameAs: string[];
  /** Tokens from Google Search Console and Bing Webmaster Tools. */
  verification: { google: string; bing: string };
};

export const site: Site = {
  name: "Skoolora",
  url: "https://www.skoolora.com",
  tagline: "School management software for schools in Pakistan",
  description:
    "Skoolora is a school management system for schools in Pakistan. Manage student records, attendance, exams, timetables, fees, admissions and parent messages in one place.",
  lang: "en",
  locale: "en_US",
  logo: "/logo.png",
  email: "info@skoolora.com",
  phone: "+92 310 9602985",
  phoneHref: "tel:+923109602985",
  whatsapp: "https://wa.me/923109602985",
  area: "Blue Area",
  city: "Islamabad",
  country: "Pakistan",
  countryCode: "PK",
  sameAs: [],
  verification: { google: "", bing: "" },
};
