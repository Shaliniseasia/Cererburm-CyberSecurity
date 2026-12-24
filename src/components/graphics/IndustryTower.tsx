import Image, { type StaticImageData } from "next/image";
import bfsiDone from "@/assets/graphics/tower-bfsi-done.webp";
import bfsiGap from "@/assets/graphics/tower-bfsi-gap.webp";
import bfsiPiece from "@/assets/graphics/tower-bfsi-piece.webp";
import constructionDone from "@/assets/graphics/tower-construction-done.webp";
import constructionGap from "@/assets/graphics/tower-construction-gap.webp";
import constructionPiece from "@/assets/graphics/tower-construction-piece.webp";
import enterpriseDone from "@/assets/graphics/tower-enterprise-platforms-done.webp";
import enterpriseGap from "@/assets/graphics/tower-enterprise-platforms-gap.webp";
import enterprisePiece from "@/assets/graphics/tower-enterprise-platforms-piece.webp";
import logisticsDone from "@/assets/graphics/tower-logistics-done.webp";
import logisticsGap from "@/assets/graphics/tower-logistics-gap.webp";
import logisticsPiece from "@/assets/graphics/tower-logistics-piece.webp";
import medtechDone from "@/assets/graphics/tower-medtech-done.webp";
import medtechGap from "@/assets/graphics/tower-medtech-gap.webp";
import medtechPiece from "@/assets/graphics/tower-medtech-piece.webp";
import type { IndustryId } from "@/content/industries";
import styles from "./IndustryTower.module.css";

/** `from` is the side the lime part comes from: along one of the tower's own axes, or from above. */
type Tower = { gap: StaticImageData; done: StaticImageData; piece: StaticImageData; from: "left" | "right" | "above" };

const towers: Record<IndustryId, Tower> = {
  bfsi: { gap: bfsiGap, done: bfsiDone, piece: bfsiPiece, from: "right" },
  medtech: { gap: medtechGap, done: medtechDone, piece: medtechPiece, from: "above" },
  "enterprise-platforms": { gap: enterpriseGap, done: enterpriseDone, piece: enterprisePiece, from: "above" },
  logistics: { gap: logisticsGap, done: logisticsDone, piece: logisticsPiece, from: "left" },
  construction: { gap: constructionGap, done: constructionDone, piece: constructionPiece, from: "left" },
};

/**
 * One glass tower per industry. The part its question is about is missing until `--filled` is 1 on an ancestor, then it slides in.
 * The three layers were rendered from one camera, so they fit on top of each other.
 */
export function IndustryTower({ id, sizes }: { id: IndustryId; sizes: string }) {
  const { gap, done, piece, from } = towers[id];
  return (
    <div className={styles.tower} data-from={from}>
      <Image className={styles.gap} src={gap} alt="" sizes={sizes} />
      <Image className={styles.done} src={done} alt="" sizes={sizes} />
      <div className={styles.flight}>
        <Image src={piece} alt="" sizes={sizes} />
      </div>
    </div>
  );
}
