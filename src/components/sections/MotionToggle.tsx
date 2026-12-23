"use client";

import { PixelIcon } from "@/components/ui/PixelIcon";
import { setMotionPaused, useMotionPaused } from "@/lib/motion";
import styles from "./Hero.module.css";

export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button type="button" className={styles.toggle} onClick={() => setMotionPaused(!paused)}>
      <PixelIcon name={paused ? "play" : "pause"} pixel={1.5} />
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
