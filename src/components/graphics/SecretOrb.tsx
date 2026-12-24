"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import core from "@/assets/graphics/orb-core.webp";
import shell from "@/assets/graphics/orb-shell.webp";
import { motionAllowed, sinceLast } from "@/lib/motion";
import { drawRings } from "./secret-orb";
import { useYearClock } from "./YearScope";
import styles from "./SecretOrb.module.css";

/** Data in a glass sphere, and the rings that keep it secret in the year of the scope around it. They lean towards the pointer. */
export function SecretOrb({ sizes }: { sizes: string }) {
  const clock = useYearClock();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const stage = element?.closest("section");
    if (!element || !stage) return undefined;
    const canvases = [...element.querySelectorAll("canvas")];
    const [back, front] = canvases.map((canvas) => canvas.getContext("2d")!);
    let size = 0;
    let year = 0;
    let frame = 0;
    let last = 0;
    /** Nothing is drawn while the orb is far from the screen, so it costs nothing while the page loads. */
    let near = false;
    const lean = { x: 0, y: 0, toX: 0, toY: 0 };

    const draw = () => {
      if (!near || !size) return;
      drawRings(back, front, size, year, lean.x * 0.55, lean.y * 0.4);
      element.style.setProperty("--lean-x", lean.x.toFixed(3));
      element.style.setProperty("--lean-y", lean.y.toFixed(3));
    };

    const settle = (now: number) => {
      const ease = 1 - Math.exp(-sinceLast(now, last) / 0.13);
      lean.x += (lean.toX - lean.x) * ease;
      lean.y += (lean.toY - lean.y) * ease;
      const resting = Math.abs(lean.toX - lean.x) + Math.abs(lean.toY - lean.y) < 0.002;
      last = resting ? 0 : now;
      frame = resting ? 0 : requestAnimationFrame(settle);
      draw();
    };

    const resizer = new ResizeObserver(() => {
      size = element.clientWidth;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      for (const canvas of canvases) canvas.width = canvas.height = Math.round(size * ratio);
      for (const context of [back, front]) context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    resizer.observe(element);

    const watcher = new IntersectionObserver(
      (entries) => {
        near = entries.at(-1)!.isIntersecting;
        draw();
      },
      { rootMargin: "50% 0px" },
    );
    watcher.observe(element);

    // While the rings lean they are drawn every frame anyway.
    const unfollow = clock.follow((value) => {
      year = value;
      if (!frame) draw();
    });

    const aim = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !motionAllowed()) return;
      const { left, top, width, height } = element.getBoundingClientRect();
      lean.toX = Math.min(1, Math.max(-1, (event.clientX - left - width / 2) / width));
      lean.toY = Math.min(1, Math.max(-1, (event.clientY - top - height / 2) / height));
      if (!frame) frame = requestAnimationFrame(settle);
    };
    const release = () => {
      lean.toX = lean.toY = 0;
      if (!frame) frame = requestAnimationFrame(settle);
    };
    stage.addEventListener("pointermove", aim, { passive: true });
    stage.addEventListener("pointerleave", release);

    return () => {
      cancelAnimationFrame(frame);
      unfollow();
      resizer.disconnect();
      watcher.disconnect();
      stage.removeEventListener("pointermove", aim);
      stage.removeEventListener("pointerleave", release);
    };
  }, [clock]);

  return (
    <div ref={ref} className={styles.orb} aria-hidden="true">
      <Image src={shell} alt="" sizes={sizes} />
      <canvas />
      <Image className={styles.core} src={core} alt="" sizes={sizes} />
      <canvas />
    </div>
  );
}
