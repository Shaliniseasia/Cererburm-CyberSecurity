import { Box, Drawing, range, type Tone } from "./Drawing";
import { createIso, type Vec } from "./iso";
import styles from "./Drawing.module.css";

/* One job, cut into the parts that different people do. Order: back to front, so nearer parts cover farther ones. */
const PARTS: { id: number; at: Vec; size: Vec; out: Vec }[] = [
  { id: 1, at: [-1.8, -1.8, 0], size: [1.7, 1.7, 2.3], out: [0, 0, 0.7] },
  { id: 2, at: [0, -1.8, 0], size: [1.8, 1.7, 1.1], out: [1, 0, 0] },
  { id: 3, at: [0, -1.8, 1.2], size: [1.8, 1.7, 1.1], out: [0, 0, 0.9] },
  { id: 0, at: [-1.8, 0, 0], size: [3.6, 1.8, 2.3], out: [0, 0.9, 0] },
];

/* The block keeps its size in all four; only the frame moves, to leave room for the part that is out. */
const FRAME = ["20 14 162 134", "20 3 162 134", "20 9 162 134", "20 9 162 134"];

/** The same block every time, with one part pulled out. Ours is part 0, the largest, and the lime one. */
export function PartArt({ part }: { part: number }) {
  const iso = createIso(100, 100, 20);
  return (
    <Drawing view={FRAME[part]}>
      {PARTS.map(({ id, at, size, out }) => {
        const active = id === part;
        const place: Vec = active ? [at[0] + out[0], at[1] + out[1], at[2] + out[2]] : at;
        const tone: Tone = active ? (part === 0 ? "lime" : "bright") : "glass";
        return <Box key={id} iso={iso} at={place} size={size} tone={tone} />;
      })}
    </Drawing>
  );
}

const iso = createIso(120, 100, 20);

/** Scope, test windows and rules: three signed sheets stand between us and your systems. */
function PermissionFirst() {
  return (
    <>
      <Box iso={iso} at={[-0.8, -4.1, 0]} size={[1.6, 1.6, 1.6]} />
      {[-1.3, 0.2, 1.7].map((y) => (
        <g key={y}>
          <Box iso={iso} at={[-1, y, 0]} size={[2, 0.18, 2.3]} />
          <path className={styles.tick} d={`${iso.line([-0.65, y + 0.18, 1.85], [0.55, y + 0.18, 1.85])}${iso.line([-0.65, y + 0.18, 1.45], [0.25, y + 0.18, 1.45])}`} />
          <path className={styles.tickLime} d={iso.line([-0.5, y + 0.18, 0.75], [-0.15, y + 0.18, 0.45], [0.5, y + 0.18, 1.05])} />
        </g>
      ))}
      <path className={styles.trail} d={iso.line([0, 4.6, 0.1], [0, 2.1, 0.1])} />
    </>
  );
}

/** A board of permissions. One switch is on. */
function LittleAccess() {
  const on = 1;
  const face = (x: number, z: number, w: number, h: number) => iso.face([x, 0.2, z], [x + w, 0.2, z], [x + w, 0.2, z + h], [x, 0.2, z + h]);
  return (
    <>
      <Box iso={iso} at={[-2, 0, 0]} size={[4, 0.2, 3.9]} />
      {[1.2, 1.7, 0.9, 1.45].map((length, row) => {
        const z = 2.95 - row * 0.86;
        return (
          <g key={row}>
            <path className={styles.tick} d={iso.line([-1.6, 0.2, z + 0.24], [-1.6 + length, 0.2, z + 0.24])} />
            <path className={row === on ? styles.dot : styles.socket} d={face(0.55, z, 1.05, 0.5)} />
            <path className={row === on ? styles.knobOn : styles.knob} d={face(row === on ? 1.14 : 0.65, z + 0.09, 0.36, 0.32)} />
          </g>
        );
      })}
    </>
  );
}

/** Your walls. The code stays inside them, and our work comes to it. */
function YourEnvironment() {
  return (
    <>
      <path className={styles.walls} d={`${iso.line([-2.3, 2.3, 0], [-2.3, -2.3, 0], [2.3, -2.3, 0])}${iso.line([-2.3, -2.3, 0], [-2.3, -2.3, 2.7])}`} />
      <Box iso={iso} at={[-1.7, -1.6, 0]} size={[2, 3.2, 0.35]} />
      {[
        [-1.2, 1.4],
        [-0.65, 0.7],
        [-0.1, 1.9],
        [0.45, 1.1],
        [1, 1.6],
      ].map(([y, length]) => (
        <path key={y} className={styles.tick} d={iso.line([-1.35, y, 0.35], [-1.35 + length * 0.8, y, 0.35])} />
      ))}
      <path className={styles.trail} d={iso.line([0.4, 0, 0.35], [1.1, 0, 0.35])} />
      <Box iso={iso} at={[0.95, -0.55, 0]} size={[1.05, 1.05, 1.05]} tone="lime" />
      <path className={styles.walls} d={`${iso.face([-2.3, -2.3, 2.7], [2.3, -2.3, 2.7], [2.3, 2.3, 2.7], [-2.3, 2.3, 2.7])}${iso.line([-2.3, 2.3, 2.7], [-2.3, 2.3, 0], [2.3, 2.3, 0], [2.3, -2.3, 0], [2.3, -2.3, 2.7])}${iso.line([2.3, 2.3, 2.7], [2.3, 2.3, 0])}`} />
    </>
  );
}

/** The evidence goes, one sheet after another, until only its places are left. Drawn from right to left, so nearer sheets cover farther ones. */
function DeletedAtTheEnd() {
  return range(5).map((place) => {
    const gone = 4 - place;
    const [x, y] = [1.1 - place, place - 2.1];
    const front = iso.face([x, y + 0.2, 3.2], [x + 2, y + 0.2, 3.2], [x + 2, y + 0.2, 0], [x, y + 0.2, 0]);
    if (gone > 1) return <path key={place} className={gone === 2 ? styles.fading : styles.slot} style={{ opacity: 1.3 - gone * 0.2 }} d={front} />;
    return (
      <g key={place}>
        <Box iso={iso} at={[x, y, 0]} size={[2, 0.2, 3.2]} />
        <path className={styles.tick} d={[2.6, 2.1, 1.6, 1.1].map((z, line) => iso.line([x + 0.35, y + 0.2, z], [x + [1.6, 1.25, 1.5, 0.9][line], y + 0.2, z])).join("")} />
      </g>
    );
  });
}

const DATA = [
  { draw: PermissionFirst, view: "34 14 178 135" },
  { draw: LittleAccess, view: "58 -3 120 130" },
  { draw: YourEnvironment, view: "36 -4 168 154" },
  { draw: DeletedAtTheEnd, view: "20 10 200 120" },
];

/** Four rules for handling a client's data, in the order of the copy. */
export function DataArt({ rule }: { rule: number }) {
  const { draw: Draw, view } = DATA[rule];
  return (
    <Drawing view={view}>
      <Draw />
    </Drawing>
  );
}
