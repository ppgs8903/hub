'use client'

// Magic UI BlurFade, adapted: respects prefers-reduced-motion via motion's
// useReducedMotion; content is never hidden when motion is reduced.
import { useRef } from 'react'
import { motion, useInView, useReducedMotion, type UseInViewOptions } from 'motion/react'

type MarginType = UseInViewOptions['margin']

interface BlurFadeProps {
  children: React.ReactNode
  className?: string
  variant?: {
    hidden: { y: number }
    visible: { y: number }
  }
  duration?: number
  delay?: number
  offset?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  inView?: boolean
  inViewMargin?: MarginType
  blur?: string
}

export function BlurFade({
  children,
  className,
  variant,
  duration = 0.4,
  delay = 0,
  offset = 6,
  direction = 'down',
  inView = true,
  inViewMargin = '-50px',
  blur = '6px',
}: BlurFadeProps) {
  const ref = useRef(null)
  // Animate on mount instead of gating on IntersectionObserver: with static
  // prerendering, content must never stay hidden if IO does not fire.
  void useInView
  void inView
  void inViewMargin
  const reduceMotion = useReducedMotion()
  const isInView = true

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  const defaultVariants = {
    hidden: {
      [direction === 'left' || direction === 'right' ? 'x' : 'y']:
        direction === 'right' || direction === 'down' ? -offset : offset,
      opacity: 0,
      filter: `blur(${blur})`,
    },
    visible: {
      [direction === 'left' || direction === 'right' ? 'x' : 'y']: 0,
      opacity: 1,
      filter: 'blur(0px)',
    },
  }
  const combinedVariants = variant ?? defaultVariants

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      exit="hidden"
      variants={combinedVariants}
      transition={{ delay: 0.04 + delay, duration, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
