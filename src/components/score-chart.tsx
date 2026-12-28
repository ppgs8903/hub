import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { scores } from '../lib/scores'

const fills = ['#d4d4d4', '#e5e5e5', '#f5f5f5', '#e5e5e5', '#f5f5f5', '#171717']

// Recharts score chart, client-only to keep static prerender clean
export function ScoreChart() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const data = scores.map((s) => ({ ...s, pct: Math.round((s.score / s.max) * 100) }))
  if (!mounted) return <div className="h-64 rounded-xl bg-surface" aria-hidden />
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid stroke="#e5e3df" vertical={false} />
          <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#5d5b54' }} axisLine={false} tickLine={false} />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 12, fill: '#5d5b54' }}
            axisLine={false}
            tickLine={false}
            unit="%"
          />
          <Tooltip
            formatter={(_v, _n, item) => [`${item.payload.score}/${item.payload.max} (${item.payload.pct}%)`, 'Score']}
          />
          <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
            {data.map((d, i) => (
              <Cell key={d.week} fill={fills[i % fills.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
