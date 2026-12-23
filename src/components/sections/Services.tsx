import { SplitText } from "@/components/react-bits/SplitText";
import { ServiceCell } from "@/components/service/ServiceCell";
import { services as copy } from "@/content/home";
import { services } from "@/content/services";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className="container">
        <SplitText id="services-title" text={copy.title} className={styles.title} />
        <div className={styles.grid}>
          {copy.groups.map((group) => (
            <div key={group.title} className={styles.group} data-count={group.items.length}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.items}>
                {group.items.map((slug) => (
                  <li key={slug} className={styles.item}>
                    <ServiceCell slug={slug} heading="h4" first={`${services[slug].first}.`} wide={group.items.length === 1} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
