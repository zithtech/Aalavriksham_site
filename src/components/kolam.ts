/**
 * A sikku kolam: one looping line drawn around a grid of dots, as on the ground
 * before a Tamil home each morning. Works out the loops for any set of rows.
 */
type Step = [cell: string, side: number, sense: number]

/** Large enough for browsers to measure the line accurately when it is drawn in */
const SCALE = 20

// Sides of a dot's cell, clockwise from the top
const SIDES = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const

/** `rows` is the number of dots in each row, centred. All must be odd, or all even. */
export function createKolam(rows: number[]) {
  const dots: [number, number][] = rows.flatMap((count, r) =>
    Array.from({ length: count }, (_, i): [number, number] => [i * 2 - count + 1, r * 2 - rows.length + 1]),
  )
  const cells = new Set(dots.map(String))
  const next = (cell: string, side: number) => {
    const [x, y] = cell.split(',').map(Number)
    return `${x + SIDES[side][0] * 2},${y + SIDES[side][1] * 2}`
  }
  // The line crosses itself between two dots, and turns back where there is no neighbour
  const heading = (cell: string, side: number, sense: number) => {
    const [x, y] = SIDES[side]
    const along = [-y * sense, x * sense]
    if (!cells.has(next(cell, side))) return { along, out: along }
    const d = Math.SQRT1_2
    return { along: [(along[0] - x) * d, (along[1] - y) * d], out: [(along[0] + x) * d, (along[1] + y) * d] }
  }

  const drawn = new Set<string>()
  const loops: string[] = []
  const n = (value: number) => +(value * SCALE).toFixed(1)
  for (const cell of cells) {
    for (let side = 0; side < 4; side++) {
      let [at, from, sense]: Step = [cell, side, 1]
      let path = ''
      for (;;) {
        const to = (from + sense + 4) % 4
        const corner = `${at}/${sense > 0 ? from : to}`
        if (drawn.has(corner)) break
        drawn.add(corner)
        const [x, y] = at.split(',').map(Number)
        const [ax, ay] = [x + SIDES[from][0], y + SIDES[from][1]]
        const [bx, by] = [x + SIDES[to][0], y + SIDES[to][1]]
        const a = heading(at, from, sense).along
        const b = heading(at, to, sense).out
        path ||= `M${n(ax)} ${n(ay)}`
        path += `C${n(ax + a[0] * 0.55)} ${n(ay + a[1] * 0.55)} ${n(bx - b[0] * 0.55)} ${n(by - b[1] * 0.55)} ${n(bx)} ${n(by)}`
        if (cells.has(next(at, to))) {
          at = next(at, to)
          from = (to + 2) % 4
          sense = -sense
        } else from = to
      }
      if (path) loops.push(path)
    }
  }
  return {
    dots: dots.map(([x, y]) => [x * SCALE, y * SCALE]),
    loops,
    width: Math.max(...rows) * 2 * SCALE,
    height: rows.length * 2 * SCALE,
  }
}
