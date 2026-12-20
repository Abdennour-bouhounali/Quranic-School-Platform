import { createRng } from './rng'
import {
  AHEAD, BARRIER, BODY, COMBO_WINDOW, GATES, GATE_COINS, GRACE, GUARD, LANES, LIVES, LANE_W, MULT_MAX, POWER, TRAIN, laneX, speedAt,
} from './constants'
import { WAKE, add, clearObstacles, createTrack, cullTrack, extendTrack, type Track } from './track'
import type { Answer, CrashCause, Entity, PowerType, RunEvent, RunResult, TrainQuestion } from './types'

// The run (pure: no DOM, no clock; the board calls step(game, dt) every frame).
// Ported from the "Les rails de Zéro" runner of smarter-academy-fr.

const SUB = 1 / 120
const CAM_BACK = 7
/** How far ahead a gate's sign is shown: the time to read it, at the speed there. */
const signAhead = (gate: Entity) => Math.max(GATES.clearMin - 10, speedAt(gate.z) * (gate.q?.read ?? 6))

export type Run = ReturnType<typeof createRun>

/** `questions` are asked in the order given; `autopilot` runs alone, without falls (the background of the menu). */
export function createRun(seed: number, questions: TrainQuestion[], { autopilot = false, bot = false } = {}) {
  const game = {
    autopilot,
    // the autopilot drives but can fall (tests)
    bot,
    t: 0,
    z: 0,
    v: speedAt(0),
    lane: 1,
    fromLane: 1,
    x: 0,
    y: 0,
    vy: 0,
    air: false,
    airT: 0,
    rolling: 0,
    rollQueued: false,
    jumpBuffer: 0,
    phase: 0,
    // run → down → crashed → run …   or   run → arriving → over
    status: 'run' as 'run' | 'down' | 'crashed' | 'arriving' | 'over',
    cause: 'train' as CrashCause,
    downT: 0,
    // hearts lost since the start, by a fall or a missed question; nothing gives one back
    lost: 0,
    stumbleT: 0,
    // `alert`: a bump, it fades; `held`: missed gates, only a right answer takes them back
    guard: { gap: GUARD.start, x: 0, y: 0, near: true, alert: false, alertT: 0, held: 0, fleeT: 0, cause: null as string | null },
    landingCleared: false,
    grace: 0,
    coins: 0,
    coinT: -9,
    coinChain: 0,
    points: 0,
    multStep: 0,
    combo: 0,
    comboT: -99,
    power: { magnet: 0, jetpack: 0, double: 0, spring: 0 } as Record<PowerType, number>,
    queue: [...questions],
    total: questions.length,
    answers: [] as Answer[],
    finishZ: null as number | null,
    track: createTrack(createRng(seed)),
    aiCool: 0,
  }
  extend(game)
  return game
}

function extend(game: { track: Track; z: number; queue: TrainQuestion[] }) {
  extendTrack(game.track, game.z + AHEAD, () => game.queue.shift() ?? null)
}

export const multiplier = (game: Run) => (1 + game.multStep) * (game.power.double > 0 ? 2 : 1)
export const isFlying = (game: Run) => game.power.jetpack > 0
const flightHeight = (game: Run) => POWER.flight * Math.min(1, game.power.jetpack / POWER.descent)
/** The lane the runner is over (the nearest to his x). */
export const laneOf = (x: number) => Math.max(0, Math.min(LANES - 1, Math.round(x / LANE_W) + 1))

/** The next gate ahead, once its sign is up. */
export function nextGate(game: Run): Entity | null {
  if (isFlying(game)) return null
  let best: Entity | null = null
  for (const e of game.track.list) if (e.kind === 'gate' && !e.passed && e.z >= game.z - 0.5 && (!best || e.z < best.z)) best = e
  return best && best.z - game.z <= signAhead(best) ? best : null
}

/** Questions waiting on the track go back to the queue, in order (a flight passes over them). */
function requeueGates(game: Run) {
  const waiting = game.track.list.filter((e) => e.kind === 'gate' && !e.passed && e.q).sort((a, b) => a.z - b.z)
  if (!waiting.length) return
  const ids = new Set(waiting.map((e) => e.id))
  game.queue.unshift(...waiting.map((e) => e.q as TrainQuestion))
  game.track.list = game.track.list.filter((e) => !ids.has(e.id) && !(e.gate !== undefined && ids.has(e.gate)))
  game.track.nextGate = game.track.zGen
}

// ── the player's gestures ────────────────────────────────────────────────────

/** One lane left (−1) or right (+1). Bumping a train's side sends him back (sim step). */
export function steer(game: Run, dir: number): RunEvent[] {
  if (game.status !== 'run') return []
  const to = Math.max(0, Math.min(LANES - 1, game.lane + dir))
  if (to === game.lane) return [{ type: 'edge', dir }]
  game.fromLane = game.lane
  game.lane = to
  const events: RunEvent[] = [{ type: 'steer', dir }]
  // a near miss: the lane he leaves had something right in front of him
  if (!isFlying(game)) {
    const reach = game.v * 0.42
    for (const e of game.track.list) {
      if (e.lane !== game.fromLane || !['train', 'low', 'bar'].includes(e.kind) || e.gate) continue
      const dz = e.z0 - game.z
      if (dz <= 0.4 || dz > reach) continue
      if (e.kind === 'train' && game.y >= TRAIN.top - 0.4) continue
      events.push(trick(game, 'near'))
      break
    }
  }
  return events
}

export function jump(game: Run): RunEvent[] {
  if (game.status !== 'run' || isFlying(game)) return []
  if (game.air && game.airT > 0.1) {
    game.jumpBuffer = 0.14
    return []
  }
  const high = game.power.spring > 0
  game.vy = high ? BODY.springJump : BODY.jump
  game.air = true
  game.airT = 0.11
  game.rolling = 0
  game.rollQueued = false
  return [{ type: 'jump', high }]
}

export function roll(game: Run): RunEvent[] {
  if (game.status !== 'run' || isFlying(game)) return []
  if (game.air) {
    game.vy = Math.min(game.vy, BODY.slam)
    game.rollQueued = true
    game.jumpBuffer = 0
    return [{ type: 'slam' }]
  }
  game.rolling = BODY.roll
  return [{ type: 'roll' }]
}

/** No hearts left: the game is over, it can only begin again. */
export const outOfLives = (game: Run) => game.lost >= LIVES

/** Go on after a fall, while there are hearts: the lanes ahead are cleared, a moment without hits. */
export function revive(game: Run) {
  if (game.status !== 'crashed' || outOfLives(game)) return false
  clearObstacles(game.track, game.z - 6, game.z + 60)
  game.status = 'run'
  game.downT = 0
  game.y = 0
  game.vy = 0
  game.air = false
  game.rolling = 0
  game.x = laneX(game.lane)
  game.fromLane = game.lane
  game.grace = GRACE
  game.combo = 0
  // the guard is back on his heels, a little behind: he falls back again if the run is clean
  game.guard.gap = Math.max(game.guard.gap, GUARD.revive)
  game.guard.alert = false
  game.guard.held = 0
  return true
}

// ── the world ────────────────────────────────────────────────────────────────

function trick(game: Run, kind: 'near' | 'jump' | 'roll'): RunEvent {
  game.combo = game.t - game.comboT <= COMBO_WINDOW ? game.combo + 1 : 1
  game.comboT = game.t
  game.points += 20 * game.combo * multiplier(game)
  return { type: 'trick', kind, combo: game.combo }
}

/** The ground under the runner: lanes (0), a ramp, a roof he is above. */
export function groundAt(game: Run) {
  let g = 0
  const lane = laneOf(game.x)
  if (Math.abs(game.x - laneX(lane)) > TRAIN.half + 0.1) return 0
  for (const e of game.track.list) {
    if (e.lane !== lane) continue
    if (e.kind === 'ramp' && game.z >= e.z0 && game.z <= e.z1) {
      const h = (TRAIN.top * (game.z - e.z0)) / (e.z1 - e.z0)
      if (h <= game.y + 0.75) g = Math.max(g, h)
    } else if (e.kind === 'train' && game.z >= e.z0 - 0.2 && game.z <= e.z1 + 0.25) {
      if (TRAIN.top <= game.y + 0.75) g = Math.max(g, TRAIN.top)
    }
  }
  return g
}

function crash(game: Run, cause: CrashCause, events: RunEvent[]) {
  if (game.autopilot) return
  game.status = 'down'
  game.lost += 1
  game.downT = 0
  game.cause = cause
  game.rolling = 0
  events.push({ type: 'crash', cause })
}

function stumble(game: Run, events: RunEvent[]) {
  if (game.autopilot) return
  // back to the lane he came from
  game.lane = game.fromLane
  game.stumbleT = 0.6
  if (guardStep(game, 1, 'stumble', events)) return
  game.combo = 0
  game.guard.gap = Math.min(game.guard.gap, GUARD.catch)
  events.push({ type: 'bump' })
}

/** How many steps the guard has made toward him (constants.js › GUARD). */
export const guardSteps = (game: Run) => game.guard.held + (game.guard.alert ? 1 : 0)

/**
 * THE ONE COUNTER: a stumble, a gate missed or ignored bring the guard one step closer (+1); a right gate sends him back
 * one (−1, never below none: a right answer banks nothing for later). Returns true when the runner is caught.
 *   cause: 'stumble' | 'wrong' | 'ignored' | 'right'
 */
function guardStep(game: Run, dir: number, cause: 'stumble' | 'wrong' | 'ignored' | 'right', events: RunEvent[]) {
  const g = game.guard
  if (game.autopilot) return false
  g.cause = cause
  if (dir < 0) {
    if (guardSteps(game) === 0) return false
    // a gate's step first: a stumble's fades by itself
    if (g.held > 0) g.held -= 1
    else g.alert = false
    g.fleeT = GUARD.fleeFor
    return false
  }
  // the last step, or a second stumble while he is still on his heels
  const again = cause === 'stumble' && g.alert
  // (a missed gate never catches him: it has already cost a heart)
  if (cause === 'stumble' && (again || guardSteps(game) + 1 >= GUARD.caught) && game.grace <= 0) {
    crash(game, 'caught', events)
    return true
  }
  g.fleeT = 0
  if (cause === 'stumble') {
    g.alert = true
    g.alertT = 0
  } else g.held = Math.min(GUARD.caught - 1, g.held + 1)
  return false
}

/** the guard follows: closer after a step, farther while the runner runs clean; he comes for the runner when he falls. */
function moveGuard(game: Run, dt: number, events: RunEvent[]) {
  const g = game.guard
  if (game.status === 'down') g.gap = Math.max(1.5, g.gap - 9 * dt)
  else if (game.status === 'run') {
    // up in the sky the runner leaves him far behind; on the lanes he loses ground slowly (not while the runner stumbles)
    const flying = isFlying(game)
    const back = flying ? 3 : game.stumbleT > 0 ? -2 : g.fleeT > 0 ? GUARD.flee : GUARD.back
    if (g.fleeT > 0) g.fleeT -= dt
    // a gate's step does not fade: he comes up to his heels and stays there
    const most = g.held > 0 && !flying ? GUARD.held[g.held - 1] : GUARD.gone + 2
    g.gap = g.gap > most ? Math.max(most, g.gap - GUARD.rush * dt) : Math.max(GUARD.catch, Math.min(most, g.gap + back * dt))
    // a stumble is forgotten after the time he takes to fall out of sight
    if (g.alert && game.stumbleT <= 0) {
      g.alertT += dt
      if (g.alertT > (GUARD.close - GUARD.catch) / GUARD.back) g.alert = false
    }
  }
  g.x += (game.x - g.x) * (1 - Math.exp(-dt * 3.5))
  g.y += ((isFlying(game) ? 0 : game.y) - g.y) * (1 - Math.exp(-dt * 5))
  const near = g.gap < GUARD.close
  if (near !== g.near) {
    g.near = near
    // out of sight, he forgets the stumble
    if (!near) g.alert = false
    events.push(near ? { type: 'guard', cause: g.cause } : { type: 'guardLost' })
  }
}

function judgeGate(game: Run, gate: Entity, events: RunEvent[]) {
  if (!gate.q) return
  const lane = laneOf(game.x)
  const value = gate.q.values[lane]
  // over the gate, or through the closed lane: nothing was chosen
  const ignored = game.y > TRAIN.top + 1.2 || Boolean(value.empty)
  const ok = !ignored && value.ok
  gate.passed = true
  gate.ok = ok
  if (!ignored) gate.lane = lane
  if (ok) {
    game.multStep = Math.min(MULT_MAX - 1, game.multStep + 1)
    game.coins += GATE_COINS
    game.points += 100 * multiplier(game)
  } else {
    game.multStep = Math.max(0, game.multStep - 1)
    game.lost += 1
  }
  game.answers.push({ q: gate.q, lane: ignored ? null : lane, ok })
  events.push({ type: 'gate', ok, ignored, lane })
  if (game.t >= GATES.warmup) guardStep(game, ok ? -1 : 1, ok ? 'right' : ignored ? 'ignored' : 'wrong', events)
}

/** Every question answered: the lanes clear and the station comes into view. */
function openStation(game: Run) {
  if (game.autopilot || game.finishZ !== null || game.answers.length < game.total) return
  game.finishZ = game.z + Math.max(80, game.v * 6)
  game.track.closed = true
  game.track.list = game.track.list.filter((e) => e.kind === 'gate' || e.kind === 'coin' ? e.z < (game.finishZ as number) : e.z1 < game.z + 2)
  add(game.track, { kind: 'finish', lane: -1, z0: game.finishZ, z1: game.finishZ, z: game.finishZ })
}

function pick(game: Run, e: Entity, events: RunEvent[]) {
  e.taken = true
  if (e.kind === 'coin') {
    game.coins += 1
    game.points += 5 * multiplier(game)
    game.coinChain = game.t - game.coinT < 0.5 ? game.coinChain + 1 : 0
    game.coinT = game.t
    events.push({ type: 'coin', n: game.coinChain })
  } else {
    game.power[e.type] = POWER[e.type]
    if (e.type === 'jetpack') {
      game.rolling = 0
      game.landingCleared = false
      // a SKY SECTION: a road of coins in the air that changes lane (he steers up there), until the glide down
      const flightLen = (POWER.jetpack - POWER.descent) * game.v
      const rng = game.track.rng
      let lane = game.lane
      let run = 0
      for (let zz = game.z + 14; zz < game.z + flightLen - 6; zz += 2.4) {
        run += 1
        if (run > 7 && rng.chance(0.16)) {
          lane = lane === 1 ? (rng.chance(0.5) ? 0 : 2) : 1
          run = 0
        }
        const wave = Math.sin(zz * 0.21) * 0.5
        add(game.track, { kind: 'coin', lane, z0: zz, z1: zz, z: zz, y: POWER.flight + 0.9 + wave })
      }
      requeueGates(game)
    }
    events.push({ type: 'power', power: e.type })
  }
}

/** The autopilot (the lobby's world, and the walks): reads the lanes ahead and acts like a careful student. */
function autopilot(game: Run) {
  if (game.aiCool > 0 || game.status !== 'run') return
  const look = Math.max(26, game.v * 1.7)
  const threats: { e: Entity; dz: number }[][] = [[], [], []]
  for (const e of game.track.list) {
    if (e.lane < 0 || e.taken) continue
    const dz = e.z0 - game.z
    if (e.z1 < game.z - 0.5 || dz > look) continue
    if (['train', 'low', 'bar', 'ramp'].includes(e.kind)) threats[e.lane].push({ e, dz })
  }
  threats.forEach((l) => l.sort((a, b) => a.dz - b.dz))
  const blocked = (lane: number): number | false => {
    for (const { e, dz } of threats[lane]) {
      if (e.kind === 'ramp') return false
      if (e.kind === 'train' && game.y < TRAIN.top - 0.4) return Math.max(0.01, dz)
      if (e.kind === 'train' && e.moving) return dz
    }
    return false
  }
  const here = game.lane
  // 1. what is right in front of him on his lane: jump it or roll under it
  for (const { e, dz } of threats[here]) {
    if (dz <= 0) continue
    if (e.kind === 'low' && !game.air && dz < game.v * 0.3 + 0.8) {
      jump(game)
      game.aiCool = 0.2
      return
    }
    if (e.kind === 'bar' && !game.air && game.rolling <= 0.05 && dz < game.v * 0.28 + 0.6) {
      roll(game)
      game.aiCool = 0.2
      return
    }
    if (e.kind === 'low' || e.kind === 'bar') break
  }
  // a lane is safe to step onto when nothing stands in its first metres
  const clearNow = (lane: number) => threats[lane].every(({ e, dz }) => e.kind === 'ramp' || dz > game.v * 0.55 + 2 || (e.kind === 'train' && game.y >= TRAIN.top - 0.4 && !e.moving))
  const gate = nextGate(game)
  if (gate && gate.q && gate.z - game.z < 60 && !isFlying(game)) {
    const want = gate.q.good
    const to = here + Math.sign(want - here)
    // a train on that lane AFTER the gate does not matter yet: he leaves the lane once through the gate
    const b = blocked(to)
    if (want !== here && (b === false || b > gate.z - game.z + 3) && clearNow(to)) {
      steer(game, to - here)
      game.aiCool = 0.25
      return
    }
  }
  // on the gate's right lane with the block beyond the gate: through the gate first
  const ahead = blocked(here)
  const holdForGate = gate?.q && gate.q.good === here && ahead !== false && ahead > gate.z - game.z + 3
  if (blocked(here) !== false && !isFlying(game) && !holdForGate) {
    // the best lane (free, or blocked the furthest), reached one step at a time through a lane clear right now
    const score = (l: number) => {
      const b = blocked(l)
      return b === false ? 1e3 : b
    }
    const best = [0, 1, 2].filter((l) => l !== here).sort((a, b) => score(b) - score(a) || Math.abs(a - here) - Math.abs(b - here))[0]
    const to = here + Math.sign(best - here)
    if (score(best) > score(here) && clearNow(to)) {
      steer(game, to - here)
      game.aiCool = 0.18
    }
  }
}

function sub(game: Run, dt: number, events: RunEvent[]) {
  game.t += dt
  if (game.status === 'arriving') {
    // past the station: he slows down and stops
    game.downT += dt
    game.v = Math.max(0, game.v - 11 * dt)
    game.z += game.v * dt
    game.phase += (game.v * dt) / 1.7
    game.y = Math.max(0, game.y - 9 * dt)
    game.guard.gap += 6 * dt
    if (game.downT >= 1.6) {
      game.status = 'over'
      events.push({ type: 'over' })
    }
    return
  }
  if (game.status === 'down') {
    moveGuard(game, dt, events)
    game.downT += dt
    game.v = Math.max(0, game.v - 40 * dt)
    game.z += game.v * dt * 0.4
    if (game.air || game.y > 0) {
      game.vy -= BODY.gravity * dt
      game.y = Math.max(groundAt(game), game.y + game.vy * dt)
    }
    if (game.downT >= 1.05) {
      game.status = 'crashed'
      events.push({ type: 'crashed' })
    }
    return
  }
  if (game.status !== 'run') return

  if (game.autopilot || game.bot) {
    game.aiCool -= dt
    autopilot(game)
  }

  const zPrev = game.z
  const xPrev = game.x
  const slow = game.stumbleT > 0 ? 0.78 : 1
  game.v = speedAt(game.z) * slow
  game.z += game.v * dt
  // the run cycle of the drawing
  game.phase += (game.v * dt) / 1.7
  moveGuard(game, dt, events)
  if (game.stumbleT > 0) game.stumbleT -= dt
  if (game.grace > 0) game.grace -= dt

  // across: a quick, smooth slide to the lane
  const tx = laneX(game.lane)
  game.x += (tx - game.x) * (1 - Math.exp(-dt / (BODY.shift / 3.2)))
  if (Math.abs(tx - game.x) < 0.02) game.x = tx

  // up and down
  if (isFlying(game)) {
    // the glide down: the lanes under the landing are cleared once, so he lands on an empty stretch
    if (game.power.jetpack <= POWER.descent + 0.4 && !game.landingCleared) {
      game.landingCleared = true
      clearObstacles(game.track, game.z - 2, game.z + game.v * (POWER.descent + 1.6) + 6)
    }
    game.y += (flightHeight(game) - game.y) * (1 - Math.exp(-dt * 3.2))
    game.vy = 0
    game.air = true
  } else {
    game.vy -= BODY.gravity * dt
    game.y += game.vy * dt
    const g = groundAt(game)
    if (game.y <= g) {
      const fell = game.air && game.vy < -6
      game.y = g
      game.vy = 0
      if (game.air) {
        game.air = false
        if (fell) events.push({ type: 'land' })
        if (game.rollQueued) {
          game.rolling = BODY.roll
          game.rollQueued = false
          events.push({ type: 'roll' })
        }
        if (game.jumpBuffer > 0) {
          game.jumpBuffer = 0
          events.push(...jump(game))
        }
      }
    } else if (game.y > g + 0.05) {
      if (!game.air) game.airT = 0
      game.air = true
    }
  }
  if (game.air) game.airT += dt
  if (game.jumpBuffer > 0) game.jumpBuffer -= dt
  if (game.rolling > 0) game.rolling = Math.max(0, game.rolling - dt)

  // powers run out
  for (const k of ['magnet', 'jetpack', 'double', 'spring'] as const) {
    if (game.power[k] > 0) {
      game.power[k] = Math.max(0, game.power[k] - dt)
      if (game.power[k] === 0) {
        events.push({ type: 'powerEnd', power: k })
        if (k === 'jetpack') game.grace = Math.max(game.grace, 1.4)
      }
    }
  }

  game.points += game.v * dt * multiplier(game)
  openStation(game)
  if (game.finishZ !== null && game.z >= game.finishZ) {
    game.status = 'arriving'
    game.downT = 0
    events.push({ type: 'arrived' })
    return
  }

  // what is around him
  const head = game.y + (game.rolling > 0 ? BODY.low : BODY.tall)
  const flying = isFlying(game)
  const magnet = game.power.magnet > 0
  for (const e of game.track.list) {
    if (e.taken) continue
    if (e.kind === 'train' && e.moving) {
      if (!e.awake && e.z0 - game.z < WAKE) {
        e.awake = true
        events.push({ type: 'horn', lane: e.lane })
      }
      if (e.awake) {
        e.z0 -= e.moving * dt
        e.z1 -= e.moving * dt
      }
    }
    if (e.z0 - game.z > 30 || e.z1 < game.z - 2) continue

    if (e.kind === 'coin' || e.kind === 'power') {
      const dx = Math.abs(laneX(e.lane) - game.x)
      const dy = Math.abs(e.y - (game.y + 0.9))
      const dz = e.z - game.z
      if (magnet && e.kind === 'coin' && dz < 16 && dz > -1 && !e.pull) e.pull = true
      if (e.pull) {
        // flies to him
        e.z += (game.z + 0.6 - e.z) * Math.min(1, dt * 9) + game.v * dt
        e.z0 = e.z
        e.z1 = e.z
        e.pullX = (e.pullX ?? laneX(e.lane)) + (game.x - (e.pullX ?? laneX(e.lane))) * Math.min(1, dt * 9)
        e.y += (game.y + 0.9 - e.y) * Math.min(1, dt * 9)
        if (Math.abs(e.z - game.z) < 1.2 && Math.abs(e.pullX - game.x) < 0.6) pick(game, e, events)
      } else if (Math.abs(dz) < 0.9 && dx < 0.95 && dy < 1.25) pick(game, e, events)
      continue
    }
    if (e.kind === 'gate') {
      if (!e.passed && zPrev < e.z && game.z >= e.z) judgeGate(game, e, events)
      // the step that catches him: nothing else happens in this instant
      if (game.status !== 'run') return
      continue
    }
    if (flying || e.kind === 'ramp') continue

    const laneXe = laneX(e.lane)
    const halfW = e.kind === 'train' ? TRAIN.half : 0.95
    const overX = Math.abs(game.x - laneXe) < halfW + BODY.half - 0.08
    const overXPrev = Math.abs(xPrev - laneXe) < halfW + BODY.half - 0.08
    const zFrontPrev = e.kind === 'train' && e.awake ? e.z0 + e.moving * dt : e.z0
    const wasBefore = zPrev + 0.3 <= zFrontPrev
    const overZ = game.z + 0.3 > e.z0 && game.z - 0.3 < e.z1

    if (e.kind === 'train') {
      if (overZ && overX && game.y < TRAIN.top - 0.45 && game.grace <= 0) {
        if (wasBefore) {
          // into its front
          crash(game, e.moving ? 'oncoming' : 'train', events)
          return
        }
        if (!overXPrev) {
          // stepped into its side: back to his lane, a stumble
          stumble(game, events)
          if (game.status !== 'run') return
        }
      }
      // passed beside it: a near miss when he is right next to it
      if (!e.nearDone && e.lane !== laneOf(game.x) && zPrev < e.z0 + 0.3 && game.z >= e.z0 && Math.abs(game.x - laneXe) < TRAIN.half + BODY.half + 0.5 && e.moving) {
        e.nearDone = true
        events.push(trick(game, 'near'))
      }
      continue
    }
    // barriers: only from the front
    if (!overX) continue
    if (e.kind === 'low') {
      if (overZ && game.y < BARRIER.low - 0.05 && wasBefore && game.grace <= 0) {
        crash(game, 'low', events)
        return
      }
      if (!e.done && game.z > e.z1 && zPrev <= e.z1) {
        e.done = true
        if (game.air && !e.gate) events.push(trick(game, 'jump'))
      }
    } else if (e.kind === 'bar') {
      if (overZ && head > BARRIER.bar + 0.02 && game.y < BARRIER.barTop && wasBefore && game.grace <= 0) {
        crash(game, 'bar', events)
        return
      }
      if (!e.done && game.z > e.z1 && zPrev <= e.z1) {
        e.done = true
        if (game.rolling > 0 && !e.gate) events.push(trick(game, 'roll'))
      }
    }
  }
}

/** Advance the run by `dt` seconds; returns what happened (for the sound, the screen). */
export function step(game: Run, dt: number): RunEvent[] {
  const events: RunEvent[] = []
  let left = Math.min(0.1, Math.max(0, dt))
  while (left > 1e-6) {
    const h = Math.min(SUB, left)
    sub(game, h, events)
    left -= h
  }
  game.track.list = game.track.list.filter((e) => !e.taken)
  cullTrack(game.track, game.z - CAM_BACK - 2)
  extend(game)
  return events
}

export function resultOf(game: Run): RunResult {
  return {
    answers: game.answers,
    missed: game.answers.filter((a) => !a.ok),
    right: game.answers.filter((a) => a.ok).length,
    total: game.total,
    coins: game.coins,
    points: Math.floor(game.points),
    distance: Math.floor(game.z),
    finished: game.answers.length >= game.total,
  }
}

export const CAMERA_BACK = CAM_BACK
