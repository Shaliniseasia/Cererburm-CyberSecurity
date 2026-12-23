import Image from "next/image";
import stack from "@/assets/graphics/stack.webp";
import { cloudNetworkReview } from "@/content/service-pages/cloud-network-review";
import { Panel } from "../Panel";
import { Section } from "../Section";
import styles from "./SharedStack.module.css";

const { title, intro, provider, you, source } = cloudNetworkReview.split;

/** Eight layers, one per line of text. The provider's four are solid, yours are clear, and lime marks where one ends and the other begins. */
export function SharedStack() {
  return (
    <Section id="cloud-network-review-split" title={title} intro={intro} source={source}>
      <Panel tone="abyss" className={styles.panel}>
        <div className={styles.picture}>
          <Image src={stack} alt="" sizes="(min-width: 62rem) 34rem, 80vw" />
        </div>
        <div className={styles.side} data-side="provider">
          <h3 className={styles.title}>{provider.title}</h3>
          <ul>
            {provider.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.side} data-side="you">
          <h3 className={styles.title}>{you.title}</h3>
          <ul>
            {you.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Panel>
    </Section>
  );
}
