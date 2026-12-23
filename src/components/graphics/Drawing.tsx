import type { ReactNode } from "react";
import type { Iso, Vec } from "./iso";
import styles from "./Drawing.module.css";

/** The frame around every isometric line drawing. They repeat what the words beside them say, so screen readers skip them. */
export function Drawing({ view, children }: { view: string; children: ReactNode }) {
  return (
    <svg className={styles.art} viewBox={view} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export type Tone = "glass" | "bright" | "lime" | "pink" | "ghost";

/** A block, drawn as its three visible faces. */
export function Box({ iso, at, size, tone = "glass" }: { iso: Iso; at: Vec; size: Vec; tone?: Tone }) {
  const { top, left, right } = iso.box(at, size);
  return (
    <g className={styles[tone]}>
      <path className={styles.left} d={left} />
      <path className={styles.right} d={right} />
      <path className={styles.top} d={top} />
    </g>
  );
}

/** A round slab: side wall plus top. Angles follow the two silhouette points of an isometric circle. */
export function Disc({ iso, center: [x, y, z], radius, height, tone = "glass" }: { iso: Iso; center: Vec; radius: number; height: number; tone?: Tone }) {
  const upper = iso.ring(x, y, z + height, radius, -0.125, 0.375);
  const lower = iso.ring(x, y, z, radius, -0.125, 0.375);
  const lowerBack = lower.slice(1).split("L").reverse().join("L");
  return (
    <g className={styles[tone]}>
      <path className={styles.left} d={`${upper}L${lowerBack}Z`} />
      <path className={styles.top} d={`${iso.ring(x, y, z + height, radius)}Z`} />
    </g>
  );
}

export const range = (count: number) => Array.from({ length: count }, (_, index) => index);
