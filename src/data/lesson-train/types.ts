import type { LocalizedText } from '@/i18n'

export type LessonTopic = 'place' | 'name' | 'date' | 'value' | 'wisdom'

/** A three-answer question of a lesson's own train. `answers[0]` is the right one; the train mixes them. */
export type LessonTrainQuestion = {
  id: string
  topic: LessonTopic
  // 1 simple, 2 medium, 3 hard
  level: 1 | 2 | 3
  question: LocalizedText
  answers: [LocalizedText, LocalizedText, LocalizedText]
  explanation: LocalizedText
}

export type LessonTrain = Record<string, LessonTrainQuestion[]>

type T = readonly [ar: string, fr: string, en: string]
const text = ([ar, fr, en]: T): LocalizedText => ({ ar, fr, en })

/** One line per text, to keep the banks readable: ask(id, topic, level, question, [right, wrong, wrong], explanation). */
export const ask = (id: string, topic: LessonTopic, level: 1 | 2 | 3, question: T, answers: readonly [T, T, T], explanation: T): LessonTrainQuestion => ({
  id: `t-${id}`,
  topic,
  level,
  question: text(question),
  answers: [text(answers[0]), text(answers[1]), text(answers[2])],
  explanation: text(explanation),
})
