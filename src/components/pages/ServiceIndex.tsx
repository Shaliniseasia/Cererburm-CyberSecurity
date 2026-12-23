import Link from "next/link";
import { ServiceArt } from "@/components/graphics/ServiceArt";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { services, serviceSlugs } from "@/content/services";
import { links } from "@/content/site";
import styles from "./ServiceIndex.module.css";

/** All eight services, one question per row. The whole row is the link's target area. */
export function ServiceIndex() {
  return (
    <div className={styles.section}>
      <div className="container">
        <ul className={styles.list}>
          {serviceSlugs.map((slug) => {
            const { question, name, what, first } = services[slug];
            return (
              <li key={slug} className={styles.row}>
                <div className={styles.art}>
                  <ServiceArt slug={slug} />
                </div>
                <div className={styles.text}>
                  <h2 className={styles.question}>
                    <Link href={links.service(slug)}>{question}</Link>
                  </h2>
                  <p className={styles.name}>{name}</p>
                  <p className={styles.what}>{what}</p>
                </div>
                <p className={styles.first}>{first}</p>
                <span className={styles.arrow} aria-hidden="true">
                  <PixelIcon name="arrow" pixel={2.25} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
