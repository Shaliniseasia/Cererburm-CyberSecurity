import type { ServiceSlug } from "@/content/services";
import { Box, Disc, Drawing, range } from "./Drawing";
import { createIso } from "./iso";
import styles from "./Drawing.module.css";

/** Ten yearly gates. The data is still sealed when it comes out of the last one. */
function TenYears() {
  const iso = createIso(92, 48, 20);
  const gate = (x: number, size: number) => iso.face([x, -size, 0], [x, size, 0], [x, size, size * 2], [x, -size, size * 2]);
  return (
    <>
      {range(10).map((year) => (
        <g key={year} className={styles.ghost} style={{ opacity: 0.35 + year * 0.07 }}>
          <path d={gate(year * 0.72, 1.3)} />
        </g>
      ))}
      <path className={styles.trail} d={iso.line([-1.6, 0, 1.3], [5.7, 0, 1.3])} />
      <Box iso={iso} at={[5.95, -0.62, 0.62]} size={[1.24, 1.24, 1.24]} tone="lime" />
      <g className={styles.ghost}>
        <path d={gate(9 * 0.72 + 1.32, 1.3)} />
        <path d={`${iso.line([6.48, 1.3, 2.6], [7.8, 1.3, 2.6])}${iso.line([6.48, -1.3, 2.6], [7.8, -1.3, 2.6])}${iso.line([6.48, 1.3, 0], [7.8, 1.3, 0])}`} />
      </g>
    </>
  );
}

/** Two customers' files side by side, and a path from one account into the other's. */
function OtherCustomer() {
  const iso = createIso(160, 78, 19);
  const trays: { x: number; y: number; hit: number }[] = [
    { x: -4.3, y: 0.2, hit: -1 },
    { x: 0.2, y: -4.3, hit: 1 },
  ];
  const [fromX, fromY] = iso.project([-1.9, 2, 1.7]);
  const [toX, toY] = iso.project([1.95, -2.5, 2]);
  return (
    <>
      {trays.map((tray) => (
        <g key={tray.x}>
          <Box iso={iso} at={[tray.x, tray.y, 0]} size={[3.8, 3.8, 0.25]} />
          {range(3).map((sheet) => (
            <Box key={sheet} iso={iso} at={[tray.x + 0.55 + sheet * 1.05, tray.y + 0.6, 0.25]} size={[0.16, 2.6, 1.55]} tone={sheet === tray.hit ? "lime" : "glass"} />
          ))}
        </g>
      ))}
      <path className={styles.trail} d={`M${fromX} ${fromY}Q${(fromX + toX) / 2} ${Math.min(fromY, toY) - 46} ${toX} ${toY}`} />
      <circle className={styles.dot} cx={fromX} cy={fromY} r="4" />
    </>
  );
}

/** Lines of code on a slab, with the one that should not be there lifted out. */
function HiddenInCode() {
  const iso = createIso(150, 62, 21);
  const rows = [
    [0.4, 3.2],
    [0.9, 2.2],
    [0.9, 3.6],
    [1.4, 2.4],
    [0.9, 1.6],
    [0.4, 2.6],
  ];
  return (
    <>
      <Box iso={iso} at={[0, 0, 0]} size={[5.6, 4.3, 0.3]} />
      {rows.map(([start, length], row) =>
        row === 2 ? (
          <g key={row}>
            <path className={styles.slot} d={iso.face([start, 0.45 + row * 0.62, 0.3], [start + length, 0.45 + row * 0.62, 0.3], [start + length, 0.8 + row * 0.62, 0.3], [start, 0.8 + row * 0.62, 0.3])} />
          </g>
        ) : (
          <path key={row} className={styles.code} d={iso.face([start, 0.45 + row * 0.62, 0.3], [start + length, 0.45 + row * 0.62, 0.3], [start + length, 0.8 + row * 0.62, 0.3], [start, 0.8 + row * 0.62, 0.3])} />
        ),
      )}
      <path className={styles.guide} d={`${iso.line([0.9, 2.04, 0.3], [0.9, 2.04, 1.9])}${iso.line([4.5, 2.04, 0.3], [4.5, 2.04, 1.9])}`} />
      <Box iso={iso} at={[0.9, 1.69, 1.9]} size={[3.6, 0.35, 0.24]} tone="lime" />
    </>
  );
}

/** Messages queue up for an assistant. One that carries an instruction has got inside. */
function TrickedAssistant() {
  const iso = createIso(196, 70, 21);
  return (
    <>
      {range(3).map((plate) => (
        <Box key={plate} iso={iso} at={[-1.6 + plate * 0.1, 5.4 - plate * 1.15, 0]} size={[2.4, 0.2, 1.7]} />
      ))}
      <g className={styles.ghost}>
        <path d={iso.face([-1.5, -1.4, 0], [1.5, -1.4, 0], [1.5, 1.6, 0], [-1.5, 1.6, 0])} />
        <path d={iso.line([-1.5, -1.4, 0], [-1.5, -1.4, 3])} />
      </g>
      <Box iso={iso} at={[-1.1, 0, 0.45]} size={[2.2, 0.2, 1.6]} tone="lime" />
      <g className={styles.ghost}>
        <path d={iso.face([-1.5, -1.4, 3], [1.5, -1.4, 3], [1.5, 1.6, 3], [-1.5, 1.6, 3])} />
        <path d={`${iso.line([1.5, -1.4, 0], [1.5, -1.4, 3])}${iso.line([1.5, 1.6, 0], [1.5, 1.6, 3])}${iso.line([-1.5, 1.6, 0], [-1.5, 1.6, 3])}`} />
      </g>
    </>
  );
}

/** Nine storage boxes. Eight are shut. */
function LeftOpen() {
  const iso = createIso(160, 60, 21);
  return (
    <>
      {range(9).map((cell) => {
        const x = Math.floor(cell / 3) * 1.75 - 2;
        const y = (cell % 3) * 1.75 - 1.4;
        const open = cell === 5;
        return (
          <g key={cell}>
            <Box iso={iso} at={[x, y, 0]} size={[1.3, 1.3, 0.85]} />
            {open ? (
              <>
                <path className={styles.spill} d={iso.box([x + 0.12, y + 0.12, 0.84], [1.06, 1.06, 0.01]).top} />
                <Box iso={iso} at={[x + 0.25, y - 0.35, 2.05]} size={[1.42, 1.42, 0.16]} tone="lime" />
              </>
            ) : (
              <Box iso={iso} at={[x - 0.06, y - 0.06, 0.85]} size={[1.42, 1.42, 0.16]} />
            )}
          </g>
        );
      })}
    </>
  );
}

/** A table marked out as sixty minutes, with one seat that decides. */
function FirstHour() {
  const iso = createIso(160, 104, 21);
  const seats = range(6).map((seat) => {
    const angle = (seat / 6) * Math.PI * 2 + 0.26;
    return { x: Math.cos(angle) * 3.35, y: Math.sin(angle) * 3.35, lime: seat === 1 };
  });
  const order = (a: { x: number; y: number }, b: { x: number; y: number }) => a.x + a.y - b.x - b.y;
  const back = seats.filter((seat) => seat.x + seat.y < 0).sort(order);
  const front = seats.filter((seat) => seat.x + seat.y >= 0).sort(order);
  const chair = (seat: (typeof seats)[number]) => <Disc key={seat.x} iso={iso} center={[seat.x, seat.y, 0]} radius={0.46} height={0.6} tone={seat.lime ? "lime" : "glass"} />;
  return (
    <>
      {back.map(chair)}
      <Disc iso={iso} center={[0, 0, 0.35]} radius={2.45} height={0.3} />
      <path
        className={styles.code}
        style={{ fill: "none" }}
        d={range(60)
          .map((minute) => {
            const angle = (minute / 60) * Math.PI * 2;
            const inner = minute % 5 === 0 ? 1.85 : 2.05;
            return iso.line([Math.cos(angle) * inner, Math.sin(angle) * inner, 0.65], [Math.cos(angle) * 2.22, Math.sin(angle) * 2.22, 0.65]);
          })
          .join("")}
      />
      <path className={styles.spill} d={`${iso.ring(0, 0, 0.65, 1.55, -0.375, 0.06)}L${iso.line([0, 0, 0.65]).slice(1)}Z`} />
      {front.map(chair)}
    </>
  );
}

/** Seven days in a row. The sixth is the one being watched. */
function SaturdayNight() {
  const iso = createIso(112, 58, 20);
  const saturday = iso.project([5 * 1.06 + 0.4, 1.3, 2.1]);
  return (
    <>
      {range(7).map((day) => (
        <Box key={day} iso={iso} at={[day * 1.06 - 0.6, 0, 0]} size={[0.8, 2.6, day === 5 ? 1.5 : 0.7]} tone={day === 5 ? "lime" : "glass"} />
      ))}
      {[14, 26, 38].map((radius) => (
        <path key={radius} className={styles.signal} d={`M${saturday[0] - radius} ${saturday[1]}A${radius} ${radius} 0 0 1 ${saturday[0] + radius} ${saturday[1]}`} />
      ))}
      <circle className={styles.dot} cx={saturday[0]} cy={saturday[1]} r="4" />
    </>
  );
}

/** A row of evidence. Dashed outlines are the documents a buyer will ask for and nobody has yet. */
function Evidence({ wide }: { wide?: boolean }) {
  const iso = createIso(110, 120, 26);
  const missing = wide ? [3, 7] : [2];
  return (
    <>
      {range(wide ? 10 : 5).map((sheet) => {
        const x = sheet * 1.06;
        const y = -sheet * 1.06;
        const front = y + 0.18;
        if (missing.includes(sheet)) return <path key={sheet} className={styles.gap} d={iso.face([x, front, 0.16], [x + 1.6, front, 0.16], [x + 1.6, front, 2.36], [x, front, 2.36])} />;
        return (
          <g key={sheet}>
            <Box iso={iso} at={[x - 0.1, y - 0.2, 0]} size={[1.8, 0.62, 0.16]} />
            <Box iso={iso} at={[x, y, 0.16]} size={[1.6, 0.18, 2.2]} />
            <path className={styles.tick} d={`${iso.line([x + 0.4, front, 1.52], [x + 0.66, front, 1.26], [x + 1.18, front, 1.86])}${iso.line([x + 0.4, front, 0.8], [x + 1.2, front, 0.8])}${iso.line([x + 0.4, front, 0.52], [x + 0.95, front, 0.52])}`} />
          </g>
        );
      })}
    </>
  );
}

/** `view` is each drawing's own bounds, so all of them fill their tile and sit centred in it. */
const ART: Record<ServiceSlug, { draw: (props: { wide?: boolean }) => React.ReactNode; view: string }> = {
  "quantum-security": { draw: TenYears, view: "63 -18 188 158" },
  "penetration-testing": { draw: OtherCustomer, view: "22 12 276 100" },
  "application-code-security": { draw: HiddenInCode, view: "70 43 182 124" },
  "ai-application-testing": { draw: TrickedAssistant, view: "64 -25 186 163" },
  "cloud-network-review": { draw: LeftOpen, view: "58 0 182 126" },
  "breach-drill": { draw: FirstHour, view: "61 40 198 115" },
  "24x7-monitoring": { draw: SaturdayNight, view: "55 37 172 114" },
  "compliance-readiness": { draw: Evidence, view: "97 57 248 92" },
};

const EVIDENCE_WIDE = "97 57 487 92";

/** `wide` is for the double-width tile on the homepage. */
export function ServiceArt({ slug, wide = false }: { slug: ServiceSlug; wide?: boolean }) {
  const { draw: Draw, view } = ART[slug];
  return (
    <Drawing view={wide ? EVIDENCE_WIDE : view}>
      <Draw wide={wide} />
    </Drawing>
  );
}
