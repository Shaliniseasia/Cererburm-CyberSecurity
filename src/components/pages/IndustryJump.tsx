import { IndustryArt } from "@/components/graphics/IndustryArt";
import { industries, industryIds } from "@/content/industries";
import { industriesPage } from "@/content/pages/industries";
import styles from "./IndustryJump.module.css";

/** The five industries side by side, as links to their sections further down. */
export function IndustryJump() {
  return (
    <nav aria-label={industriesPage.jump} className={styles.panel}>
      <ul className={styles.list}>
        {industryIds.map((id) => (
          <li key={id}>
            <a href={`#${id}`} className={styles.link}>
              <span className={styles.art}>
                <IndustryArt id={id} sizes="(min-width: 62rem) 14rem, (min-width: 36rem) 30vw, 6rem" eager />
              </span>
              <strong className={styles.name}>{industries[id].name}</strong>
              <span className={styles.stakes}>{industries[id].stakes}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
