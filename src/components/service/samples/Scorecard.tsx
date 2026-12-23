import { breachDrill } from "@/content/service-pages/breach-drill";
import { SampleCard } from "../SampleCard";
import styles from "./Scorecard.module.css";

const { stages, ...card } = breachDrill.sample;

const total = stages.reduce((sum, stage) => sum + stage.minutes, 0);
const longest = Math.max(...stages.map((stage) => stage.minutes));

/** Each bar starts where the one before it ended, so the whole drill reads from left to right. */
const rows = stages.map((stage, index) => ({ ...stage, start: stages.slice(0, index).reduce((sum, earlier) => sum + earlier.minutes, 0) }));

export function Scorecard() {
  return (
    <SampleCard {...card}>
      <ol className={styles.rows}>
        {rows.map((row) => (
          <li key={row.name} data-longest={row.minutes === longest}>
            <p className={styles.name}>{row.name}</p>
            <svg className={styles.bar} viewBox={`0 0 ${total} 10`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <rect className={styles.track} width={total} height="10" />
              <rect className={styles.time} x={row.start} width={row.minutes} height="10" />
            </svg>
            <p className={styles.minutes}>{row.label}</p>
          </li>
        ))}
      </ol>
    </SampleCard>
  );
}
