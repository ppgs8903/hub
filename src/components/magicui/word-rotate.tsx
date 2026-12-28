// Magic UI WordRotate (adapted).
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/utils'
export function WordRotate({ words, className }: { words: string[]; className?: string }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2400)
    return () => clearInterval(id)
  }, [words.length, reduce])
  return (
    <span className={cn('relative inline-block overflow-hidden align-bottom', className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          className="inline-block"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
