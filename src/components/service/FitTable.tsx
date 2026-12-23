import Link from "next/link";
import { IndustryArt } from "@/components/graphics/IndustryArt";
import art from "@/components/graphics/IndustryArt.module.css";
import { SplitText } from "@/components/react-bits/SplitText";
import { fit } from "@/content/fit";
import { industries, industryIds } from "@/content/industries";
import type { ServiceSlug } from "@/content/services";
import { shared } from "@/content/shared";
import { links } from "@/content/site";
import { FitLevel } from "./FitLevel";
import styles from "./FitTable.module.css";

/** How well one service suits each industry, and why. */
export function FitTable({ id, slug, title, source }: { id: string; slug: ServiceSlug; title: string; source: string }) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <SplitText id={id} text={title} className={styles.title} />
          <p className={styles.source}>{source}</p>
        </div>
        <table className={styles.table} aria-labelledby={id}>
          <thead>
            <tr>
              <th scope="col">{shared.fit.industry}</th>
              <th scope="col">{shared.fit.level}</th>
              <th scope="col">{shared.fit.why}</th>
            </tr>
          </thead>
          <tbody>
            {industryIds.map((industry) => {
              const { level, why } = fit[slug][industry];
              return (
                <tr key={industry}>
                  <th scope="row">
                    <span className={`${styles.thumb} ${art.light}`} data-industry={industry}>
                      <IndustryArt id={industry} sizes="64px" />
                    </span>
                    <Link href={links.industry(industry)}>{industries[industry].name}</Link>
                  </th>
                  <td>
                    <FitLevel level={level} />
                  </td>
                  <td className={styles.why}>{why}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
