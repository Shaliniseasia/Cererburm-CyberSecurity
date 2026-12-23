import { PixelIcon } from "@/components/ui/PixelIcon";
import { complianceReadiness } from "@/content/service-pages/compliance-readiness";
import { SampleCard } from "../SampleCard";
import styles from "./GapReport.module.css";

const { columns, rows, ...card } = complianceReadiness.sample;

export function GapReport() {
  return (
    <SampleCard {...card} tone="open">
      <table className={styles.table} aria-label={card.title}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.reference}>
              <th scope="row">
                <strong>{row.control}</strong> <span className={styles.reference}>{row.reference}</span>
              </th>
              <td>{row.evidence}</td>
              <td>
                <span className={styles.state} data-state={row.state}>
                  {row.state === "Ready" ? <PixelIcon name="tick" pixel={1.5} /> : null}
                  {row.state}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </SampleCard>
  );
}
