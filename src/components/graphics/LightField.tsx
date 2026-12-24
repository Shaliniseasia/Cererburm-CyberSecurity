import styles from "./LightField.module.css";

/** The folds of light behind the first screen of every inner page. */
export function LightField({ shade }: { shade: string }) {
  return (
    <div className={styles.field} aria-hidden="true">
      <div className={styles.still} />
      <div className={styles.tint} />
      <div className={`${styles.shade} ${shade}`} />
    </div>
  );
}
