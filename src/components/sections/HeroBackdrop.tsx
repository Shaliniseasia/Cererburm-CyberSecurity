"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { LightField } from "@/components/graphics/LightField";
import { useMotionPaused } from "@/lib/motion";
import styles from "./Hero.module.css";

const Silk = dynamic(() => import("@/components/react-bits/Silk"), { ssr: false });

/** The still in LightField.module.css is this light field's first frame. Change these settings and it has to be saved again. */
const folds = { color: "#6a1bff", sheenColor: "#c99bff", rotation: -0.7, scale: 0.95, variation: 2, ripple: 0, wave: 1.6, sheen: 0.45, depth: 0.85, glow: 0.35, intro: false };

/** The still paints with the first frame. WebGL joins later, once the page is loaded and idle, on wider screens only. */
export function HeroBackdrop() {
  const [animate, setAnimate] = useState(false);
  const paused = useMotionPaused();

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const still = window.matchMedia("(max-width: 47.99rem), (prefers-reduced-motion: reduce)").matches;
    if (still || connection?.saveData) return undefined;

    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) window.requestIdleCallback(() => setAnimate(true), { timeout: 2000 });
        else setAnimate(true);
      }, 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  return (
    <LightField shade={styles.shade}>
      {animate ? (
        <div className={styles.silk}>
          <Silk {...folds} speed={5} noiseIntensity={0.25} dpr={0.75} interactionStrength={0.7} clickRipple={false} paused={paused} />
        </div>
      ) : null}
    </LightField>
  );
}
