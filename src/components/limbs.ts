/** Drawing for the services tree: one trunk, and a limb under each service's text. Framework-free canvas code. */
import { BARK, LEAVES, TAU, ellipse, fig, leaf, random, type Ctx } from './banyan'

type Box = { left: number; right: number; bottom: number }
type Point = { x: number; y: number; half: number }
/** One of the fused stems that make up the tree. `trunk` is how many points come before it leaves the trunk. */
type Strand = { points: Point[]; trunk: number; colour: string }
type Leaf = { x: number; y: number; size: number; turn: number; colour: string; rib: boolean; at: number; phase: number }
type Clump = { x: number; y: number; r: number; at: number }
type Root = { x: number; y: number; length: number; width: number; colour: string; at: number; phase: number }
type Limb = {
  /** The height its service's text stands on */
  level: number
  strands: Strand[]
  clumps: Clump[]
  leaves: Leaf[]
  figs: { x: number; y: number; r: number; at: number }[]
  roots: Root[]
}
export type Tree = { limbs: Limb[]; core: Point[]; x: number; ground: number; girth: number; compact: boolean }

const clamp = (n: number, low = 0, high = 1) => Math.max(low, Math.min(high, n))
const ease = (n: number) => 1 - (1 - clamp(n)) ** 3

export function createTree(w: number, h: number, boxes: Box[]): Tree {
  const compact = w <= 900
  const ground = h - (compact ? 22 : 40)
  const x = compact ? boxes[0].left - 34 : w / 2
  const girth = compact ? 12 : clamp(w * 0.033, 34, 54)
  const climb = compact ? 46 : 92
  const crown = boxes[0].bottom + climb

  const centre = (y: number) => x + Math.sin((ground - y) / 210) * girth * 0.22
  const halfAt = (y: number) => {
    const down = clamp((y - crown) / (ground - crown))
    return girth * (0.42 + 0.58 * down + 1.15 * Math.exp((y - ground) / (compact ? 34 : 64)))
  }

  const limbs = boxes.map((box, i): Limb => {
    const rnd = random(40 + i * 17)
    const side = compact || box.left > x ? 1 : -1
    const level = box.bottom
    const leaves: Leaf[] = []
    const clumps: Clump[] = []

    // Beyond the text, into the margin, but never off the screen
    const edge = side > 0 ? box.right : box.left
    const margin = side > 0 ? w - edge : edge
    const tip = edge + side * (compact ? margin * 0.3 : Math.min(margin * 0.45, 110) - (i % 3) * 14)
    const bend = x + side * (compact ? 46 : girth + 92)
    const wave = (r: number) => (1 - Math.cos(r * 5.2 + r * i * 0.35)) * (compact ? 3 : 6) + r ** 2 * (compact ? 9 : 24)
    const at = (r: number) => ({ x: bend + (tip - bend) * r, y: level + (compact ? 6 : 12) + wave(r) })

    const count = compact ? 8 : 15
    const thick = (compact ? 5.5 : 12) * (1 + i * 0.05)
    const all = Array.from({ length: count }, (_, k): Strand => {
      // The first is a solid heart, so no light shows between the others
      const heart = k === 0
      const o = heart ? 0 : ((k - 1) / (count - 2)) * 2 - 1
      const u = clamp(side * (o * 0.66 + 0.3) + (rnd() - 0.5) * 0.3, -1, 1)
      const phase = rnd() * TAU
      const bark = girth * (0.05 + rnd() * 0.08)
      const points: Point[] = []

      const leaving = level + climb
      const inTrunk = (y: number) => centre(y) + u * halfAt(y) + Math.sin(y / 70 + phase) * girth * 0.06
      const steps = Math.max(2, Math.round((ground - leaving) / 14))
      for (let s = 0; s <= steps; s++) {
        const y = ground + (compact ? 5 : 10) + (leaving - ground - (compact ? 5 : 10)) * (s / steps)
        points.push({ x: inTrunk(y), y, half: bark })
      }
      const trunk = points.length

      // Up and over, out of the trunk
      const from = points[trunk - 1]
      const weave = (r: number) => (o + Math.sin(r * 11 + phase) * 0.22) * thick * (1 - 0.86 * r)
      const to = { x: bend, y: at(0).y + weave(0) }
      const limbHalf = thick * (heart ? 0.8 : 0.13 + rnd() * 0.13)
      for (let s = 1; s <= 16; s++) {
        const t = s / 16
        const q = 1 - t
        const a = q ** 3
        const b = 3 * q * q * t
        const d = 3 * q * t * t
        const e = t ** 3
        points.push({
          x: a * from.x + b * (from.x + (from.x - inTrunk(leaving + 14)) * 2) + d * (to.x - (to.x - x) * 0.62) + e * to.x,
          y: a * from.y + b * (from.y - climb * 0.5) + d * to.y + e * to.y,
          half: bark + (limbHalf - bark) * t,
        })
      }
      // Along under the text, thinning towards the tip
      const reach = heart ? 0.8 : 0.8 + rnd() * 0.2
      for (let s = 1; s <= 30; s++) {
        const r = (s / 30) * reach
        const p = at(r)
        points.push({
          x: p.x,
          y: p.y + weave(r),
          half: Math.max(0.6, limbHalf * (1 - 0.86 * r) * (s > 26 ? (31 - s) / 5 : 1)),
        })
      }
      return { points, trunk, colour: heart ? BARK[3] : BARK[clamp(Math.round(1.8 + o * 1.3 + (rnd() - 0.5) * 2.4), 0, 4)] }
    })
    const [heart, ...rest] = all
    const strands = [heart, ...rest.sort(() => rnd() - 0.5)]

    // Foliage hangs from the outer half of the limb, fuller towards the tip
    const size = compact ? 0.62 : 0.86
    // Nothing hangs down as far as the next service's name
    const lowest = level + (compact ? 64 : 84)
    const foliage = (clump: Clump) => {
      clumps.push(clump)
      const radius = clump.r
      const many = Math.round(22 + radius * 0.75)
      for (let m = 0; m < many; m++) {
        const layer = m / many
        const a = rnd() * TAU
        const d = Math.sqrt(rnd())
        const lx = Math.cos(a) * d * radius
        const ly = Math.sin(a) * d * radius * 0.62 + (0.5 - layer) * radius * 0.4
        const long = (12 + rnd() * 9) * size
        // Under the words the leaves keep below the line the text stands on
        const overText = clump.x + lx > box.left - 22 && clump.x + lx < box.right + 8
        leaves.push({
          x: clump.x + lx,
          y: Math.min(lowest - long * 0.5, overText ? Math.max(level - 4 + long * 0.6, clump.y + ly) : clump.y + ly),
          size: long,
          turn: Math.PI / 2 + (lx / radius) * -0.9 + (rnd() - 0.5) * 1.5,
          colour: LEAVES[clamp(Math.round(layer * 5 + (rnd() - 0.4) * 1.8), 0, 6)],
          rib: layer > 0.5,
          at: clump.at,
          phase: rnd() * TAU,
        })
      }
    }
    const gap = 40 * size
    const first = compact ? 0.4 : 0.34
    const total = Math.max(4, Math.round((Math.abs(tip - bend) * (1 - first)) / gap))
    for (let n = 0; n <= total; n++) {
      const along = n / total
      const r = first + (1 - first) * along
      const p = at(r)
      const radius = (22 + 34 * Math.sin(along * 2.6)) * size * (0.75 + rnd() * 0.5)
      foliage({ x: p.x + (rnd() - 0.5) * gap * 0.5, y: p.y + radius * (rnd() * 0.5 - 0.05), r: radius, at: r })
    }
    // Young shoots at the very top, where the trunk turns into the first limb
    if (i === 0) {
      // Kept inside the gap between the columns
      const room = Math.min(1, (box.left - x) / 94)
      const shoots = compact
        ? [[-16, -10, 15], [10, -14, 14], [-3, -26, 17]]
        : [[-44, -14, 34], [40, -26, 34], [-24, -56, 40], [16, -66, 38], [-2, -26, 42]].map((shoot) => shoot.map((n) => n * room))
      for (const [dx, dy, radius] of shoots) {
        const base = { x: centre(level + climb * 1.9), y: level + climb * 1.9 }
        const points = Array.from({ length: 14 }, (_, s): Point => {
          const t = s / 13
          return {
            x: base.x + dx * t ** 1.7,
            y: base.y + (level + dy - base.y) * t,
            half: girth * (0.2 - 0.15 * t) * Math.min(1, t * 4),
          }
        })
        strands.unshift({ points, trunk: 1, colour: BARK[2 + (strands.length % 2)] })
        foliage({ x: x + dx, y: level + dy, r: radius, at: 0.1 })
      }
    }
    // A few single leaves on the bare stretch beside the trunk
    for (let n = 0; n < (compact ? 5 : 9); n++) {
      const r = 0.02 + rnd() * first
      const p = at(r)
      const up = n % 3 === 0
      leaves.push({
        x: p.x,
        y: p.y + (up ? -thick * 0.7 : thick * 0.7),
        size: (13 + rnd() * 7) * size,
        turn: (up ? -0.5 : 1) * (Math.PI / 2) + (rnd() - 0.5) * 1.6,
        colour: LEAVES[2 + Math.floor(rnd() * 4)],
        rib: true,
        at: r,
        phase: rnd() * TAU,
      })
    }

    const figs = clumps
      .filter((_, n) => n % 3 === 1)
      .flatMap((p) => [
        { x: p.x, y: p.y + p.r * 0.35, r: 4.8 * size, at: p.at },
        { x: p.x + 8 * size, y: p.y + p.r * 0.4, r: 4.3 * size, at: p.at },
      ])
    const roots = Array.from({ length: compact ? 4 : 8 }, (_, n): Root => {
      const r = 0.05 + (n + rnd() * 0.8) * (compact ? 0.2 : 0.11)
      const p = at(r)
      const length = Math.min((compact ? 18 : 34) + rnd() * (compact ? 24 : 44), lowest - 8 - p.y)
      return { ...p, length, width: 0.9 + rnd() * 1.3, colour: BARK[Math.floor(rnd() * 4)], at: r, phase: rnd() * TAU }
    })
    return { level, strands, clumps, leaves, figs, roots }
  })

  const core: Point[] = []
  for (let s = 0; s <= 40; s++) {
    const y = crown + 10 + (ground + 4 - crown - 10) * (s / 40)
    core.push({ x: centre(y), y, half: halfAt(y) * 0.88 * Math.min(1, s / 5) })
  }
  return { limbs, core, x, ground, girth, compact }
}

/** `growth` and `breeze` hold a number from 0 to 1 for each limb. */
export function drawTree(c: Ctx, tree: Tree, growth: number[], breeze: number[], time: number) {
  const { limbs, core, x, ground, girth, compact } = tree
  c.clearRect(0, 0, c.canvas.width, c.canvas.height)
  c.lineCap = 'round'

  const shade = girth * (compact ? 5 : 5.4)
  c.fillStyle = '#e7efe4'
  ellipse(c, x, ground + (compact ? 8 : 14), shade, compact ? 14 : 26)

  limbs.forEach((limb, i) => drawRoots(c, limb, growth[i], breeze[i], time))
  c.fillStyle = BARK[3]
  ribbon(c, core, core.length)
  // Lowest limb first, so the upper ones run down over it into the trunk
  for (let i = limbs.length - 1; i >= 0; i--) {
    for (const { points, trunk, colour } of limbs[i].strands) {
      c.fillStyle = colour
      ribbon(c, points, trunk + ease(growth[i] / 0.75) * (points.length - trunk))
    }
  }

  // The near edge of the ground hides where the roots enter it
  c.fillStyle = '#e7efe4'
  ellipse(c, x, ground + (compact ? 11 : 20), shade * 0.88, compact ? 10 : 19)
  const rnd = random(8)
  for (let i = 0; i < (compact ? 8 : 18); i++) {
    const lx = x + (rnd() - 0.5) * shade * 1.7
    const ly = ground + 6 + rnd() * (compact ? 8 : 18)
    if (i % 5 === 0) fig(c, lx, ly, compact ? 2.4 : 3.4)
    else leaf(c, lx, ly, 9 + rnd() * 6, rnd() * TAU, LEAVES[3 + Math.floor(rnd() * 3)], false)
  }

  limbs.forEach((limb, i) => {
    const open = (at: number) => ease((growth[i] - 0.2 - at * 0.5) / 0.3)
    c.fillStyle = LEAVES[0]
    for (const { x, y, r, at } of limb.clumps) {
      const s = open(at)
      if (s) ellipse(c, x, y + r * 0.1, r * 0.74 * s, r * 0.4 * s)
    }
    for (const l of limb.leaves) {
      const s = open(l.at)
      const sway = Math.sin(time * 0.0042 + l.phase * 0.5 + l.x * 0.012) * 0.3 * breeze[i]
      if (s) leaf(c, l.x, l.y, l.size * s, l.turn + sway, l.colour, l.rib)
    }
    for (const f of limb.figs) {
      const s = open(f.at)
      if (s) fig(c, f.x, f.y, f.r * s)
    }
  })
}

function drawRoots(c: Ctx, limb: Limb, growth: number, breeze: number, time: number) {
  for (const root of limb.roots) {
    const length = root.length * ease((growth - 0.35 - root.at * 0.3) / 0.45)
    if (length < 2) continue
    const sway = Math.sin(time * 0.002 + root.phase) * 5 * breeze
    const x = root.x + sway
    const y = root.y + length
    c.strokeStyle = root.colour
    c.lineWidth = root.width
    c.beginPath()
    c.moveTo(root.x, root.y)
    c.quadraticCurveTo(root.x + Math.sin(root.phase) * 3, root.y + length * 0.5, x, y)
    c.stroke()
    c.lineWidth = 0.8
    for (const o of [-3.5, 0.5, 4]) {
      c.beginPath()
      c.moveTo(x, y - 2)
      c.quadraticCurveTo(x + o * 0.3, y + 4, x + o, y + 8)
      c.stroke()
    }
  }
}

/** Fills a line of varying thickness up to point number `end`, which may fall between points. */
function ribbon(c: Ctx, points: Point[], end: number) {
  const count = Math.min(points.length, Math.ceil(end))
  if (count < 2) return
  const cut = end < points.length
  const sides = points.slice(0, count).map((p, i) => {
    const a = points[Math.max(0, i - 1)]
    const b = points[Math.min(points.length - 1, i + 1)]
    const long = Math.hypot(b.x - a.x, b.y - a.y) || 1
    // A limb that is still growing ends in a point
    const half = p.half * (cut ? clamp((end - i) / 6) : 1)
    return { p, nx: ((a.y - b.y) / long) * half, ny: ((b.x - a.x) / long) * half }
  })
  c.beginPath()
  for (const { p, nx, ny } of sides) c.lineTo(p.x + nx, p.y + ny)
  for (const { p, nx, ny } of sides.reverse()) c.lineTo(p.x - nx, p.y - ny)
  c.fill()
}
