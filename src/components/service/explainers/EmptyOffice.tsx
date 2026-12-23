import { monitoring } from "@/content/service-pages/24x7-monitoring";
import { Panel } from "../Panel";
import { Section } from "../Section";
import styles from "./EmptyOffice.module.css";

const { title, intro, days, scale, office, empty, source } = monitoring.week;

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);
const isOffice = (day: number, hour: number) => day < 5 && hour >= 9 && hour < 17;
/** The alert from the introduction: nine in the evening on Friday. */
const isAlert = (day: number, hour: number) => day === 4 && hour === 21;

/** One window for each of the 168 hours in a week, lit while someone is at work. */
export function EmptyOffice() {
  return (
    <Section id="24x7-monitoring-week" title={title} intro={intro} source={source}>
      <Panel tone="abyss" className={styles.panel}>
        <div className={styles.week}>
          <ul className={styles.days}>
            {days.map((day) => (
              <li key={day}>{day}</li>
            ))}
          </ul>
          <div className={styles.windows} aria-hidden="true">
            {days.map((day, row) =>
              HOURS.map((hour) => <span key={`${day}${hour}`} data-lit={isOffice(row, hour)} data-alert={isAlert(row, hour)} />),
            )}
          </div>
          <ul className={styles.scale}>
            {scale.map((label, index) => (
              <li key={index}>{label}</li>
            ))}
          </ul>
        </div>
        <ul className={styles.legend}>
          <li data-lit="true">{office}</li>
          <li data-lit="false">{empty}</li>
        </ul>
      </Panel>
    </Section>
  );
}
