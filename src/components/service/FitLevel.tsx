import type { Level } from "@/content/fit";
import styles from "./FitLevel.module.css";

const blocks: Record<Level, number> = { Strong: 3, Good: 2, "On request": 1 };

/** The level in words, with a stack of blocks that shows it at a glance. */
export function FitLevel({ level, dark = false }: { level: Level; dark?: boolean }) {
  return (
    <span className={styles.fit} data-level={level} data-dark={dark}>
      <span className={styles.stack} aria-hidden="true">
        {[1, 2, 3].map((block) => (
          <span key={block} data-on={block <= blocks[level]} />
        ))}
      </span>
      {level}
    </span>
  );
}
