import { PageHero } from "@/components/layout/PageHero";
import { BriefPoints } from "@/components/pages/BriefPoints";
import { ContactBlock } from "@/components/pages/ContactBlock";
import { ContactDetails } from "@/components/pages/ContactDetails";
import { StructuredData } from "@/components/StructuredData";
import { Button } from "@/components/ui/Button";
import { contactPage } from "@/content/pages/contact";
import { links, routes } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, organization, webPage, website } from "@/lib/schema";
import styles from "./page.module.css";

const { title, description, hero } = contactPage;
const path = routes.contact;

export const metadata = pageMetadata({ title, description, path });

export default function ContactPage() {
  return (
    <>
      <StructuredData graph={[organization(), website(), webPage({ type: "ContactPage", name: title, description, path }), breadcrumbs({ name: title, path })]} />
      <div className={styles.first}>
        <PageHero
          title={hero.title}
          lead={hero.lead}
          action={
            <Button href={links.writeToUs} tone="lime" size="l" className={styles.write}>
              {hero.cta}
            </Button>
          }
        >
          <ContactBlock state="waiting" className={styles.block} />
        </PageHero>
      </div>
      <ContactDetails />
      <BriefPoints />
    </>
  );
}
