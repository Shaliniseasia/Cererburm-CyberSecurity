import type { CSSProperties } from "react";
import { quantumSecurity } from "@/content/service-pages/quantum-security";
import { SampleCard } from "../SampleCard";
import styles from "./EncryptionInventory.module.css";

const { mark, items, ...card } = quantumSecurity.sample;

const START = 2026;
const END = 2046;
const LIMIT = 2035;
const at = (year: number) => ((year - START) / (END - START)) * 100;

/** What the plan says to do decides the colour: exposed years are pink, protection that already holds is lime. */
const state = { "Move first": "exposed", Keep: "safe", "Move later": "later" } as const;

export function EncryptionInventory() {
  return (
    <SampleCard {...card} tone="open">
      <div className={styles.chart} style={{ "--limit": `${at(LIMIT)}%` } as CSSProperties}>
        <p className={styles.limit}>{mark}</p>
        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item.name} data-state={state[item.action]}>
              <p className={styles.row}>
                <strong>{item.name}</strong>
                <span>{item.algorithm}</span>
              </p>
              <svg className={styles.bar} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <rect className={styles.track} width="100" height="10" />
                <rect className={styles.held} width={at(item.until)} height="10" />
                {state[item.action] === "exposed" ? <rect className={styles.exposed} x={at(LIMIT)} width={at(item.until) - at(LIMIT)} height="10" /> : null}
              </svg>
              <p className={styles.row}>
                <span>{item.needed}</span>
                <strong className={styles.action}>{item.action}</strong>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </SampleCard>
  );
}
