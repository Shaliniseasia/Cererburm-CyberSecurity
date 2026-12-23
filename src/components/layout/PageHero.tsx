import Link from "next/link";
import type { ReactNode } from "react";
import { LightField } from "@/components/graphics/LightField";
import { PixelIcon } from "@/components/ui/PixelIcon";
import styles from "./PageHero.module.css";

type Props = {
  title: string;
  lead: string;
  back?: { href: string; label: string };
  action?: ReactNode;
  /** "split" puts the picture beside the copy, "stacked" puts it underneath, as on the homepage. */
  layout?: "split" | "stacked";
  /** Lets the picture hang over the lower edge, onto the section below. */
  overlap?: boolean;
  children?: ReactNode;
};

/** The first screen of every inner page: the homepage's light, its hairlines and one picture. */
export function PageHero({ title, lead, back, action, layout = "split", overlap = false, children }: Props) {
  return (
    <div className={styles.hero} data-layout={layout} data-overlap={overlap}>
      <LightField shade={styles.shade} />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          {back ? (
            <Link href={back.href} className={styles.back}>
              <PixelIcon name="arrow" pixel={1.75} />
              {back.label}
            </Link>
          ) : null}
          <h1 className={styles.title}>{title}</h1>
          <div className={styles.below}>
            <p className={styles.lead}>{lead}</p>
            {action}
          </div>
        </div>
        {children ? <div className={styles.picture}>{children}</div> : null}
      </div>
    </div>
  );
}
