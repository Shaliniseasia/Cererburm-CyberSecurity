import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/content/services";
import { links, routes, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.values(routes), ...serviceSlugs.map(links.service)].map((path) => ({ url: `${site.url}${path}` }));
}
