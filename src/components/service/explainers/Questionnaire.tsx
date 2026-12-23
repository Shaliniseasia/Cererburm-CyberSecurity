import { complianceReadiness } from "@/content/service-pages/compliance-readiness";
import { Panel } from "../Panel";
import { Section } from "../Section";
import styles from "./Questionnaire.module.css";

const { title, intro, items, source } = complianceReadiness.questionnaire;

/** The form a buyer sends. Four questions, and no answer that would let the deal go ahead. */
export function Questionnaire() {
  return (
    <Section id="compliance-readiness-questionnaire" title={title} intro={intro} source={source}>
      <Panel tone="violet" className={styles.panel}>
        <div className={styles.pile}>
          <dl className={styles.form}>
            {items.map((item) => (
              <div key={item.question}>
                <dt>{item.question}</dt>
                <dd>{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Panel>
    </Section>
  );
}
