import { LESSON_TRAIN_G1 } from './g1'
import { LESSON_TRAIN_G2 } from './g2'
import { LESSON_TRAIN_G3 } from './g3'
import type { LessonTrain } from './types'

// The train of one lesson, opened from the lesson's last page. It asks the lesson's own questions (see
// features/train/questions.ts) and the ones listed here: places, names, dates, values, wisdoms.
// A lesson shows the button as soon as it is listed.
export const LESSON_TRAIN: LessonTrain = { ...LESSON_TRAIN_G1, ...LESSON_TRAIN_G2, ...LESSON_TRAIN_G3 }

export type { LessonTopic, LessonTrainQuestion } from './types'
