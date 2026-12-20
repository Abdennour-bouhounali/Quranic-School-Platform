import { readStorage, writeStorage } from '@/lib/utils'
import type { RunResult } from './types'

// Records kept on this device only, per grade and per player: several students may share a computer.
export type TrainRecord = { points: number; seen: string[] }

export const MAX_NAME = 24
const PLAYER_KEY = 'qs.train.player'
const key = (gradeId: string, player: string) => `qs.train.${gradeId}.${player.toLowerCase()}`
const EMPTY: TrainRecord = { points: 0, seen: [] }

export const cleanName = (name: string) => name.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME)
/** The last name entered on this device. */
export const readPlayer = () => readStorage(PLAYER_KEY, '')
export const keepPlayer = (name: string) => writeStorage(PLAYER_KEY, name)

export const readTrainRecord = (gradeId: string, player: string): TrainRecord => ({
  ...EMPTY,
  ...readStorage<Partial<TrainRecord>>(key(gradeId, player), {}),
})

/** Keeps the score if it is the player's highest, and returns the highest. */
export function keepScore(gradeId: string, player: string, points: number): number {
  const cur = readTrainRecord(gradeId, player)
  const best = Math.max(cur.points, Math.floor(points))
  if (best > cur.points) writeStorage(key(gradeId, player), { ...cur, points: best })
  return best
}

/** Keeps a finished run. `seen` moves a question to the end when it comes back. */
export function keepRun(gradeId: string, player: string, result: RunResult): number {
  const best = keepScore(gradeId, player, result.points)
  const asked = result.answers.map((a) => a.q.id)
  const { seen } = readTrainRecord(gradeId, player)
  writeStorage(key(gradeId, player), { points: best, seen: [...seen.filter((id) => !asked.includes(id)), ...asked] })
  return best
}
