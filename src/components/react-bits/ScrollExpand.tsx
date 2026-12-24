"use client";

/*
 * Adapted from ScrollExpand, React Bits (https://reactbits.dev/components/scroll-expand).
 * Changes from the original: the panel grows as it scrolls into place instead of pinning the page,
 * its content is always visible and readable, and it takes any children rather than one image.
 */

import { useEffect, useRef, type ReactNode } from "react";
import { motionAllowed, sinceLast } from "@/lib/motion";
import styles from "./ScrollExpand.module.css";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const smoothstep = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

type Props = {
  children: ReactNode;
  /** Side inset before expanding, in percent of the width. */
  startInset?: number;
  startRadius?: number;
  smoothing?: number;
  className?: string;
};

export function ScrollExpand({ children, startInset = 4.5, startRadius = 28, smoothing = 0.08, className = "" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const backdrop = backdropRef.current;
    if (!root || !backdrop) return undefined;

    let raf = 0;
    let current = 1;
    let target = 1;
    let near = false;
    let last = 0;

    const apply = (progress: number) => {
      const rest = 1 - smoothstep(progress);
      backdrop.style.clipPath = rest === 0 ? "" : `inset(0 ${startInset * rest}% round ${startRadius * rest}px)`;
    };

    /** 0 when the panel's top edge enters the viewport, 1 once it is most of the way up. */
    const read = () => {
      const { top } = root.getBoundingClientRect();
      return clamp((window.innerHeight - top) / (window.innerHeight * 0.8), 0, 1);
    };

    const tick = (now: number) => {
      current += (target - current) * (1 - Math.exp(-sinceLast(now, last) / smoothing));
      if (Math.abs(target - current) < 0.0008) current = target;
      apply(current);
      last = current === target ? 0 : now;
      raf = current === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!near) return;
      if (!motionAllowed()) {
        current = target = 1;
        apply(1);
        return;
      }
      target = read();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        onScroll();
      },
      { rootMargin: "20% 0px" },
    );

    observer.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [smoothing, startInset, startRadius]);

  return (
    <div ref={rootRef} className={styles.root}>
      <div ref={backdropRef} className={`${styles.backdrop} ${className}`} aria-hidden="true" />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
