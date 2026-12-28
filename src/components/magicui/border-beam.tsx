// Magic UI BorderBeam (adapted): light beam travelling the card border.
import { cn } from '../../lib/utils'
export function BorderBeam({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-transparent motion-reduce:hidden',
        '[background:linear-gradient(transparent,transparent)_padding-box,conic-gradient(from_var(--beam-angle,0deg),transparent_0deg,var(--notion-brand-purple)_45deg,var(--notion-brand-pink)_75deg,transparent_115deg)_border-box]',
        '[animation:cf-beam_5s_linear_infinite]',
        className,
      )}
    >
      <style>{`@property --beam-angle{syntax:'<angle>';initial-value:0deg;inherits:false}@keyframes cf-beam{to{--beam-angle:360deg}}`}</style>
    </span>
  )
}
