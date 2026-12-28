// Magic UI TextAnimate (adapted): word-by-word blur-in.
import { motion, useReducedMotion } from 'motion/react'
export function TextAnimate({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion()
  if (reduce) return <span className={className}>{text}</span>
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.05 * i, duration: 0.4 }}
          className="inline-block"
        >
          {w}
          {i < text.split(' ').length - 1 ? '\u00a0' : ''}
        </motion.span>
      ))}
    </span>
  )
}
