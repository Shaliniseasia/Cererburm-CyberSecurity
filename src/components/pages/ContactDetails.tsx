import { contactPage } from "@/content/pages/contact";
import { links, site } from "@/content/site";
import styles from "./ContactDetails.module.css";

const { email, phone, office, weakness } = contactPage.details;
const { street, city, postcode, country } = site.address;

export function ContactDetails() {
  return (
    <div className={`container ${styles.wrap}`}>
      <dl className={styles.details}>
        <div>
          <dt>{email}</dt>
          <dd>
            <a href={links.writeToUs}>{site.email}</a>
          </dd>
        </div>
        <div>
          <dt>{phone}</dt>
          <dd>
            <a href={links.phone}>{site.phone}</a>
          </dd>
        </div>
        <div>
          <dt>{office}</dt>
          <dd>
            {street}
            <br />
            {city} {postcode}, {country}
          </dd>
        </div>
        <div>
          <dt>{weakness.term}</dt>
          <dd>{weakness.text}</dd>
        </div>
      </dl>
    </div>
  );
}
