import Image from "next/image";
import type { ReactNode } from "react";
import plug from "@/assets/graphics/plug.webp";
import open from "@/assets/graphics/step2.webp";
import closed from "@/assets/graphics/step2c.webp";
import { InView } from "@/components/ui/InView";
import { howWeWorkPage } from "@/content/pages/how-we-work";
import styles from "./SixSteps.module.css";

const sizes = "(min-width: 80rem) 160px, (min-width: 62rem) 13vw, (min-width: 44rem) 24vw, 7rem";

/* The tower fills 400 x 395 units of its picture. These follow the camera it was rendered with, so lines sit on its edges. */
const point = (x: number, z: number, up: number) => [200 + (x - z) * 95.66, 287.71 + (x + z) * 47.83 - up * 117.16] as const;
const at = (x: number, z: number, up: number) => point(x, z, up).map((value) => value.toFixed(1)).join(" ");

const EDGE = 1.32;
const RIM = 1.95;
const floor = `M${at(-EDGE, EDGE, 0)}L${at(EDGE, EDGE, 0)}L${at(EDGE, -EDGE, 0)}`;
const back = `M${at(-EDGE, EDGE, 0)}L${at(-EDGE, -EDGE, 0)}L${at(EDGE, -EDGE, 0)}M${at(-EDGE, -EDGE, 0)}L${at(-EDGE, -EDGE, RIM)}`;
const rim = `M${at(-EDGE, EDGE, RIM)}L${at(EDGE, EDGE, RIM)}L${at(EDGE, -EDGE, RIM)}L${at(-EDGE, -EDGE, RIM)}Z`;
const posts = [
  [-EDGE, EDGE],
  [EDGE, EDGE],
  [EDGE, -EDGE],
].map(([x, z]) => `M${at(x, z, 0)}L${at(x, z, RIM)}`).join("");

/** The square gap in the top layer. */
const HALF = 0.336;
const TOP = 1.54;
const gap = `M${at(-HALF, HALF, TOP)}L${at(HALF, HALF, TOP)}L${at(HALF, -HALF, TOP)}L${at(-HALF, -HALF, TOP)}Z`;

/** How far the last piece hangs above its place. The CSS uses the same distance, as a share of the picture's height. */
const LIFT = 1.2;
const guides = [
  [-0.318, 0.318],
  [0.318, 0.318],
  [0.318, -0.318],
].map(([x, z]) => `M${at(x, z, TOP)}L${at(x, z, TOP - 0.74 + LIFT)}`).join("");

const [gapX, gapY] = point(0, 0, TOP);
const inbound = `M-52 -36Q58 -168 ${gapX} ${gapY - 12}`;
const outbound = `M${gapX} ${gapY - 12}Q292 -96 398 -58`;

/** A sheet of paper standing on one of the two upright planes. Inside it, one unit is one unit of the tower. */
function Sheet({ side, from, children }: { side: "left" | "right"; from: readonly [number, number]; children: ReactNode }) {
  const slope = side === "left" ? 47.83 : -47.83;
  return <g transform={`matrix(95.66 ${slope} 0 117.16 ${from[0].toFixed(1)} ${from[1].toFixed(1)})`}>{children}</g>;
}

function Probe({ x, y }: { x: number; y: number }) {
  return (
    <g className={styles.probe} transform={`translate(${x} ${y})`}>
      {[60, 50, 41, 33, 26].map((r) => (
        <circle key={r} className={styles.halo} r={r} />
      ))}
      <circle className={styles.core} r="15" />
    </g>
  );
}

const Boundary = () => (
  <>
    <path d={floor} />
    <path d={posts} />
    <path d={rim} />
  </>
);

type Scene = { plugged?: boolean; behind?: ReactNode; front: ReactNode; hanging?: boolean };

/** One tower, six moments. White is what is agreed, pink is what is open, lime is what is closed. */
const scenes: Scene[] = [
  {
    // The line around the work.
    behind: <path className={styles.dashed} d={back} />,
    front: (
      <g className={`${styles.dashed} ${styles.appear}`}>
        <Boundary />
      </g>
    ),
  },
  {
    // The same line, now signed.
    behind: <path className={styles.solid} d={back} />,
    front: (
      <>
        <g className={styles.solid}>
          <Boundary />
        </g>
        <g className={styles.rise}>
          <Sheet side="left" from={point(-1.02, EDGE, 1.78)}>
            <path className={styles.paper} d="M0 0H1.5V1.6H0Z" />
            <path className={styles.print} d="M.2 .26H1.02M.2 .5H1.3M.2 .74H1.16" />
          </Sheet>
        </g>
        <Sheet side="left" from={point(-1.02, EDGE, 1.78)}>
          <path className={styles.signature} pathLength="1" d="M.2 1.3C.3 .92 .48 .94 .42 1.2S.28 1.4 .4 1.24S.62 1.02 .64 1.2S.7 1.34 .8 1.2S.94 1.1 .96 1.22S1.08 1.3 1.3 1.12" />
        </Sheet>
      </>
    ),
  },
  {
    // The probe finds the gap.
    front: (
      <>
        <path className={styles.route} d={inbound} />
        <path className={styles.found} d={gap} />
        <g className={styles.arrive}>
          <Probe x={gapX} y={gapY - 12} />
        </g>
      </>
    ),
  },
  {
    // The gap is written up. Two ticks: the tester and a second person.
    front: (
      <>
        <path className={styles.found} d={gap} />
        <path className={`${styles.leader} ${styles.appear}`} d={`M${gapX} ${gapY}V12H236`} />
        <circle className={styles.pin} cx={gapX} cy={gapY} r="7" />
        <g className={styles.rise}>
          <Sheet side="right" from={[236, -50]}>
            <path className={styles.paper} d="M0 0H1.56V1.22H0Z" />
            <path className={styles.finding} d="M.2 .26H1.1" />
            <path className={styles.print} d="M.2 .49H1.36M.2 .7H1.22" />
          </Sheet>
        </g>
        <Sheet side="right" from={[236, -50]}>
          <path className={styles.check} pathLength="1" d="M.22 .97L.33 1.07L.54 .85" />
          <path className={`${styles.check} ${styles.second}`} pathLength="1" d="M.7 .97L.81 1.07L1.02 .85" />
        </Sheet>
      </>
    ),
  },
  {
    // The missing piece comes down.
    hanging: true,
    front: (
      <>
        <path className={styles.slot} d={gap} />
        <path className={`${styles.guides} ${styles.appear}`} d={guides} />
      </>
    ),
  },
  {
    // The same probe comes back and bounces off.
    plugged: true,
    front: (
      <>
        <path className={styles.route} d={inbound} />
        <path className={`${styles.route} ${styles.out}`} d={outbound} />
        <g className={styles.bounce}>
          <Probe x={398} y={-58} />
        </g>
        <g className={styles.passed} transform="translate(200 30)">
          <circle r="34" />
          <path d="M-15 1L-4 12L16 -11" />
        </g>
      </>
    ),
  },
];

export function SixSteps() {
  return (
    <ol className={styles.steps}>
      {howWeWorkPage.steps.map((step, index) => {
        const { plugged = false, hanging = false, behind, front } = scenes[index];
        return (
          <li key={step.title}>
            <InView always className={styles.scene} margin="0px 0px -12% 0px">
              <div className={styles.picture} data-step={index + 1} aria-hidden="true">
                <svg viewBox="-70 -150 540 580">{behind}</svg>
                <Image src={plugged ? closed : open} alt="" sizes={sizes} loading="eager" className={styles.tower} />
                <svg viewBox="-70 -150 540 580">{front}</svg>
                {hanging ? <Image src={plug} alt="" sizes={sizes} loading="eager" className={styles.plug} /> : null}
              </div>
            </InView>
            <div className={styles.text}>
              <h2 className={styles.title}>{step.title}</h2>
              <p className={styles.copy}>{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
