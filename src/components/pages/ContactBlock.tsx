import Image from "next/image";
import lattice from "@/assets/graphics/lattice.webp";
import latticeLit from "@/assets/graphics/latticelit.webp";
import piece from "@/assets/graphics/piece.webp";
import styles from "./ContactBlock.module.css";

const sizes = "(min-width: 62rem) 36rem, (min-width: 36rem) 28rem, 88vw";

/**
 * The block with its last piece out. "waiting" holds the piece above its place, and the page lowers it
 * when someone reaches for the email address or the phone number. "moved" leaves it on the floor beside the block.
 * All three pictures share a camera, so with no offset the piece fits exactly.
 */
export function ContactBlock({ state, className = "" }: { state: "waiting" | "moved"; className?: string }) {
  return (
    <div className={`${styles.block} ${className}`} data-state={state} aria-hidden="true">
      <Image src={lattice} alt="" sizes={sizes} preload />
      {state === "waiting" ? <Image src={latticeLit} alt="" sizes={sizes} loading="eager" fetchPriority="low" className={styles.lit} data-part="lit" /> : null}
      <Image src={piece} alt="" sizes={sizes} loading="eager" className={styles.piece} data-part="piece" />
    </div>
  );
}
