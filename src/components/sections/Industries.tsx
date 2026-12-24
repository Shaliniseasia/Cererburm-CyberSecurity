import Link from "next/link";
import { IndustryTower } from "@/components/graphics/IndustryTower";
import { AccordionGallery } from "@/components/react-bits/AccordionGallery";
import { SplitText } from "@/components/react-bits/SplitText";
import { InView } from "@/components/ui/InView";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { industries as copy } from "@/content/home";
import { industries, industryIds } from "@/content/industries";
import { links } from "@/content/site";
import styles from "./Industries.module.css";

export function Industries() {
  const panels = industryIds.map((id) => ({
    id,
    content: (
      <>
        <div className={styles.light} />
        <InView className={styles.tower} bottom="-30%">
          <IndustryTower id={id} sizes="(min-width: 75rem) 20rem, 16rem" />
        </InView>
        <h3 className={styles.name}>
          <Link href={links.industry(id)}>{industries[id].name}</Link>
        </h3>
        <p className={styles.question}>{industries[id].question}</p>
        <span className={styles.arrow} aria-hidden="true">
          <PixelIcon name="arrow" pixel={2.25} />
        </span>
      </>
    ),
  }));

  return (
    <section id="industries" className={styles.section} aria-labelledby="industries-title">
      <div className="container">
        <SplitText id="industries-title" text={copy.title} className={styles.title} />
        <div className={styles.frame}>
          <AccordionGallery items={panels} className={styles.row} panelClassName={styles.panel} />
        </div>
      </div>
    </section>
  );
}
