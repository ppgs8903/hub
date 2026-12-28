// Magic UI Marquee (adapted): CSS animation, pause on hover, reduced-motion safe.
import { cn } from '../../lib/utils'
export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
}: {
  children: React.ReactNode
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
}) {
  return (
    <div className={cn('group flex overflow-hidden [--duration:32s] [--gap:1rem]', className)}>
      {[0, 1].map((i) => (
        <ul
          key={i}
          aria-hidden={i === 1}
          className={cn(
            'flex shrink-0 animate-marquee items-stretch gap-[var(--gap)] pr-[var(--gap)] [will-change:transform] [backface-visibility:hidden] motion-reduce:animate-none',
            pauseOnHover && 'group-hover:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </ul>
      ))}
    </div>
  )
}
