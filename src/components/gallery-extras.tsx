import { useMemo, useRef, useState } from 'react'
import classNames from 'classnames'
import groupBy from 'lodash/groupBy'
import uniq from 'lodash/uniq'
import { DndContext, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core'
import { SortableContext, arrayMove, rectSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useVirtualizer } from '@tanstack/react-virtual'
import { useStore } from '@tanstack/react-store'
import { GripVertical } from 'lucide-react'
import { sites } from '../lib/sites'
import { densityStore, useUiStore } from '../lib/stores'
import { Badge } from './ui/badge'
import { Button } from './ui/button'

type Item = { id: string; name: string; kind: string; tint: string }
const items: Item[] = [
  { id: 'cert', name: 'gacco ga149 certificate', kind: 'Certificate', tint: 'bg-tint-lavender' },
  ...sites.map((s) => ({ id: s.key, name: s.name, kind: 'Website', tint: s.tint })),
]

function SortableCard({ item, compact }: { item: Item; compact: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id })
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={classNames(
        'flex items-center gap-3 rounded-xl border',
        item.tint,
        compact ? 'p-3' : 'p-5',
        isDragging && 'opacity-60 shadow-lg',
      )}
    >
      <button
        type="button"
        aria-label={`Drag ${item.name}`}
        className="cursor-grab touch-none text-steel"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="size-5" />
      </button>
      <div>
        <p className="font-semibold">{item.name}</p>
        <Badge variant="secondary" className="mt-1 bg-background/70">
          {item.kind}
        </Badge>
      </div>
    </div>
  )
}

// dnd-kit sortable + lodash grouping + TanStack Store density + Zustand order
export function GallerySorter() {
  const order = useUiStore((s) => s.galleryOrder)
  const setOrder = useUiStore((s) => s.setGalleryOrder)
  const density = useStore(densityStore)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))
  const ordered = useMemo(() => {
    const ids = order.length ? order : items.map((i) => i.id)
    return ids.map((id) => items.find((i) => i.id === id)!).filter(Boolean)
  }, [order])
  const kinds = uniq(items.map((i) => i.kind))
  const counts = groupBy(items, 'kind')
  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e
    if (!over || active.id === over.id) return
    const ids = ordered.map((i) => i.id)
    setOrder(arrayMove(ids, ids.indexOf(String(active.id)), ids.indexOf(String(over.id))))
  }
  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">Arrange the gallery</h2>
        <span className="text-sm text-slate">{kinds.map((k) => `${k}: ${counts[k].length}`).join(' · ')}</span>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="ml-auto"
          onClick={() => densityStore.setState((d) => (d === 'comfortable' ? 'compact' : 'comfortable'))}
        >
          Density: {density}
        </Button>
      </div>
      <p className="mt-2 text-sm text-slate">Drag cards to reorder (dnd-kit). Order is kept in a Zustand store.</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={ordered.map((i) => i.id)} strategy={rectSortingStrategy}>
          <div
            className={classNames('mt-5 grid sm:grid-cols-2 lg:grid-cols-3', density === 'compact' ? 'gap-3' : 'gap-5')}
          >
            {ordered.map((item) => (
              <SortableCard key={item.id} item={item} compact={density === 'compact'} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </section>
  )
}

// TanStack Virtual: virtualized index list example
export function VirtualIndex() {
  const rows = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => {
        const base = items[i % items.length]
        return { id: i, label: `${base.name} — index entry ${i + 1}`, kind: base.kind }
      }),
    [],
  )
  const parentRef = useRef<HTMLDivElement>(null)
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 44,
  })
  const [open, setOpen] = useState(false)
  return (
    <section className="mt-14">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">Gallery index</h2>
        <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(!open)}>
          {open ? 'Hide' : 'Show'} virtual list
        </Button>
      </div>
      <p className="mt-2 text-sm text-slate">TanStack Virtual renders only visible rows of this 60-entry index.</p>
      {open && (
        <div ref={parentRef} className="mt-5 h-72 overflow-auto rounded-xl border bg-surface">
          <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
            {virtualizer.getVirtualItems().map((vi) => (
              <div
                key={vi.key}
                className="absolute top-0 left-0 flex w-full items-center justify-between border-b px-4 text-sm"
                style={{ height: vi.size, transform: `translateY(${vi.start}px)` }}
              >
                <span>{rows[vi.index].label}</span>
                <Badge variant="secondary">{rows[vi.index].kind}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
