import Link from "next/link";
import type { ComponentProps } from "react";
import { PixelIcon } from "./PixelIcon";
import styles from "./Button.module.css";

type Props = ComponentProps<typeof Link> & {
  tone?: "lime" | "violet" | "ink";
  size?: "m" | "l";
  arrow?: boolean;
};

export function Button({ tone = "ink", size = "m", arrow = true, className = "", children, ...rest }: Props) {
  return (
    <Link className={`${styles.button} ${styles[tone]} ${styles[size]} ${className}`} {...rest}>
      <span>{children}</span>
      {arrow ? <PixelIcon name="arrow" pixel={1.75} className={styles.arrow} /> : null}
    </Link>
  );
}
