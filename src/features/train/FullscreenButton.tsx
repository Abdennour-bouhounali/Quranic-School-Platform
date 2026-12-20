import { useSyncExternalStore } from 'react'
import { Maximize, Minimize } from 'lucide-react'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

// The whole page goes full screen, so the menu, the run and the result stay in it.
// Some browsers (Safari on iPhone) cannot do it: the button is then not shown.

const supported = () => document.fullscreenEnabled === true
export const isFullscreen = () => document.fullscreenElement !== null

/** Must be called from a press; a refusal by the browser changes nothing for the game. */
export function enterFullscreen() {
  if (supported() && !isFullscreen()) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {})
}
export function leaveFullscreen() {
  if (isFullscreen()) document.exitFullscreen().catch(() => {})
}

const subscribe = (onChange: () => void) => {
  document.addEventListener('fullscreenchange', onChange)
  return () => document.removeEventListener('fullscreenchange', onChange)
}

export function FullscreenButton({ className }: { className?: string }) {
  const { t } = useI18n()
  const on = useSyncExternalStore(subscribe, isFullscreen)
  if (!supported()) return null
  const label = t(on ? 'train.exitFullscreen' : 'train.fullscreen')
  const Icon = on ? Minimize : Maximize
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={on ? leaveFullscreen : enterFullscreen}
      className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cream-deep bg-cream-soft text-emerald-deep shadow-soft', className)}
    >
      <Icon className="h-5 w-5" aria-hidden />
    </button>
  )
}
