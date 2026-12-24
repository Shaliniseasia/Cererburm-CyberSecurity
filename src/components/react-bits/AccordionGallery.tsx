"use client";

import { useState, type ReactNode } from "react";

/**
 * Adapted from React Bits "AccordionGallery" (https://reactbits.dev, MIT + Commons Clause).
 * Changes: panels hold any content instead of one picture; a plain list, so the links inside keep their own role and keyboard order;
 * the movement is CSS on data-open instead of GSAP, so the panels are laid out before any script runs and the styles decide where they collapse at all.
 */
type Props = { items: { id: string; content: ReactNode }[]; className?: string; panelClassName?: string };

export function AccordionGallery({ items, className, panelClassName }: Props) {
  const [open, setOpen] = useState(0);
  return (
    <ul className={className}>
      {items.map(({ id, content }, index) => (
        <li key={id} className={panelClassName} data-open={index === open} onPointerEnter={() => setOpen(index)} onFocus={() => setOpen(index)}>
          {content}
        </li>
      ))}
    </ul>
  );
}
