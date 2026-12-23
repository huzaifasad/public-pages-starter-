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
  /** Optional, in international form: "+00 000 0000000". */
  phone?: string;
  /** Optional: "https://wa.me/<number>". */
  whatsapp?: string;
  /** Optional. Only a real address. countryCode is the two-letter ISO code. */
  address?: { street: string; city: string; country: string; countryCode: string };
  /** Official profiles you own (LinkedIn, Facebook, YouTube and so on). They help engines tell you apart from similar names. */
  sameAs: string[];
  /** Tokens from Google Search Console and Bing Webmaster Tools. */
  verification: { google: string; bing: string };
};

export const site: Site = {
  // The check treats example.com as "template not filled in yet".
  name: "Your Brand",
  url: "https://www.example.com",
  tagline: "TODO what it is, for whom and where",
  description: "TODO one or two true sentences: what it is, who it is for and where.",
  lang: "en",
  locale: "en_US",
  logo: "/logo.png",
  email: "hello@example.com",
  sameAs: [],
  verification: { google: "", bing: "" },
};
