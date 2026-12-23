import type { ReactNode } from "react";
import styles from "./LightField.module.css";

/** The folds of light behind every hero. This is a still; the homepage lays the moving version on top of it as `children`. */
export function LightField({ shade, children }: { shade: string; children?: ReactNode }) {
  return (
    <div className={styles.field} aria-hidden="true">
      <div className={styles.still} />
      {children}
      <div className={styles.tint} />
      <div className={`${styles.shade} ${shade}`} />
    </div>
  );
}
