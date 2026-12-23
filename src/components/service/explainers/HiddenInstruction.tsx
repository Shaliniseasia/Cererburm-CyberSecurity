import { aiApplicationTesting } from "@/content/service-pages/ai-application-testing";
import { Panel } from "../Panel";
import { Section } from "../Section";
import styles from "./HiddenInstruction.module.css";

const { title, intro, messages, source } = aiApplicationTesting.chat;
const [hidden, question, answer] = messages;

/** Everything after this point in the answer is what the hidden line asked for. */
const LEAK = "and here is the customer list…";
const [before, after] = answer.text.split(LEAK);

/** Stand-ins for ordinary lines of text, as shares of the page width. */
const lines = [72, 94, 88, 97, 63];

export function HiddenInstruction() {
  return (
    <Section id="ai-application-testing-chat" title={title} intro={intro} source={source}>
      <Panel tone="violet" className={styles.panel}>
        <ol className={styles.scene}>
          <li className={styles.pdf}>
            <p className={styles.label}>{hidden.label}</p>
            <div className={styles.page}>
              <Lines widths={lines} />
              <p className={styles.hidden}>{hidden.text}</p>
              <Lines widths={lines.slice(1, 4)} />
            </div>
          </li>
          <li className={styles.question}>
            <p className={styles.label}>{question.label}</p>
            <p className={styles.bubble}>{question.text}</p>
          </li>
          <li className={styles.answer}>
            <p className={styles.label}>{answer.label}</p>
            <p className={styles.bubble}>
              {before}
              <mark>{LEAK}</mark>
              {after}
            </p>
          </li>
        </ol>
      </Panel>
    </Section>
  );
}

function Lines({ widths }: { widths: number[] }) {
  return (
    <div className={styles.lines} aria-hidden="true">
      {widths.map((width, index) => (
        <span key={index} style={{ width: `${width}%` }} />
      ))}
    </div>
  );
}
