import { useSyncExternalStore } from "react";

const reducedQuery = "(prefers-reduced-motion: reduce)";

const subscribeReduced = (listener: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};

export const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);

/** For code that runs outside React's render, such as scroll and intersection callbacks. */
export const motionAllowed = () => !window.matchMedia(reducedQuery).matches;

/**
 * The rootMargin for things that enter once. `bottom` is how far they have to come up into the screen first.
 * Everything above the screen counts as arrived, so a quick jump down the page leaves nothing behind that still waits for its entrance.
 */
export const arrival = (bottom: string) => `100000px 0px ${bottom} 0px`;

/**
 * Seconds since the last frame, so motion keeps real time and a slow device only shows fewer pictures of it.
 * A longer break, such as a tab in the background, counts as a quarter of a second.
 */
export const sinceLast = (now: number, last: number) => (last ? Math.min(0.25, (now - last) / 1000) : 1 / 60);
