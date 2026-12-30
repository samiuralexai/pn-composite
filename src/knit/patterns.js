// Colours and shapes for the T-shirt sequence on the home page.
export const C = {
  moss: '#2F6B45', leaf: '#8CC04B', orange: '#F58432', ecru: '#EFEBDD',
}

// The leaf from the logo, with its midrib left in the ground colour.
const LEAF = ['......###', '....####.#', '..#####.##', '.#####.###', '.####.###.', '.###.####.', '.##.####..', '.#.####...', '..###.....', '.#........']
const P = ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....']
const N = ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#']

const hit = (bmp, x, y) => bmp[bmp.length - 1 - y]?.[x] === '#'
const mod = (a, n) => ((a % n) + n) % n

function leafAt(i, j, w = 18, h = 14) {
  const row = Math.floor(j / h)
  return hit(LEAF, mod(i + (row % 2) * (w / 2), w) - 3, mod(j, h) - 2) ? row : -1
}

/* T-shirt used by the fibre-to-fashion sequence. Returns 0 waste, 1 body, 2 left sleeve, 3 right sleeve. */
export function teePiece(x, y) {
  const a = Math.abs(x)
  if ((x / 5.4) ** 2 + ((y - 17.5) / 4.6) ** 2 < 1) return 0
  const shoulder = 17 - 0.3 * (a - 5)
  if (a <= 11.5) return y > -18 && y < shoulder ? 1 : 0
  if (a > 20) return 0
  const top = 15 - 0.85 * (a - 11.5)
  const bottom = 4.6 - 0.32 * (a - 11.5)
  return y < top && y > bottom ? (x < 0 ? 2 : 3) : 0
}

/* Colour of a stitch after each stage of production. */
export function stageColours(i, j, cols, rows, x, y) {
  const dye = C.moss
  const ci = i - Math.floor(cols / 2) + 6
  const cj = j - Math.floor(rows / 2) - 3
  const inBadge = ci > -3 && ci < 15 && cj > -4 && cj < 11
  const print = !inBadge && leafAt(i, j) >= 0 ? C.leaf : dye
  const letter = hit(P, ci, cj) || hit(N, ci - 7, cj)
  const emb = letter ? C.orange : print
  const piece = teePiece(x, y)
  const edge = piece && [[1, 0], [-1, 0], [0, 0.8], [0, -0.8]].some(([dx, dy]) => teePiece(x + dx, y + dy) !== piece)
  return [dye, print, emb, edge ? C.ecru : emb]
}
