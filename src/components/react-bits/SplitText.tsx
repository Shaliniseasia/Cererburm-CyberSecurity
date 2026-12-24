"use client";

/*
 * Adapted from SplitText, React Bits (https://reactbits.dev/text-animations/split-text).
 * Changes from the original: GSAP is downloaded only when a heading is about to scroll into view,
 * the text is never hidden before that (so it works without JavaScript and is always indexable),
 * and the original markup is put back when the animation ends.
 */

import { useEffect, useRef } from "react";
import { arrival, motionAllowed } from "@/lib/motion";
import styles from "./SplitText.module.css";

type Props = { text: string; id?: string; className?: string };

export function SplitText({ text, id, className = "" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !motionAllowed()) return undefined;
    // Already on screen or above it: leave it alone rather than hide text someone may be reading.
    if (element.getBoundingClientRect().top < window.innerHeight) return undefined;

    let cancelled = false;
    let restore = () => {};

    const prepare = async () => {
      const [{ gsap }, { SplitText: GSAPSplitText }] = await Promise.all([import("gsap"), import("gsap/SplitText"), document.fonts.ready]);
      if (cancelled || !motionAllowed() || element.getBoundingClientRect().top < window.innerHeight * 0.92) return;

      gsap.registerPlugin(GSAPSplitText);
      const split = new GSAPSplitText(element, { type: "lines", mask: "lines", linesClass: styles.line });
      gsap.set(split.lines, { yPercent: 105 });

      const play = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          play.disconnect();
          gsap.to(split.lines, { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, onComplete: () => split.revert() });
        },
        { rootMargin: arrival("-12%") },
      );
      play.observe(element);
      restore = () => {
        play.disconnect();
        gsap.killTweensOf(split.lines);
        split.revert();
      };
    };

    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        approach.disconnect();
        void prepare();
      },
      { rootMargin: "0px 0px 80% 0px" },
    );
    approach.observe(element);

    return () => {
      cancelled = true;
      approach.disconnect();
      restore();
    };
  }, []);

  return (
    <h2 ref={ref} id={id} className={className}>
      {text}
    </h2>
  );
}
