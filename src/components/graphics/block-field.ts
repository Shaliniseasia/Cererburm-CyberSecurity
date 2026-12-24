import { sinceLast } from "@/lib/motion";

/**
 * The hero's city of glass blocks, drawn from one sprite sheet.
 * A few blocks are missing and pink light leaks out. The light follows the pointer, and when it finds a gap a lime block closes it.
 * Seen from the same corner as every other object on the site: across is (a - b), down is (a + b), up is up.
 */

/** Frames of the sprite sheet, in its own pixels. The anchor is the centre of the block's top face. */
const FRAME = { width: 396, height: 745, anchorX: 198, anchorY: 108.6, tile: 384 };
const DARK = 0;
const LIT = 1;
const WALL = 2;
const LIME = 3;

/** Heights are in block units. */
const SLOPE = 0.36;
const DEPTH = 1.46;
const DROP = 3.4;

const CLOSED_AT_ONCE = 5;

/** The scene moves on in steps of at most this many seconds, or the light could jump past a gap without finding it. */
const STEP = 0.05;

type Cell = {
  /** Lateral and downward position on the grid. Their sum is always even. */
  l: number;
  s: number;
  x: number;
  y: number;
  rest: number;
  glow: number;
  delay: number;
  light: number;
  lift: number;
  height: number;
  gap: Gap | null;
  lime: number;
};

/** `open` runs 0 to 1 while a block sinks away, `drop` runs 0 to 1 while the lime piece falls in. */
type Gap = { cell: Cell; level: number; open: number; drop: number };
type Wave = { x: number; y: number; age: number };

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** The same city on every visit: a fixed pseudo-random value per position. */
const hash = (a: number, b: number) => {
  const value = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const noise = (x: number, y: number) => {
  const a = Math.floor(x);
  const b = Math.floor(y);
  const u = smooth(x - a);
  const v = smooth(y - b);
  return (hash(a, b) * (1 - u) + hash(a + 1, b) * u) * (1 - v) + (hash(a, b + 1) * (1 - u) + hash(a + 1, b + 1) * u) * v;
};

/** A soft round light, drawn once and stamped wherever it is needed. */
function makeGlow(rgb: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, `rgb(${rgb} / 1)`);
  gradient.addColorStop(0.35, `rgb(${rgb} / 0.34)`);
  gradient.addColorStop(1, `rgb(${rgb} / 0)`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return canvas;
}

/** The shaft of light that stands over a gap. Its foot follows the front edges of the opening. */
function makeBeam() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const context = canvas.getContext("2d")!;
  const across = context.createLinearGradient(0, 0, 128, 0);
  across.addColorStop(0, "rgb(255 90 208 / 0)");
  across.addColorStop(0.5, "rgb(255 120 218 / 1)");
  across.addColorStop(1, "rgb(255 90 208 / 0)");
  context.fillStyle = across;
  context.fillRect(0, 0, 128, 256);
  const up = context.createLinearGradient(0, 0, 0, 256);
  up.addColorStop(0, "rgb(0 0 0 / 0)");
  up.addColorStop(1, "rgb(0 0 0 / 1)");
  context.globalCompositeOperation = "destination-in";
  context.fillStyle = up;
  context.beginPath();
  context.moveTo(0, 0);
  context.lineTo(128, 0);
  context.lineTo(128, 224);
  context.lineTo(64, 256);
  context.lineTo(0, 224);
  context.fill();
  return canvas;
}

export type BlockField = {
  resize: () => void;
  /** Position on the canvas, in CSS pixels. */
  point: (x: number, y: number) => void;
  leave: () => void;
  setVisible: (visible: boolean) => void;
  destroy: () => void;
};

/** `still` draws one finished picture and never moves. */
export function createBlockField(canvas: HTMLCanvasElement, sheet: ImageBitmap, still: boolean): BlockField {
  const context = canvas.getContext("2d")!;
  const pinkGlow = makeGlow("255 84 205");
  const limeGlow = makeGlow("143 255 8");
  const beam = makeBeam();

  let width = 0;
  let height = 0;
  let half = 0;
  let unit = 0;
  let scale = 0;
  let cells: Cell[] = [];
  let index = new Map<string, Cell>();
  let gaps: Gap[] = [];
  let closed: Cell[] = [];
  let waves: Wave[] = [];

  let frame = 0;
  let last = 0;
  let clock = 0;
  let visible = true;
  let scripted = !still;
  let target: Cell | null = null;
  let reopenIn = -1;
  const pointer = { x: 0, y: 0, toX: 0, toY: 0, presence: 0, toPresence: 0, hold: 0, leaving: false };

  const key = (l: number, s: number) => `${l},${s}`;
  const at = (l: number, s: number) => index.get(key(l, s));
  const topOf = (cell: Cell) => cell.y - cell.height * unit;

  /** Rises from the lower left to the upper right, and leaves open sky for the headline. */
  function build() {
    half = clamp(width * 0.06, 42, 96);
    unit = half * 1.2247;
    scale = (half * 2) / FRAME.tile;
    const row = half / 2 + SLOPE * unit;
    const skyline = (x: number) => (0.9 - 0.76 * (x / width)) * height;

    cells = [];
    index = new Map();
    const from = -Math.ceil(width / half) - 1;
    for (let l = from; l <= 1; l++) {
      const x = width + (l - 0.35) * half;
      const across = clamp(x / width);
      const first = Math.ceil(skyline(x) / row + 0.9 * noise(l * 0.6 + 50, 2));
      const rows = Math.ceil((height + unit) / row);
      for (let s = first; s <= rows; s++) {
        if ((l + s) % 2 !== 0) continue;
        const rest = 1.25 * noise(l * 0.27 + 7, s * 0.27 + 3) + 0.55 * (hash(l + 31, s + 17) - 0.5) + (s < first + 2 ? 0.5 * hash(l, 5) : 0);
        const lamp = hash(l + 5, s + 9) > 0.8 ? 0.5 : 0;
        const cell: Cell = {
          l,
          s,
          x,
          y: s * row,
          rest,
          glow: (0.04 + 0.2 * noise(l * 0.4 + 40, s * 0.4) + lamp) * across ** 1.6,
          // Front rows first, so nobody sees a block from below.
          delay: 0.6 * across + 0.04 * (rows - s) + 0.08 * hash(l, s),
          light: 0,
          lift: 0,
          height: rest,
          gap: null,
          lime: 0,
        };
        cells.push(cell);
        index.set(key(l, s), cell);
      }
    }
    cells.sort((a, b) => a.s - b.s || a.l - b.l);

    gaps = [];
    closed = [];
    waves = [];
    for (const [x, y] of [[0.66, 0.46], [0.87, 0.32], [0.9, 0.62]]) {
      const gap = openGap(x * width, y * height);
      if (gap) gap.open = 1;
    }
    target = gaps[0]?.cell ?? null;
    for (const cell of cells) cell.lift = 0;
  }

  /** Neighbours behind a block show the walls of its gap, the ones in front can hide it. */
  const behind = ({ l, s }: Cell) => [at(l - 1, s - 1), at(l + 1, s - 1)] as const;
  const inFront = ({ l, s }: Cell) => [at(l - 1, s + 1), at(l + 1, s + 1)] as const;

  function openGap(x: number, y: number): Gap | null {
    let best: Cell | null = null;
    let bestScore = Infinity;
    for (const cell of cells) {
      if (cell.gap || cell.lime || cell.x > width - half * 0.8 || topOf(cell) < half * 1.4) continue;
      if ([...behind(cell), ...inFront(cell)].some((other) => !other || other.gap || other.lime)) continue;
      if ([...gaps.map((gap) => gap.cell), ...closed].some((other) => Math.abs(other.l - cell.l) < 3 && Math.abs(other.s - cell.s) < 3)) continue;
      const hidden = Math.max(0, ...inFront(cell).map((other) => other!.rest - cell.rest + 0.1));
      const score = Math.hypot(cell.x - x, topOf(cell) - y) / half + hidden * 4;
      if (score < bestScore) {
        best = cell;
        bestScore = score;
      }
    }
    if (!best) return null;
    const gap: Gap = { cell: best, level: Math.min(best.rest, ...behind(best).map((other) => other!.rest)), open: 0, drop: 0 };
    best.gap = gap;
    gaps.push(gap);
    // The blocks in front step down a little, so the opening can be seen. Their lift carries the difference and eases away.
    for (const other of inFront(best)) {
      const step = Math.max(0, other!.rest - (gap.level - 0.14));
      other!.rest -= step;
      other!.lift += step;
    }
    return gap;
  }

  /** Somewhere else on the right, away from the pointer. There is always one more gap to find. */
  function openNext() {
    const spots = [0.58, 0.68, 0.78, 0.88].flatMap((x) => [0.4, 0.52, 0.66].map((y) => [x * width, y * height]));
    const far = spots.filter(([x, y]) => Math.hypot(x - pointer.x, y - pointer.y) > half * 5);
    const [x, y] = far[Math.floor(Math.random() * far.length)] ?? spots[0];
    openGap(x, y);
  }

  function update(dt: number) {
    clock += dt;
    const ease = (tau: number) => 1 - Math.exp(-dt / tau);

    if (scripted) {
      // The opening scene: the city rises, a light crosses it, finds a gap and the gap is closed.
      // It has to be at rest within five seconds, or the page would need a pause button (WCAG 2.2.2).
      const t = clamp((clock - 0.85) / 1.2);
      if (target && t > 0) {
        const swing = smooth(t);
        const mouth = target.y - target.rest * unit;
        pointer.toX = pointer.x = width * 0.26 + (target.x - width * 0.26) * swing;
        pointer.toY = pointer.y = height * 0.92 + (mouth - height * 0.92) * swing;
        pointer.toPresence = clock < 2.7 ? 1 : 0;
      }
      if (clock > 3.6) scripted = false;
    }
    // A quick tap is over before the light has arrived, so the light stays a moment longer than the finger.
    if (pointer.hold > 0) pointer.hold -= dt;
    else if (pointer.leaving) {
      pointer.toPresence = 0;
      pointer.leaving = false;
    }
    pointer.x += (pointer.toX - pointer.x) * ease(0.07);
    pointer.y += (pointer.toY - pointer.y) * ease(0.07);
    pointer.presence += (pointer.toPresence - pointer.presence) * ease(pointer.toPresence ? 0.12 : 0.35);

    let moving = scripted || pointer.leaving || Math.abs(pointer.toPresence - pointer.presence) > 0.02 || Math.hypot(pointer.toX - pointer.x, pointer.toY - pointer.y) > 0.3;

    for (const wave of waves) wave.age += dt;
    waves = waves.filter((wave) => wave.age < 1.4);

    for (const gap of [...gaps]) {
      const { cell } = gap;
      if (gap.drop > 0) {
        gap.drop = Math.min(1, gap.drop + dt / 0.44);
        moving = true;
        if (gap.drop === 1) {
          gaps.splice(gaps.indexOf(gap), 1);
          cell.gap = null;
          cell.lime = 1;
          cell.rest = Math.max(cell.rest, gap.level) + 0.12;
          closed.push(cell);
          waves.push({ x: cell.x, y: topOf(cell), age: 0 });
          if (!scripted) reopenIn = 1.5;
        }
        continue;
      }
      if (gap.open < 1) {
        gap.open = Math.min(1, gap.open + dt / 0.8);
        moving = true;
      }
      const near = Math.hypot((cell.x - pointer.x) / half, ((topOf(cell) - pointer.y) * 1.5) / half);
      if (gap.open === 1 && pointer.presence > 0.5 && near < 1.5 && (!scripted || (clock > 2 && cell === target))) gap.drop = 0.001;
    }

    if (reopenIn > 0) {
      reopenIn -= dt;
      moving = true;
      if (reopenIn <= 0) openNext();
    }
    // The oldest closed gap turns back into an ordinary block.
    if (closed.length > CLOSED_AT_ONCE) {
      const oldest = closed[0];
      oldest.lime = Math.max(0, oldest.lime - dt / 0.9);
      moving = true;
      if (oldest.lime === 0) closed.shift();
    }

    for (const cell of cells) {
      const dx = (cell.x - pointer.x) / (half * 2);
      const dy = ((cell.y - cell.rest * unit - pointer.y) * 1.6) / (half * 2);
      const reach = Math.exp(-(dx * dx + dy * dy) / 1.7) * pointer.presence;
      let light = Math.max(cell.glow, reach);
      let lift = 0.4 * reach;
      for (const wave of waves) {
        const distance = Math.hypot(cell.x - wave.x, (cell.y - cell.rest * unit - wave.y) * 1.6) / (half * 2);
        const ring = Math.exp(-((distance - wave.age * 5.2) ** 2) / 0.4) * Math.exp(-distance / 3.4);
        light = Math.max(light, 1.05 * ring);
        lift -= 0.32 * ring;
      }
      const rise = clamp((clock - cell.delay) / 0.85);
      const fromBelow = still ? 0 : (1 - rise) ** 3 * -3;
      cell.light += (light * (still ? 1 : rise) - cell.light) * ease(light > cell.light ? 0.06 : 0.45);
      cell.lift += (lift - cell.lift) * ease(0.09);
      cell.height = cell.rest + cell.lift + fromBelow;
      if (rise < 1 || Math.abs(light - cell.light) > 0.016 || Math.abs(lift - cell.lift) > 0.006) moving = true;
    }
    return moving || waves.length > 0;
  }

  function sprite(kind: number, x: number, y: number, side: number, alpha: number, part?: "left" | "right") {
    if (alpha < 0.01) return;
    const shown = Math.min(FRAME.height, FRAME.anchorY + FRAME.tile / 4 + side / scale + 14);
    const crop = part === "right" ? FRAME.anchorX : 0;
    const wide = part ? FRAME.anchorX : FRAME.width;
    context.globalAlpha = Math.min(1, alpha);
    context.drawImage(sheet, kind * FRAME.width + crop, 0, wide, shown, x + (crop - FRAME.anchorX) * scale, y - FRAME.anchorY * scale, wide * scale, shown * scale);
  }

  function glow(image: HTMLCanvasElement, x: number, y: number, radius: number, alpha: number) {
    context.globalAlpha = alpha;
    context.globalCompositeOperation = "lighter";
    context.drawImage(image, x - radius, y - radius, radius * 2, radius * 2);
    context.globalCompositeOperation = "source-over";
  }

  function drawGap({ cell, level, open, drop }: Gap) {
    const { x } = cell;
    const here = arrival(cell);
    if (here === 0) return;
    const floor = cell.y - (cell.height * (1 - open) + (level - DEPTH) * open) * unit;
    sprite(DARK, x, floor, unit, 1);
    context.globalAlpha = open * here;
    context.fillStyle = "#ff8fdc";
    context.beginPath();
    context.moveTo(x, floor - half / 2);
    context.lineTo(x + half, floor);
    context.lineTo(x, floor + half / 2);
    context.lineTo(x - half, floor);
    context.fill();

    const leak = open * here * (1 - smooth(clamp(drop * 1.2)));
    const mouth = cell.y - level * unit;
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = 0.34 * leak;
    context.drawImage(beam, x - half * 0.94, mouth - unit * 2.1, half * 1.88, unit * 2.1 + half * 0.47);
    context.globalCompositeOperation = "source-over";

    if (drop > 0) {
      const fall = drop * drop;
      const y = cell.y - (level + 0.12 + DROP * (1 - fall)) * unit;
      sprite(LIME, x, y, unit, clamp(drop * 5));
      glow(limeGlow, x, y, half * 1.9, 0.3 * drop);
    }
  }

  /** Gaps light up only once the blocks around them have risen. */
  const arrival = (cell: Cell) => (still ? 1 : clamp((clock - cell.delay - 0.55) / 0.5));

  function draw() {
    context.clearRect(0, 0, width, height);
    for (const cell of cells) {
      if (cell.gap) {
        drawGap(cell.gap);
        continue;
      }
      const [left, right] = inFront(cell);
      const open = (other?: Cell) => (other ? (other.gap ? other.gap.level - DEPTH * other.gap.open : other.height) : cell.height - 1);
      const y = topOf(cell);
      // The sides reach down to the block two rows ahead, which is the last thing seen through the slit between the next two.
      const side = Math.max(0, cell.height + SLOPE * 2 - Math.min(open(left), open(right), open(at(cell.l, cell.s + 2)))) * unit;
      const rise = still ? 1 : clamp((clock - cell.delay) / 0.4);
      if (rise === 0) continue;
      sprite(DARK, cell.x, y, side, rise);
      sprite(LIT, cell.x, y, side, cell.light * (1 - cell.lime));
      if (cell.lime > 0) {
        sprite(LIME, cell.x, y, unit, cell.lime);
        glow(limeGlow, cell.x, y, half * 2.1, 0.26 * cell.lime);
      }
      // Pink walls belong to the gap, so they hang from its level and not from this block's own height.
      for (const [other, part] of [[left, "left"], [right, "right"]] as const) {
        if (!other?.gap) continue;
        const { level, open: wide, drop } = other.gap;
        sprite(WALL, cell.x, cell.y - (level + 0.04) * unit, unit * DEPTH, wide * (1 - drop) * arrival(other), part);
      }
    }
    for (const { cell, level, open, drop } of gaps) glow(pinkGlow, cell.x, cell.y - level * unit + half * 0.2, half * 2.3, 0.34 * open * (1 - drop) * arrival(cell));
    context.globalAlpha = 1;
  }

  function tick(now: number) {
    let moving = true;
    for (let rest = sinceLast(now, last); rest > 0; rest -= STEP) moving = update(Math.min(STEP, rest));
    last = now;
    draw();
    frame = moving && visible ? requestAnimationFrame(tick) : 0;
    if (!frame) last = 0;
  }

  const wake = () => {
    if (!frame && visible && !still) frame = requestAnimationFrame(tick);
  };

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height && canvas.width === Math.round(width * ratio))) return;
    const first = width === 0;
    width = nextWidth;
    height = nextHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.imageSmoothingQuality = "high";
    build();
    if (still || !first) {
      // One gap already closed, the others still open, and the light resting on the closed one.
      scripted = false;
      clock = 99;
      const [found] = gaps.splice(0, 1);
      if (found) {
        found.cell.gap = null;
        found.cell.lime = 1;
        closed.push(found.cell);
        pointer.x = pointer.toX = found.cell.x + half;
        pointer.y = pointer.toY = topOf(found.cell);
        pointer.presence = pointer.toPresence = still ? 0.85 : 0;
      }
      for (let step = 0; step < 40; step++) update(STEP);
      draw();
    }
    wake();
  }

  resize();

  return {
    resize,
    point(x, y) {
      if (still) return;
      if (scripted && clock < 1.2) return;
      scripted = false;
      if (pointer.presence < 0.05) {
        pointer.x = x;
        pointer.y = y;
      }
      pointer.toX = x;
      pointer.toY = y;
      pointer.toPresence = 1;
      pointer.hold = 0.55;
      pointer.leaving = false;
      wake();
    },
    leave() {
      if (scripted) return;
      pointer.leaving = true;
      wake();
    },
    setVisible(next) {
      visible = next;
      if (next) wake();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
    },
  };
}
