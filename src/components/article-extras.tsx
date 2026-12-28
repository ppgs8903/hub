import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'

// Reading progress bar (blog-template pattern), decorative
export function ReadingProgress() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
      <div className="h-full bg-primary transition-[width]" style={{ width: `${pct}%` }} />
    </div>
  )
}

export type TocItem = { id: string; label: string; children?: { id: string; label: string }[] }

// Left sticky table of contents with anchor links + scroll-spy.
// Mobile: collapsible <details> at the top of the article.
export function ArticleToc({ items }: { items: TocItem[] }) {
  const flat = items.flatMap((i) => [i, ...(i.children ?? [])])
  const [active, setActive] = useState<string>(flat[0]?.id ?? '')
  useEffect(() => {
    const headings = flat.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null)
    if (!headings.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      // Heading counts as current once it passes under the sticky header.
      { rootMargin: '-96px 0px -70% 0px' },
    )
    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const linkCls = (id: string, nested = false) =>
    `block rounded-md px-2.5 py-1.5 transition-colors hover:bg-surface hover:text-primary ${
      nested ? 'ml-3 text-[13px]' : 'text-sm font-medium'
    } ${active === id ? 'bg-surface font-semibold text-primary' : 'text-charcoal'}`

  const list = (
    <ul className="space-y-0.5">
      {items.map((i) => (
        <li key={i.id}>
          <a href={`#${i.id}`} aria-current={active === i.id ? 'location' : undefined} className={linkCls(i.id)}>
            {i.label}
          </a>
          {i.children && (
            <ul className="mt-0.5 space-y-0.5">
              {i.children.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    aria-current={active === c.id ? 'location' : undefined}
                    className={linkCls(c.id, true)}
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <>
      {/* Desktop: left sticky menu */}
      <aside className="sticky top-28 hidden self-start lg:block">
        <nav aria-label="Table of contents">
          <p className="px-2.5 text-xs font-semibold tracking-wide text-steel uppercase">On this page</p>
          <div className="mt-2.5">{list}</div>
        </nav>
      </aside>
      {/* Mobile: collapsible menu above the article */}
      <details className="mb-8 rounded-2xl border bg-surface px-4 py-3 lg:hidden">
        <summary className="cursor-pointer text-sm font-semibold">On this page</summary>
        <nav aria-label="Table of contents" className="mt-2">
          {list}
        </nav>
      </details>
    </>
  )
}

export function PrevNext() {
  return (
    <nav className="mt-12 grid gap-4 border-t pt-8 sm:grid-cols-2" aria-label="More posts">
      <Link to="/blog" className="rounded-2xl border bg-surface p-5 hover:bg-accent">
        <span className="flex items-center gap-1.5 text-sm text-slate">
          <ArrowLeft className="size-4" /> Previous
        </span>
        <span className="mt-1 block font-semibold">All blog posts</span>
      </Link>
      <Link to="/certificates" className="rounded-2xl border bg-surface p-5 text-right hover:bg-accent">
        <span className="flex items-center justify-end gap-1.5 text-sm text-slate">
          Next <ArrowRight className="size-4" />
        </span>
        <span className="mt-1 block font-semibold">The certificate</span>
      </Link>
    </nav>
  )
}
