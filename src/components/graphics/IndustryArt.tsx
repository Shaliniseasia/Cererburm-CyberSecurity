import Image, { type StaticImageData } from "next/image";
import banking from "@/assets/graphics/banking.webp";
import construction from "@/assets/graphics/construction.webp";
import enterprise from "@/assets/graphics/enterprise.webp";
import logistics from "@/assets/graphics/logistics.webp";
import medtech from "@/assets/graphics/medtech.webp";
import type { IndustryId } from "@/content/industries";
import styles from "./IndustryArt.module.css";

/** `focus` is where the lime part sits in each 760 x 760 render, taken from its camera. */
const art: Record<IndustryId, { image: StaticImageData; focus: [number, number]; radius: number }> = {
  bfsi: { image: banking, focus: [370, 430], radius: 72 },
  medtech: { image: medtech, focus: [352, 380], radius: 128 },
  "enterprise-platforms": { image: enterprise, focus: [354, 238], radius: 118 },
  logistics: { image: logistics, focus: [404, 208], radius: 150 },
  construction: { image: construction, focus: [400, 488], radius: 74 },
};

/** Drawing marks around the part each question is about, with a line that leads down to the question. */
function Marks({ focus: [x, y], radius }: { focus: [number, number]; radius: number }) {
  const tick = 16;
  return (
    <svg className={styles.marks} viewBox="0 0 760 760" aria-hidden="true" focusable="false">
      <circle cx={x} cy={y} r={radius} />
      <circle cx={x} cy={y} r={radius + 26} strokeDasharray="1 9" strokeLinecap="round" />
      <path d={`M${x - radius - tick} ${y}h${tick * 2}M${x + radius - tick} ${y}h${tick * 2}M${x} ${y - radius - tick}v${tick * 2}M${x} ${y + radius - tick}V1400`} />
    </svg>
  );
}

type Props = { id: IndustryId; sizes: string; marks?: boolean; eager?: boolean };

/** One glass object per industry. The lime part is the part its question is about. */
export function IndustryArt({ id, sizes, marks = false, eager = false }: Props) {
  const { image, focus, radius } = art[id];
  return (
    <div className={styles.picture}>
      <Image src={image} alt="" sizes={sizes} loading={eager ? "eager" : "lazy"} />
      {marks ? <Marks focus={focus} radius={radius} /> : null}
    </div>
  );
}
