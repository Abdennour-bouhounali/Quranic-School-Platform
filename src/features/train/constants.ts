// Units: metres and seconds. The track runs along +z; the lanes are x = -LANE_W, 0, +LANE_W; y is up.
export const LANES = 3
export const LANE_W = 2.2
export const laneX = (lane: number) => (lane - 1) * LANE_W

// Calmer than the original runner: the learner reads a sentence, not a number.
export const SPEED = { start: 9.5, max: 16.5, ramp: 2200 }
export const speedAt = (d: number) => SPEED.start + (SPEED.max - SPEED.start) * (1 - Math.exp(-Math.max(0, d) / SPEED.ramp))

export const BODY = {
  half: 0.34,
  tall: 1.55,
  low: 0.72,
  shift: 0.17, // seconds to slide from one lane to the next
  gravity: 34,
  jump: 11.5,
  springJump: 15, // high enough to land on a train's roof
  slam: -22,
  roll: 0.62,
}

export const TRAIN = { half: 0.98, top: 3.05, car: 11.5, joint: 0.7 }
export const RAMP = { length: 7.5 }
export const BARRIER = { low: 1.0, bar: 1.02, barTop: 2.5, depth: 0.35 }
export const GATE = { cardBottom: 2.35, top: 3.35, signTop: 4.35 }

// Power-ups, in seconds. The jetpack flies at `flight` metres and glides down during `descent`.
export const POWER = { magnet: 10, jetpack: 8, double: 14, spring: 12, flight: 7.2, descent: 1.6 }

// The guard follows behind. A bump or a missed gate brings him one step closer, a right answer sends
// him back one; after `caught` steps he catches up (and the learner simply starts again from there).
export const GUARD = { start: 2.6, catch: 2.2, held: [3.5, 2.6], close: 6, back: 0.55, gone: 9, revive: 5.5, rush: 7, flee: 3.5, fleeFor: 1.2, caught: 3 }

export const LIVES = 3 // hearts for a game; without any, the game begins again from zero
export const GRACE = 2.2 // seconds without a hit after starting again
export const COMBO_WINDOW = 3.2
export const MULT_MAX = 8
export const GATE_COINS = 10

export const GATES = {
  first: 90, // metres before the first question's clear stretch
  warmup: 45, // seconds during which a missed gate does not move the guard
  play: 5, // seconds of pure running between two questions
  clearMin: 60,
  after: 4.5, // seconds of clear road after a gate: the answer's panel hides it for 2 s, then the eyes need a moment
}

export const AHEAD = 190 // how far the track is built
export const DRAW_FAR = 165
