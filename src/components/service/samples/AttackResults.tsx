import { aiApplicationTesting } from "@/content/service-pages/ai-application-testing";
import { SampleCard } from "../SampleCard";
import styles from "./AttackResults.module.css";

const { tries, tricks, ...card } = aiApplicationTesting.sample;

/** One square per try. Pink squares are tries that worked; after the fix, every try is held. */
export function AttackResults() {
  return (
    <SampleCard {...card}>
      <ul className={styles.tricks}>
        {tricks.map((trick, index) => (
          <li key={trick.name} data-fixed={index === tricks.length - 1}>
            <p className={styles.name}>{trick.name}</p>
            <p className={styles.result}>{trick.result}</p>
            <div className={styles.tries} aria-hidden="true">
              {Array.from({ length: tries }, (_, attempt) => (
                <span key={attempt} data-worked={attempt < trick.worked} />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </SampleCard>
  );
}
