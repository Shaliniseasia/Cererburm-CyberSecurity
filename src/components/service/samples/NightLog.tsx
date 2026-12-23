import { monitoring } from "@/content/service-pages/24x7-monitoring";
import { SampleCard } from "../SampleCard";
import styles from "./NightLog.module.css";

const { entries, ...card } = monitoring.sample;

export function NightLog() {
  return (
    <SampleCard {...card} tone="closed">
      <ol className={styles.log}>
        {entries.map((entry) => (
          <li key={entry.time} data-who={entry.who}>
            <span className={styles.time}>{entry.time}</span> <strong className={styles.text}>{entry.text}</strong> <span className={styles.who}>{entry.who}</span>
          </li>
        ))}
      </ol>
    </SampleCard>
  );
}
