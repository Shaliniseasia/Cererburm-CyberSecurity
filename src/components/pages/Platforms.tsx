import Link from "next/link";
import { IndustryArt } from "@/components/graphics/IndustryArt";
import art from "@/components/graphics/IndustryArt.module.css";
import { SplitText } from "@/components/react-bits/SplitText";
import { servicesPage } from "@/content/pages/services";
import { links } from "@/content/site";
import styles from "./Platforms.module.css";

const { title, intro, items, note } = servicesPage.platforms;

/** The slabs are the platform. The lime block is what a client adds on top, which is the part that gets checked. */
export function Platforms() {
  return (
    <section className={styles.section} aria-labelledby="platforms-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <SplitText id="platforms-title" text={title} className={styles.title} />
          <p className={styles.intro}>{intro}</p>
          <div className={`${styles.picture} ${art.light}`} data-industry="enterprise-platforms">
            <IndustryArt id="enterprise-platforms" sizes="(min-width: 62rem) 24rem, (min-width: 36rem) 20rem, 60vw" />
          </div>
        </div>
        <div>
          <dl className={styles.items}>
            {items.map(({ name, text, start: [one, two] }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
                <dd className={styles.start}>
                  Start with <Link href={links.service(one.slug)}>{one.label}</Link> or <Link href={links.service(two.slug)}>{two.label}</Link>
                </dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>{note}</p>
        </div>
      </div>
    </section>
  );
}
