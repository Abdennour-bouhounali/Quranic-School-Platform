import type { Answer } from './types'

export type ReviewLesson = { id: string; order: number; title: string }

/** The lessons behind the answers the player missed, in order, each once. */
export function lessonsToReview(answers: Answer[]): ReviewLesson[] {
  const missed = new Map<string, ReviewLesson>()
  for (const { q, ok } of answers) if (!ok) missed.set(q.lessonId, { id: q.lessonId, order: q.lessonOrder, title: q.lessonTitle })
  return [...missed.values()].sort((a, b) => a.order - b.order)
}

export const lessonHash = (id: string) => `#/lesson/${id}`
/** The full address, for the downloaded picture. */
export const lessonUrl = (id: string) => `${window.location.origin}${window.location.pathname}${lessonHash(id)}`

// A very short explanation only repeats the answer ("True."); a long one lists a whole activity and stays on the results page.
const MIN_EXPLANATION = 12
const MAX_EXPLANATION = 180
export const shortExplanation = (text: string) => (text.length >= MIN_EXPLANATION && text.length <= MAX_EXPLANATION ? text : '')

/** A true/false question always stops the run, right or wrong, so its explanation is read; any other only when missed. */
export const stopsRun = ({ q, ok }: Answer) => !ok || q.form === 'judge'

/** Seconds before the player can go on: long after a mistake, so the answer is read and not just clicked away. */
export const studySeconds = ({ ok }: Answer) => (ok ? 4 : 10)
