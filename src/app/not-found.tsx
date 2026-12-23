import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactBlock } from "@/components/pages/ContactBlock";
import { Closing } from "@/components/sections/Closing";
import { Button } from "@/components/ui/Button";
import { notFoundPage } from "@/content/pages/not-found";
import { routes, site } from "@/content/site";

const { title, description, heading, text, cta } = notFoundPage;

/** Next.js adds "noindex" to this page by itself. */
export const metadata: Metadata = { title: `${title} | ${site.name}`, description, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <>
      <PageHero
        title={heading}
        lead={text}
        action={
          <Button href={routes.services} tone="lime" size="l">
            {cta}
          </Button>
        }
      >
        {/* The piece is not where it should be. It has moved. */}
        <ContactBlock state="moved" />
      </PageHero>
      <Closing id="not-found-contact" framed />
    </>
  );
}
