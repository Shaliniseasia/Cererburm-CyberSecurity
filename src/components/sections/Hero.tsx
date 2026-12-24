import { BlockField } from "@/components/graphics/BlockField";
import { Button } from "@/components/ui/Button";
import { hero } from "@/content/home";
import { routes } from "@/content/site";
import { Climb } from "./Climb";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.copy}`}>
        <h1 id="hero-title" className={styles.title}>
          <span>{hero.title[0]}</span> <span>{hero.title[1]}</span>
        </h1>
        <p className={styles.lead}>{hero.lead}</p>
        <Button href={routes.contact} tone="lime" size="l">
          {hero.cta}
        </Button>
      </div>
      <BlockField className={styles.field} />
      <div className={`container ${styles.climb}`}>
        <Climb />
      </div>
    </section>
  );
}
