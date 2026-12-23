import { Timeline } from "@/components/graphics/Timeline";
import { quantumSecurity } from "@/content/service-pages/quantum-security";
import { Panel } from "../Panel";
import { Section } from "../Section";
import styles from "./Dates.module.css";

const { title, intro, events, sources } = quantumSecurity.dates;

export function Dates() {
  return (
    <Section id="quantum-security-dates" title={title} intro={intro} source={sources}>
      <Panel tone="abyss" className={styles.panel}>
        <Timeline events={events} />
      </Panel>
    </Section>
  );
}
