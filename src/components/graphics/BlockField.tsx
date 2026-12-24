"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import blocks from "@/assets/graphics/blocks.webp";
import { usePrefersReducedMotion } from "@/lib/motion";
import { createBlockField, type BlockField as Field } from "./block-field";

/** The interactive picture behind the hero. It listens to the whole section, so the light also follows the pointer across the copy. */
export function BlockField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = usePrefersReducedMotion();
  preload(blocks.src, { as: "fetch", crossOrigin: "anonymous", fetchPriority: "low" });

  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage) return undefined;
    let field: Field | null = null;
    let cancelled = false;

    const locate = (event: PointerEvent) => {
      const { left, top } = canvas.getBoundingClientRect();
      field?.point(event.clientX - left, event.clientY - top);
    };
    const leave = () => field?.leave();
    const resizer = new ResizeObserver(() => field?.resize());
    const watcher = new IntersectionObserver(([entry]) => field?.setVisible(entry.isIntersecting));

    // Decoded this way the picture never holds up the page. An <img> would be decoded on the main thread, at its first drawing.
    fetch(blocks.src)
      .then((response) => response.blob())
      .then(createImageBitmap)
      .then((sheet) => {
        if (cancelled) return;
        field = createBlockField(canvas, sheet, still);
        canvas.dataset.ready = "true";
        resizer.observe(canvas);
        watcher.observe(canvas);
      })
      .catch(() => {
        // Without the picture the section keeps its plain dark background.
      });

    stage.addEventListener("pointermove", locate, { passive: true });
    stage.addEventListener("pointerdown", locate, { passive: true });
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointercancel", leave);
    return () => {
      cancelled = true;
      field?.destroy();
      resizer.disconnect();
      watcher.disconnect();
      stage.removeEventListener("pointermove", locate);
      stage.removeEventListener("pointerdown", locate);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointercancel", leave);
    };
  }, [still]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
