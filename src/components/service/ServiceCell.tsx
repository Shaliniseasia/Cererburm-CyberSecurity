import Link from "next/link";
import { ServiceArt } from "@/components/graphics/ServiceArt";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { services, type ServiceSlug } from "@/content/services";
import { links } from "@/content/site";
import styles from "./ServiceCell.module.css";

type Props = { slug: ServiceSlug; heading?: "h3" | "h4"; first?: string; wide?: boolean };

/** One service: its drawing, its question and when the first result arrives. The whole cell is the link's target area. */
export function ServiceCell({ slug, heading: Heading = "h3", first = services[slug].first, wide }: Props) {
  const { question, name } = services[slug];
  return (
    <div className={styles.cell}>
      <div className={styles.art}>
        <ServiceArt slug={slug} wide={wide} />
      </div>
      <div className={styles.text}>
        <Heading className={styles.question}>
          <Link href={links.service(slug)}>{question}</Link>
        </Heading>
        <p className={styles.name}>{name}</p>
        <p className={styles.when}>{first}</p>
      </div>
      <span className={styles.arrow} aria-hidden="true">
        <PixelIcon name="arrow" pixel={2} />
      </span>
    </div>
  );
}
