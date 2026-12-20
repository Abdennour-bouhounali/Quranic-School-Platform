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

/** Seconds the run waits on a missed question: the question again, its answer and why, at a young reader's pace. */
export function studyTime({ q }: Answer) {
  const chars = q.question.length + q.values[q.good].text.length + shortExplanation(q.explanation).length
  return Math.min(20, Math.max(7, 4 + chars / 11))
}
