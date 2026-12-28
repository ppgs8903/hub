'use client'

// Magic UI MagicCard, restrained per Vercel DESIGN.md: no colored spotlight
// glow — hover is only a subtle shadow shift (template-style).
import React from 'react'

import { cn } from '../../lib/utils'

interface MagicCardProps {
  children?: React.ReactNode
  className?: string
  gradientSize?: number
  gradientColor?: string
  gradientOpacity?: number
  gradientFrom?: string
  gradientTo?: string
}

export function MagicCard({ children, className }: MagicCardProps) {
  return (
    <div
      className={cn(
        'group relative flex size-full overflow-hidden rounded-xl border bg-card text-card-foreground shadow-[0_0_0_1px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-md',
        className,
      )}
    >
      <div className="relative z-10 flex-1">{children}</div>
    </div>
  )
}
