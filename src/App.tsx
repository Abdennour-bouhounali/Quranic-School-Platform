import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import { getLesson, getLessonTrain } from '@/data'
import { useHashRoute } from '@/lib/useHashRoute'
import { HomePage } from '@/pages/HomePage'
import { LessonPage } from '@/pages/LessonPage'

// Loaded only when the game is opened.
const TrainGamePage = lazy(() => import('@/pages/TrainGamePage'))

export default function App() {
  const { route, navigate } = useHashRoute()
  const lesson = route.name === 'lesson' ? getLesson(route.lessonId) : undefined
  // an address without a train of its own falls back to the train of the grades
  const trainLesson = route.name === 'train' && route.lessonId && getLessonTrain(route.lessonId).length ? getLesson(route.lessonId) : undefined
  const openLesson = (lessonId: string) => navigate({ name: 'lesson', lessonId })

  return (
    // Honors the OS "reduce motion" setting for every Framer Motion animation.
    <MotionConfig reducedMotion="user">
      {route.name === 'train' ? (
        <Suspense fallback={<div className="h-full bg-mesh" />}>
          <TrainGamePage
            key={trainLesson?.id ?? 'grades'}
            lesson={trainLesson}
            onExit={() => navigate(trainLesson ? { name: 'lesson', lessonId: trainLesson.id } : { name: 'home' })}
            onOpenLesson={openLesson}
          />
        </Suspense>
      ) : lesson ? (
        <LessonPage
          key={lesson.id}
          lesson={lesson}
          onExit={() => navigate({ name: 'home' })}
          onOpenTrain={getLessonTrain(lesson.id).length ? () => navigate({ name: 'train', lessonId: lesson.id }) : undefined}
        />
      ) : (
        <HomePage onOpenLesson={openLesson} onOpenTrain={() => navigate({ name: 'train' })} />
      )}
    </MotionConfig>
  )
}
