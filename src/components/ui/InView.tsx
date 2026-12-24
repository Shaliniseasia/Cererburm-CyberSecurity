"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { arrival, motionAllowed } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  /** How far it has to come up into the screen before it counts as arrived. */
  bottom?: string;
  /** Also plays for pictures that are on the screen when the page opens. The styles must then hide what is drawn in later. */
  always?: boolean;
};

/**
 * Marks its element with data-inview="false" while it waits below the screen and "true" once it arrives.
 * Without JavaScript, or with reduced motion, nothing waits: with `always` the mark is "still", otherwise there is none.
 */
export function InView({ children, className, bottom = "-25%", always = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (!motionAllowed()) {
      if (always) element.dataset.inview = "still";
      return undefined;
    }
    if (!always && element.getBoundingClientRect().top < window.innerHeight) return undefined;
    element.dataset.inview = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.inview = "true";
        observer.disconnect();
      },
      { rootMargin: arrival(bottom) },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.inview;
    };
  }, [always, bottom]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
