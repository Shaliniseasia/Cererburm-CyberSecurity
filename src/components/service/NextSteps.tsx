import type { ServiceSlug } from "@/content/services";
import { shared } from "@/content/shared";
import { ServiceCell } from "./ServiceCell";
import styles from "./NextSteps.module.css";

/** How a job starts, and which two services it is usually booked with. */
export function NextSteps({ id, begin, together }: { id: string; begin: readonly string[]; together: readonly ServiceSlug[] }) {
  return (
    <div className={styles.band}>
      <div className={`container ${styles.grid}`}>
        <section aria-labelledby={`${id}-begin`}>
          <h2 id={`${id}-begin`} className={styles.title}>
            {shared.begin}
          </h2>
          <ol className={styles.steps}>
            {begin.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <section aria-labelledby={`${id}-together`}>
          <h2 id={`${id}-together`} className={styles.title}>
            {shared.together}
          </h2>
          <ul className={styles.services}>
            {together.map((slug) => (
              <li key={slug}>
                <ServiceCell slug={slug} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
