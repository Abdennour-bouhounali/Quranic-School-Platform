import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, BookOpenText, GraduationCap, Home, MoveHorizontal, MoveVertical, Play, RotateCcw, Signpost, Trophy } from 'lucide-react'
import { getGrades, getRevisionLessons, type Lesson } from '@/data'
import { useI18n, type LocalizedText } from '@/i18n'
import { createAudio } from '@/features/train/audio'
import { formatScore } from '@/features/train/format'
import { buildLessonRun, buildRun, lessonRunLength } from '@/features/train/questions'
import { FullscreenButton, enterFullscreen, leaveFullscreen } from '@/features/train/FullscreenButton'
import { lessonsToReview } from '@/features/train/review'
import { ScoreCardButton } from '@/features/train/ScoreCardButton'
import { LevelBadge, ScoreLines, TrainAttract, TrainBoard } from '@/features/train/TrainBoard'
import { MAX_NAME, cleanName, keepPlayer, keepRun, readPlayer, readTrainRecord } from '@/features/train/store'
import type { RunResult, TrainQuestion } from '@/features/train/types'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'

/** What a run is about, a grade or one lesson: the records are kept under its id. */
type Subject = { id: string; title: LocalizedText }

// With `lesson`, the train asks about that lesson only, and `onExit` goes back to it.
type Props = { lesson?: Lesson; onExit: () => void; onOpenLesson: (lessonId: string) => void }
type Stage =
  | { name: 'menu' }
  | { name: 'play'; run: number; grade: Subject; player: string; questions: TrainQuestion[] }
  | { name: 'result'; grade: Subject; player: string; result: RunResult; best: number }

export default function TrainGamePage({ lesson, onExit, onOpenLesson }: Props) {
  const { tx, locale } = useI18n()
  const [stage, setStage] = useState<Stage>({ name: 'menu' })
  const [audio] = useState(createAudio)
  const runs = useRef(0)
  useEffect(() => () => audio.dispose(), [audio])
  useEffect(() => leaveFullscreen, [])

  const play = (grade: Subject, player: string) => {
    audio.unlock()
    keepPlayer(player)
    runs.current += 1
    const seen = new Set(readTrainRecord(grade.id, player).seen)
    setStage({ name: 'play', run: runs.current, grade, player, questions: lesson ? buildLessonRun(lesson, locale, seen) : buildRun(grade.id, locale, seen) })
  }

  switch (stage.name) {
    case 'menu':
      return (
        <Menu
          lesson={lesson}
          onExit={onExit}
          onPlay={(grade, player) => {
            enterFullscreen()
            play(grade, player)
          }}
        />
      )
    case 'play': {
      const { grade, player } = stage
      return (
        <TrainBoard
          key={stage.run}
          questions={stage.questions}
          player={player}
          gradeId={grade.id}
          gradeTitle={tx(grade.title)}
          audio={audio}
          onOver={(result) => setStage({ name: 'result', grade, player, result, best: keepRun(grade.id, player, result) })}
        />
      )
    }
    case 'result':
      return (
        <Result
          {...stage}
          oneLesson={Boolean(lesson)}
          onAgain={() => play(stage.grade, stage.player)}
          onMenu={() => setStage({ name: 'menu' })}
          onExit={onExit}
          onOpenLesson={onOpenLesson}
        />
      )
  }
}

// ── the menu: a name, then a grade ───────────────────────────────────────────

function Menu({ lesson, onExit, onPlay }: { lesson?: Lesson; onExit: () => void; onPlay: (grade: Subject, player: string) => void }) {
  const { t, tx, dir } = useI18n()
  const [name, setName] = useState(readPlayer)
  const [needName, setNeedName] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const player = cleanName(name)
  const Back = dir === 'rtl' ? ArrowRight : ArrowLeft
  const Go = dir === 'rtl' ? ArrowLeft : ArrowRight

  const choose = (grade: Subject) => {
    if (player) return onPlay(grade, player)
    setNeedName(true)
    inputRef.current?.focus()
  }

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="fixed inset-0">
        <TrainAttract />
        <div className="absolute inset-0 bg-cream/35" />
      </div>
      <div className="relative mx-auto flex min-h-dvh max-w-3xl flex-col gap-4 p-3 sm:p-5">
        <header className="flex items-center justify-between gap-3">
          <button type="button" onClick={onExit} className="btn-secondary">
            <Back className="h-4 w-4" aria-hidden /> {t(lesson ? 'train.backToLesson' : 'train.home')}
          </button>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            {/* a phone's header has no room for it; the run opens in full screen anyway */}
            <FullscreenButton className="max-sm:hidden" />
          </div>
        </header>

        <main className="my-auto space-y-5 rounded-[2rem] border border-cream-deep/70 bg-cream-soft/95 p-5 shadow-card sm:p-8">
          <div className="text-center">
            <h1 className="text-3xl font-semibold sm:text-4xl">{t('train.title')}</h1>
            {lesson && <p className="mt-2 text-xl font-semibold text-emerald-deep">{tx(lesson.title)}</p>}
            <p className="mx-auto mt-2 max-w-xl leading-relaxed text-ink-soft">{t(lesson ? 'train.lessonText' : 'train.text')}</p>
          </div>

          <div>
            <label htmlFor="train-name" className="mb-1.5 block font-semibold">
              {t('train.nameLabel')}
            </label>
            <input
              ref={inputRef}
              id="train-name"
              type="text"
              dir={name ? 'auto' : dir}
              autoComplete="off"
              maxLength={MAX_NAME}
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setNeedName(false)
              }}
              placeholder={t('train.namePlaceholder')}
              aria-describedby="train-name-hint"
              className="min-h-12 w-full rounded-2xl border-2 border-cream-deep bg-white px-4 text-lg font-semibold text-ink outline-none placeholder:font-normal placeholder:text-ink-muted focus:border-emerald-leaf"
            />
            <p id="train-name-hint" role={needName ? 'alert' : undefined} className={needName ? 'mt-1.5 text-sm font-semibold text-clay' : 'mt-1.5 text-sm text-ink-muted'}>
              {t(needName ? (lesson ? 'train.nameNeededLesson' : 'train.nameNeeded') : 'train.nameHint')}
            </p>
          </div>

          {lesson ? (
            <LessonStart lesson={lesson} player={player} onStart={() => choose(lesson)} />
          ) : (
            <section aria-labelledby="train-grades">
              <h2 id="train-grades" className="mb-1.5 font-semibold">
                {t('train.choose')}
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {getGrades().map((grade) => {
                  const lessons = getRevisionLessons(grade.id)
                  const best = player ? readTrainRecord(grade.id, player).points : 0
                  return (
                    <button
                      key={grade.id}
                      type="button"
                      disabled={!lessons.length}
                      onClick={() => choose(grade)}
                      className="flex flex-col items-start gap-1 rounded-3xl border-2 border-cream-deep bg-white p-4 text-start transition-colors enabled:hover:border-emerald-leaf disabled:opacity-60"
                    >
                      <span className="flex w-full items-center justify-between text-emerald-deep">
                        <GraduationCap className="h-6 w-6" aria-hidden />
                        <Go className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="text-lg font-semibold">{tx(grade.title)}</span>
                      <span className="text-sm text-ink-soft">
                        {lessons.length ? (
                          <>
                            {t('train.lessonsRange')} <span className="num" dir="ltr">1–{lessons.length}</span>
                          </>
                        ) : (
                          t('train.soon')
                        )}
                      </span>
                      {best > 0 && (
                        <span className="flex items-center gap-1 text-sm font-semibold text-ink">
                          <Trophy className="h-4 w-4 text-gold" aria-hidden /> <span className="sr-only">{t('train.best')}</span>
                          <span className="num" dir="ltr">{formatScore(best)}</span>
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </section>
          )}

          <ul className="grid gap-2 text-sm text-ink-soft sm:grid-cols-3">
            <How icon={<MoveHorizontal className="h-5 w-5" aria-hidden />}>{t('train.howMove')}</How>
            <How icon={<MoveVertical className="h-5 w-5" aria-hidden />}>{t('train.howJump')}</How>
            <How icon={<Signpost className="h-5 w-5" aria-hidden />}>{t('train.howAnswer')}</How>
          </ul>
          <p className="text-center text-sm text-ink-muted">{t('train.howTouch')}</p>
        </main>
      </div>
    </div>
  )
}

function LessonStart({ lesson, player, onStart }: { lesson: Lesson; player: string; onStart: () => void }) {
  const { t } = useI18n()
  const best = player ? readTrainRecord(lesson.id, player).points : 0
  return (
    <div className="flex flex-col items-center gap-3">
      <button type="button" className="btn-primary min-h-14 px-10 text-lg" onClick={onStart}>
        <Play className="h-5 w-5" aria-hidden /> {t('train.play')}
      </button>
      <p className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-ink-soft">
        <span>
          {t('train.questionsCount')} <b className="num text-ink">{lessonRunLength(lesson)}</b>
        </span>
        {best > 0 && (
          <span className="flex items-center gap-1">
            <Trophy className="h-4 w-4 text-gold" aria-hidden /> {t('train.best')}: <b className="num text-ink" dir="ltr">{formatScore(best)}</b>
          </span>
        )}
      </p>
    </div>
  )
}

function How({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span className="shrink-0 text-emerald-deep">{icon}</span>
      {children}
    </li>
  )
}

// ── the end of a run ─────────────────────────────────────────────────────────

type ResultProps = {
  oneLesson: boolean
  grade: Subject
  player: string
  result: RunResult
  best: number
  onAgain: () => void
  onMenu: () => void
  onExit: () => void
  onOpenLesson: (lessonId: string) => void
}

function Result({ oneLesson, grade, player, result, best, onAgain, onMenu, onExit, onOpenLesson }: ResultProps) {
  const { t, tx } = useI18n()
  const missed = result.missed
  const topRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => topRef.current?.focus(), [])

  return (
    <div className="min-h-dvh bg-mesh p-3 sm:p-6">
      <main className="mx-auto max-w-2xl space-y-5 py-4">
        <section className="space-y-4 rounded-[2rem] border border-cream-deep/70 bg-white p-6 text-center shadow-card sm:p-8">
          <h1 ref={topRef} tabIndex={-1} className="text-3xl font-semibold outline-none">
            {t(result.finished ? 'train.arrived' : 'train.ended')}
          </h1>
          <LevelBadge>{tx(grade.title)}</LevelBadge>
          <ScoreLines player={player} points={result.points} best={best} />
          {result.answers.length > 0 && (
            <p className="text-lg text-ink-soft">
              <b className="num text-ink" dir="ltr">{result.right}/{result.answers.length}</b> {t('train.resultText')}
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className="btn-primary" onClick={onAgain}>
              <RotateCcw className="h-5 w-5" aria-hidden /> {t('train.again')}
            </button>
            <ScoreCardButton player={player} grade={tx(grade.title)} best={best} lessons={lessonsToReview(missed)} />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {!oneLesson && (
              <button type="button" className="btn-ghost" onClick={onMenu}>
                <GraduationCap className="h-5 w-5" aria-hidden /> {t('train.otherGrade')}
              </button>
            )}
            <button type="button" className="btn-ghost" onClick={onExit}>
              {oneLesson ? <BookOpenText className="h-5 w-5" aria-hidden /> : <Home className="h-5 w-5" aria-hidden />} {t(oneLesson ? 'train.backToLesson' : 'train.home')}
            </button>
          </div>
        </section>

        {missed.length > 0 ? (
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">{t('train.toReview')}</h2>
            {missed.map(({ q }) => (
              <article key={q.id} className="rounded-3xl border border-cream-deep/70 bg-white p-5">
                <p className="text-sm text-ink-muted">
                  {t('train.lesson')} <span className="num">{q.lessonOrder}</span> · {q.context}
                </p>
                <p className="mt-1 font-semibold">{q.question}</p>
                <p className="mt-2 font-semibold text-emerald-deep">
                  {t('train.answerWas')} {q.values[q.good].text}
                </p>
                {q.explanation && <p className="mt-1 leading-relaxed text-ink-soft">{q.explanation}</p>}
                {!oneLesson && (
                  <button type="button" className="btn-ghost mt-2" onClick={() => onOpenLesson(q.lessonId)}>
                    <BookOpenText className="h-4 w-4" aria-hidden /> {t('train.reviewLesson')}
                  </button>
                )}
              </article>
            ))}
          </section>
        ) : (
          result.finished && <p className="text-center text-lg font-semibold text-emerald-deep">{t('train.perfect')}</p>
        )}
      </main>
    </div>
  )
}
