import { ServiceArt } from "@/components/graphics/ServiceArt";
import { SplitText } from "@/components/react-bits/SplitText";
import type { Term } from "@/content/service-pages/types";
import type { ServiceSlug } from "@/content/services";
import styles from "./Covers.module.css";

/** What a test looks at. The service's own drawing on the left, the list on the right. */
export function Covers({ slug, title, intro, items }: { slug: ServiceSlug; title: string; intro: string; items: readonly Term[] }) {
  const id = `${slug}-covers`;
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <SplitText id={id} text={title} className={styles.title} />
          <p className={styles.intro}>{intro}</p>
          <div className={styles.art}>
            <ServiceArt slug={slug} />
          </div>
        </div>
        <dl className={styles.items}>
          {items.map((item) => (
            <div key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
