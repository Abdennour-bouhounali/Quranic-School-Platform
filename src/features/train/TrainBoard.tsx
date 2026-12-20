import { useEffect, useLayoutEffect, useReducer, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BellRing, BookOpenText, Check, Flag, Lightbulb, Pause, Play, User, Volume2, VolumeX } from 'lucide-react'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'
import type { TrainAudio } from './audio'
import { POWER } from './constants'
import { formatScore } from './format'
import { LANE_COLORS, createRenderer } from './render'
import { lessonHash, lessonsToReview, shortExplanation, studyTime } from './review'
import { ScoreCardButton } from './ScoreCardButton'
import { createRun, jump, multiplier, nextGate, resultOf, revive, roll, steer, step, type Run } from './sim'
import { keepScore } from './store'
import type { Answer, PowerType, RunEvent, RunResult, TrainQuestion } from './types'

const POWERS: PowerType[] = ['magnet', 'jetpack', 'double', 'spring']
const MOVES = { left: (g: Run) => steer(g, -1), right: (g: Run) => steer(g, 1), up: jump, down: roll }
type Move = keyof typeof MOVES
const KEYS: Record<string, Move> = {
  ArrowLeft: 'left', q: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowUp: 'up', z: 'up', w: 'up', ' ': 'up', ArrowDown: 'down', s: 'down',
}
const SWIPE = 36 // px
const STUDY_MIN = 1200 // ms before the study panel can be closed: a key meant for the run must not skip it
const TIER_KEY = { 1: 'train.tier1', 2: 'train.tier2', 3: 'train.tier3' } as const

type Renderer = ReturnType<typeof createRenderer>
type CanvasProps = { game: Run; station: string; onFrame: (now: number, dt: number, renderer: Renderer) => void }

/** The world: the canvas and its loop. `onFrame` steps the game; the drawing never stops. */
function TrainCanvas({ game, station, onFrame }: CanvasProps) {
  const { dir } = useI18n()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef(onFrame)
  frameRef.current = onFrame

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const wrap = canvas?.parentElement
    if (!canvas || !wrap) return
    const renderer = createRenderer(canvas, { dir, station })
    const fit = () => {
      if (wrap.clientWidth > 0 && wrap.clientHeight > 0) renderer.resize(wrap.clientWidth, wrap.clientHeight, Math.min(1.5, window.devicePixelRatio || 1))
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(wrap)
    let raf = 0
    let last = performance.now()
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000))
      last = now
      frameRef.current(now, dt, renderer)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [game, dir, station])

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />
}

/** Behind the menu: the train world runs by itself. */
export function TrainAttract() {
  const { t } = useI18n()
  const reduced = useReducedMotion() ?? false
  const [game] = useState(() => createRun(7, [], { autopilot: true }))
  return (
    <div className="absolute inset-0" aria-hidden>
      <TrainCanvas
        game={game}
        station={t('train.station')}
        onFrame={(now, dt, renderer) => {
          if (!reduced) renderer.react(step(game, dt), game)
          renderer.draw(game, { t: reduced ? 0 : now / 1000, dt: reduced ? 0 : dt, reduced })
        }}
      />
    </div>
  )
}

type BoardProps = {
  questions: TrainQuestion[]
  player: string
  gradeId: string
  gradeTitle: string
  audio: TrainAudio
  onOver: (result: RunResult) => void
}

export function TrainBoard({ questions, player, gradeId, gradeTitle, audio, onOver }: BoardProps) {
  const { t } = useI18n()
  const reduced = useReducedMotion() ?? false
  const [game] = useState(() => createRun(Math.floor(Math.random() * 1e9), questions))
  const [, render] = useReducer((x: number) => x + 1, 0)
  const [paused, setPaused] = useState(false)
  const [muted, setMuted] = useState(audio.muted)
  const [best, setBest] = useState(0)
  const [verdict, setVerdict] = useState<Answer | null>(null)
  const [call, setCall] = useState<{ id: number; text: string } | null>(null)
  const pointsRef = useRef<HTMLElement>(null)
  const coinsRef = useRef<HTMLElement>(null)
  const powerRefs = useRef<Partial<Record<PowerType, HTMLElement | null>>>({})
  const shown = useRef('')
  const rendererRef = useRef<Renderer | null>(null)
  const pausedRef = useRef(paused)
  pausedRef.current = paused
  // a missed question stops the run until its answer has been read
  const studying = Boolean(verdict && !verdict.ok)
  const studyRef = useRef(false)

  const say = (text: string) => setCall({ id: performance.now(), text })

  const react = (events: RunEvent[]) => {
    rendererRef.current?.react(events, game)
    for (const e of events) {
      audio.play(e)
      switch (e.type) {
        case 'guard':
          if (e.cause === 'stumble' || e.cause === 'wrong') say(t('train.guardNear'))
          break
        case 'guardLost':
          say(t('train.guardLost'))
          break
        case 'trick':
          say(t(e.kind === 'near' ? 'train.near' : e.kind === 'jump' ? 'train.niceJump' : 'train.niceRoll'))
          break
        case 'power':
          say(t(`train.${e.power}`))
          break
        case 'gate':
          studyRef.current = !e.ok
          setVerdict(game.answers[game.answers.length - 1])
          break
        case 'crashed':
          setBest(keepScore(gradeId, player, game.points))
          break
        case 'arrived':
          say(t('train.arrived'))
          break
        case 'over':
          onOver(resultOf(game))
          break
      }
    }
  }

  const act = (move: Move) => {
    if (pausedRef.current || studyRef.current || game.status !== 'run') return
    audio.unlock()
    react(MOVES[move](game))
  }
  const pause = () => {
    if (game.status !== 'run' || pausedRef.current) return
    setBest(keepScore(gradeId, player, game.points))
    setPaused(true)
  }
  const endStudy = () => {
    studyRef.current = false
    setVerdict(null)
    // a moment to find the lanes again
    if (game.status === 'run') game.grace = Math.max(game.grace, 1.5)
  }
  const live = useRef({ act, pause })
  live.current = { act, pause }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || pausedRef.current || game.status !== 'run') return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      // space on a focused button presses that button
      if (key === ' ' && e.target instanceof Element && e.target.closest('button')) return
      const move = KEYS[key]
      if (move) {
        e.preventDefault()
        // one press, one move
        if (!e.repeat) live.current.act(move)
      } else if (key === 'Escape' || key === 'p') live.current.pause()
    }
    const onHide = () => {
      if (document.hidden) live.current.pause()
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [game])

  useEffect(() => {
    if (!verdict || paused) return
    const id = setTimeout(endStudy, verdict.ok ? 2000 : studyTime(verdict) * 1000)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- endStudy only touches refs and the run
  }, [verdict, paused])
  useEffect(() => {
    if (!call) return
    const id = setTimeout(() => setCall(null), 1200)
    return () => clearTimeout(id)
  }, [call])

  // automated checks read the run here; it is not in the production build
  useEffect(() => {
    if (import.meta.env.DEV) Object.assign(window, { __train: game })
  }, [game])

  // a swipe, with a finger or the mouse: one move each time it travels SWIPE px
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button > 0) return
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent) => {
    const s = swipe.current
    if (!s || s.id !== e.pointerId) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE) return
    act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy < 0 ? 'up' : 'down')
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  const endSwipe = () => {
    swipe.current = null
  }

  const sign = verdict?.q ?? nextGate(game)?.q ?? null
  const mult = multiplier(game)
  const sheet = paused || game.status === 'crashed'
  const review = sheet ? lessonsToReview(game.answers) : []
  const asked = Math.min(game.total, game.answers.length + (verdict ? 0 : 1))

  return (
    <div className="fixed inset-0 overflow-hidden bg-cream">
      <div
        className="absolute inset-0 touch-none select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endSwipe}
        onPointerCancel={endSwipe}
      >
        <TrainCanvas
          game={game}
          station={t('train.station')}
          onFrame={(now, dt, renderer) => {
            rendererRef.current = renderer
            const moving = !pausedRef.current && !studyRef.current && ['run', 'down', 'arriving'].includes(game.status)
            if (moving) react(step(game, dt))
            renderer.draw(game, { t: now / 1000, dt: moving ? dt : 0, reduced })
            // numbers go straight into the page: React renders only when the state below changes
            if (pointsRef.current) pointsRef.current.textContent = formatScore(game.points)
            if (coinsRef.current) coinsRef.current.textContent = formatScore(game.coins)
            for (const p of POWERS) powerRefs.current[p]?.style.setProperty('transform', `scaleX(${game.power[p] / POWER[p]})`)
            const state = [nextGate(game)?.id, POWERS.filter((p) => game.power[p] > 0), multiplier(game), game.guard.near, game.status, game.answers.length].join('|')
            if (state !== shown.current) {
              shown.current = state
              render()
            }
          }}
        />
      </div>

      {studying && !sheet && <div className="absolute inset-0 bg-ink/35" aria-hidden />}

      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex max-w-5xl flex-col items-center gap-2 p-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:p-3">
        {/* the player and their score, always in sight */}
        <div className="flex w-full items-center gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-gold-soft/60 bg-emerald-deep px-3 py-1.5 text-cream-soft shadow-card sm:gap-3 sm:px-4">
            <User className="hidden h-5 w-5 shrink-0 text-gold-soft sm:block" aria-hidden />
            <bdi className="min-w-0 flex-1 truncate text-sm font-semibold sm:text-lg">{player}</bdi>
            <span className="text-xs text-cream/80 max-sm:sr-only sm:text-sm">{t('train.score')}</span>
            <b ref={pointsRef} className="num text-xl font-bold tabular-nums sm:text-3xl" dir="ltr" />
            <span className={cn('num rounded-lg px-1.5 py-0.5 text-sm font-bold', mult > 1 ? 'bg-gold-soft text-ink' : 'bg-white/15')} dir="ltr">
              ×{mult}
            </span>
          </div>
          {!sheet && (
            <>
              <HudButton
                label={t(muted ? 'train.unmute' : 'train.mute')}
                onClick={() => {
                  audio.setMuted(!muted)
                  setMuted(!muted)
                }}
              >
                {muted ? <VolumeX className="h-5 w-5" aria-hidden /> : <Volume2 className="h-5 w-5" aria-hidden />}
              </HudButton>
              <HudButton label={t('train.pause')} onClick={pause}>
                <Pause className="h-5 w-5" aria-hidden />
              </HudButton>
            </>
          )}
        </div>

        <div className="flex w-full flex-wrap items-center gap-1.5 text-xs font-semibold sm:text-sm">
          <HudChip>
            {t('train.question')} <span className="num" dir="ltr">{asked}/{game.total}</span>
          </HudChip>
          <HudChip>
            <span className="h-3 w-3 rounded-full border-2 border-gold bg-gold-soft" aria-hidden />
            <b ref={coinsRef} className="num tabular-nums" dir="ltr" /> {t('train.coins')}
          </HudChip>
          {game.guard.near && (
            <HudChip className="border-clay/50 bg-[#FBEDE6]">
              <BellRing className="h-3.5 w-3.5 text-clay" aria-hidden /> {t('train.guard')}
            </HudChip>
          )}
          {POWERS.filter((p) => game.power[p] > 0).map((p) => (
            <HudChip key={p}>
              {t(`train.${p}`)}
              <span className="block h-1.5 w-12 overflow-hidden rounded-full bg-cream-deep" dir="ltr">
                <span
                  ref={(el) => {
                    powerRefs.current[p] = el
                  }}
                  className="block h-full origin-left bg-emerald-leaf"
                />
              </span>
            </HudChip>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {sign && !sheet && (
            <motion.div
              key={`${sign.id}${verdict ? '-v' : ''}`}
              initial={reduced || verdict ? false : { y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              className="w-full max-w-2xl"
            >
              <QuestionSign q={sign} verdict={verdict} onContinue={endStudy} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {call && !sheet && (
            <motion.p
              key={call.id}
              role="status"
              initial={reduced ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-full bg-gold-soft px-4 py-1.5 text-sm font-bold text-ink shadow-soft sm:text-base"
            >
              {call.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* the four moves; left is left whatever the language */}
      {!sheet && !studying && (
        <div dir="ltr" className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-5">
          <div className="flex gap-2">
            <MoveButton label={t('train.left')} onMove={() => act('left')}><ArrowLeft className="h-7 w-7" aria-hidden /></MoveButton>
            <MoveButton label={t('train.right')} onMove={() => act('right')}><ArrowRight className="h-7 w-7" aria-hidden /></MoveButton>
          </div>
          <div className="flex gap-2">
            <MoveButton label={t('train.down')} onMove={() => act('down')}><ArrowDown className="h-7 w-7" aria-hidden /></MoveButton>
            <MoveButton label={t('train.up')} onMove={() => act('up')}><ArrowUp className="h-7 w-7" aria-hidden /></MoveButton>
          </div>
        </div>
      )}

      {sheet && (
        <Sheet title={t(paused ? 'train.paused' : game.cause === 'caught' ? 'train.caught' : 'train.fell')}>
          {!paused && <p className="text-ink-soft">{t('train.fellText')}</p>}
          <LevelBadge>{gradeTitle}</LevelBadge>
          <ScoreLines player={player} points={game.points} best={best} />
          <button
            type="button"
            autoFocus
            className="btn-primary w-full justify-center"
            onClick={() => {
              audio.unlock()
              if (paused) setPaused(false)
              else if (revive(game)) render()
            }}
          >
            <Play className="h-5 w-5" aria-hidden /> {t('train.resume')}
          </button>
          {!paused && review.length > 0 && (
            <section className="rounded-2xl border border-gold-soft bg-white p-3 text-start">
              <h3 className="font-semibold">{t('train.lessonsToReview')}</h3>
              <ul className="mt-1">
                {review.map((l) => (
                  <li key={l.id}>
                    {/* a new tab: the run waits here */}
                    <a
                      href={lessonHash(l.id)}
                      target="_blank"
                      rel="noopener"
                      className="flex min-h-11 items-center gap-2 py-1 font-semibold leading-snug text-emerald-deep underline decoration-gold-soft decoration-2 underline-offset-4"
                    >
                      <BookOpenText className="h-4 w-4 shrink-0" aria-hidden />
                      <span>
                        {t('train.lesson')} <span className="num">{l.order}</span>: {l.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!paused && <ScoreCardButton player={player} grade={gradeTitle} best={best} lessons={review} className="w-full justify-center" />}
          <button type="button" className="btn-ghost w-full justify-center" onClick={() => onOver(resultOf(game))}>
            <Flag className="h-5 w-5" aria-hidden /> {t('train.end')}
          </button>
        </Sheet>
      )}
    </div>
  )
}

// ── pieces ───────────────────────────────────────────────────────────────────

export function LevelBadge({ children }: { children: ReactNode }) {
  return <p className="mx-auto w-fit rounded-full border border-gold-soft bg-white px-4 py-1 font-semibold text-emerald-deep">{children}</p>
}

export function ScoreLines({ player, points, best }: { player: string; points: number; best: number }) {
  const { t } = useI18n()
  return (
    <div className="rounded-2xl bg-emerald-deep px-4 py-3 text-center text-cream-soft">
      <p className="truncate text-cream/90">
        <bdi className="font-semibold">{player}</bdi> · {t('train.score')}
      </p>
      <p className="num text-4xl font-bold" dir="ltr">{formatScore(points)}</p>
      <p className="mt-1 text-sm text-gold-soft">
        {t('train.best')}: <span className="num font-bold" dir="ltr">{formatScore(best)}</span>
      </p>
    </div>
  )
}

/** The question, then the three answers in the order of the lanes on the screen. */
function QuestionSign({ q, verdict, onContinue }: { q: TrainQuestion; verdict: Answer | null; onContinue: () => void }) {
  const { t, dir } = useI18n()
  return (
    <div className={cn('rounded-3xl border-2 bg-cream-soft p-3 text-center shadow-card sm:p-4', verdict ? (verdict.ok ? 'border-emerald-leaf' : 'border-gold') : 'border-white')}>
      <p className="text-xs font-semibold text-ink-muted sm:text-sm">
        {t(TIER_KEY[q.tier])} · {t('train.lesson')} <span className="num">{q.lessonOrder}</span> · {q.context}
      </p>
      <p className="mt-1 text-[15px] font-bold leading-snug text-ink sm:text-xl">{q.question}</p>
      <div dir="ltr" className="mt-2 grid grid-cols-3 gap-1.5 sm:gap-3">
        {q.values.map((v, lane) => {
          const good = verdict && v.ok
          return (
            <div
              key={lane}
              dir={dir}
              className={cn(
                'flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl border-2 px-1.5 py-1.5 text-[13px] font-semibold leading-tight sm:text-base',
                v.empty ? 'border-dashed border-cream-deep text-ink-muted' : 'text-ink',
                !v.empty && (good ? 'bg-emerald-pale' : 'bg-white'),
                verdict && !good && 'opacity-50',
              )}
              style={v.empty ? undefined : { borderColor: LANE_COLORS[lane] }}
            >
              {good ? <Check className="h-4 w-4 shrink-0 text-emerald-deep" strokeWidth={3} aria-hidden /> : !v.empty && <LaneMark lane={lane} />}
              {v.empty ? t('train.closedLane') : v.text}
            </div>
          )
        })}
      </div>
      {verdict?.ok && (
        <p role="status" className="mt-2 flex items-center justify-center gap-1.5 text-sm font-bold text-emerald-deep sm:text-base">
          <Check className="h-4 w-4 shrink-0" strokeWidth={3} aria-hidden /> {t('train.wellDone')}
        </p>
      )}
      {verdict && !verdict.ok && <Study answer={verdict} onContinue={onContinue} />}
    </div>
  )
}

/** A missed question: its answer, large, and the time to read it. The run waits behind. */
function Study({ answer, onContinue }: { answer: Answer; onContinue: () => void }) {
  const { t } = useI18n()
  const [since] = useState(() => performance.now())
  const { q } = answer
  const why = shortExplanation(q.explanation)
  return (
    <div className="mt-3 space-y-3">
      <div role="status" className="rounded-2xl bg-emerald-pale p-3 sm:p-4">
        <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-emerald-deep sm:text-base">
          <Lightbulb className="h-5 w-5 shrink-0 text-gold" aria-hidden /> {t('train.answerWas')}
        </p>
        <p className="mt-1 text-xl font-bold leading-snug text-ink sm:text-3xl">{q.values[q.good].text}</p>
        {why && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft sm:text-lg">{why}</p>}
      </div>
      <button
        type="button"
        autoFocus
        className="btn-primary pointer-events-auto relative w-full justify-center overflow-hidden"
        onClick={() => performance.now() - since > STUDY_MIN && onContinue()}
      >
        <Play className="h-5 w-5" aria-hidden /> {t('train.gotIt')}
        {/* the time left before the run goes on by itself */}
        <motion.span
          className="absolute inset-x-0 bottom-0 h-1.5 origin-center bg-gold-soft"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: studyTime(answer), ease: 'linear' }}
          aria-hidden
        />
      </button>
    </div>
  )
}

/** The same mark as on the gate of that lane. */
function LaneMark({ lane }: { lane: number }) {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill={LANE_COLORS[lane]} aria-hidden>
      {lane === 0 ? <circle cx="8" cy="8" r="7" /> : lane === 1 ? <path d="M8 0l8 8-8 8-8-8z" /> : <rect x="1.5" y="1.5" width="13" height="13" rx="2" />}
    </svg>
  )
}

function HudChip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-ink shadow-soft', className ?? 'border-cream-deep bg-cream-soft/95')}>
      {children}
    </span>
  )
}

function HudButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="pointer-events-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cream-deep bg-cream-soft text-emerald-deep shadow-soft"
    >
      {children}
    </button>
  )
}

function MoveButton({ label, onMove, children }: { label: string; onMove: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      // the finger's press moves at once; `click` is for the keyboard and assistive tools
      onPointerDown={onMove}
      onClick={(e) => e.detail === 0 && onMove()}
      onContextMenu={(e) => e.preventDefault()}
      className="pointer-events-auto flex h-14 w-14 touch-none select-none items-center justify-center rounded-2xl border border-cream-deep bg-cream-soft/90 text-emerald-deep shadow-soft active:bg-gold-soft sm:h-16 sm:w-16"
    >
      {children}
    </button>
  )
}

function Sheet({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-y-auto bg-ink/45 p-4">
      <div role="dialog" aria-modal aria-label={title} className="my-auto w-full max-w-sm space-y-3 rounded-[2rem] bg-cream-soft p-6 text-center shadow-card">
        <h2 className="text-2xl font-semibold">{title}</h2>
        {children}
      </div>
    </div>
  )
}
