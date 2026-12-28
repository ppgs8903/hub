import { useState } from 'react'
import { ArrowUpDown } from 'lucide-react'
import {
  getCoreRowModel,
  getSortedRowModel,
  legacyCreateColumnHelper,
  useLegacyTable,
} from '@tanstack/react-table/legacy'
import { flexRender } from '@tanstack/react-table/flex-render'

type SortingState = { id: string; desc: boolean }[]
import { scores } from '../lib/scores'

type Row = (typeof scores)[number] & { pct: number }
const col = legacyCreateColumnHelper<Row>()
const columns = [
  col.accessor('week', { header: 'Section' }),
  col.accessor('score', { header: 'Score' }),
  col.accessor('max', { header: 'Max' }),
  col.accessor('pct', { header: '%', cell: (c: { getValue: () => number }) => `${c.getValue()}%` }),
]

// TanStack Table: sortable score overview
export function ScoreTable() {
  const [sorting, setSorting] = useState<SortingState>([])
  const data = scores.map((s) => ({ ...s, pct: Math.round((s.score / s.max) * 100) }))
  const table = useLegacyTable({
    data,
    columns: columns as never,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })
  return (
    <div className="overflow-hidden rounded-xl border">
      <table className="w-full text-sm">
        <thead className="bg-surface">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th key={h.id} className="px-4 py-2.5 text-left font-semibold">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 hover:text-primary"
                    onClick={h.column.getToggleSortingHandler()}
                  >
                    {flexRender(h.column.columnDef.header, h.getContext())}
                    <ArrowUpDown className="size-3.5 text-steel" />
                  </button>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((r) => (
            <tr key={r.id} className="border-t">
              {r.getVisibleCells().map((c) => (
                <td key={c.id} className="px-4 py-2.5">
                  {flexRender(c.column.columnDef.cell, c.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
