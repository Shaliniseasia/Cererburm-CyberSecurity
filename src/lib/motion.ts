import { useSyncExternalStore } from "react";

/** Page-wide motion switch behind the "Pause motion" button (WCAG 2.2.2). */
let paused = false;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const setMotionPaused = (value: boolean) => {
  paused = value;
  listeners.forEach((listener) => listener());
};

export const useMotionPaused = () => useSyncExternalStore(subscribe, () => paused, () => false);

const reducedQuery = "(prefers-reduced-motion: reduce)";

const subscribeReduced = (listener: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};

export const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);

/** For code that runs outside React's render, such as scroll and intersection callbacks. */
export const motionAllowed = () => !paused && !window.matchMedia(reducedQuery).matches;
