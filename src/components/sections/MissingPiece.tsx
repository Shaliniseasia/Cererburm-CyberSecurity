"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import glow from "@/assets/graphics/lattice-glow.webp";
import lattice from "@/assets/graphics/lattice.webp";
import latticeLit from "@/assets/graphics/latticelit.webp";
import piece from "@/assets/graphics/piece.webp";
import { motionAllowed, sinceLast } from "@/lib/motion";
import styles from "./Closing.module.css";

const sizes = "(min-width: 64rem) 36rem, (min-width: 48rem) 48vw, 88vw";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** How far the piece still hovers when the pointer is right beside the button, and how far away the pointer starts to count. */
const HOVER = 0.13;
const REACH = 620;

/**
 * The block with one gap. The closer the pointer comes to the button, the lower the last piece hangs, and on the button
 * (or with keyboard focus on it) the piece drops in and light runs through the block. Where nothing hovers, scrolling lowers it.
 * All pictures share a camera, so at zero offset the piece fits exactly.
 */
export function MissingPiece() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const stage = element?.closest("section");
    const button = stage?.querySelector<HTMLElement>("[data-closes-gap]");
    if (!element || !stage || !button || !motionAllowed()) return undefined;

    const hovers = window.matchMedia("(hover: hover)").matches;
    const now = { lift: 1, x: 0, y: 0 };
    const goal = { scroll: 1, pointer: 1, x: 0, y: 0 };
    let focused = false;
    let near = false;
    let frame = 0;
    let last = 0;

    const tick = (time: number) => {
      const dt = sinceLast(time, last);
      last = time;
      const lift = focused ? 0 : Math.min(goal.scroll, goal.pointer);
      now.lift += (lift - now.lift) * (1 - Math.exp(-dt / (lift === 0 ? 0.075 : 0.16)));
      now.x += (goal.x - now.x) * (1 - Math.exp(-dt / 0.14));
      now.y += (goal.y - now.y) * (1 - Math.exp(-dt / 0.14));
      if (lift === 0 && now.lift < 0.006) now.lift = 0;
      const resting = Math.abs(lift - now.lift) + Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) < 0.002;
      if (resting) now.lift = lift;
      element.style.setProperty("--lift", now.lift.toFixed(4));
      element.style.setProperty("--turn-x", now.x.toFixed(3));
      element.style.setProperty("--turn-y", now.y.toFixed(3));
      element.dataset.fitted = String(now.lift === 0);
      frame = resting ? 0 : requestAnimationFrame(tick);
      if (resting) last = 0;
    };
    const wake = () => {
      if (near && !frame) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!near) return;
      const { top, height } = element.getBoundingClientRect();
      const view = window.innerHeight;
      // 0 when the picture is a third of the way in, 1 when it is centred on the screen.
      const start = view - height * 0.33;
      const end = view / 2 - height / 2;
      const progress = clamp((start - top) / Math.max(1, start - end));
      goal.scroll = hovers ? 1 - 0.45 * progress : 1 - progress;
      wake();
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = button.getBoundingClientRect();
      const aside = Math.max(target.left - event.clientX, 0, event.clientX - target.right);
      const above = Math.max(target.top - event.clientY, 0, event.clientY - target.bottom);
      const distance = Math.hypot(aside, above);
      goal.pointer = distance === 0 ? 0 : HOVER + (1 - HOVER) * clamp(distance / REACH) ** 0.8;
      const area = stage.getBoundingClientRect();
      goal.x = clamp(((event.clientX - area.left) / area.width) * 2 - 1, -1, 1);
      goal.y = clamp(((event.clientY - area.top) / area.height) * 2 - 1, -1, 1);
      wake();
    };
    const onLeave = () => {
      goal.pointer = 1;
      goal.x = goal.y = 0;
      wake();
    };
    const onFocus = () => {
      focused = button.matches(":focus-visible");
      wake();
    };
    const onBlur = () => {
      focused = false;
      wake();
    };

    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      onScroll();
    });
    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    stage.addEventListener("pointermove", onPointer, { passive: true });
    stage.addEventListener("pointerleave", onLeave);
    button.addEventListener("focus", onFocus);
    button.addEventListener("blur", onBlur);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerleave", onLeave);
      button.removeEventListener("focus", onFocus);
      button.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <div ref={ref} className={styles.block} aria-hidden="true">
      <div className={styles.solid}>
        <Image src={lattice} alt="" sizes={sizes} />
        <Image src={latticeLit} alt="" sizes={sizes} className={styles.lit} />
        <Image src={glow} alt="" sizes={sizes} className={styles.glow} />
        <Image src={piece} alt="" sizes={sizes} className={styles.piece} />
      </div>
    </div>
  );
}
