"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { climb } from "@/content/home";
import { links } from "@/content/site";
import { motionAllowed } from "@/lib/motion";
import step1 from "@/assets/graphics/step1.webp";
import step1c from "@/assets/graphics/step1c.webp";
import step2 from "@/assets/graphics/step2.webp";
import step2c from "@/assets/graphics/step2c.webp";
import step3 from "@/assets/graphics/step3.webp";
import step3c from "@/assets/graphics/step3c.webp";
import step4 from "@/assets/graphics/step4.webp";
import step4c from "@/assets/graphics/step4c.webp";
import step5 from "@/assets/graphics/step5.webp";
import step5c from "@/assets/graphics/step5c.webp";
import styles from "./Climb.module.css";

const towers = [
  { open: step1, closed: step1c },
  { open: step2, closed: step2c },
  { open: step3, closed: step3c },
  { open: step4, closed: step4c },
  { open: step5, closed: step5c },
];

type Point = { x: number; y: number };

/* The stage is drawn in these units and scales as one piece. CSS uses the same numbers. */
const STAGE = { width: 1232, height: 420, base: 414, tower: 200 };
/** How far the gap sits below the top edge of a tower image, as a share of its width (from the render camera). */
const GAP_DEPTH = 0.268;

const gaps: Point[] = towers.map(({ open }, index) => ({
  x: ((index + 0.5) * STAGE.width) / towers.length,
  y: STAGE.base - (open.height / open.width - GAP_DEPTH) * STAGE.tower,
}));
const entry: Point = { x: 6, y: gaps[0].y + 36 };
const exit: Point = { x: gaps[4].x + 34, y: 26 };
const route = [entry, ...gaps, exit];

const control = (from: Point, to: Point): Point => ({ x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 62 });

const along = (from: Point, to: Point, t: number): Point => {
  const mid = control(from, to);
  const u = 1 - t;
  return { x: u * u * from.x + 2 * u * t * mid.x + t * t * to.x, y: u * u * from.y + 2 * u * t * mid.y + t * t * to.y };
};

const hops = route.slice(1).map((to, index) => {
  const from = route[index];
  const mid = control(from, to);
  return `M${from.x} ${from.y}Q${mid.x} ${mid.y} ${to.x} ${to.y}`;
});

const HOP = 440;
const REST = 110;
const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

/** Keyframes for one climb. `stop` is the first closed gap, or -1 when every gap is open. */
function planClimb(stop: number) {
  const frames: { at: number; point: Point; opacity: number }[] = [{ at: 0, point: route[0], opacity: 0 }];
  const landings: { gap: number; at: number }[] = [];
  const reached = stop === -1 ? route.length - 1 : stop;
  let clock = 0;
  for (let hop = 0; hop < reached; hop++) {
    for (let step = 1; step <= 12; step++) frames.push({ at: clock + (HOP * step) / 12, point: along(route[hop], route[hop + 1], ease(step / 12)), opacity: 1 });
    clock += HOP;
    if (hop < gaps.length) landings.push({ gap: hop, at: clock });
    frames.push({ at: (clock += REST), point: route[hop + 1], opacity: 1 });
  }
  if (stop !== -1) {
    // Meets the closed gap and falls back to where it came from.
    const turn = 0.84;
    for (let step = 1; step <= 10; step++) frames.push({ at: clock + (HOP * 0.8 * step) / 10, point: along(route[stop], route[stop + 1], turn * ease(step / 10)), opacity: 1 });
    clock += HOP * 0.8;
    for (let step = 1; step <= 10; step++) frames.push({ at: clock + (HOP * 0.7 * step) / 10, point: along(route[stop], route[stop + 1], turn * (1 - (step / 10) ** 0.7)), opacity: 1 });
    clock += HOP * 0.7 + 180;
    frames.push({ at: clock, point: route[stop], opacity: 1 });
  }
  frames.push({ at: clock + 320, point: frames[frames.length - 1].point, opacity: 0 });
  const total = clock + 320;
  return {
    total,
    landings,
    keyframes: frames.map(({ at, point, opacity }) => ({ offset: at / total, transform: `translate(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px)`, opacity })),
  };
}

export function Climb() {
  const [closed, setClosed] = useState<boolean[]>(() => climb.steps.map(() => false));
  const stop = closed.indexOf(true);
  const glowId = useId();
  const noteId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<SVGGElement>(null);
  const ringsRef = useRef<SVGGElement>(null);
  const running = useRef<Animation[]>([]);

  const play = useCallback((stopAt: number) => {
    const orb = orbRef.current;
    const rings = ringsRef.current;
    running.current.forEach((animation) => animation.cancel());
    running.current = [];
    if (!orb || !rings || !motionAllowed()) return;
    const { total, landings, keyframes } = planClimb(stopAt);
    running.current = [
      orb.animate(keyframes, { duration: total }),
      ...landings.map(({ gap, at }) =>
        rings.children[gap].animate(
          [
            { opacity: 0.95, transform: "scale(0.5)" },
            { opacity: 0, transform: "scale(1.9)" },
          ],
          { duration: 620, delay: at, easing: "ease-out" },
        ),
      ),
    ];
  }, []);

  // One climb when the picture first comes into view, then only when someone changes a gap.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const observer = new IntersectionObserver(
      ([entryRecord]) => {
        if (!entryRecord.isIntersecting) return;
        observer.disconnect();
        play(-1);
      },
      { threshold: 0.55 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [play]);

  const toggle = (index: number) => {
    const next = closed.map((value, step) => (step === index ? !value : value));
    setClosed(next);
    play(next.indexOf(true));
  };

  const stateOf = (index: number) => (closed[index] ? "closed" : stop !== -1 && index > stop ? "beyond" : "open");

  return (
    <figure className={styles.panel} aria-labelledby={noteId}>
      <figcaption id={noteId} className={styles.note}>
        <span>{climb.note}</span> <span className={styles.instruction}>{climb.instruction}</span>
      </figcaption>

      <div ref={stageRef} className={styles.stage} aria-hidden="true">
        {towers.map(({ open, closed: shut }, index) => (
          <div key={open.src} className={styles.tower} style={{ left: `${(index + 0.5) * 20}%` }} data-state={stateOf(index)}>
            <Image src={open} alt="" sizes="(min-width: 80rem) 200px, 17vw" loading="eager" />
            <Image src={shut} alt="" sizes="(min-width: 80rem) 200px, 17vw" fetchPriority="low" className={styles.plugged} />
          </div>
        ))}
        <svg className={styles.route} viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}>
          <defs>
            <radialGradient id={glowId}>
              <stop offset="0" stopColor="#ff9be2" stopOpacity="0.95" />
              <stop offset="0.35" stopColor="#ff4fc4" stopOpacity="0.55" />
              <stop offset="1" stopColor="#ff4fc4" stopOpacity="0" />
            </radialGradient>
          </defs>
          {hops.map((d, index) => (
            <path key={d} d={d} data-reached={stop === -1 || index < stop} />
          ))}
          <g ref={ringsRef}>
            {gaps.map((gap) => (
              <ellipse key={gap.x} cx={gap.x} cy={gap.y} rx="30" ry="15" style={{ transformOrigin: `${gap.x}px ${gap.y}px` }} />
            ))}
          </g>
          <g ref={orbRef} className={styles.orb}>
            <circle r="30" fill={`url(#${glowId})`} className={styles.halo} />
            <circle r="7" fill="#ffffff" className={styles.core} />
          </g>
        </svg>
      </div>

      <ol className={styles.steps}>
        {climb.steps.map((step, index) => (
          <li key={step.title} data-state={stateOf(index)}>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.found}>
              Found by <Link href={links.service(step.service)}>{step.foundBy}</Link>
            </p>
            <button type="button" className={styles.gap} onClick={() => toggle(index)}>
              {closed[index] ? climb.reopen : climb.close}
              <span className="sr-only">: {step.title}</span>
            </button>
          </li>
        ))}
      </ol>

      <p className={styles.outcome} role="status" data-safe={stop !== -1}>
        <span className={styles.outcomeIcon}>
          <PixelIcon name={stop === -1 ? "copy" : "lock"} pixel={stop === -1 ? 2 : 2.5} />
        </span>
        <span>{stop === -1 ? climb.outcome : climb.stopped(stop + 1)}</span>
      </p>
    </figure>
  );
}
