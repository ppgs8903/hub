import { useEffect, useState, type ReactNode } from 'react'
import { Moon, Sun } from 'lucide-react'

// Magic UI core components actually used on this site (Vercel tokens).
// Low-frequency decorative components were removed — do not re-add stacking.

export function AnimatedThemeToggler() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])
  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border bg-surface transition hover:bg-accent"
      onClick={() => {
        const next = !dark
        setDark(next)
        document.documentElement.classList.toggle('dark', next)
        window.localStorage.setItem('certfolio-theme', next ? 'dark' : 'light')
      }}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}

export function SafariFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex items-center gap-3 border-b bg-surface px-4 py-2.5">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-brand-pink" />
          <i className="size-2.5 rounded-full bg-brand-yellow" />
          <i className="size-2.5 rounded-full bg-brand-teal" />
        </span>
        <span className="truncate rounded-md bg-background px-3 py-1 text-xs text-slate">{url}</span>
      </div>
      {children}
    </div>
  )
}

export function Lens({ src, alt }: { src: string; alt: string }) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  return (
    <div
      className="relative overflow-hidden"
      onMouseLeave={() => setPos(null)}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
      }}
    >
      <img
        src={src}
        alt={alt}
        width={2339}
        height={1654}
        className="block h-auto w-full"
        loading="lazy"
        decoding="async"
      />
      {pos && (
        <div
          aria-hidden
          className="pointer-events-none absolute size-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-primary shadow-xl"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            backgroundImage: `url(${src})`,
            backgroundSize: '300%',
            backgroundPosition: `${pos.x}% ${pos.y}%`,
          }}
        />
      )}
    </div>
  )
}

export function AnimatedCircularProgressBar({ value, label }: { value: number; label: string }) {
  const r = 52
  const c = 2 * Math.PI * r
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="128" height="128" viewBox="0 0 128 128" role="img" aria-label={`${label} ${value}%`}>
        <circle cx="64" cy="64" r={r} fill="none" stroke="#e5e3df" strokeWidth="10" />
        <circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke="#171717"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
          transform="rotate(-90 64 64)"
        />
      </svg>
      <span className="absolute text-center">
        <span className="block text-2xl font-bold">{value}%</span>
        <span className="text-xs text-slate">{label}</span>
      </span>
    </div>
  )
}

export function ConfettiBurst({ fire }: { fire: boolean }) {
  if (!fire) return null
  const colors = ['#171717', '#888888', '#4d4d4d', '#ebebeb', '#a1a1a1']
  return (
    <span aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {Array.from({ length: 40 }, (_, i) => (
        <i
          key={i}
          className="absolute top-0 block h-2.5 w-1.5 motion-safe:animate-[confetti_1.6s_ease-in_forwards]"
          style={{
            left: `${(i * 37) % 100}%`,
            background: colors[i % colors.length],
            animationDelay: `${(i % 10) * 0.06}s`,
          }}
        />
      ))}
    </span>
  )
}
export function Dock({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav
      aria-label="Quick links"
      className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full border bg-background/85 p-1.5 shadow-lg backdrop-blur md:hidden"
    >
      {items.map((i) => (
        <a
          key={i.href}
          href={i.href}
          className="rounded-full px-3.5 py-1.5 text-sm font-medium transition hover:bg-accent"
        >
          {i.label}
        </a>
      ))}
    </nav>
  )
}
