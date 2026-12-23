import type { ReactNode } from "react";
import { Section } from "../Section";
import styles from "./Steps.module.css";

type Step = { label: string; title: string; text?: string; items?: readonly string[]; art: ReactNode };

type Props = {
  id: string;
  title: string;
  intro: string;
  /** "sequence" for steps that follow each other, "choice" for options to pick from. */
  kind: "sequence" | "choice";
  steps: readonly Step[];
};

/** Columns that share one row of drawings, so the drawings can be compared as well as read. */
export function Steps({ id, title, intro, kind, steps }: Props) {
  const List = kind === "sequence" ? "ol" : "ul";
  return (
    <Section id={id} title={title} intro={intro} tone="mist">
      <List className={styles.steps} data-count={steps.length}>
        {steps.map((step) => (
          <li key={step.title}>
            <div className={styles.art}>{step.art}</div>
            <div className={styles.text}>
              <p className={styles.label}>{step.label}</p>
              <h3 className={styles.title}>{step.title}</h3>
              {step.text ? <p className={styles.copy}>{step.text}</p> : null}
              {step.items ? (
                <ul className={styles.items}>
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </List>
    </Section>
  );
}
