import {
  historyIbadiGrade1,
  historyIbadiGrade2,
  historyIbadiGrade3,
  historyIbadiModule1,
  historyIbadiModule2,
  historyIbadiModule3,
  historyIbadiSemesters,
} from './grades'
import { prophetBirthYouth } from './lessons/prophet-birth-youth'
import { missionMushrikin } from './lessons/history-ibadi/g1-s1-l2-mission-mushrikin'
import { hijraHabashaMadina } from './lessons/history-ibadi/g1-s1-l3-hijra-habasha-madina'
import { nashatDawla } from './lessons/history-ibadi/g1-s1-l4-nashat-dawla'
import { ghazawat } from './lessons/history-ibadi/g1-s1-l5-ghazawat'
import { hudaybiya } from './lessons/history-ibadi/g1-s1-l6-hudaybiya'
import { jamalSiffin } from './lessons/history-ibadi/g2-s1-l1-jamal-siffin'
import { nahrawanMuhakkima } from './lessons/history-ibadi/g2-s1-l2-nahrawan-muhakkima'
import { ahlDawaJabir } from './lessons/history-ibadi/g2-s1-l3-ahl-dawa-jabir'
import { ibnIbad } from './lessons/history-ibadi/g2-s1-l4-ibn-ibad'
import { abuUbayda } from './lessons/history-ibadi/g2-s1-l5-abu-ubayda'
import { imamaOman } from './lessons/history-ibadi/g2-s1-l6-imama-oman'
import { iqtisadRustami } from './lessons/history-ibadi/g3-s1-l1-iqtisad-rustami'
import { suqutRustamiyya } from './lessons/history-ibadi/g3-s1-l2-suqut-rustamiyya'
import { ahlIstiqama45 } from './lessons/history-ibadi/g3-s1-l3-ahl-istiqama-4-5'
import { warjlanSadrata } from './lessons/history-ibadi/g3-s1-l4-warjlan-sadrata'
import { nafusaJerba } from './lessons/history-ibadi/g3-s1-l5-nafusa-jerba'
import { nizamHalqa } from './lessons/history-ibadi/g3-s1-l6-nizam-halqa'
import { fathMakka } from './lessons/history-ibadi/g1-s2-l1-fath-makka'
import { islamMaghrib } from './lessons/history-ibadi/g2-s2-l1-islam-maghrib'
import { halqatAzzaba } from './lessons/history-ibadi/g3-s2-l1-halqat-azzaba'
import { historyIbadiLessons } from './lessons/history-ibadi'
import { LESSON_TRAIN, type LessonTrainQuestion } from './lesson-train'
import { REVISION_EASY, REVISION_EXTRAS, REVISION_GRADES, REVISION_SKIP } from './revision'
import type { Grade, Lesson, Module, QuizQuestion, Semester } from './types'

// The only entry point components use to read content.
// Swap these implementations for API calls when a backend exists.

const lessons: Lesson[] = [
  prophetBirthYouth,
  missionMushrikin,
  hijraHabashaMadina,
  nashatDawla,
  ghazawat,
  hudaybiya,
  jamalSiffin,
  nahrawanMuhakkima,
  ahlDawaJabir,
  ibnIbad,
  abuUbayda,
  imamaOman,
  iqtisadRustami,
  suqutRustamiyya,
  ahlIstiqama45,
  warjlanSadrata,
  nafusaJerba,
  nizamHalqa,
  fathMakka,
  islamMaghrib,
  halqatAzzaba,
  ...historyIbadiLessons,
]

const ALL_GRADES: Grade[] = [
  historyIbadiGrade1,
  historyIbadiGrade2,
  historyIbadiGrade3,
]

const ALL_MODULES: Module[] = [
  historyIbadiModule1,
  historyIbadiModule2,
  historyIbadiModule3,
]

export function getGrades(): Grade[] {
  return ALL_GRADES
}

export function getModules(gradeId: string): Module[] {
  return ALL_MODULES.filter((m) => m.gradeId === gradeId)
}

export function getSemesters(moduleId: string): Semester[] {
  return historyIbadiSemesters.filter((s) => s.moduleId === moduleId)
}

export function getLessons(moduleId: string): Lesson[] {
  return lessons.filter((l) => l.moduleId === moduleId)
}

export function getLessonsBySemester(semesterId: string): Lesson[] {
  return lessons.filter((l) => l.semesterId === semesterId).sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id)
}

// ── Revision (the train game) ────────────────────────────────────────────────

/** The published lessons of a grade, from the first to the latest; none while the train is not open for that grade. */
export function getRevisionLessons(gradeId: string): Lesson[] {
  if (!REVISION_GRADES.includes(gradeId)) return []
  return getModules(gradeId)
    .flatMap((m) => getSemesters(m.id))
    .sort((a, b) => a.order - b.order)
    .flatMap((s) => getLessonsBySemester(s.id))
    .filter((l) => l.status === 'published')
}

export function getRevisionExtras(lessonId: string): QuizQuestion[] {
  return REVISION_EXTRAS[lessonId] ?? []
}

/** The simple questions a lesson opens with in the train, if it has some. */
export function getRevisionEasy(lessonId: string): QuizQuestion[] {
  return REVISION_EASY[lessonId] ?? []
}

export function isSkippedInRevision(lessonId: string, questionId: string): boolean {
  return REVISION_SKIP.has(`${lessonId}/${questionId}`)
}

/** The topic questions of a lesson's own train; none while the lesson has no train of its own. */
export function getLessonTrain(lessonId: string): LessonTrainQuestion[] {
  return LESSON_TRAIN[lessonId] ?? []
}

export type { LessonTopic, LessonTrainQuestion } from './lesson-train'
export type * from './types'
