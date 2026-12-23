import type { Metadata } from "next";
import { site } from "@/content/site";

/** Title, description, canonical address and social card for one page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: site.name, title: fullTitle, description, locale: "en_IN" },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
