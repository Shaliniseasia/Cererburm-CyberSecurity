import { applicationCodeSecurity } from "@/content/service-pages/application-code-security";
import { SampleCard, SampleNotes } from "../SampleCard";
import styles from "./CodeFinding.module.css";

const { file, before, after, notes, ...card } = applicationCodeSecurity.sample;

/** Marks the value the finding is about: the written password before, the setting it now comes from after. */
function Line({ code }: { code: string }) {
  const [, start, value] = code.match(/^(.*= )(.*)$/) ?? ["", "", code];
  return (
    <code>
      {start}
      <mark>{value}</mark>
    </code>
  );
}

export function CodeFinding() {
  return (
    <SampleCard {...card} tone="closed">
      <div className={styles.diff} role="group" aria-label="Code before and after the fix">
        <p className={styles.file}>{file}</p>
        <p className={styles.line} data-kind="before">
          <span>{before.label}</span> <Line code={before.code} />
        </p>
        <p className={styles.line} data-kind="after">
          <span>{after.label}</span> <Line code={after.code} />
        </p>
      </div>
      <SampleNotes notes={notes} />
    </SampleCard>
  );
}
