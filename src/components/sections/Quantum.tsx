import { SecretOrb } from "@/components/graphics/SecretOrb";
import { Timeline } from "@/components/graphics/Timeline";
import { YearScope } from "@/components/graphics/YearScope";
import { ScrollExpand } from "@/components/react-bits/ScrollExpand";
import { SplitText } from "@/components/react-bits/SplitText";
import { Button } from "@/components/ui/Button";
import { quantum } from "@/content/home";
import { links } from "@/content/site";
import styles from "./Quantum.module.css";

export function Quantum() {
  return (
    <section id="quantum" aria-labelledby="quantum-title" className={styles.section}>
      <ScrollExpand className={styles.backdrop}>
        <div className={`container ${styles.inner}`}>
          <YearScope>
            <div className={styles.top}>
              <div className={styles.copy}>
                <SplitText id="quantum-title" text={quantum.title} className={styles.title} />
                <p className={styles.body}>{quantum.body}</p>
                <Button href={links.service("quantum-security")} tone="lime">
                  {quantum.cta}
                </Button>
              </div>
              <div className={styles.orb}>
                <SecretOrb sizes="(min-width: 64rem) 30rem, (min-width: 48rem) 40vw, 70vw" />
              </div>
            </div>

            <div className={styles.timeline}>
              <Timeline events={quantum.timeline} labels />
              <p className={styles.sources}>{quantum.sources}</p>
            </div>
          </YearScope>
        </div>
      </ScrollExpand>
    </section>
  );
}
