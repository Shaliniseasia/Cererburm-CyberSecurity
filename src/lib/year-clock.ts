import { sinceLast } from "./motion";

/** The years of the quantum timeline. */
export const START = 2026;
export const END = 2035;

/** Seconds the opening run takes from the first year to the last. Together with settling it stays under five (WCAG 2.2.2). */
const RUN = 3.4;
const STIFFNESS = 9;
/** The longest step the spring can take and stay calm, in seconds. */
const STEP = 0.04;

type Listener = (value: number, speed: number) => void;

/**
 * One moving year that the chart and the orb both follow, frame by frame.
 * It eases to the year it is sent to, and asks for frames only while it moves.
 */
export function createYearClock() {
  const listeners = new Set<Listener>();
  let value = END;
  let speed = 0;
  let target = END;
  let running = false;
  let frame = 0;
  let last = 0;

  const emit = () => listeners.forEach((listener) => listener(value, speed));

  const tick = (now: number) => {
    for (let rest = sinceLast(now, last); rest > 0; rest -= STEP) {
      const dt = Math.min(STEP, rest);
      if (running) {
        target = Math.min(END, target + (dt * (END - START)) / RUN);
        running = target < END;
      }
      speed += ((target - value) * STIFFNESS ** 2 - 2 * STIFFNESS * speed) * dt;
      value += speed * dt;
    }
    last = now;
    const resting = !running && Math.abs(target - value) < 0.004 && Math.abs(speed) < 0.02;
    if (resting) {
      value = target;
      speed = 0;
      last = 0;
    }
    frame = resting ? 0 : requestAnimationFrame(tick);
    emit();
  };

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  return {
    /** Jumps without moving. */
    set(year: number) {
      cancelAnimationFrame(frame);
      frame = last = speed = 0;
      running = false;
      value = target = year;
      emit();
    },
    go(year: number) {
      running = false;
      target = year;
      wake();
    },
    /** From the current year to the last one, at an even pace. */
    run() {
      running = true;
      target = value;
      wake();
    },
    /** Calls back at once with the current year, then on every frame that changes it. */
    follow(listener: Listener) {
      listeners.add(listener);
      listener(value, speed);
      return () => {
        listeners.delete(listener);
      };
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = last = 0;
    },
  };
}

export type YearClock = ReturnType<typeof createYearClock>;
