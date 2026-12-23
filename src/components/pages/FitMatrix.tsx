import Link from "next/link";
import { IndustryArt } from "@/components/graphics/IndustryArt";
import art from "@/components/graphics/IndustryArt.module.css";
import { SplitText } from "@/components/react-bits/SplitText";
import { FitLevel } from "@/components/service/FitLevel";
import { fit } from "@/content/fit";
import { industries, industryIds } from "@/content/industries";
import { servicesPage } from "@/content/pages/services";
import { services, serviceSlugs } from "@/content/services";
import { links } from "@/content/site";
import styles from "./FitMatrix.module.css";

const { title, intro, corner, region } = servicesPage.matrix;

/** Eight services against five industries. Every cell says its level in words and shows it as a stack. */
export function FitMatrix() {
  return (
    <section className={styles.section} aria-labelledby="matrix-title">
      <div className="container">
        <div className={styles.head}>
          <SplitText id="matrix-title" text={title} className={styles.title} />
          <p className={styles.intro}>{intro}</p>
        </div>
        <div className={styles.scroll} role="region" aria-label={region} tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">{corner}</th>
                {industryIds.map((id) => (
                  <th key={id} scope="col">
                    <span className={`${styles.thumb} ${art.light}`} data-industry={id}>
                      <IndustryArt id={id} sizes="56px" />
                    </span>
                    <Link href={links.industry(id)}>{industries[id].name}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {serviceSlugs.map((slug) => (
                <tr key={slug}>
                  <th scope="row">
                    <Link href={links.service(slug)}>{services[slug].shortName}</Link>
                  </th>
                  {industryIds.map((id) => (
                    <td key={id} data-level={fit[slug][id].level}>
                      <FitLevel level={fit[slug][id].level} dark />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
