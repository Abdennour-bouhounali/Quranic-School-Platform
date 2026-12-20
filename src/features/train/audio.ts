import { readStorage, writeStorage } from '@/lib/utils'
import type { RunEvent } from './types'

// Short recorded effects only (public/sounds/train, see SOURCES.md there). No music.
const GAIN = { press: 0.5, right: 0.45, wrong: 0.4, level: 0.5, reward: 0.4, medal: 0.45, bump: 0.35, whoosh: 0.2, jump: 0.25, stomp: 0.3, bell: 0.2, pick: 0.3 }
type Sound = keyof typeof GAIN
const MUTE_KEY = 'qs.train.muted'
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24] // a run of coins climbs

export function createAudio() {
  let ctx: AudioContext | null = null
  let muted = readStorage(MUTE_KEY, false)
  const buffers = new Map<Sound, AudioBuffer>()

  const play = (name: Sound, rate = 1) => {
    const buffer = buffers.get(name)
    if (!ctx || muted || !buffer) return
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = buffer
    source.playbackRate.value = rate
    gain.gain.value = GAIN[name]
    source.connect(gain).connect(ctx.destination)
    source.start()
  }

  return {
    get muted() {
      return muted
    },
    setMuted(value: boolean) {
      muted = value
      writeStorage(MUTE_KEY, value)
    },
    /** Browsers only allow sound after a gesture: called from one. */
    unlock() {
      if (ctx) {
        if (ctx.state === 'suspended') void ctx.resume()
        return
      }
      if (typeof AudioContext === 'undefined') return
      const audio = new AudioContext()
      ctx = audio
      for (const name of Object.keys(GAIN) as Sound[]) {
        fetch(`/sounds/train/${name}.mp3`)
          .then((r) => r.arrayBuffer())
          .then((data) => audio.decodeAudioData(data))
          .then((buffer) => buffers.set(name, buffer))
          .catch(() => {
            /* a missing effect stays silent: the game does not depend on sound */
          })
      }
    },
    play(e: RunEvent) {
      switch (e.type) {
        case 'steer': return play('whoosh', 1.7)
        case 'edge': return play('press')
        case 'jump': return play('jump')
        case 'slam':
        case 'roll': return play('whoosh', 0.75)
        case 'land': return play('stomp', 0.8)
        case 'coin': return play('pick', 2 ** (SCALE[e.n % SCALE.length] / 12))
        case 'trick': return play('whoosh', 1.9)
        case 'bump':
        case 'crash': return play('bump')
        case 'power': return play('reward')
        case 'guard': return play('bell', 1.6)
        case 'horn': return play('bell', 0.6)
        case 'gate': return play(e.ok ? 'right' : 'wrong')
        case 'arrived': return play('medal')
        case 'over': return play('level')
      }
    },
    dispose() {
      void ctx?.close()
      ctx = null
    },
  }
}
export type TrainAudio = ReturnType<typeof createAudio>
