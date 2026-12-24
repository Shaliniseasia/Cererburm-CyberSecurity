import { SplitText } from "@/components/react-bits/SplitText";
import { Button } from "@/components/ui/Button";
import { shared } from "@/content/shared";
import { links, routes, site } from "@/content/site";
import { MissingPiece } from "./MissingPiece";
import styles from "./Closing.module.css";

type Props = {
  /** Section id, also used for the heading, so it stays unique while Next.js keeps earlier pages in the document. */
  id: string;
  title?: string;
  /** Shows the email address and phone number under the button. */
  direct?: boolean;
  /** Adds the same white edge above the banner as beside it, for when a dark section comes before. */
  framed?: boolean;
};

/** The violet banner that ends each page. */
export function Closing({ id, title = shared.closing.title, direct = false, framed = false }: Props) {
  return (
    <section id={id} className={styles.section} data-framed={framed} aria-labelledby={`${id}-title`}>
      <div className={styles.banner}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.copy}>
            <SplitText id={`${id}-title`} text={title} className={title.length > 28 ? `${styles.title} ${styles.long}` : styles.title} />
            <p className={styles.body}>{shared.closing.text}</p>
            <Button href={routes.contact} tone="lime" size="l" data-closes-gap>
              {shared.bookCall}
            </Button>
            {direct ? (
              <ul className={styles.direct}>
                <li>
                  <a href={links.email}>{site.email}</a>
                </li>
                <li>
                  <a href={links.phone}>{site.phone}</a>
                </li>
              </ul>
            ) : null}
          </div>
          <MissingPiece />
        </div>
      </div>
    </section>
  );
}
