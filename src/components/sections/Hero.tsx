import { Button } from "@/components/ui/Button";
import { hero } from "@/content/home";
import { routes } from "@/content/site";
import { Climb } from "./Climb";
import { HeroBackdrop } from "./HeroBackdrop";
import { MotionToggle } from "./MotionToggle";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className={`container ${styles.inner}`}>
        <h1 id="hero-title" className={styles.title}>
          <span>{hero.title[0]}</span> <span>{hero.title[1]}</span>
        </h1>
        <p className={styles.lead}>{hero.lead}</p>
        <Button href={routes.contact} tone="lime" size="l">
          {hero.cta}
        </Button>
        <Climb />
        <MotionToggle />
      </div>
    </section>
  );
}
