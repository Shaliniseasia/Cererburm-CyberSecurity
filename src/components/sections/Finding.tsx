import { SplitText } from "@/components/react-bits/SplitText";
import { Button } from "@/components/ui/Button";
import { InView } from "@/components/ui/InView";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { finding } from "@/content/home";
import { routes } from "@/content/site";
import styles from "./Finding.module.css";

export function Finding() {
  return (
    <section id="how-we-work" className={styles.section} aria-labelledby="finding-title">
      <div className="container">
        <div className={styles.head}>
          <SplitText id="finding-title" text={finding.title} className={styles.title} />
          <div className={styles.intro}>
            {finding.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Button href={routes.howWeWork}>{finding.cta}</Button>
          </div>
        </div>

        <article className={styles.stage} aria-labelledby="sample-finding-title">
          <InView className={styles.reportWrap}>
            <div className={styles.report}>
              <div className={styles.meta}>
                <p className={styles.eyebrow}>{finding.label}</p>
                <p className={styles.severity}>{finding.severity}</p>
              </div>
              <h3 id="sample-finding-title" className={styles.name}>
                {finding.name}
              </h3>
              <table className={styles.table} aria-labelledby="sample-finding-title">
                <thead>
                  <tr>
                    {finding.columns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {finding.requests.map((request) => (
                    <tr key={request.result} data-tone={request.tone}>
                      <th scope="row" className={styles.request}>
                        <span className={styles.method}>{request.method}</span>{" "}
                        <span className={styles.path}>
                          {request.path}
                          <mark>{request.changed}</mark>
                        </span>
                      </th>
                      <td>
                        <span className={styles.answer}>{request.answer}</span>
                      </td>
                      <td>{request.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.closed}>
              <PixelIcon name="tick" pixel={2.25} />
              {finding.status}
            </p>
          </InView>

          <dl className={styles.notes}>
            {finding.notes.map((note) => (
              <div key={note.term}>
                <dt className={styles.eyebrow}>{note.term}</dt>
                <dd>{note.text}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
}
