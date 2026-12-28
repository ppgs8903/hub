'use client'

// Magic UI AnimatedGradientText, adapted: gradient stops are Vercel brand
// tokens (purple / pink / teal) only.
import { motion, useReducedMotion } from 'motion/react'

import { cn } from '../../lib/utils'

export function AnimatedGradientText({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion()
  return (
    <span
      className={cn(
        'relative mx-auto flex max-w-fit flex-row items-center justify-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition-shadow duration-500 ease-out [--bg-size:300%]',
        className,
      )}
    >
      <div
        className={cn(
          'absolute inset-0 block h-full w-full [border-radius:inherit] bg-gradient-to-r from-brand-purple via-brand-pink to-brand-teal bg-[length:var(--bg-size)_100%] ![mask-composite:subtract] p-[1px] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]',
          !reduceMotion && 'motion-safe:animate-gradient',
        )}
      />
      {children}
    </span>
  )
}

export { motion }
