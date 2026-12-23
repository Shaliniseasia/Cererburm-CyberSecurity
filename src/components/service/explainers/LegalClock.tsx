import { breachDrill } from "@/content/service-pages/breach-drill";
import { Panel } from "../Panel";
import { Section } from "../Section";
import styles from "./LegalClock.module.css";

const { title, intro, events, sources } = breachDrill.clock;

/** Every tick is real: 24 hours, then 48 hours, then the remaining 27 days of a month. */
const spans = [
  { ticks: 24, major: 6, unit: "hour" },
  { ticks: 48, major: 6, unit: "hour" },
  { ticks: 27, major: 7, unit: "day" },
];

export function LegalClock() {
  return (
    <Section id="breach-drill-clock" title={title} intro={intro} source={sources}>
      <Panel tone="abyss" className={styles.panel}>
        <div className={styles.ruler} aria-hidden="true">
          {spans.map((span, index) => (
            <svg key={index} viewBox={`0 0 ${span.ticks} 10`} preserveAspectRatio="none" data-unit={span.unit}>
              <path className={styles.minor} d={Array.from({ length: span.ticks }, (_, tick) => (tick % span.major ? `M${tick} 5.5V10` : "")).join("")} />
              <path className={styles.major} d={Array.from({ length: span.ticks }, (_, tick) => (tick % span.major ? "" : `M${tick} 0V10`)).join("")} />
            </svg>
          ))}
        </div>
        <ol className={styles.events}>
          {events.map((event) => (
            <li key={event.when}>
              <p className={styles.when}>{event.when}</p>
              <p className={styles.source}>{event.source}</p>
              <p className={styles.text}>{event.text}</p>
            </li>
          ))}
        </ol>
      </Panel>
    </Section>
  );
}
