import { PartArt } from "@/components/graphics/WorkArt";
import { SplitText } from "@/components/react-bits/SplitText";
import { howWeWorkPage } from "@/content/pages/how-we-work";
import styles from "./Roles.module.css";

const { title, intro, items } = howWeWorkPage.roles;

/** Four parts of one job. Ours comes first and is the only one in lime. */
export function Roles() {
  return (
    <section className={styles.section} aria-labelledby="roles-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <SplitText id="roles-title" text={title} className={styles.title} />
          <p className={styles.intro}>{intro}</p>
        </div>
        <dl className={styles.rows}>
          {items.map(({ term, text }, index) => (
            <div key={term} className={styles.row}>
              <dt>
                <span className={styles.art}>
                  <PartArt part={index} />
                </span>
                <span className={styles.term}>{term}</span>
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
