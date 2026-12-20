import { C } from './palette'

// The runner: a boy of the Mzab seen from behind, in a plain white cap, a checked shirt and the pleated saroual.
// One unit = 1 cm, his feet at 0, up is −y. Drawn by hand, pose by pose, so he bends with the run.

type Ctx = CanvasRenderingContext2D
type Pt = readonly [number, number]
export type Pose = 'run' | 'jump' | 'slam' | 'fly' | 'fall'

const INK = '#2A2320'
const SKIN = '#F0BE94'
const SKIN_DARK = '#DD9C70'
const HAIR = '#2B2120'
const HAIR_LIGHT = '#4A3832'
const PANTS = '#E2DFD8'
const PANTS_DARK = '#B4AFA6'
const PLEAT = '#8F8A82'
const SHIRT = '#EAF3FB'
const SHIRT_DARK = '#C4D9EC'
const CHECK = '#6FA3D4'
const LINE = 2.8
/** The upper body is drawn with its waist at −84, then raised by this much. */
const UP = 16

const n = (v: number) => v.toFixed(1)

function path(ctx: Ctx, d: string | Path2D, fill: string | null, stroke: string | null = INK, width = LINE) {
  const p = typeof d === 'string' ? new Path2D(d) : d
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill(p)
  }
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = width
    ctx.stroke(p)
  }
}

function ellipse(ctx: Ctx, x: number, y: number, rx: number, ry: number, fill: string) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
  ctx.fillStyle = fill
  ctx.fill()
  ctx.strokeStyle = INK
  ctx.lineWidth = LINE
  ctx.stroke()
}

/** Draws `inside` within the shape only. */
function within(ctx: Ctx, shape: Path2D, inside: () => void) {
  ctx.save()
  ctx.clip(shape)
  inside()
  ctx.restore()
}

// the parts that never bend are parsed once
const TORSO = new Path2D('M-19,-83C-21,-96 -23,-106 -22,-114C-16,-121 -8,-122 0,-122C8,-122 16,-121 22,-114C23,-106 21,-96 19,-83Q0,-78 -19,-83Z')
const TORSO_SHADE = new Path2D('M8,-124C16,-110 14,-96 10,-78L30,-78V-124Z')
const CHECKS = new Path2D(
  [-18, -10, -2, 6, 14].map((x) => `M${x},-125V-76`).join('') + [-115, -107, -99, -91].map((y) => `M-26,${y}H26`).join(''),
)
const BELT = new Path2D('M-20.5,-86Q0,-81 20.5,-86L21,-79.5Q0,-74 -21,-79.5Z')
const COLLAR = new Path2D('M-11,-121Q0,-126 11,-121L12,-115Q0,-111 -12,-115Z')
const NECK = new Path2D('M-7.5,-130V-118Q0,-115 7.5,-118V-130Z')
const SKULL = new Path2D('M-28,-158C-31,-140 -24,-125 0,-124C24,-125 31,-140 28,-158Z')
const HAIRCUT = new Path2D('M-28,-160C-29,-150 -27,-141 -22,-137C-18,-131 -10,-128.5 0,-128.5C10,-128.5 18,-131 22,-137C27,-141 29,-150 28,-160Z')
const HAIR_SHINE = new Path2D('M-15,-147Q-14,-140 -9,-135M0,-146V-134M15,-147Q14,-140 9,-135')
// low, straight-sided, flat on top, plain white
const CAP = new Path2D('M-28.2,-154L-27,-168.5Q-26.5,-172.5 -22,-174.5Q0,-177 22,-174.5Q26.5,-172.5 27,-168.5L28.2,-154Q0,-144 -28.2,-154Z')

/** The lower leg: the narrow, pleated end of the saroual. */
function leg(ctx: Ctx, [x1, y1]: Pt, [x2, y2]: Pt) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const px = -(y2 - y1) / len
  const py = (x2 - x1) / len
  const at = (x: number, y: number, w: number) => `${n(x + px * w)},${n(y + py * w)}`
  path(ctx, `M${at(x1, y1, 11)}L${at(x2, y2, 7.4)}L${at(x2, y2, -7.4)}L${at(x1, y1, -11)}Z`, PANTS)
  path(ctx, [-0.4, 0.1, 0.6].map((k) => `M${at(x1, y1, 11 * k)}L${at(x2, y2, 7.4 * k)}`).join(''), null, PLEAT, 1.2)
}

function shoe(ctx: Ctx, x: number, y: number, lifted: boolean, spring: boolean) {
  if (spring) {
    let coil = `M${n(x - 7)},${n(y + 5)}`
    for (let i = 0; i < 4; i += 1) coil += `L${n(x + (i % 2 ? -7 : 7))},${n(y + 9 + i * 4)}`
    path(ctx, coil, null, C.coral, 3.5)
  }
  ctx.save()
  ctx.translate(x, y)
  if (lifted) {
    // the sole faces us
    path(ctx, 'M-8.5,-7C-9.5,10 9.5,10 8.5,-7Q0,-11 -8.5,-7Z', '#E9EEF2')
    path(ctx, 'M-5,-3h10M-5,2h10', null, '#A9B5BE', 1.6)
  } else {
    path(ctx, 'M-9,3C-9,-9 -6,-12 0,-12C6,-12 9,-9 9,3Q0,7 -9,3Z', '#FFFFFF')
    path(ctx, 'M-7.5,1.2Q0,4.6 7.5,1.2', null, '#B9C4CC', 2)
  }
  ctx.restore()
}

/** The saroual: full at the hips, narrow at the knees, and between them the cloth hanging in a deep fold. */
function saroual(ctx: Ctx, [lx, ly]: Pt, [rx, ry]: Pt, sway: number, lift: number) {
  const w = -84 - UP
  const c = Math.max(ly, ry) + 15 + lift
  const m = sway * 0.6
  const shape = new Path2D(
    `M-20,${w}C-29,${w + 9} -39,${w + 26} -37,-61C-36,-52 ${n(lx - 14)},${n(ly - 5)} ${n(lx - 11.5)},${n(ly + 3)}` +
      `C${n(lx - 4)},${n(ly + 9)} ${n(m - 12)},${n(c)} ${n(m)},${n(c)}C${n(m + 12)},${n(c)} ${n(rx + 4)},${n(ry + 9)} ${n(rx + 11.5)},${n(ry + 3)}` +
      `C${n(rx + 14)},${n(ry - 5)} 36,-52 37,-61C39,${w + 26} 29,${w + 9} 20,${w}Z`,
  )
  path(ctx, shape, PANTS, null)
  within(ctx, shape, () => {
    ctx.globalAlpha *= 0.65
    path(ctx, `M-45,${n(c - 14)}C-24,${n(c - 6)} ${n(m - 12)},${n(c - 8)} ${n(m)},${n(c - 8)}C${n(m + 12)},${n(c - 8)} 24,${n(c - 6)} 45,${n(c - 14)}V0H-45Z`, PANTS_DARK, null)
    path(ctx, 'M40,-110C31,-90 34,-60 28,-34L60,-30Z', PANTS_DARK, null)
    ctx.globalAlpha /= 0.65
    let pleats = ''
    for (let i = -7; i <= 7; i += 1) {
      const k = i / 7.5
      pleats += `M${n(k * 20)},${w - 1}C${n(k * 32)},${w + 20} ${n(k * 44)},-62 ${n(m * (1 - Math.abs(k)) + k * 30)},${n(c + 3 - Math.abs(k) * 8)}`
    }
    path(ctx, pleats, null, PLEAT, 1.3)
    path(
      ctx,
      `M-33,-62C-24,-47 ${n(m - 12)},${n(c - 11)} ${n(m)},${n(c - 11)}C${n(m + 12)},${n(c - 11)} 24,-47 33,-62` +
        `M-31,-74C-20,-58 ${n(m - 10)},${n(c - 21)} ${n(m)},${n(c - 21)}C${n(m + 10)},${n(c - 21)} 20,-58 31,-74`,
      null, PLEAT, 2,
    )
  })
  path(ctx, shape, null)
}

function arm(ctx: Ctx, [sx, sy]: Pt, [ex, ey]: Pt, [hx, hy]: Pt) {
  const bone = `M${n(sx + (ex - sx) * 0.7)},${n(sy + (ey - sy) * 0.7)}L${n(ex)},${n(ey)}L${n(hx)},${n(hy)}`
  path(ctx, bone, null, INK, 13)
  path(ctx, bone, null, SKIN, 7.8)
  ellipse(ctx, hx, hy, 6.3, 6.3, SKIN)
  // the short sleeve
  const mx = sx + (ex - sx) * 0.82
  const my = sy + (ey - sy) * 0.82
  const len = Math.hypot(mx - sx, my - sy) || 1
  const px = -(my - sy) / len
  const py = (mx - sx) / len
  const at = (x: number, y: number, w: number) => `${n(x + px * w)},${n(y + py * w)}`
  const sleeve = new Path2D(`M${at(sx, sy, 7)}L${at(mx, my, 8.6)}L${at(mx, my, -8.6)}L${at(sx, sy, -7)}Z`)
  path(ctx, sleeve, SHIRT, null)
  const mid = (t: number, w: number) => at(sx + (mx - sx) * t, sy + (my - sy) * t, w)
  path(ctx, `M${mid(0.35, 7)}L${mid(0.35, -7)}M${mid(0.75, 7.6)}L${mid(0.75, -7.6)}M${at(sx, sy, 0)}L${at(mx, my, 0)}`, null, CHECK, 1.2)
  path(ctx, sleeve, null)
}

function jetpack(ctx: Ctx, t: number) {
  path(ctx, 'M-19,-104q0,-8 8,-8h22q8,0 8,8v24q0,8 -8,8h-22q-8,0 -8,-8z', C.line, INK, 3)
  for (const nx of [-10, 10]) {
    const fl = 26 + Math.sin(t * 40 + nx) * 8
    path(ctx, `M${nx - 7},-70H${nx + 7}L${nx},${n(-70 + fl)}Z`, C.sun, null)
    path(ctx, `M${nx - 3.5},-70H${nx + 3.5}L${nx},${n(-70 + fl * 0.55)}Z`, '#FFF4D2', null)
  }
}

function torsoAndHead(ctx: Ctx, arms: () => void, nod: number, jet: (() => void) | null) {
  arms()
  path(ctx, TORSO, SHIRT, null)
  within(ctx, TORSO, () => {
    path(ctx, TORSO_SHADE, SHIRT_DARK, null)
    path(ctx, CHECKS, null, CHECK, 1.2)
  })
  path(ctx, TORSO, null)
  path(ctx, BELT, '#1E1A1A', INK, 1.6)
  jet?.()
  path(ctx, COLLAR, '#F4F9FD', INK, 2.2)
  path(ctx, NECK, SKIN_DARK, INK, 2.2)
  ctx.translate(0, nod)
  path(ctx, SKULL, SKIN)
  for (const s of [-1, 1]) ellipse(ctx, s * 28.5, -140, 5.5, 7.5, SKIN)
  path(ctx, HAIRCUT, HAIR, INK, 1.6)
  path(ctx, HAIR_SHINE, null, HAIR_LIGHT, 1.8)
  path(ctx, CAP, '#FFFFFF')
}

export function runnerBody(ctx: Ctx, { phase, pose, t, jet = false, spring = false }: { phase: number; pose: Pose; t: number; jet?: boolean; spring?: boolean }) {
  const s = Math.sin(phase)
  const running = pose === 'run'
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  if (running) ctx.translate(0, -Math.abs(Math.cos(phase)) * 5)

  const knees = [-1, 1].map((side): Pt => {
    let knee: Pt
    let ft: Pt
    let lifted = false
    if (running) {
      const sw = side < 0 ? s : -s // +1: the leg reaches forward (away), −1: it kicks back toward us
      const kick = Math.max(0, -sw)
      const reach = Math.max(0, sw)
      ft = [side * (14 - kick * 2), -kick * 24 - reach * 3 - 3]
      knee = [side * (16 + kick * 2), -46 - kick * 3 - reach * 3]
      lifted = kick > 0.25
    } else if (pose === 'jump') {
      ft = [side * 20, -22]
      knee = [side * 20, -50]
      lifted = true
    } else if (pose === 'fly') {
      ft = [side * 14, -6 + Math.sin(t * 6 + side) * 4]
      knee = [side * 17, -46]
    } else if (pose === 'fall') {
      ft = [side * 24, -6]
      knee = [side * 20, -46]
    } else {
      // slam: straight legs, down fast
      ft = [side * 12, -3]
      knee = [side * 14, -46]
    }
    leg(ctx, knee, [ft[0], ft[1] - 4])
    shoe(ctx, ft[0], ft[1], lifted, spring)
    return knee
  })
  saroual(ctx, knees[0], knees[1], running ? s * 6 : 0, pose === 'jump' ? -3 : pose === 'slam' ? -6 : 0)

  ctx.translate(0, -UP)
  const up = pose === 'jump' || pose === 'fall' || pose === 'slam'
  torsoAndHead(
    ctx,
    () => {
      for (const side of [-1, 1]) {
        if (up) arm(ctx, [side * 19, -113], [side * 35, -120], [side * 41, -140])
        else if (pose === 'fly') arm(ctx, [side * 20, -112], [side * 36, -102], [side * 45, -88])
        else {
          const sw = side < 0 ? -s : s
          arm(ctx, [side * 20, -112], [side * 34, -98], [side * (33 - Math.max(0, sw) * 4), -84 - sw * 13])
        }
      }
    },
    running ? Math.sin(phase * 2) * 1.2 : 0,
    jet ? () => jetpack(ctx, t) : null,
  )
  ctx.restore()
}

/** Sliding under a board: crouched, knees out, his head down. */
export function runnerCrouch(ctx: Ctx, t: number) {
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.translate(0, Math.sin(t * 30) * 0.8)
  for (const side of [-1, 1]) shoe(ctx, side * 25, -4, false, false)
  const shape = new Path2D('M-15,-40C-30,-44 -47,-32 -43,-17C-40,-7 -20,-4 0,-4C20,-4 40,-7 43,-17C47,-32 30,-44 15,-40Z')
  path(ctx, shape, PANTS, null)
  within(ctx, shape, () => {
    let pleats = ''
    for (let i = -7; i <= 7; i += 1) pleats += `M${i * 2},-42Q${i * 5.5},-30 ${i * 5},0`
    path(ctx, pleats, null, PLEAT, 1.3)
    path(ctx, 'M-36,-26Q0,2 36,-26M-30,-34Q0,-10 30,-34', null, PLEAT, 2)
  })
  path(ctx, shape, null)
  ctx.translate(0, 14)
  ctx.scale(0.62, 0.62)
  ctx.translate(0, 0)
  torsoAndHead(ctx, () => [-1, 1].forEach((side) => arm(ctx, [side * 20, -110], [side * 40, -100], [side * 50, -84])), 6, null)
  ctx.restore()
}
