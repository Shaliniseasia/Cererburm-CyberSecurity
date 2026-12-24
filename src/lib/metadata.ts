import type { Metadata } from "next";
import social from "@/assets/social.jpg";
import { site } from "@/content/site";

/** The picture a shared link shows. A page that sets its own openGraph loses inherited images, so every page names this one. */
export const socialImage = {
  url: social.src,
  width: social.width,
  height: social.height,
  type: "image/jpeg",
  alt: "A city of dark violet glass blocks. Pink light leaks out of the gaps, and a lime block has closed one of them. Small gaps let attackers in. We find them first.",
};

/** Title, description, canonical address and social card for one page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: site.name, title: fullTitle, description, locale: "en_IN", images: [socialImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [socialImage] },
  };
}
