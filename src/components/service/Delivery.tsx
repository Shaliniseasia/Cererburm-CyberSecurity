import type { CSSProperties } from "react";
import { SplitText } from "@/components/react-bits/SplitText";
import { InView } from "@/components/ui/InView";
import type { ServicePageContent } from "@/content/service-pages/types";
import { shared } from "@/content/shared";
import styles from "./Delivery.module.css";

type Props = ServicePageContent["delivery"] & { id: string };

/** The job as a chart, then what is handed over. Solid bright bars have a set length; dimmer bars thin out, because their end is up to you. */
export function Delivery({ id, phases, items, note }: Props) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className="container">
        <div className={styles.head}>
          <SplitText id={id} text={shared.delivery.title} className={styles.title} />
          <p className={styles.key}>{shared.delivery.key}</p>
        </div>

        <InView>
          <ol className={styles.phases}>
            {phases.map((phase) => (
              <li key={phase.title} style={{ "--length": phase.length } as CSSProperties} data-fixed={phase.fixed}>
                <strong>{phase.title}</strong>
                <span className={styles.when}>{phase.when}</span>
              </li>
            ))}
          </ol>
        </InView>

        <dl className={styles.items}>
          {items.map((item) => (
            <div key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.note}>{note}</p>
      </div>
    </section>
  );
}
