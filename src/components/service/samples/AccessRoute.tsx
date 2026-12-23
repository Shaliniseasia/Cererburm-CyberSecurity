import { cloudNetworkReview } from "@/content/service-pages/cloud-network-review";
import { SampleCard, SampleNotes } from "../SampleCard";
import styles from "./AccessRoute.module.css";

const { route, notes, ...card } = cloudNetworkReview.sample;

/** The way in, stop by stop. The third stop is where the first note cuts it. */
const kinds = ["passed", "passed", "cut", "goal"] as const;

export function AccessRoute() {
  return (
    <SampleCard {...card} tone="open">
      <ol className={styles.route}>
        {route.map((stop, index) => (
          <li key={stop.name} data-kind={kinds[index]}>
            <strong>{stop.name}</strong>
            <span>{stop.detail}</span>
          </li>
        ))}
      </ol>
      <SampleNotes notes={notes} />
    </SampleCard>
  );
}
