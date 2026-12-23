import { useId } from "react";
import styles from "./Timeline.module.css";

const START = 2026;
const END = 2035;
const YEARS = Array.from({ length: END - START + 1 }, (_, index) => START + index);
/** The years the four entries fall on: now, 2028 to 2029, 2030 and 2035. */
const MARKED = [2026, 2028, 2030, 2035];

/** Chart units: 100 per year, so the drawing is to scale. */
const at = (year: number) => (year - START) * 100;
const share = (year: number) => `${((year - START) / (END - START)) * 100}%`;

type Entry = { when: string; source: string; text: string };

type Props = {
  events: readonly Entry[];
  /** Names the two lanes. The service page leaves them out, because its copy has no such words. */
  labels?: boolean;
};

/** Old algorithms run out while the new ones take over, with the four dates underneath. For dark backgrounds. */
export function Timeline({ events, labels = false }: Props) {
  const pattern = useId();
  return (
    <div>
      {/* The list below says the same in words. */}
      <div className={styles.chart} data-labels={labels} aria-hidden="true">
        {labels ? <p className={styles.laneOld}>RSA and elliptic-curve</p> : null}
        <svg viewBox={`0 0 ${at(END)} 20`} preserveAspectRatio="none" className={styles.lane}>
          <defs>
            <pattern id={pattern} width="9" height="20" patternUnits="userSpaceOnUse">
              <rect width="4" height="20" fill="#a98bff" />
            </pattern>
          </defs>
          <rect width={at(2030)} height="20" fill="#a98bff" />
          <path d={`M${at(2030)} 0L${at(END)} 8V12L${at(2030)} 20Z`} fill={`url(#${pattern})`} />
        </svg>
        {labels ? <p className={styles.laneNew}>Quantum-resistant</p> : null}
        <svg viewBox={`0 0 ${at(END)} 20`} preserveAspectRatio="none" className={styles.lane}>
          <path d={`M0 9L${at(2028)} 4L${at(2029)} 0H${at(END)}V20H${at(2029)}L${at(2028)} 16L0 11Z`} fill="var(--lime)" />
        </svg>
        <div className={styles.window} style={{ left: share(2028), width: `calc(${share(2029)} - ${share(2028)})` }} />
        {YEARS.map((year) => (
          <span key={year} className={styles.tick} style={{ left: share(year) }} data-event={MARKED.includes(year)} />
        ))}
      </div>

      <ol className={styles.events}>
        {events.map((entry) => (
          <li key={entry.when}>
            <p className={styles.when}>{entry.when}</p>
            <p className={styles.source}>{entry.source}</p>
            <p className={styles.text}>{entry.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
