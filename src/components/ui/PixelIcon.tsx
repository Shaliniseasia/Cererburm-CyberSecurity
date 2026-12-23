/** One small icon set drawn on a pixel grid, so every icon on the page shares the same hand. */
const GLYPHS = {
  arrow: ["....#...", ".....#..", "......#.", "########", "......#.", ".....#..", "....#..."],
  tick: ["........#", ".......##", "......##.", "#....##..", "##..##...", ".####....", "..##....."],
  copy: ["######...", "#....#...", "#..######", "#..#....#", "#..#....#", "####....#", "...#....#", "...#....#", "...######"],
  pause: ["##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##"],
  play: ["#......", "###....", "#####..", "#######", "#####..", "###....", "#......"],
  menu: ["##########", "..........", "..........", "##########", "..........", "..........", "##########"],
  close: ["#.......#", ".#.....#.", "..#...#..", "...#.#...", "....#....", "...#.#...", "..#...#..", ".#.....#.", "#.......#"],
  lock: ["..###..", ".#...#.", ".#...#.", "#######", "###.###", "###.###", "#######"],
  page: ["#####..", "#...##.", "#....##", "#.##..#", "#.....#", "#.###.#", "#.....#", "#######"],
} as const;

export type GlyphName = keyof typeof GLYPHS;

const toPath = (rows: readonly string[]) =>
  rows.map((row, y) => [...row.matchAll(/#+/g)].map((run) => `M${run.index} ${y}h${run[0].length}v1h-${run[0].length}z`).join("")).join("");

export function PixelIcon({ name, pixel = 2, className }: { name: GlyphName; pixel?: number; className?: string }) {
  const rows = GLYPHS[name];
  const width = rows[0].length;
  const height = rows.length;
  return (
    <svg className={className} width={width * pixel} height={height * pixel} viewBox={`0 0 ${width} ${height}`} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <path d={toPath(rows)} />
    </svg>
  );
}
