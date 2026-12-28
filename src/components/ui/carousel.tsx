// shadcn/ui Carousel pattern on embla-carousel-react.
import * as React from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Button } from './button'
type CarouselApi = UseEmblaCarouselType[1]
const Ctx = React.createContext<{
  api: CarouselApi
  scrollPrev: () => void
  scrollNext: () => void
  canPrev: boolean
  canNext: boolean
} | null>(null)
export function Carousel({ children, className }: { children: React.ReactNode; className?: string }) {
  const [ref, api] = useEmblaCarousel({ align: 'start' })
  const [canPrev, setCanPrev] = React.useState(false)
  const [canNext, setCanNext] = React.useState(false)
  const onSelect = React.useCallback(() => {
    if (!api) return
    setCanPrev(api.canScrollPrev())
    setCanNext(api.canScrollNext())
  }, [api])
  React.useEffect(() => {
    if (!api) return
    onSelect()
    api.on('select', onSelect)
    api.on('reInit', onSelect)
    return () => {
      api.off('select', onSelect)
    }
  }, [api, onSelect])
  return (
    <Ctx.Provider
      value={{ api, scrollPrev: () => api?.scrollPrev(), scrollNext: () => api?.scrollNext(), canPrev, canNext }}
    >
      <div className={cn('relative', className)} role="region" aria-roledescription="carousel" aria-label="Featured">
        <div ref={ref} className="overflow-hidden">
          <ul className="-ml-4 flex">{children}</ul>
        </div>
      </div>
    </Ctx.Provider>
  )
}
export function CarouselItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <li
      aria-roledescription="slide"
      className={cn('min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/2 lg:basis-1/3', className)}
    >
      {children}
    </li>
  )
}
function useCarousel() {
  const c = React.useContext(Ctx)
  if (!c) throw new Error('Carousel context')
  return c
}
export function CarouselPrevious({ className }: { className?: string }) {
  const { scrollPrev, canPrev } = useCarousel()
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Previous slide"
      disabled={!canPrev}
      onClick={scrollPrev}
      className={cn('absolute top-1/2 -left-3 z-10 -translate-y-1/2 bg-background shadow', className)}
    >
      <ArrowLeft />
    </Button>
  )
}
export function CarouselNext({ className }: { className?: string }) {
  const { scrollNext, canNext } = useCarousel()
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Next slide"
      disabled={!canNext}
      onClick={scrollNext}
      className={cn('absolute top-1/2 -right-3 z-10 -translate-y-1/2 bg-background shadow', className)}
    >
      <ArrowRight />
    </Button>
  )
}
