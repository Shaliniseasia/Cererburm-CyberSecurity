import Image from "next/image";
import inside from "@/assets/graphics/inside.webp";
import outside from "@/assets/graphics/outside.webp";
import { applicationCodeSecurity } from "@/content/service-pages/application-code-security";
import { Section } from "../Section";
import styles from "./InsideView.module.css";

const { title, intro, ...views } = applicationCodeSecurity.views;

/** One block, twice: shut, as a test from outside meets it, and cut open, with the weak part in the middle. */
const sides = [
  { ...views.outside, image: outside, side: "outside" },
  { ...views.inside, image: inside, side: "inside" },
] as const;

export function InsideView() {
  return (
    <Section id="application-code-security-views" title={title} intro={intro}>
      <div className={styles.sides}>
        {sides.map((view) => (
          <div key={view.side} className={styles.side} data-side={view.side}>
            <Image src={view.image} alt="" sizes="(min-width: 48rem) 24rem, 70vw" />
            <h3 className={styles.title}>{view.title}</h3>
            <ul className={styles.items}>
              {view.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
