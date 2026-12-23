import Image from "next/image";
import files1 from "@/assets/graphics/files1.webp";
import files2 from "@/assets/graphics/files2.webp";
import files3 from "@/assets/graphics/files3.webp";
import { penetrationTesting } from "@/content/service-pages/penetration-testing";
import { Panel } from "../Panel";
import { Section } from "../Section";
import styles from "./WrongFile.module.css";

const { title, intro, steps, source } = penetrationTesting.climb;

/** The same rack of customer files three times: your own file comes up, the number changes, the neighbour's file comes up. */
const frames = [files1, files2, files3];

export function WrongFile() {
  return (
    <Section id="penetration-testing-flaw" title={title} intro={intro} source={source}>
      <Panel tone="violet">
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.label}>
              <Image src={frames[index]} alt="" sizes="(min-width: 62rem) 24rem, (min-width: 48rem) 40vw, 86vw" />
              <div className={styles.text}>
                <p className={styles.label}>{step.label}</p>
                <h3 className={styles.title}>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>
    </Section>
  );
}
