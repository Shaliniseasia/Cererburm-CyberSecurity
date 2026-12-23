import { PageHero } from "@/components/layout/PageHero";
import { IndustryJump } from "@/components/pages/IndustryJump";
import { IndustrySection } from "@/components/pages/IndustrySection";
import { Closing } from "@/components/sections/Closing";
import { StructuredData } from "@/components/StructuredData";
import { industryIds } from "@/content/industries";
import { industriesPage } from "@/content/pages/industries";
import { routes } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, organization, webPage, website } from "@/lib/schema";
import styles from "./page.module.css";

const { title, description, hero, note, closing } = industriesPage;
const path = routes.industries;

export const metadata = pageMetadata({ title, description, path });

export default function IndustriesPage() {
  return (
    <>
      <StructuredData graph={[organization(), website(), webPage({ name: title, description, path }), breadcrumbs({ name: title, path })]} />
      <PageHero title={hero.title} lead={hero.lead} layout="stacked">
        <IndustryJump />
      </PageHero>
      {industryIds.map((id) => (
        <IndustrySection key={id} id={id} />
      ))}
      <div className={`container ${styles.note}`}>
        <p>{note}</p>
      </div>
      <Closing id="industries-contact" title={closing} />
    </>
  );
}
