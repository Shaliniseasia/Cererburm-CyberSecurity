import Link from "next/link";
import { IndustryArt } from "@/components/graphics/IndustryArt";
import art from "@/components/graphics/IndustryArt.module.css";
import { SplitText } from "@/components/react-bits/SplitText";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { fit } from "@/content/fit";
import { industries, type IndustryId } from "@/content/industries";
import { services, serviceSlugs } from "@/content/services";
import { links } from "@/content/site";
import styles from "./IndustrySection.module.css";

/** One industry: what is at stake, the question we would ask, and every service that fits it strongly, with the reason. */
export function IndustrySection({ id }: { id: IndustryId }) {
  const industry = industries[id];
  const strong = serviceSlugs.filter((slug) => fit[slug][id].level === "Strong");
  return (
    <section id={id} tabIndex={-1} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <SplitText id={`${id}-title`} text={industry.name} className={styles.title} />
          <p className={styles.stake}>{industry.atStake}</p>
          {"note" in industry ? <p className={styles.note}>{industry.note}</p> : null}
        </div>

        <div className={styles.side}>
          <div className={`${styles.card} ${art.light}`} data-industry={id}>
            <div className={styles.scene}>
              <div className={styles.picture}>
                <IndustryArt id={id} marks sizes="(min-width: 62rem) 26rem, (min-width: 36rem) 24rem, 78vw" />
              </div>
            </div>
            <p className={styles.question}>{industry.question}</p>
          </div>
        </div>

        <div className={styles.body}>
          <p className={styles.start}>{industry.start}</p>
          <dl className={styles.services}>
            {strong.map((slug) => (
              <div key={slug} className={styles.service}>
                <dt>
                  <Link href={links.service(slug)}>{services[slug].shortName}</Link>
                </dt>
                <dd>{fit[slug][id].why}</dd>
                <dd className={styles.arrow} aria-hidden="true">
                  <PixelIcon name="arrow" pixel={2} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
