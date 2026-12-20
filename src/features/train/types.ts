// Shapes shared by the revision train: its questions, the track and the run.

export type Tier = 1 | 2 | 3

export type TrainValue = {
  text: string
  ok: boolean
  // The third lane of a true/false gate: a barrier, no answer.
  empty?: boolean
}

// Already resolved to one language: the canvas and the HUD only read strings.
export type TrainQuestion = {
  id: string
  tier: Tier
  form: 'pick' | 'judge'
  lessonId: string
  lessonOrder: number
  lessonTitle: string
  // Context shown above the question (lesson title, or the stop it comes from).
  context: string
  question: string
  // One per lane, from the left of the screen to the right.
  values: TrainValue[]
  good: number
  explanation: string
  // Seconds the sign stays up before its gate.
  read: number
}

export type PowerType = 'magnet' | 'jetpack' | 'double' | 'spring'

export type Entity = {
  id: number | string
  kind: 'train' | 'ramp' | 'low' | 'bar' | 'coin' | 'power' | 'gate' | 'finish'
  lane: number
  z0: number
  z1: number
  z: number
  y: number
  look: number
  moving: number
  awake: boolean
  type: PowerType
  q: TrainQuestion | null
  // A barrier that belongs to a true/false gate: that gate's id.
  gate?: number | string
  passed?: boolean
  ok?: boolean
  taken?: boolean
  pull?: boolean
  pullX?: number
  done?: boolean
  nearDone?: boolean
}

export type CrashCause = 'train' | 'oncoming' | 'low' | 'bar' | 'caught'

export type RunEvent =
  | { type: 'steer' | 'edge'; dir: number }
  | { type: 'jump'; high: boolean }
  | { type: 'slam' | 'roll' | 'land' | 'bump' | 'guardLost' | 'crashed' | 'arrived' | 'over' }
  | { type: 'guard'; cause: string | null }
  | { type: 'trick'; kind: 'near' | 'jump' | 'roll'; combo: number }
  | { type: 'crash'; cause: CrashCause }
  | { type: 'coin'; n: number }
  | { type: 'power' | 'powerEnd'; power: PowerType }
  | { type: 'horn'; lane: number }
  | { type: 'gate'; ok: boolean; ignored: boolean; lane: number }

export type Answer = { q: TrainQuestion; lane: number | null; ok: boolean }

// `answers`: the last time round; `missed`: every question missed since the start, also before he began again
export type RunResult = { answers: Answer[]; missed: Answer[]; right: number; total: number; coins: number; points: number; distance: number; finished: boolean }
