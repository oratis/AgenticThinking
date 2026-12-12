// Draws the closing figure of the WeChat article: a real maze, explored by depth-first search.
// Grey lines are the trial paths the search abandoned (× marks each dead end); the orange line is the one that got out.
//   node src/maze.mjs <out.html>
import fs from 'node:fs/promises';

const COLS = 30, ROWS = 16, CELL = 40, W = 1600, H = 900;
const X0 = (W - COLS * CELL) / 2, Y0 = (H - ROWS * CELL) / 2;
const INK = '#1C1B19', PENCIL = '#8F897E', HOT = '#E8552A', PAPER = '#F3EEE2', GRID = '#E2DACA';

let seed = 20261212;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const id = (c, r) => r * COLS + c;
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const neighbours = (c, r) => DIRS.map(([dc, dr]) => [c + dc, r + dr]).filter(([x, y]) => x >= 0 && y >= 0 && x < COLS && y < ROWS);

// 1 · carve a perfect maze with a randomised depth-first backtracker
const open = new Set(); // "a-b" for every carved passage
const key = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
{
  const seen = new Set([id(0, 0)]), stack = [[0, 0]];
  while (stack.length) {
    const [c, r] = stack.at(-1);
    const next = shuffle(neighbours(c, r)).find(([x, y]) => !seen.has(id(x, y)));
    if (!next) { stack.pop(); continue; }
    open.add(key(id(c, r), id(...next)));
    seen.add(id(...next));
    stack.push(next);
  }
}

// 2 · explore it from the entrance (bottom left) with depth-first search until the exit (top right) is found
const start = [0, ROWS - 1], goal = [COLS - 1, 0];
const parent = new Map([[id(...start), null]]), order = [];
{
  const stack = [start];
  while (stack.length) {
    const [c, r] = stack.pop();
    order.push([c, r]);
    if (c === goal[0] && r === goal[1]) break;
    for (const [x, y] of shuffle(neighbours(c, r))) {
      if (parent.has(id(x, y)) || !open.has(key(id(c, r), id(x, y)))) continue;
      parent.set(id(x, y), [c, r]);
      stack.push([x, y]);
    }
  }
}
const explored = new Set(order.map(([c, r]) => id(c, r)));
const solution = [];
for (let p = goal; p; p = parent.get(id(...p))) solution.unshift(p);
const onPath = new Set(solution.map(([c, r]) => id(c, r)));

// 3 · draw
const cx = (c) => X0 + c * CELL + CELL / 2, cy = (r) => Y0 + r * CELL + CELL / 2;
const out = [];
for (let x = 0; x <= W; x += 20) out.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${GRID}" stroke-width="1"/>`);
for (let y = 0; y <= H; y += 20) out.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`);

// trial paths: every explored edge that is not on the solution
for (const v of explored) {
  if (onPath.has(v)) continue;
  const p = parent.get(v); if (!p) continue;
  const c = v % COLS, r = Math.floor(v / COLS);
  out.push(`<line x1="${cx(p[0])}" y1="${cy(p[1])}" x2="${cx(c)}" y2="${cy(r)}" stroke="${PENCIL}" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>`);
}
// dead ends: explored cells that no explored cell grew from
const hasChild = new Set([...explored].map((v) => parent.get(v)).filter(Boolean).map(([c, r]) => id(c, r)));
for (const v of explored) {
  if (onPath.has(v) || hasChild.has(v)) continue;
  const x = cx(v % COLS), y = cy(Math.floor(v / COLS)), s = 6;
  out.push(`<path d="M${x - s} ${y - s}L${x + s} ${y + s}M${x + s} ${y - s}L${x - s} ${y + s}" stroke="${PENCIL}" stroke-width="2"/>`);
}

// walls
const walls = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  const x = X0 + c * CELL, y = Y0 + r * CELL;
  if (r === 0 || !open.has(key(id(c, r), id(c, r - 1)))) walls.push(`M${x} ${y}h${CELL}`);
  if ((c === 0 && r !== start[1]) || (c > 0 && !open.has(key(id(c, r), id(c - 1, r))))) walls.push(`M${x} ${y}v${CELL}`);
}
walls.push(`M${X0} ${Y0 + ROWS * CELL}h${COLS * CELL}`);
walls.push(`M${X0 + COLS * CELL} ${Y0 + CELL}v${(ROWS - 1) * CELL}`);
out.push(`<path d="${walls.join('')}" stroke="${INK}" stroke-width="3.5" stroke-linecap="square" fill="none"/>`);

// the path that got out
const pts = [[X0 - 36, cy(start[1])], ...solution.map(([c, r]) => [cx(c), cy(r)]), [X0 + COLS * CELL + 30, cy(goal[1])]];
out.push(`<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${HOT}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`);
const ex = X0 + COLS * CELL + 30, ey = cy(goal[1]);
out.push(`<path d="M${ex + 22} ${ey}L${ex} ${ey - 12}L${ex} ${ey + 12}Z" fill="${HOT}"/>`);

// notebook dimension lines, no labels
const dim = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), t = (x, y, d) => `M${x} ${y}L${x - Math.cos(a + d) * 12} ${y - Math.sin(a + d) * 12}`;
  out.push(`<path d="M${x1} ${y1}L${x2} ${y2}${t(x2, y2, 0.4)}${t(x2, y2, -0.4)}${t(x1, y1, Math.PI + 0.4)}${t(x1, y1, Math.PI - 0.4)}" stroke="${INK}" stroke-width="1.5" fill="none" opacity="0.6"/>`);
};
dim(X0, Y0 - 34, X0 + COLS * CELL, Y0 - 34);
dim(X0 - 70, Y0, X0 - 70, Y0 + ROWS * CELL);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${PAPER}"/>${out.join('')}</svg>`;
await fs.writeFile(process.argv[2], `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:${PAPER}}svg{display:block;width:100vw;height:100vh}</style>${svg}`);
console.log(`maze ${COLS}×${ROWS}: explored ${explored.size} cells, solution ${solution.length} cells`);
