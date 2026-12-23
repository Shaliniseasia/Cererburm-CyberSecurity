import { PixelIcon } from "@/components/ui/PixelIcon";
import { penetrationTesting } from "@/content/service-pages/penetration-testing";
import { SampleCard } from "../SampleCard";
import styles from "./FindingsList.module.css";

const { findings, ...card } = penetrationTesting.sample;

export function FindingsList() {
  return (
    <SampleCard {...card} tone="closed">
      <ol className={styles.list}>
        {findings.map((finding) => (
          <li key={finding.name}>
            <span className={styles.severity} data-level={finding.severity}>
              {finding.severity}
            </span>{" "}
            <strong className={styles.name}>{finding.name}</strong>{" "}
            <span className={styles.state} data-closed={finding.state === "Closed"}>
              {finding.state === "Closed" ? <PixelIcon name="tick" pixel={1.5} /> : null}
              {finding.state}
            </span>
          </li>
        ))}
      </ol>
    </SampleCard>
  );
}
