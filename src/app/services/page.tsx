import Image from "next/image";
import rack from "@/assets/graphics/rack.webp";
import { PageHero } from "@/components/layout/PageHero";
import { FitMatrix } from "@/components/pages/FitMatrix";
import { Platforms } from "@/components/pages/Platforms";
import { ServiceIndex } from "@/components/pages/ServiceIndex";
import { Closing } from "@/components/sections/Closing";
import { StructuredData } from "@/components/StructuredData";
import { servicesPage } from "@/content/pages/services";
import { routes } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, organization, serviceList, webPage, website } from "@/lib/schema";

const { title, description, hero, closing } = servicesPage;
const path = routes.services;

export const metadata = pageMetadata({ title, description, path });

export default function ServicesPage() {
  return (
    <>
      <StructuredData graph={[organization(), website(), webPage({ type: "CollectionPage", name: title, description, path }), breadcrumbs({ name: title, path }), serviceList()]} />
      <PageHero title={hero.title} lead={hero.lead}>
        {/* Eight blades, one lifted out: take one on its own, or join several. */}
        <Image src={rack} alt="" sizes="(min-width: 62rem) 40rem, 90vw" preload />
      </PageHero>
      <ServiceIndex />
      <Platforms />
      <FitMatrix />
      <Closing id="services-contact" title={closing} framed />
    </>
  );
}
