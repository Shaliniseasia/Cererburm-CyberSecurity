import Image from "next/image";
import Link from "next/link";
import { footer } from "@/content/home";
import { links, navigation, routes, site } from "@/content/site";
import styles from "./Footer.module.css";

export function Footer() {
  const { street, city, postcode, country } = site.address;
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.company}>
          <Image src="/brand/cerebrum-logo.svg" alt={site.name} width={184} height={53} unoptimized />
          <address className={styles.address}>
            {street}
            <br />
            {city} {postcode}, {country}
          </address>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href={routes.contact}>Contact us</Link>
            </li>
          </ul>
        </nav>

        <ul className={styles.links}>
          <li>
            <a href={links.email}>{site.email}</a>
          </li>
          <li>
            <a href={links.phone}>{site.phone}</a>
          </li>
        </ul>

        <div className={styles.legal}>
          <p>{footer.privacy}</p>
          <p>
            <a href={links.reportWeakness}>{footer.report}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
