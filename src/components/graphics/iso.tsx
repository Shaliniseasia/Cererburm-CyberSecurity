/** Small isometric drawing kit for the service illustrations. x runs down-right, y runs down-left, z runs up. */
export type Vec = readonly [number, number, number];

const COS = Math.cos(Math.PI / 6);

export function createIso(originX: number, originY: number, unit: number) {
  const project = ([x, y, z]: Vec) => [originX + (x - y) * COS * unit, originY + ((x + y) / 2 - z) * unit] as const;
  const at = (point: Vec) => project(point).map((value) => value.toFixed(1)).join(" ");
  const line = (...points: Vec[]) => `M${points.map(at).join("L")}`;
  const face = (...points: Vec[]) => `${line(...points)}Z`;

  /** Circle, or part of one, lying flat at height z. */
  const ring = (cx: number, cy: number, z: number, radius: number, from = 0, to = 1) => {
    const steps = Math.max(8, Math.round(48 * (to - from)));
    return line(...Array.from({ length: steps + 1 }, (_, i): Vec => {
      const angle = (from + ((to - from) * i) / steps) * Math.PI * 2;
      return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, z];
    }));
  };

  const box = ([x, y, z]: Vec, [w, d, h]: Vec) => ({
    top: face([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]),
    right: face([x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]),
    left: face([x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]),
  });

  return { project, line, face, ring, box };
}

export type Iso = ReturnType<typeof createIso>;
