import { getLessonTrain, getRevisionEasy, getRevisionExtras, getRevisionLessons, isSkippedInRevision, type Lesson, type LessonTopic, type QuizQuestion } from '@/data'
import type { Locale, LocalizedText } from '@/i18n'
import { ui } from '@/i18n/strings'
import { shuffle } from '@/lib/utils'
import type { Tier, TrainQuestion, TrainValue } from './types'

// Turns the published lessons of a grade into the questions of a run. Nothing is listed by hand: a lesson
// joins the train as soon as it is published.
//   tier 1 (easy)    the simple questions of data/revision.ts, then true or false: blitz statements, quiz true/false
//   tier 2 (medium)  three answers: quiz multiple choice, journey stops
//   tier 3 (hard)    which one goes with X, which came first: matching, ordering, placement

type Answer = { text: LocalizedText; ok: boolean }
type Draft = { id: string; tier: Tier; context?: LocalizedText; question: LocalizedText; explanation: LocalizedText; /** what to learn from the lesson: closes its train */ last?: boolean } & (
  | { form: 'judge'; truth: boolean }
  // the right answer, and at least two wrong ones
  | { form: 'pick'; right: LocalizedText; wrong: LocalizedText[] }
)

const TRUE: LocalizedText = { ar: 'صحيح', fr: 'Vrai', en: 'True' }
const FALSE: LocalizedText = { ar: 'خطأ', fr: 'Faux', en: 'False' }
const FIRST: LocalizedText = { ar: 'أيّ هذه الأحداث وقع أوّلًا؟', fr: 'Lequel de ces événements a eu lieu en premier ?', en: 'Which of these events came first?' }
const EMPTY: LocalizedText = { ar: '', fr: '', en: '' }

// Longer texts cannot be read while running.
const MAX_QUESTION = 130
const MAX_ANSWER = 64
const longest = (v: LocalizedText) => Math.max(v.ar.length, v.fr.length, v.en.length)

const goesWith = (v: LocalizedText): LocalizedText => {
  const clean = (s: string) => s.trim().replace(/[.:]$/, '')
  // a pair whose left side is already a question is asked as it is
  if (/[؟?]$/.test(v.ar.trim())) return v
  return { ar: `ما الذي يناسب: «${clean(v.ar)}»؟`, fr: `Qu’est-ce qui correspond à « ${clean(v.fr)} » ?`, en: `What goes with “${clean(v.en)}”?` }
}

/** "Which came first?" for three events of an ordered list; every later trio gives another question. */
function firstOf(id: string, items: { label: LocalizedText }[], explanation: LocalizedText): Draft[] {
  return items.slice(0, -2).map((item, i) => ({
    id: `${id}:${i}`, tier: 3, form: 'pick', question: FIRST, right: item.label, wrong: items.slice(i + 1).map((x) => x.label), explanation,
  }))
}

function fromQuiz(q: QuizQuestion): Draft[] {
  const base = { id: q.id, question: q.question, explanation: q.explanation }
  switch (q.type) {
    case 'truefalse':
      return [{ ...base, tier: 1, form: 'judge', truth: q.answer }]
    case 'mcq': {
      const right = q.options.find((o) => o.id === q.correctId)
      return right ? [{ ...base, tier: 2, form: 'pick', right: right.label, wrong: q.options.filter((o) => o !== right).map((o) => o.label) }] : []
    }
    case 'matching':
      return q.pairs.map((p) => ({
        id: `${q.id}:${p.id}`, tier: 3, form: 'pick', question: goesWith(p.left), right: p.right,
        wrong: q.pairs.filter((x) => x.right.ar !== p.right.ar).map((x) => x.right), explanation: q.explanation,
      }))
    case 'ordering':
      return firstOf(q.id, q.items, q.explanation)
    case 'visual':
      return []
  }
}

function draftsOf(lesson: Lesson): Draft[] {
  const drafts: Draft[] = getRevisionExtras(lesson.id).flatMap(fromQuiz)
  const placement: Draft[] = []
  for (const s of lesson.sections) {
    if (s.kind === 'quiz') drafts.push(...s.questions.flatMap(fromQuiz))
    else if (s.kind === 'blitz') {
      for (const b of s.statements) drafts.push({ id: b.id, tier: 1, form: 'judge', truth: b.answer, question: b.text, explanation: b.explanation })
    } else if (s.kind === 'journey') {
      for (const stop of s.stops) {
        const right = stop.options.find((o) => o.correct)
        if (right) {
          drafts.push({
            id: `${s.id}:${stop.id}`, tier: 2, form: 'pick', context: stop.name, question: stop.question, right: right.label,
            wrong: stop.options.filter((o) => !o.correct).map((o) => o.label), explanation: stop.reveal,
          })
        }
      }
    } else if (s.kind === 'sorting') drafts.push(...firstOf(s.id, s.items, s.explanation))
    else if (s.kind === 'placement') {
      for (const card of s.cards) {
        const slot = s.slots.find((x) => x.id === card.slotId)
        if (!slot) continue
        placement.push({
          id: `${s.id}:${card.id}`, tier: 3, form: 'pick', context: s.title, question: goesWith(card.label), right: slot.label,
          wrong: s.slots.filter((x) => x !== slot).map((x) => x.label), explanation: EMPTY,
        })
      }
    }
  }
  const easy = getRevisionEasy(lesson.id).flatMap(fromQuiz).map((d): Draft => ({ ...d, tier: 1 }))
  drafts.unshift(...easy)
  const usable = onlyOnce(drafts.filter((d) => isReadable(d) && !isSkippedInRevision(lesson.id, d.id)))
  // placement cards lean on their activity's setting: only used when a lesson has no better hard question
  return usable.some((d) => d.tier === 3) ? usable : [...usable, ...placement.filter(isReadable)]
}

/** The same question with the same answer is asked once: the first one stays. */
function onlyOnce(drafts: Draft[]): Draft[] {
  const once = new Set<string>()
  const isNew = (d: Draft) => {
    const key = `${d.question.ar}|${d.form === 'pick' ? d.right.ar : d.truth}`
    return !once.has(key) && Boolean(once.add(key))
  }
  return drafts.filter(isNew)
}

const TOPIC: Record<LessonTopic, LocalizedText> = {
  place: ui.train.topicPlace,
  name: ui.train.topicName,
  date: ui.train.topicDate,
  value: ui.train.topicValue,
  wisdom: ui.train.topicWisdom,
}

/** One lesson's own train: the questions it gives to its grade's train, and its topic questions. */
function lessonDrafts(lesson: Lesson): Draft[] {
  const topics = getLessonTrain(lesson.id).map(({ id, topic, level, question, answers: [right, ...wrong], explanation }): Draft => ({
    id, tier: level, form: 'pick', context: TOPIC[topic], question, right, wrong, explanation, last: topic === 'wisdom',
  }))
  return onlyOnce([...draftsOf(lesson), ...topics.filter(isReadable)])
}

function isReadable(d: Draft) {
  if (longest(d.question) > MAX_QUESTION) return false
  if (d.form === 'judge') return true
  return longest(d.right) <= MAX_ANSWER && d.wrong.filter((w) => longest(w) <= MAX_ANSWER).length >= 2
}

function resolve(lesson: Lesson, d: Draft, locale: Locale): TrainQuestion {
  let answers: (Answer | null)[]
  if (d.form === 'judge') {
    // "true" stays before "false" in reading order; the closed lane falls anywhere
    const pair: Answer[] = [{ text: TRUE, ok: d.truth }, { text: FALSE, ok: !d.truth }]
    if (locale === 'ar') pair.reverse()
    answers = [...pair]
    answers.splice(Math.floor(Math.random() * 3), 0, null)
  } else {
    const wrong = shuffle(d.wrong.filter((w) => longest(w) <= MAX_ANSWER)).slice(0, 2)
    answers = [{ text: d.right, ok: true }, ...wrong.map((text) => ({ text, ok: false }))]
    // not `shuffle`: it never returns the original order, so the right answer would sit on the left too rarely
    answers = answers.map((a) => ({ a, k: Math.random() })).sort((x, y) => x.k - y.k).map((x) => x.a)
  }
  const values: TrainValue[] = answers.map((a) => (a ? { text: a.text[locale], ok: a.ok } : { text: '', ok: false, empty: true }))
  const question = d.question[locale]
  const chars = question.length + (d.form === 'judge' ? 8 : values.reduce((n, v) => n + v.text.length, 0))
  return {
    id: `${lesson.id}/${d.id}`,
    tier: d.tier,
    form: d.form,
    lessonId: lesson.id,
    lessonOrder: lesson.order ?? 0,
    lessonTitle: lesson.title[locale],
    context: (d.context ?? lesson.title)[locale],
    question,
    values,
    good: values.findIndex((v) => v.ok),
    explanation: d.explanation[locale],
    read: Math.min(16, Math.max(6.5, 3.5 + chars / 15)),
  }
}

/** The same question with its answers on other lanes: the second time, knowing the lane is not enough. */
export function relane(q: TrainQuestion): TrainQuestion {
  const closed = q.values.find((v) => v.empty)
  let values: TrainValue[]
  if (closed) {
    // true and false keep their reading order
    values = q.values.filter((v) => !v.empty)
    values.splice(Math.floor(Math.random() * 3), 0, closed)
  } else values = shuffle(q.values)
  return { ...q, values, good: values.findIndex((v) => v.ok) }
}

/** Every question the train can ask for a grade (tests and counts). */
export function questionBank(gradeId: string, locale: Locale): TrainQuestion[] {
  return getRevisionLessons(gradeId).flatMap((l) => draftsOf(l).map((d) => resolve(l, d, locale)))
}

/**
 * One run: every question of the grade, from the simplest to the hardest (simple questions, true or false, three
 * answers, hard ones), each group turning through the lessons from the first to the latest.
 * Questions not asked yet (`seen`) come first in their group, so playing again brings new ones.
 */
export function buildRun(gradeId: string, locale: Locale, seen: ReadonlySet<string>): TrainQuestion[] {
  return inOrder(getRevisionLessons(gradeId).map((lesson) => ({ lesson, drafts: draftsOf(lesson) })), locale, seen)
}

/** One run of a single lesson, in the same order; it ends with what to learn from the lesson. */
export function buildLessonRun(lesson: Lesson, locale: Locale, seen: ReadonlySet<string>): TrainQuestion[] {
  return inOrder([{ lesson, drafts: lessonDrafts(lesson) }], locale, seen)
}

export const lessonRunLength = (lesson: Lesson) => lessonDrafts(lesson).length

function inOrder(pools: { lesson: Lesson; drafts: Draft[] }[], locale: Locale, seen: ReadonlySet<string>): TrainQuestion[] {
  const groups: ((d: Draft) => boolean)[] = [
    (d) => d.tier === 1 && d.form === 'pick',
    (d) => d.tier === 1 && d.form === 'judge',
    (d) => d.tier === 2,
    (d) => d.tier === 3 && !d.last,
    (d) => d.tier === 3 && Boolean(d.last),
  ]
  return groups.flatMap((inGroup, g) => {
    const rows = pools.map(({ lesson, drafts }) => {
      const list = drafts.filter(inGroup)
      // the simple ones keep their order in data/revision.ts
      const mixed = g === 0 ? list : shuffle(list)
      const asked = (d: Draft) => seen.has(`${lesson.id}/${d.id}`)
      return { lesson, list: [...mixed.filter((d) => !asked(d)), ...mixed.filter(asked)] }
    })
    const rounds = Math.max(0, ...rows.map((r) => r.list.length))
    return Array.from({ length: rounds }, (_, i) => rows.flatMap(({ lesson, list }) => (list[i] ? [resolve(lesson, list[i], locale)] : []))).flat()
  })
}
