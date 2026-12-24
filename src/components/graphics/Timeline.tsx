"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motionAllowed } from "@/lib/motion";
import { END, START } from "@/lib/year-clock";
import { useYearClock } from "./YearScope";
import styles from "./Timeline.module.css";

const YEARS = Array.from({ length: END - START + 1 }, (_, index) => START + index);
/** The years the four entries begin: now, 2028 to 2029, 2030 and 2035. */
const MARKED = [2026, 2028, 2030, 2035];

const BARS = 150;
const HEIGHT = 56;
const REST = 28;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const portion = (year: number) => (year - START) / (END - START);
const share = (year: number) => `${portion(year) * 100}%`;

const loose = (index: number) => {
  const value = Math.sin(index * 91.7) * 43758.5453;
  return value - Math.floor(value);
};

/** Old algorithms hold until 2030 and are gone after 2035. New ones start now and are complete in 2029. */
const strength = {
  old: (year: number, index: number) => {
    const t = clamp((year - 2030) / 5);
    return loose(index) < t * 0.85 ? 0.1 : 1 - 0.55 * t;
  },
  new: (year: number) => (year < 2028 ? 0.1 + 0.25 * (year - START) : clamp(0.6 + 0.4 * (year - 2028))),
};

/**
 * One lane as upright bars. They swell around the playhead while it moves, and trail behind it.
 * Adapted from React Bits "WakeSlider" (https://reactbits.dev, MIT + Commons Clause). Changes: the bars follow the shape of the data,
 * one path per lane instead of an element per bar, no motion library, and a native range input instead of a custom slider role.
 */
function lanePath(kind: "old" | "new", head: number, speed: number) {
  const amount = clamp(Math.abs(speed) / 3);
  const reach = 0.2 + 0.75 * amount;
  let path = "";
  for (let index = 0; index < BARS; index++) {
    const year = START + ((index + 0.5) / BARS) * (END - START);
    const away = (year - head) * (Math.sign(speed) || 1);
    const near = Math.exp(-((away / (away < 0 ? reach * 1.6 : reach * 0.7)) ** 2));
    const size = strength[kind](year, index) * (REST + (HEIGHT - REST) * near * (0.2 + 0.8 * amount) * (speed === 0 ? 0 : 1));
    path += `M${(index + 0.5) * 6} ${((HEIGHT - size) / 2).toFixed(1)}v${size.toFixed(1)}`;
  }
  return path;
}

const still = { old: lanePath("old", END, 0), new: lanePath("new", END, 0) };

type Entry = { when: string; source: string; text: string };

type Props = {
  events: readonly Entry[];
  /** Names the two lanes. The service page leaves them out, because its copy has no such words. */
  labels?: boolean;
};

const entryAt = (year: number) => MARKED.findLastIndex((from) => year >= from);

/** Old algorithms run out while the new ones take over, with the four dates underneath. The playhead can be moved from year to year. */
export function Timeline({ events, labels = false }: Props) {
  const clock = useYearClock();
  const chart = useRef<HTMLDivElement>(null);
  /** `goal` is where the slider stands, `year` is where the playhead has got to. */
  const [goal, setGoal] = useState(END);
  const [year, setYear] = useState(END);

  useEffect(() => {
    const element = chart.current;
    if (!element) return undefined;
    const lanes = [...element.querySelectorAll<SVGPathElement>("path[data-lane]")];
    const unfollow = clock.follow((value, speed) => {
      element.style.setProperty("--at", String(portion(value)));
      const paths = { old: lanePath("old", value, speed), new: lanePath("new", value, speed) };
      for (const lane of lanes) lane.setAttribute("d", paths[lane.dataset.lane as "old" | "new"]);
      setYear(Math.round(value));
    });

    let observer: IntersectionObserver | undefined;
    if (motionAllowed() && element.getBoundingClientRect().top > window.innerHeight) {
      clock.set(START);
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          clock.run();
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.6 },
      );
      observer.observe(element);
    }
    return () => {
      unfollow();
      observer?.disconnect();
      clock.stop();
    };
  }, [clock]);

  const move = (to: number) => {
    setGoal(to);
    if (motionAllowed()) clock.go(to);
    else clock.set(to);
  };

  const current = entryAt(year);
  const goalEntry = events[entryAt(goal)];

  return (
    <div>
      <div ref={chart} className={styles.chart} data-labels={labels} style={{ "--at": 1 } as CSSProperties}>
        {/* The list below says the same in words. */}
        <div className={styles.picture} aria-hidden="true">
          <div className={styles.window} style={{ left: share(2028), width: `calc(${share(2029)} - ${share(2028)})` }} />
          {YEARS.map((mark) => (
            <span key={mark} className={styles.tick} style={{ left: share(mark) }} data-event={MARKED.includes(mark)} />
          ))}
          {(["old", "new"] as const).map((kind) => (
            <div key={kind} className={styles.lane} data-kind={kind}>
              {labels ? <p>{kind === "old" ? "RSA and elliptic-curve" : "Quantum-resistant"}</p> : null}
              <svg viewBox={`0 0 ${BARS * 6} ${HEIGHT}`} preserveAspectRatio="none">
                <path data-lane={kind} d={still[kind]} />
                <path data-lane={kind} d={still[kind]} className={styles.past} />
              </svg>
            </div>
          ))}
          <div className={styles.head}>
            <span className={styles.year}>{year}</span>
          </div>
        </div>
        <input
          type="range"
          className={styles.range}
          min={START}
          max={END}
          step={1}
          value={goal}
          aria-label="Year"
          aria-valuetext={`${goal}. ${goalEntry.source}. ${goalEntry.text}`}
          onChange={(event) => move(Number(event.target.value))}
        />
      </div>

      <ol className={styles.events}>
        {events.map((entry, index) => (
          <li key={entry.when} data-current={index === current} onPointerEnter={(event) => event.pointerType === "mouse" && move(MARKED[index])}>
            <p className={styles.when}>{entry.when}</p>
            <p className={styles.source}>{entry.source}</p>
            <p className={styles.text}>{entry.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
