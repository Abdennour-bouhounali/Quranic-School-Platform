import { useState } from 'react'
import { Download } from 'lucide-react'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'
import { formatScore } from './format'
import { lessonUrl, type ReviewLesson } from './review'
import { downloadBlob, drawScoreCard } from './scoreCard'

type Props = { player: string; grade: string; best: number; lessons: ReviewLesson[]; className?: string }

/** Downloads the picture with the player's name and highest score, their level and the lessons to review. */
export function ScoreCardButton({ player, grade, best, lessons, className }: Props) {
  const { t, dir, locale } = useI18n()
  const [state, setState] = useState<'idle' | 'busy' | 'failed'>('idle')

  const download = async () => {
    setState('busy')
    try {
      const blob = await drawScoreCard({
        dir,
        grade,
        name: player,
        brand: t('app.brand'),
        game: t('train.title'),
        scoreLabel: t('train.best'),
        score: formatScore(best),
        reviewLabel: t('train.lessonsToReview'),
        lessons: lessons.map((l) => ({ title: `${t('train.lesson')} ${l.order}: ${l.title}`, url: lessonUrl(l.id) })),
        date: new Intl.DateTimeFormat(locale === 'ar' ? 'ar-DZ-u-nu-latn' : locale, { dateStyle: 'long' }).format(new Date()),
      })
      downloadBlob(blob, `${player.replace(/[\\/:*?"<>|]/g, '')}-${best}.png`)
      setState('idle')
    } catch {
      setState('failed')
    }
  }

  return (
    <>
      <button type="button" className={cn('btn-secondary', className)} onClick={() => void download()} disabled={state === 'busy'}>
        <Download className="h-5 w-5" aria-hidden /> {t('train.download')}
      </button>
      {state === 'failed' && (
        <p role="alert" className="text-sm text-ink-soft">
          {t('train.downloadFailed')}
        </p>
      )}
    </>
  )
}
