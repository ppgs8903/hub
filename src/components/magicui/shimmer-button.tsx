// Magic UI ShimmerButton (adapted, Vercel primary).
import { cn } from '../../lib/utils'
export function ShimmerButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-8 text-base font-semibold whitespace-nowrap text-white shadow-sm transition hover:bg-primary-pressed [&_svg]:size-4',
        className,
      )}
    >
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </span>
  )
}
