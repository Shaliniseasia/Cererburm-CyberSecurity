import { END, START } from "@/lib/year-clock";

/**
 * The rings around the data in the quantum section, seen by the same camera as the rendered sphere and core.
 * Violet rings are the old algorithms: whole until 2030, in pieces after that, gone in 2035.
 * Lime rings are the quantum-resistant ones: they start as a dot now and have closed by 2029.
 */
const DISTANCE = 9.1411;
const PITCH = 0.17595;
/** How much of the scene fits into the picture's height. */
const VIEW = 3.0594;
const STEPS = 96;
const TURN = Math.PI * 2;

type Ring = { kind: "old" | "new"; radius: number; tube: number; tilt: [number, number]; spin: number; from: number };

const rings: Ring[] = [
  { kind: "old", radius: 0.62, tube: 0.03, tilt: [0.35, 0.25], spin: 0.5, from: 0.4 },
  { kind: "old", radius: 0.84, tube: 0.026, tilt: [1.1, -0.6], spin: -0.36, from: 2.1 },
  { kind: "old", radius: 1.06, tube: 0.021, tilt: [-0.5, 0.9], spin: 0.28, from: 4.2 },
  { kind: "new", radius: 0.73, tube: 0.034, tilt: [-0.95, 0.3], spin: -0.3, from: 1.2 },
  { kind: "new", radius: 0.95, tube: 0.03, tilt: [0.62, -0.95], spin: 0.26, from: 3.6 },
  { kind: "new", radius: 1.17, tube: 0.025, tilt: [1.5, 0.5], spin: -0.2, from: 5.4 },
];

/** Dark side, middle and lit side of a tube. */
const shades = {
  old: [[70, 30, 190], [150, 92, 255], [236, 190, 255]],
  new: [[44, 116, 0], [130, 238, 8], [222, 255, 150]],
} as const;

/** The same, mixed ahead of time in steps too small to see: neighbouring bits of a ring often share one and are drawn in one go. */
const LEVELS = 20;
const mix = (kind: Ring["kind"]) => {
  const [dark, middle, bright] = shades[kind];
  return Array.from({ length: LEVELS }, (_, level) => {
    const light = (level / (LEVELS - 1)) * 2;
    const [a, b, t] = light < 1 ? [dark, middle, light] : [middle, bright, light - 1];
    return `rgb(${a.map((channel, index) => Math.round(channel + (b[index] - channel) * t)).join(" ")})`;
  });
};
const palette = { old: mix("old"), new: mix("new") };

/** A tube is three lines on top of each other: its shaded edge, its body and its shine. Width, then how the light on it is read. */
const layers = [[1, 0.55, 0], [0.62, 1, 0], [0.22, 1, 0.4]] as const;

type Vector = readonly [number, number, number];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const levelOf = (light: number) => Math.round(clamp(light) * (LEVELS - 1));

const loose = (a: number, b: number) => {
  const value = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const turnX = ([x, y, z]: Vector, angle: number): Vector => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [x, y * c - z * s, y * s + z * c];
};

const turnY = ([x, y, z]: Vector, angle: number): Vector => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [x * c + z * s, y, z * c - x * s];
};

const turnZ = ([x, y, z]: Vector, angle: number): Vector => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [x * c - y * s, x * s + y * c, z];
};

/** Every point of a circle is a mix of two directions, so turning a ring only takes turning those two. */
const spans = rings.map(({ tilt }) => ([[1, 0, 0], [0, 0, 1]] as const).map((along) => turnX(turnZ(along, tilt[1]), tilt[0])));

/** Lit from the upper left and a little from the front. */
const lit = ([x, y, z]: Vector) => 0.34 * y - 0.3 * x + 0.12 * z;

/** The parts of a ring that are there in a given year, as angles, with how far each has drifted outwards. */
function pieces(ring: Ring, index: number, year: number) {
  if (ring.kind === "new") {
    const done = clamp((year - START) / (1.6 + 0.7 * (index - 3)));
    return [{ from: ring.from, to: ring.from + TURN * Math.max(0.004, done * done * (3 - 2 * done)), out: 0, size: 1, tip: done < 1 }];
  }
  const broken = clamp((year - 2030) / (END - 2030));
  if (broken === 0) return [{ from: 0, to: TURN, out: 0, size: 1, tip: false }];
  const count = 13 + index * 2;
  return Array.from({ length: count }, (_, piece) => {
    const left = clamp(1 - broken * (1.02 + 0.9 * loose(piece, index)));
    const middle = ((piece + 0.5) / count) * TURN;
    const half = (Math.PI / count) * left * 0.96;
    return { from: middle - half, to: middle + half, out: broken ** 1.5 * (0.05 + 0.22 * loose(index, piece)), size: 1 - 0.45 * broken, tip: false };
  }).filter(({ from, to }) => to - from > 0.012);
}

/** One piece of a ring, point by point. Kept between frames, so drawing leaves nothing behind to clean up. */
const xs = new Float32Array(STEPS + 2);
const ys = new Float32Array(STEPS + 2);
const depth = new Float32Array(STEPS + 2);
const light = new Float32Array(STEPS + 2);
const near = new Float32Array(STEPS + 2);

/** `yaw` and `pitch` turn the whole set of rings, in radians. */
export function drawRings(back: CanvasRenderingContext2D, front: CanvasRenderingContext2D, size: number, year: number, yaw: number, pitch: number) {
  const zoom = size / VIEW;
  for (const context of [back, front]) {
    context.clearRect(0, 0, size, size);
    context.lineJoin = "round";
  }
  const seen = (along: Vector) => turnX(turnX(turnY(along, yaw), pitch), PITCH);

  rings.forEach((ring, index) => {
    const [across, along] = spans[index];
    const [seenAcross, seenAlong] = [seen(across), seen(along)];
    const [litAcross, litAlong] = [lit(across), lit(along)];
    const spin = (year - START) * ring.spin;
    const colours = palette[ring.kind];

    for (const { from, to, out, size: thickness, tip } of pieces(ring, index, year)) {
      const radius = ring.radius * (1 + out);
      const steps = Math.max(1, Math.round((STEPS * (to - from)) / TURN));
      for (let point = 0; point <= steps + 1; point++) {
        const angle = from + ((to - from) * point) / steps + spin;
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        const z = radius * (c * seenAcross[2] + s * seenAlong[2]);
        const closer = DISTANCE / (DISTANCE - z);
        xs[point] = size / 2 + radius * (c * seenAcross[0] + s * seenAlong[0]) * closer * zoom;
        ys[point] = size / 2 - radius * (c * seenAcross[1] + s * seenAlong[1]) * closer * zoom;
        depth[point] = z;
        near[point] = closer;
        // Dimmer behind the core.
        light[point] = 0.46 + c * litAcross + s * litAlong + 0.16 * z;
      }

      for (const [share, gain, shine] of layers) {
        const toneAt = (step: number) => levelOf(((light[step] + light[step + 1]) / 2) * gain + shine);
        const isBehind = (step: number) => depth[step] + depth[step + 1] < 0;
        for (let start = 0, end = 1; start < steps; start = end, end++) {
          const tone = toneAt(start);
          const behind = isBehind(start);
          while (end < steps && toneAt(end) === tone && isBehind(end) === behind) end++;
          const context = behind ? back : front;
          context.strokeStyle = colours[tone];
          context.lineWidth = ring.tube * 2 * zoom * near[(start + end) >> 1] * thickness * share;
          context.beginPath();
          context.moveTo(xs[start], ys[start]);
          for (let point = start + 1; point <= end; point++) context.lineTo(xs[point], ys[point]);
          // A little further than needed, so no seam shows where the next stretch begins.
          context.lineTo(xs[end] + (xs[end + 1] - xs[end]) * 0.12, ys[end] + (ys[end + 1] - ys[end]) * 0.12);
          context.stroke();
        }
      }

      if (tip) {
        const context = depth[steps] < 0 ? back : front;
        for (const [scale, tone] of [[2.1, 0.45], [1.3, 0.8]] as const) {
          context.fillStyle = colours[levelOf(tone)];
          context.beginPath();
          context.arc(xs[steps], ys[steps], ring.tube * zoom * near[steps] * scale, 0, TURN);
          context.fill();
        }
      }
    }
  });
}
