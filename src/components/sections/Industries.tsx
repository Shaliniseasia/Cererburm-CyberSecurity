import Link from "next/link";
import { IndustryArt } from "@/components/graphics/IndustryArt";
import art from "@/components/graphics/IndustryArt.module.css";
import { SplitText } from "@/components/react-bits/SplitText";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { industries as copy } from "@/content/home";
import { industries, industryIds } from "@/content/industries";
import { links } from "@/content/site";
import styles from "./Industries.module.css";

export function Industries() {
  return (
    <section id="industries" className={styles.section} aria-labelledby="industries-title">
      <div className="container">
        <SplitText id="industries-title" text={copy.title} className={styles.title} />
        <ul className={styles.grid}>
          {industryIds.map((id) => (
            <li key={id} className={styles.card}>
              <div className={`${styles.light} ${art.light}`} data-industry={id} />
              <div className={styles.scene}>
                <div className={styles.picture}>
                  <IndustryArt id={id} marks sizes="(min-width: 64rem) 26rem, (min-width: 48rem) 40vw, 80vw" />
                </div>
              </div>
              <div className={styles.panel}>
                <div>
                  <h3 className={styles.name}>
                    <Link href={links.industry(id)}>{industries[id].name}</Link>
                  </h3>
                  <p className={styles.question}>{industries[id].question}</p>
                </div>
                <span className={styles.arrow} aria-hidden="true">
                  <PixelIcon name="arrow" pixel={2.25} />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
