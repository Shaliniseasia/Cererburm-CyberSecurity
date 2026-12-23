import { DataArt } from "@/components/graphics/WorkArt";
import { SplitText } from "@/components/react-bits/SplitText";
import { howWeWorkPage } from "@/content/pages/how-we-work";
import styles from "./DataRules.module.css";

const { title, items } = howWeWorkPage.data;

export function DataRules() {
  return (
    <section className={styles.section} aria-labelledby="data-title">
      <div className="container">
        <SplitText id="data-title" text={title} className={styles.title} />
        <dl className={styles.rules}>
          {items.map(({ term, text }, index) => (
            <div key={term}>
              <dt>
                <span className={styles.art}>
                  <DataArt rule={index} />
                </span>
                {term}
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
