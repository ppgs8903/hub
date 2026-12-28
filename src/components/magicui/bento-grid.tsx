// Magic UI BentoGrid (adapted).
import { cn } from '../../lib/utils'
export function BentoGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn('grid auto-rows-[minmax(10rem,auto)] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4', className)}
    >
      {children}
    </div>
  )
}
export function BentoCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-3xl border bg-background shadow-sm transition hover:shadow-md',
        className,
      )}
    >
      {children}
    </div>
  )
}
