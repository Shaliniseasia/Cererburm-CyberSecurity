"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import lattice from "@/assets/graphics/lattice.webp";
import latticeLit from "@/assets/graphics/latticelit.webp";
import piece from "@/assets/graphics/piece.webp";
import { motionAllowed } from "@/lib/motion";
import styles from "./Closing.module.css";

const sizes = "(min-width: 64rem) 36rem, (min-width: 48rem) 48vw, 88vw";

/**
 * The block with one gap. Scrolling lowers the last piece into it.
 * All three images share a camera, so at zero offset the piece fits exactly.
 */
export function MissingPiece() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !motionAllowed()) return undefined;
    let raf = 0;
    let near = false;

    const update = () => {
      raf = 0;
      const { top, height } = element.getBoundingClientRect();
      const view = window.innerHeight;
      // 0 when the picture is a third of the way in, 1 when it is centred on the screen.
      const start = view - height * 0.33;
      const end = view / 2 - height / 2;
      const progress = Math.min(1, Math.max(0, (start - top) / Math.max(1, start - end)));
      element.style.setProperty("--lift", (1 - progress).toFixed(4));
      element.dataset.fitted = String(progress === 1);
    };
    const schedule = () => {
      if (near && !raf) raf = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      schedule();
    });

    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className={styles.block} aria-hidden="true">
      <Image src={lattice} alt="" sizes={sizes} />
      <Image src={latticeLit} alt="" sizes={sizes} className={styles.lit} />
      <Image src={piece} alt="" sizes={sizes} className={styles.piece} />
    </div>
  );
}
