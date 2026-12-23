import type { ReactNode } from "react";
import styles from "./Panel.module.css";

/** The lit surface behind a picture or a chart. Violet for things you can hold, near-black for things you measure. */
export function Panel({ tone, className = "", children }: { tone: "violet" | "abyss"; className?: string; children: ReactNode }) {
  return (
    <div className={`${styles.panel} ${className}`} data-tone={tone}>
      {children}
    </div>
  );
}
