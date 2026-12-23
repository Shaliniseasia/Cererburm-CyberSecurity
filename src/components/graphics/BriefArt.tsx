import { Box, Disc, Drawing, range } from "./Drawing";
import { createIso, type Vec } from "./iso";
import styles from "./Drawing.module.css";

const iso = createIso(120, 100, 20);

/** Many things run on your systems. One of them is ringed. */
function WhatToLookAt() {
  const blocks: { at: Vec; size: Vec }[] = [
    { at: [-3.2, -3.2, 0], size: [1.5, 1.5, 2.2] },
    { at: [-1, -3.4, 0], size: [1.2, 1.2, 1.1] },
    { at: [1.2, -3.2, 0], size: [1.6, 1.6, 0.6] },
    { at: [-3.4, -0.9, 0], size: [1.2, 1.2, 0.8] },
    { at: [-3.2, 1.3, 0], size: [1.6, 1.6, 1.5] },
  ];
  return (
    <>
      {blocks.map(({ at, size }) => (
        <Box key={at.join()} iso={iso} at={at} size={size} />
      ))}
      <path className={styles.sight} d={iso.ring(0.55, 0.55, 0, 2.05)} />
      <path className={styles.sight} d={[[2.35, 0.55, 2.9, 0.55], [-1.25, 0.55, -1.8, 0.55], [0.55, 2.35, 0.55, 2.9], [0.55, -1.25, 0.55, -1.8]].map(([x1, y1, x2, y2]) => iso.line([x1, y1, 0], [x2, y2, 0])).join("")} />
      <Box iso={iso} at={[-0.25, -0.25, 0]} size={[1.6, 1.6, 1.6]} tone="lime" />
    </>
  );
}

/** One person, an institution with columns, and a table with seats. All three lead to the same request. */
function WhoIsAsking() {
  const seats = range(6).map((seat) => {
    const angle = ((seat + 0.5) / 6) * Math.PI * 2;
    return [2.6 + Math.cos(angle) * 1.45, -2.6 + Math.sin(angle) * 1.45] as const;
  });
  const seat = ([x, y]: readonly [number, number]) => <Disc key={`${x}${y}`} iso={iso} center={[x, y, 0]} radius={0.3} height={0.35} />;
  const behind = seats.filter(([x, y]) => x + y < 0);
  const before = seats.filter(([x, y]) => x + y >= 0);
  const [headX, headY] = iso.project([-3, 2.2, 1.75]);
  return (
    <>
      <path className={styles.trail} d={`${iso.line([2.6, -1, 0], [2, 1.35, 0])}${iso.line([0.2, 0.2, 0], [1.2, 1.35, 0])}${iso.line([-2.3, 2.2, 0], [0.7, 2.1, 0])}`} />
      {behind.map(seat)}
      <Disc iso={iso} center={[2.6, -2.6, 0]} radius={0.95} height={0.6} />
      {before.map(seat)}
      <Box iso={iso} at={[-1.4, -1.4, 0]} size={[1.9, 1.9, 0.25]} />
      {[
        [-1.2, -1.2],
        [0, -1.2],
        [-1.2, 0],
        [0, 0],
      ].map(([x, y]) => (
        <Box key={`${x}${y}`} iso={iso} at={[x, y, 0.25]} size={[0.3, 0.3, 1.35]} />
      ))}
      <Box iso={iso} at={[-1.5, -1.5, 1.6]} size={[2.1, 2.1, 0.35]} />
      <Disc iso={iso} center={[-3, 2.2, 0]} radius={0.62} height={0.95} />
      <circle className={styles.head} cx={headX} cy={headY} r="9" />
      <Box iso={iso} at={[0.75, 1.35, 0]} size={[1.9, 1.5, 0.3]} tone="lime" />
    </>
  );
}

/** A month, with one day standing out. */
function TheDate() {
  const cell = 0.86;
  const left = -3.05;
  const top = -2.2;
  const day = { column: 4, row: 2 };
  return (
    <>
      <Box iso={iso} at={[left - 0.2, top - 1.1, 0]} size={[7 * cell + 0.3, 5 * cell + 1.2, 0.3]} />
      <path className={styles.code} d={iso.face([left, top - 0.85, 0.3], [left + 2.6, top - 0.85, 0.3], [left + 2.6, top - 0.45, 0.3], [left, top - 0.45, 0.3])} />
      {range(35).map((index) => {
        const column = index % 7;
        const row = Math.floor(index / 7);
        const x = left + column * cell;
        const y = top + row * cell;
        if (column === day.column && row === day.row) return <Box key={index} iso={iso} at={[x, y, 0.3]} size={[cell - 0.1, cell - 0.1, 1.5]} tone="lime" />;
        return <path key={index} className={styles.socket} d={iso.face([x, y, 0.3], [x + cell - 0.1, y, 0.3], [x + cell - 0.1, y + cell - 0.1, 0.3], [x, y + cell - 0.1, 0.3])} />;
      })}
    </>
  );
}

const BRIEF = [
  { draw: WhatToLookAt, view: "6 -12 228 156" },
  { draw: WhoIsAsking, view: "10 22 245 142" },
  { draw: TheDate, view: "14 22 227 137" },
];

/** What to look at, who is asking, and by when, in the order of the copy. */
export function BriefArt({ point }: { point: number }) {
  const { draw: Draw, view } = BRIEF[point];
  return (
    <Drawing view={view}>
      <Draw />
    </Drawing>
  );
}
