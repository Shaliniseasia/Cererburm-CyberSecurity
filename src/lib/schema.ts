import { services, serviceSlugs, type ServiceSlug } from "@/content/services";
import { links, routes, site } from "@/content/site";

/** Structured data for search engines. It only repeats facts that are visible on the site. */
const absolute = (path: string) => `${site.url}${path}`;
const organizationId = absolute("/#organization");
const websiteId = absolute("/#website");

type Page = { type?: "WebPage" | "CollectionPage" | "ContactPage"; name: string; description: string; path: string };

export const organization = () => ({
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: absolute(routes.home),
  logo: absolute("/brand/cerebrum-logo.svg"),
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postcode,
    addressCountry: "IN",
  },
});

export const website = () => ({
  "@type": "WebSite",
  "@id": websiteId,
  url: absolute(routes.home),
  name: site.name,
  publisher: { "@id": organizationId },
  inLanguage: "en",
});

export const webPage = ({ type = "WebPage", name, description, path }: Page) => ({
  "@type": type,
  "@id": `${absolute(path)}#webpage`,
  url: absolute(path),
  name,
  description,
  isPartOf: { "@id": websiteId },
  about: { "@id": organizationId },
  inLanguage: "en",
});

/** The way down from the homepage. The last step is the page itself. */
export const breadcrumbs = (...steps: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: site.name, path: routes.home }, ...steps].map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: absolute(path),
  })),
});

export const service = (slug: ServiceSlug) => ({
  "@type": "Service",
  "@id": `${absolute(links.service(slug))}#service`,
  name: services[slug].name,
  description: services[slug].what,
  url: absolute(links.service(slug)),
  provider: { "@id": organizationId },
});

export const serviceList = () => ({
  "@type": "ItemList",
  itemListElement: serviceSlugs.map((slug, index) => ({ "@type": "ListItem", position: index + 1, item: service(slug) })),
});
