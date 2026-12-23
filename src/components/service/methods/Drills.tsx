import { ServiceArt } from "@/components/graphics/ServiceArt";
import { StopButton } from "@/components/graphics/StageArt";
import { breachDrill } from "@/content/service-pages/breach-drill";
import { Section } from "../Section";
import styles from "./Steps.module.css";

const { title, intro, options } = breachDrill.drills;
const art = [<ServiceArt key="table" slug="breach-drill" />, <StopButton key="stop" />];

/** Two ways to practise: around a table, or against a real attack with a stop button. */
export function Drills() {
  return (
    <Section id="breach-drill-options" title={title} intro={intro} tone="mist">
      <ol className={styles.steps} data-count={options.length}>
        {options.map((option, index) => (
          <li key={option.title}>
            <div className={styles.art}>{art[index]}</div>
            <div className={styles.text}>
              <h3 className={styles.title}>{option.title}</h3>
              <ul className={styles.items}>
                {option.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
