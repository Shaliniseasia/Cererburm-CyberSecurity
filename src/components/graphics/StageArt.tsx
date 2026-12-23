import type { ReactNode } from "react";
import { Box, Disc, Drawing, range, type Tone } from "./Drawing";
import { createIso } from "./iso";
import styles from "./Drawing.module.css";

/** Every step is drawn from the same side and at the same scale, so a row of steps reads as one thing changing. */
const iso = createIso(120, 88, 19);

const grid = range(9).map((cell) => ({ x: Math.floor(cell / 3), y: cell % 3 }));
const spot = ({ x, y }: { x: number; y: number }) => [x * 1.55 - 2.1, y * 1.55 - 2.1] as const;

/** Nine things that rely on encryption, as nine blocks. */
function Blocks({ height, tone, extra }: { height: (cell: number) => number; tone: (cell: number) => Tone; extra?: (cell: number, x: number, y: number) => ReactNode }) {
  return grid.map((cell, index) => {
    const [x, y] = spot(cell);
    return (
      <g key={index}>
        <Box iso={iso} at={[x, y, 0]} size={[1.1, 1.1, height(index)]} tone={tone(index)} />
        {extra?.(index, x, y)}
      </g>
    );
  });
}

/** How long each one's data has to stay secret. The three that outlast 2035 are the pink ones. */
const YEARS = [2.7, 1.1, 0.5, 2.1, 0.8, 0.35, 0.6, 1.8, 0.45];
const EXPOSED = [0, 3, 7];

const quantum = {
  /** Find them all: each block gets a tag. */
  Inventory: () => (
    <Blocks
      height={() => 0.4}
      tone={() => "glass"}
      extra={(_, x, y) => <path className={styles.spill} d={iso.face([x + 0.32, y + 0.32, 0.4], [x + 0.78, y + 0.32, 0.4], [x + 0.78, y + 0.78, 0.4], [x + 0.32, y + 0.78, 0.4])} />}
    />
  ),
  /** Rank them: height is years. */
  Assessment: () => <Blocks height={(cell) => YEARS[cell]} tone={(cell) => (EXPOSED.includes(cell) ? "pink" : "glass")} />,
  /** Move them, one at a time. The old block's outline stays until the new one is in place. */
  Migration: () => (
    <Blocks
      height={(cell) => (cell === 7 ? 0.3 : YEARS[cell])}
      tone={(cell) => (cell === 7 ? "glass" : EXPOSED.includes(cell) ? "lime" : "glass")}
      extra={(cell, x, y) =>
        cell === 7 ? (
          <>
            <path className={styles.guide} d={`${iso.line([x, y + 1.1, 0.3], [x, y + 1.1, 1.5])}${iso.line([x + 1.1, y + 1.1, 0.3], [x + 1.1, y + 1.1, 1.5])}${iso.line([x + 1.1, y, 0.3], [x + 1.1, y, 1.5])}`} />
            <Box iso={iso} at={[x, y, 1.5]} size={[1.1, 1.1, 1.5]} tone="lime" />
          </>
        ) : null
      }
    />
  ),
  /** Keep them that way: all moved, with a yearly round. */
  Care: () => (
    <>
      <path className={styles.guide} d={iso.ring(0, 0, 0, 3.5, 0.4, 1.1)} />
      <Blocks height={(cell) => YEARS[cell] * 0.6 + 0.2} tone={(cell) => (EXPOSED.includes(cell) ? "lime" : "glass")} extra={(cell, x, y) => (EXPOSED.includes(cell) ? null : <path className={styles.spill} d={iso.face([x + 0.32, y + 0.32, YEARS[cell] * 0.6 + 0.2], [x + 0.78, y + 0.32, YEARS[cell] * 0.6 + 0.2], [x + 0.78, y + 0.78, YEARS[cell] * 0.6 + 0.2], [x + 0.32, y + 0.78, YEARS[cell] * 0.6 + 0.2])} />)} />
      <path className={styles.guide} d={iso.ring(0, 0, 0, 3.5, 0.1, 0.4)} />
    </>
  ),
};

/** Cloud, applications, email and logins, and the one place their logs go to. */
const SOURCES = [
  [-3.1, -3.1],
  [2, -3.1],
  [-3.1, 2],
  [2, 2],
] as const;

function Sources({ centre, stopped = -1, tall = false }: { centre: ReactNode; stopped?: number; tall?: boolean }) {
  const [back, right, left, front] = SOURCES.map(([x, y], index) => (
    <g key={index}>
      {index === stopped ? (
        <>
          <Box iso={iso} at={[x + 0.15, y + 0.15, 0]} size={[0.8, 0.8, 0.8]} tone="pink" />
          <g className={styles.fence}>
            <path d={`${iso.face([x - 0.2, y - 0.2, 1.5], [x + 1.3, y - 0.2, 1.5], [x + 1.3, y + 1.3, 1.5], [x - 0.2, y + 1.3, 1.5])}${iso.line([x - 0.2, y + 1.3, 1.5], [x - 0.2, y + 1.3, 0], [x + 1.3, y + 1.3, 0], [x + 1.3, y - 0.2, 0], [x + 1.3, y - 0.2, 1.5])}${iso.line([x + 1.3, y + 1.3, 1.5], [x + 1.3, y + 1.3, 0])}`} />
          </g>
        </>
      ) : (
        <Box iso={iso} at={[x, y, 0]} size={[1.1, 1.1, tall ? 0.8 : 0.6]} />
      )}
    </g>
  ));
  return (
    <>
      {back}
      {right}
      {left}
      {centre}
      {front}
    </>
  );
}

const paths = SOURCES.map(([x, y]) => iso.line([x + 0.55 - Math.sign(x + 0.55) * 0.8, y + 0.55 - Math.sign(y + 0.55) * 0.8, 0.05], [Math.sign(x + 0.55) * 0.85, Math.sign(y + 0.55) * 0.85, 0.05])).join("");

const monitoring = {
  /** Four sources, one place. */
  Connect: () => (
    <>
      <path className={styles.trail} d={paths} />
      <Sources centre={<Box iso={iso} at={[-0.85, -0.85, 0]} size={[1.7, 1.7, 0.45]} tone="lime" />} />
    </>
  ),
  /** All twenty-four hours, read one after another. */
  Watch: () => (
    <>
      <Disc iso={iso} center={[0, 0, 0]} radius={3.1} height={0.3} />
      <path
        className={styles.trailTicks}
        d={range(24)
          .map((hour) => {
            const angle = (hour / 24) * Math.PI * 2;
            return iso.line([Math.cos(angle) * 2.45, Math.sin(angle) * 2.45, 0.3], [Math.cos(angle) * 2.85, Math.sin(angle) * 2.85, 0.3]);
          })
          .join("")}
      />
      <path className={styles.spill} d={`${iso.ring(0, 0, 0.3, 2.1)}Z`} />
      <Box iso={iso} at={[-0.55, -0.55, 0.3]} size={[1.1, 1.1, 1.1]} tone="lime" />
    </>
  ),
  /** One source is shut off, as agreed. The rest keep running. */
  Respond: () => <Sources stopped={3} tall centre={<Box iso={iso} at={[-0.85, -0.85, 0]} size={[1.7, 1.7, 0.45]} tone="lime" />} />,
  /** Month by month, less left to tighten. */
  Improve: () => (
    <>
      {[2.6, 1.9, 1.3, 0.8].map((height, month) => (
        <Box key={month} iso={iso} at={[month * 1.5 - 2.9, -0.7, 0]} size={[1.05, 1.4, height]} tone={month === 3 ? "lime" : "glass"} />
      ))}
      <path className={styles.trail} d={iso.line([-2.4, 0.7, 3.1], [2.2, 0.7, 1.25])} />
    </>
  ),
};

type Art = { draw: () => ReactNode; view: string };

export function StageArt({ draw: Draw, view }: Art) {
  return (
    <Drawing view={view}>
      <Draw />
    </Drawing>
  );
}

/** Ways to take the code review: one repository, three that trust each other, or all twelve months. */
const tiers = [
  function One() {
    return <Box iso={iso} at={[-1, -1, 0]} size={[2, 2, 1.6]} tone="lime" />;
  },
  function Three() {
    const at = [
      [-2.6, -0.65],
      [-0.65, -2.6],
      [1.1, 1.1],
    ] as const;
    return (
      <>
        <path className={styles.trail} d={`${iso.line([-1.95, 0, 0], [0, -1.95, 0])}${iso.line([-1.95, 0, 0], [1.75, 1.75, 0])}${iso.line([0, -1.95, 0], [1.75, 1.75, 0])}`} />
        {at.map(([x, y], index) => (
          <Box key={index} iso={iso} at={[x, y, 0]} size={[1.3, 1.3, 1.3]} tone={index === 2 ? "lime" : "glass"} />
        ))}
      </>
    );
  },
  /** Twelve months. Every third has a scan, and one has the yearly test by hand. */
  function Twelve() {
    return range(12).map((month) => {
      const quarter = month % 3 === 2;
      return <Box key={month} iso={iso} at={[(month % 4) * 1.4 - 2.7, Math.floor(month / 4) * 1.4 - 2, 0]} size={[1, 1, month === 5 ? 2.1 : quarter ? 1.05 : 0.4]} tone={month === 5 ? "lime" : "glass"} />;
    });
  },
];

/** Getting ready, a practice audit, and a decision made somewhere else. */
const handover = [
  /** The gaps in a row of evidence are being filled. */
  function Close() {
    return range(4).map((sheet) => (
      <g key={sheet}>
        <Box iso={iso} at={[sheet * 1.3 - 2.4, 1.6 - sheet * 1.3, sheet === 2 ? 1 : 0]} size={[1.9, 0.22, 2.2]} tone={sheet === 2 ? "lime" : "glass"} />
        {sheet === 2 ? <path className={styles.guide} d={`${iso.line([sheet * 1.3 - 2.4, 1.82 - sheet * 1.3, 0], [sheet * 1.3 - 2.4, 1.82 - sheet * 1.3, 1])}${iso.line([sheet * 1.3 - 0.5, 1.82 - sheet * 1.3, 0], [sheet * 1.3 - 0.5, 1.82 - sheet * 1.3, 1])}`} /> : null}
      </g>
    ));
  },
  /** Every line of the report gets checked. */
  function Practice() {
    const rows = [0.5, 1.1, 1.7, 2.3];
    return (
      <>
        <Box iso={iso} at={[-1.7, -0.9, 0]} size={[3.2, 0.25, 3.1]} />
        {rows.map((z) => (
          <g key={z}>
            <path className={styles.tickLime} d={iso.line([-1.35, -0.65, z + 0.14], [-1.15, -0.65, z - 0.04], [-0.8, -0.65, z + 0.36])} />
            <path className={styles.tick} d={iso.line([-0.4, -0.65, z + 0.16], [1.1, -0.65, z + 0.16])} />
          </g>
        ))}
      </>
    );
  },
  /** The seal is not ours to give. */
  function Decide() {
    return (
      <>
        <Box iso={iso} at={[-2.3, -1.6, 0]} size={[4.6, 3.2, 0.25]} />
        <path className={styles.tick} d={`${iso.line([-1.8, -0.9, 0.25], [1.6, -0.9, 0.25])}${iso.line([-1.8, -0.3, 0.25], [0.9, -0.3, 0.25])}${iso.line([-1.8, 0.3, 0.25], [0.2, 0.3, 0.25])}`} />
        <Disc iso={iso} center={[1.25, 0.65, 0.25]} radius={0.72} height={0.42} tone="lime" />
      </>
    );
  },
];

const sameView = (drawings: (() => ReactNode)[], view: string): Art[] => drawings.map((draw) => ({ draw, view }));

/** Each view is cut close to its drawings. Within a row they are all the same size, which keeps the scale equal. */
export const stageArt = {
  quantum: sameView(Object.values(quantum), "20 -8 200 146"),
  monitoring: sameView(Object.values(monitoring), "14 1 212 152"),
  tiers: sameView(tiers, "20 26 200 112"),
  handover: [
    { draw: handover[0], view: "37 9 190 100" },
    { draw: handover[1], view: "35 0 190 100" },
    { draw: handover[2], view: "24 35 190 100" },
  ],
};

/** A button anyone in the room may press. */
export function StopButton() {
  const pad = createIso(160, 88, 21);
  return (
    <Drawing view="68 30 184 120">
      <Box iso={pad} at={[-2.5, -2.5, -0.4]} size={[5, 5, 0.6]} />
      <path className={styles.signal} d={`${pad.ring(0, 0, 0.2, 2.15)}Z`} />
      <Disc iso={pad} center={[0, 0, 0.2]} radius={1.55} height={0.28} />
      <Disc iso={pad} center={[0, 0, 0.48]} radius={1.2} height={0.95} tone="lime" />
    </Drawing>
  );
}
