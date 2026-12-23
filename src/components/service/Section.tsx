import type { ReactNode } from "react";
import { SplitText } from "@/components/react-bits/SplitText";
import styles from "./Section.module.css";

type Props = {
  id: string;
  title: string;
  intro?: string;
  source?: string;
  tone?: "paper" | "mist";
  children: ReactNode;
};

/** Headline on the left, introduction on the right, one picture underneath. The homepage's sample finding is laid out the same way. */
export function Section({ id, title, intro, source, tone = "paper", children }: Props) {
  return (
    <section className={styles.section} data-tone={tone} aria-labelledby={id}>
      <div className="container">
        <div className={styles.head}>
          <SplitText id={id} text={title} className={styles.title} />
          {intro ? <p className={styles.intro}>{intro}</p> : null}
        </div>
        <div className={styles.body}>{children}</div>
        {source ? <p className={styles.source}>{source}</p> : null}
      </div>
    </section>
  );
}
