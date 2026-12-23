/**
 * Company details and every address the site links to.
 * Change a destination here and it changes everywhere.
 */
import type { IndustryId } from "./industries";
import type { ServiceSlug } from "./services";

/** Public address of the site: canonical URLs, sitemap, robots, social cards and structured data. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cerebrum-infotech-web.pages.dev";

const enquiry = [
  "What we would like looked at:",
  "",
  "Who is asking for it, and by when:",
  "",
  "Best time to call, with time zone:",
  "",
].join("\n");

export const site = {
  name: "Cerebrum Infotech",
  url: SITE_URL,
  title: "Cerebrum Infotech: security testing, reviews and 24/7 monitoring",
  description:
    "Cerebrum Infotech tests, reviews and watches software for banking, MedTech, enterprise platforms, logistics and construction. Every job ends with a fix and a retest.",
  email: "info@cerebruminfotech.com",
  phone: "+91-7717300308",
  address: { street: "C-136, Industrial Area, Phase 8", city: "Mohali", postcode: "160071", country: "India" },
} as const;

/** The same addresses as on the live site, so nothing that already links to them breaks. */
export const routes = {
  home: "/",
  services: "/services/",
  industries: "/industries/",
  howWeWork: "/how-we-work/",
  contact: "/contact/",
} as const;

export const links = {
  email: `mailto:${site.email}`,
  phone: `tel:${site.phone.replace(/-/g, "")}`,
  /** Opens an email that already asks the three things that help with an answer. */
  writeToUs: `mailto:${site.email}?subject=${encodeURIComponent("Scoping call")}&body=${encodeURIComponent(enquiry)}`,
  service: (slug: ServiceSlug) => `${routes.services}${slug}/`,
  industry: (id: IndustryId) => `${routes.industries}#${id}`,
  reportWeakness: "/.well-known/security.txt",
} as const;

export const navigation = [
  { label: "Services", href: routes.services },
  { label: "Industries", href: routes.industries },
  { label: "How we work", href: routes.howWeWork },
] as const;
