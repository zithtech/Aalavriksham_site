/** Drawing and physics for the hero banyan. Framework-free canvas code. */

export type Ctx = CanvasRenderingContext2D
export type Pointer = { x: number; y: number; vx: number; vy: number; active: boolean }
type Node = { x: number; y: number; px: number; py: number }
type Root = { nodes: Node[]; gap: number; width: number; colour: string; phase: number }

export type Scene = {
  w: number
  h: number
  compact: boolean
  /** The tree grows from the right-hand corner and thins out to nothing on the left */
  corner: boolean
  trunkX: number
  ground: number
  swingX: number
  swingWidth: number
  canopy: (x: number) => number
  roots: Root[]
}

export const TAU = Math.PI * 2
export const LEAVES = ['#0d3324', '#14472f', '#1d5c3a', '#2f7746', '#4d9455', '#79b266', '#a6cd80']
export const BARK = ['#a89a86', '#95866f', '#82735f', '#6d5f4e', '#594d40']

export function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function createScene(w: number, h: number, corner = false): Scene {
  const rnd = random(11)
  const compact = corner || w < 900
  const trunkX = w * (compact ? 0.83 : 0.81)
  const swingX = w * (corner ? 0.54 : compact ? 0.36 : 0.585)
  const ground = h - (compact ? 26 : 54)
  const swingWidth = corner ? Math.min(w * 0.3, 210) : compact ? Math.min(w * 0.42, 220) : Math.min(w * 0.185, 270)
  const base = h * (compact ? 0.27 : 0.25)

  // 0 near the left edge of a corner tree, 1 from just past its middle on
  const spread = (x: number) => {
    if (!corner) return 1
    const t = Math.max(0, Math.min(1, (x / w - 0.12) / 0.46))
    return t * t * (3 - 2 * t)
  }
  const shape = (x: number) =>
    base +
    Math.sin(x / 130 + 0.6) * h * 0.022 +
    Math.sin(x / 57) * h * 0.012 +
    h * 0.1 * Math.exp(-(((x - trunkX) / (w * 0.2)) ** 2)) +
    h * 0.05 * Math.exp(-((x / (w * 0.1)) ** 2))

  const canopy = (x: number) => spread(x) * shape(x)

  const roots: Root[] = []
  const count = Math.round(w / (compact ? 17 : 25))
  for (let i = 0; i < count; i++) {
    const x = ((i + rnd() * 0.9) / count) * w
    if (Math.abs(x - swingX) < swingWidth * 0.66 || spread(x) < 0.12) continue
    const top = canopy(x) * 0.72
    const overText = !compact && x < w * 0.47
    // Roots above the headline stop short of it on every screen height
    const room = Math.max(0.02, 0.4 - canopy(x) / h)
    const reach = overText ? room * (0.35 + rnd() * 0.65) : 0.12 + rnd() ** 1.5 * 0.4
    const length = canopy(x) * 0.28 + h * reach * spread(x) ** 2
    const n = 11
    const gap = length / (n - 1)
    roots.push({
      gap,
      width: 1 + rnd() * 2.4,
      colour: BARK[Math.floor(rnd() * 4)],
      phase: rnd() * TAU,
      nodes: Array.from({ length: n }, (_, k) => {
        const nx = x + Math.sin(k * 0.6 + i) * 2
        return { x: nx, y: top + k * gap, px: nx, py: top + k * gap }
      }),
    })
  }
  return { w, h, compact, corner, trunkX, ground, swingX, swingWidth, canopy, roots }
}

export function drawBack(c: Ctx, s: Scene) {
  const rnd = random(5)
  const { w, h, trunkX, ground, compact } = s
  c.lineCap = 'round'

  c.fillStyle = '#e7efe4'
  ellipse(c, trunkX - w * 0.015, ground + 4, compact ? w * 0.36 : w * 0.215, compact ? 13 : 22)
  ellipse(c, s.swingX, ground + 4, s.swingWidth * 0.62, compact ? 7 : 11)

  // The limb that carries the swing
  const limbY = s.canopy(s.swingX) * 0.74
  for (let i = 0; i < 9; i++) {
    c.strokeStyle = BARK[Math.min(4, Math.floor(i / 2))]
    c.lineWidth = compact ? 4 : 7
    c.beginPath()
    c.moveTo(trunkX - 8 + i * 3, h * 0.56)
    c.bezierCurveTo(trunkX - 20, h * 0.36, trunkX - w * 0.1, limbY + i * 2.4, s.swingX - w * 0.14, limbY - 14 + i * 2)
    c.stroke()
  }

  // Secondary trunks: aerial roots that have reached the ground
  const props = s.corner ? [0.99] : compact ? [0.66, 0.985] : [0.7, 0.925, 0.972]
  for (const at of props) {
    const x = w * at
    for (let i = 0; i < 6; i++) {
      c.strokeStyle = BARK[Math.min(4, i)]
      c.lineWidth = compact ? 2.4 : 4.2
      const o = (i - 2.5) * (compact ? 1.8 : 3.2)
      c.beginPath()
      c.moveTo(x + o * 1.6 + 12, s.canopy(x) * 0.6)
      c.bezierCurveTo(x + o, h * 0.5, x + o * 0.7 - 5, h * 0.7, x + o * 2.1, ground + (compact ? 8 : 16))
      c.stroke()
    }
  }

  // Main trunk: a solid core under many fused strands, lit from the left
  const strands = compact ? 34 : 64
  const waist = compact ? w * 0.06 : Math.min(w * 0.046, 74)
  const crown = s.canopy(trunkX) * 0.55
  c.fillStyle = BARK[3]
  c.beginPath()
  c.moveTo(trunkX - w * 0.15, crown)
  c.bezierCurveTo(trunkX - w * 0.05, h * 0.42, trunkX - waist * 0.85, h * 0.64, trunkX - waist * 1.75, ground + 8)
  c.lineTo(trunkX + waist * 1.75, ground + 8)
  c.bezierCurveTo(trunkX + waist * 0.85, h * 0.64, trunkX + w * 0.05, h * 0.42, trunkX + w * 0.15, crown)
  c.fill()
  const order = Array.from({ length: strands }, (_, i) => i).sort(() => rnd() - 0.5)
  for (const i of order) {
    const t = (i / (strands - 1)) * 2 - 1
    const shade = (t + 1) * 1.7 + rnd() * 1.6
    c.strokeStyle = BARK[Math.min(4, Math.floor(shade))]
    c.lineWidth = (compact ? 3.5 : 6) + rnd() * (compact ? 3 : 7)
    const flare = t * waist * (1.7 + rnd() * 0.8)
    c.beginPath()
    c.moveTo(trunkX + t * w * 0.17, crown)
    c.bezierCurveTo(
      trunkX + t * w * 0.05, h * 0.42,
      trunkX + t * waist * 0.85 + (rnd() - 0.5) * 14, h * 0.64,
      trunkX + flare, ground + (compact ? 8 : 16),
    )
    c.stroke()
  }

  // The near edge of the ground hides where the roots enter it
  c.fillStyle = '#e7efe4'
  ellipse(c, trunkX - w * 0.015, ground + (compact ? 11 : 24), compact ? w * 0.36 : w * 0.215, compact ? 10 : 22)

  // Fallen leaves and figs
  for (let i = 0; i < (compact ? 12 : 26); i++) {
    const x = trunkX + (rnd() - 0.5) * w * (compact ? 0.66 : 0.42)
    const y = ground + 5 + rnd() * (compact ? 10 : 26)
    if (i % 5 === 0) fig(c, x, y, compact ? 2.4 : 3.4)
    else leaf(c, x, y, 9 + rnd() * 6, rnd() * TAU, LEAVES[3 + Math.floor(rnd() * 3)], false)
  }
}

export function drawCanopy(c: Ctx, s: Scene) {
  const rnd = random(29)
  const { w, compact } = s
  const size = compact ? 0.66 : Math.min(1.1, 0.72 + w / 5200)
  const step = 66 * size

  type Clump = { x: number; y: number; r: number }
  const clumps: Clump[] = []
  for (let x = -step; x < w + step; x += step) {
    const depth = s.canopy(x)
    if (s.corner && depth < step * 0.2) continue
    const rows = Math.max(3, Math.round(depth / (step * 0.72)))
    for (let k = 0; k < rows; k++) {
      clumps.push({
        x: x + (rnd() - 0.5) * step * 0.9,
        y: (k / (rows - 1)) * (depth - step * 0.45) + (rnd() - 0.5) * step * 0.45,
        r: step * (0.72 + rnd() * 0.36),
      })
    }
  }
  clumps.sort((a, b) => a.y - b.y)

  for (const { x, y, r } of clumps) {
    c.fillStyle = LEAVES[0]
    ellipse(c, x, y + r * 0.1, r * 0.82, r * 0.5)
    for (let i = 0; i < 64; i++) {
      // Dark leaves low in the clump first, sunlit ones on top last
      const layer = i / 64
      const a = rnd() * TAU
      const d = Math.sqrt(rnd())
      const lx = Math.cos(a) * d * r - layer * r * 0.12
      const ly = Math.sin(a) * d * r * 0.64 + (0.5 - layer) * r * 0.42
      const tone = layer * 5 + (rnd() - 0.4) * 1.8
      const turn = Math.PI / 2 + (lx / r) * -0.9 + (rnd() - 0.5) * 1.5
      const colour = LEAVES[Math.max(0, Math.min(6, Math.round(tone)))]
      leaf(c, x + lx, y + ly, (13 + rnd() * 10) * size, turn, colour, layer > 0.5)
    }
    if (rnd() < 0.34) {
      const fx = x + (rnd() - 0.5) * r
      fig(c, fx, y + r * 0.34, 4.6 * size)
      fig(c, fx + 8 * size, y + r * 0.38, 4.2 * size)
    }
  }
}

export function step(s: Scene, time: number, pointer: Pointer) {
  for (const root of s.roots) {
    const wind = Math.sin(time * 0.0007 + root.phase * 0.35 + root.nodes[0].x * 0.004) * 0.012
    for (let i = 1; i < root.nodes.length; i++) {
      const n = root.nodes[i]
      let ax = wind
      if (pointer.active) {
        const dx = n.x - pointer.x
        const dy = n.y - pointer.y
        const near = 1 - Math.hypot(dx, dy) / 95
        if (near > 0) ax += Math.max(-1.1, Math.min(1.1, pointer.vx * 0.06)) * near
      }
      const vx = (n.x - n.px) * 0.975
      const vy = (n.y - n.py) * 0.975
      n.px = n.x
      n.py = n.y
      n.x += vx + ax
      n.y += vy + 0.16
    }
    for (let pass = 0; pass < 5; pass++) {
      for (let i = 1; i < root.nodes.length; i++) {
        const a = root.nodes[i - 1]
        const b = root.nodes[i]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const dist = Math.hypot(dx, dy) || 1
        const off = (dist - root.gap) / dist
        const share = i === 1 ? 1 : 0.5
        if (i > 1) {
          a.x += dx * off * 0.5
          a.y += dy * off * 0.5
        }
        b.x -= dx * off * share
        b.y -= dy * off * share
      }
    }
  }
  pointer.vx *= 0.9
  pointer.vy *= 0.9
}

export function drawMoving(c: Ctx, s: Scene, time: number) {
  c.clearRect(0, 0, s.w, s.h)
  c.lineCap = 'round'
  for (const { nodes, width, colour } of s.roots) {
    c.strokeStyle = colour
    for (let i = 1; i < nodes.length; i++) {
      c.lineWidth = width * (1 - (i / nodes.length) * 0.55)
      c.beginPath()
      c.moveTo(nodes[i - 1].x, nodes[i - 1].y)
      c.lineTo(nodes[i].x, nodes[i].y)
      c.stroke()
    }
    const tip = nodes[nodes.length - 1]
    c.lineWidth = 0.8
    for (const o of [-4, -1.5, 2, 5]) {
      c.beginPath()
      c.moveTo(tip.x, tip.y - 3)
      c.quadraticCurveTo(tip.x + o * 0.3, tip.y + 5, tip.x + o, tip.y + 11 + (o % 3))
      c.stroke()
    }
  }
  drawSwing(c, s, Math.sin(time * 0.00115) * 0.022)
}

/** An oonjal: the teak plank swing of a Tamil home. */
function drawSwing(c: Ctx, s: Scene, angle: number) {
  const W = s.swingWidth
  const u = W / 270
  const top = s.canopy(s.swingX) * 0.7
  const seat = s.ground - (s.compact ? 62 : 108) * Math.max(u, 0.8) - top
  c.save()
  c.translate(s.swingX, top)
  c.rotate(angle)

  // Brass chains, rear pair then front pair
  for (const [inset, y, colour] of [[26, -13, '#a97f2c'], [8, 0, '#cf9f3f']] as const) {
    for (const side of [-1, 1]) {
      const x = side * (W / 2 - inset * u)
      c.strokeStyle = colour
      c.lineWidth = 2.6 * u
      c.setLineDash([7 * u, 4.5 * u])
      c.beginPath()
      c.moveTo(x, 0)
      c.lineTo(x, seat + y * u)
      c.stroke()
      c.setLineDash([])
      c.lineWidth = 1.1 * u
      c.stroke()
    }
  }

  c.translate(0, seat)
  // Plank: top face, front edge, shadow line
  c.fillStyle = '#b9773f'
  poly(c, [[-W / 2 + 20 * u, -18 * u], [W / 2 - 20 * u, -18 * u], [W / 2, 0], [-W / 2, 0]])
  c.strokeStyle = '#a4642f'
  c.lineWidth = 1 * u
  for (const y of [-13, -8, -3]) {
    c.beginPath()
    c.moveTo(-W / 2 + 14 * u, y * u)
    c.lineTo(W / 2 - 14 * u, y * u)
    c.stroke()
  }
  c.fillStyle = '#8a4f25'
  c.beginPath()
  c.roundRect(-W / 2, 0, W, 13 * u, 3 * u)
  c.fill()
  c.fillStyle = '#d29458'
  c.fillRect(-W / 2 + 2 * u, 0, W - 4 * u, 2 * u)

  // Folded shawl over the front edge
  c.fillStyle = '#f1c04f'
  poly(c, [[10 * u, -16 * u], [76 * u, -16 * u], [80 * u, 2 * u], [80 * u, 50 * u], [8 * u, 50 * u], [8 * u, 2 * u]])
  c.fillStyle = '#dca535'
  c.fillRect(8 * u, 2 * u, 72 * u, 5 * u)
  c.fillStyle = '#c9302c'
  c.fillRect(8 * u, 37 * u, 72 * u, 6 * u)
  c.strokeStyle = '#f1c04f'
  c.lineWidth = 1.6 * u
  for (let x = 11; x < 80; x += 6) {
    c.beginPath()
    c.moveTo(x * u, 50 * u)
    c.lineTo((x - 0.5) * u, 57 * u)
    c.stroke()
  }

  // Bolster
  c.fillStyle = '#c9302c'
  c.beginPath()
  c.roundRect(-104 * u, -50 * u, 92 * u, 42 * u, 20 * u)
  c.fill()
  c.fillStyle = '#a92320'
  c.beginPath()
  c.roundRect(-104 * u, -24 * u, 92 * u, 16 * u, [0, 0, 16 * u, 16 * u])
  c.fill()
  c.fillStyle = '#f1c04f'
  c.fillRect(-88 * u, -50 * u, 5 * u, 42 * u)
  c.fillRect(-33 * u, -50 * u, 5 * u, 42 * u)

  // Brass tumbler of coffee
  c.fillStyle = '#b98a2f'
  ellipse(c, 102 * u, -8 * u, 14 * u, 4 * u)
  c.fillStyle = '#dcae4d'
  poly(c, [[92 * u, -33 * u], [112 * u, -33 * u], [109 * u, -9 * u], [95 * u, -9 * u]])
  c.fillStyle = '#f2d488'
  poly(c, [[94 * u, -32 * u], [98 * u, -32 * u], [99 * u, -10 * u], [96.5 * u, -10 * u]])
  c.fillStyle = '#5e3a22'
  ellipse(c, 102 * u, -33 * u, 10 * u, 2.8 * u)
  c.restore()
}

export function leaf(c: Ctx, x: number, y: number, len: number, turn: number, colour: string, rib: boolean) {
  c.save()
  c.translate(x, y)
  c.rotate(turn)
  c.fillStyle = colour
  c.beginPath()
  c.moveTo(0, 0)
  c.bezierCurveTo(len * 0.2, -len * 0.42, len * 0.75, -len * 0.36, len, 0)
  c.bezierCurveTo(len * 0.75, len * 0.36, len * 0.2, len * 0.42, 0, 0)
  c.fill()
  if (rib) {
    c.strokeStyle = 'rgb(255 255 255 / .24)'
    c.lineWidth = 0.8
    c.beginPath()
    c.moveTo(1, 0)
    c.lineTo(len * 0.86, 0)
    c.stroke()
  }
  c.restore()
}

export function fig(c: Ctx, x: number, y: number, r: number) {
  c.fillStyle = '#c9302c'
  ellipse(c, x, y, r, r)
  c.fillStyle = '#ee7a66'
  ellipse(c, x - r * 0.3, y - r * 0.35, r * 0.28, r * 0.28)
}

export function ellipse(c: Ctx, x: number, y: number, rx: number, ry: number) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, 0, 0, TAU)
  c.fill()
}

function poly(c: Ctx, points: [number, number][]) {
  c.beginPath()
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  c.closePath()
  c.fill()
}
