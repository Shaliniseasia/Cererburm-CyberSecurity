import type { ReactNode } from "react";
import { PixelIcon } from "@/components/ui/PixelIcon";
import styles from "./SampleCard.module.css";

type Props = {
  label: string;
  context: string;
  status: string;
  /** "closed" for work that ended well, "open" for something still to do. */
  tone?: "closed" | "open" | "plain";
  title: string;
  footer?: string;
  children: ReactNode;
};

/** A page from the kind of report each service ends with. Same dark card as the sample finding on the homepage. */
export function SampleCard({ label, context, status, tone = "plain", title, footer, children }: Props) {
  return (
    <figure className={styles.card} aria-label={label}>
      <div className={styles.top}>
        <p className={styles.label}>{label}</p>
        <p className={styles.context}>{context}</p>
        <p className={styles.status} data-tone={tone}>
          {tone === "closed" ? <PixelIcon name="tick" pixel={1.5} /> : null}
          {status}
        </p>
      </div>
      <p className={styles.title}>{title}</p>
      <div className={styles.body}>{children}</div>
      {footer ? <p className={styles.footer}>{footer}</p> : null}
    </figure>
  );
}

/** The three short notes under some samples. */
export function SampleNotes({ notes }: { notes: readonly { term: string; text: string }[] }) {
  return (
    <dl className={styles.notes}>
      {notes.map((note) => (
        <div key={note.term}>
          <dt>{note.term}</dt>
          <dd>{note.text}</dd>
        </div>
      ))}
    </dl>
  );
}
