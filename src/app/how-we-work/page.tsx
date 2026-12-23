import { PageHero } from "@/components/layout/PageHero";
import { DataRules } from "@/components/pages/DataRules";
import { Roles } from "@/components/pages/Roles";
import { SixSteps } from "@/components/pages/SixSteps";
import { Closing } from "@/components/sections/Closing";
import { StructuredData } from "@/components/StructuredData";
import { howWeWorkPage } from "@/content/pages/how-we-work";
import { routes } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, organization, webPage, website } from "@/lib/schema";

const { title, description, hero } = howWeWorkPage;
const path = routes.howWeWork;

export const metadata = pageMetadata({ title, description, path });

export default function HowWeWorkPage() {
  return (
    <>
      <StructuredData graph={[organization(), website(), webPage({ name: title, description, path }), breadcrumbs({ name: title, path })]} />
      <PageHero title={hero.title} lead={hero.lead} layout="stacked">
        <SixSteps />
      </PageHero>
      <Roles />
      <DataRules />
      <Closing id="how-contact" framed />
    </>
  );
}
