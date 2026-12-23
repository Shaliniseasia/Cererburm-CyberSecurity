import { BriefArt } from "@/components/graphics/BriefArt";
import { SplitText } from "@/components/react-bits/SplitText";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { contactPage } from "@/content/pages/contact";
import styles from "./BriefPoints.module.css";

const { title, items, note } = contactPage.help;

export function BriefPoints() {
  return (
    <section className={styles.section} aria-labelledby="brief-title">
      <div className="container">
        <SplitText id="brief-title" text={title} className={styles.title} />
        <ol className={styles.points}>
          {items.map((item, index) => (
            <li key={item}>
              <div className={styles.art}>
                <BriefArt point={index} />
              </div>
              <p className={styles.text}>{item}</p>
            </li>
          ))}
        </ol>
        <p className={styles.note}>
          <span className={styles.icon}>
            <PixelIcon name="lock" pixel={2.5} />
          </span>
          {note}
        </p>
      </div>
    </section>
  );
}
