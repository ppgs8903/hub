// Magic UI AnimatedList (adapted): items fade/slide in sequence.
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/utils'
export function AnimatedList({ children, className }: { children: React.ReactNode[]; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {children.map((c, i) =>
        reduce ? (
          <div key={i}>{c}</div>
        ) : (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15 + i * 0.14, duration: 0.4, ease: 'easeOut' }}
          >
            {c}
          </motion.div>
        ),
      )}
    </div>
  )
}
