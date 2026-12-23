import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Closing } from "@/components/sections/Closing";
import { StructuredData } from "@/components/StructuredData";
import { Button } from "@/components/ui/Button";
import type { ServicePageContent } from "@/content/service-pages/types";
import { services, type ServiceSlug } from "@/content/services";
import { shared } from "@/content/shared";
import { links, routes } from "@/content/site";
import { servicesPage } from "@/content/pages/services";
import { breadcrumbs, organization, service, webPage, website } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { Delivery } from "./Delivery";
import { FitTable } from "./FitTable";
import { NextSteps } from "./NextSteps";

export const serviceMetadata = (slug: ServiceSlug) => pageMetadata({ title: services[slug].name, description: services[slug].what, path: links.service(slug) });

type Props = {
  slug: ServiceSlug;
  content: ServicePageContent;
  /** The page from a sample report that hangs over the edge of the first screen. */
  sample: ReactNode;
  /** The two sections only this service has: why it matters, and how it is done. */
  children: ReactNode;
};

/** What all eight service pages share, in the order they share it. */
export function ServicePage({ slug, content, sample, children }: Props) {
  const { name, what } = services[slug];
  return (
    <>
      <StructuredData
        graph={[
          organization(),
          website(),
          webPage({ name, description: what, path: links.service(slug) }),
          breadcrumbs({ name: servicesPage.title, path: routes.services }, { name, path: links.service(slug) }),
          service(slug),
        ]}
      />
      <PageHero
        title={name}
        lead={what}
        back={{ href: routes.services, label: shared.allServices }}
        action={
          <Button href={routes.contact} tone="lime" size="l">
            {shared.bookCall}
          </Button>
        }
        overlap
      >
        {sample}
      </PageHero>
      {children}
      <Delivery id={`${slug}-delivery`} {...content.delivery} />
      <FitTable id={`${slug}-fit`} slug={slug} {...content.fit} />
      <NextSteps id={slug} begin={content.begin} together={content.together} />
      <Closing id={`${slug}-contact`} />
    </>
  );
}
