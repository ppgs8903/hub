import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, LayoutGrid, List, Rows3 } from 'lucide-react'
import { Badge } from './ui/badge'

export type Layout = 'grid' | 'list' | 'masonry'

export function useLayout(key: string) {
  const [layout, setLayout] = useState<Layout>('grid')
  useEffect(() => {
    const saved = localStorage.getItem(`hub-layout-${key}`)
    if (saved === 'grid' || saved === 'list' || saved === 'masonry') setLayout(saved)
  }, [key])
  const choose = (l: Layout) => {
    setLayout(l)
    localStorage.setItem(`hub-layout-${key}`, l)
  }
  return [layout, choose] as const
}

export function LayoutSwitch({ layout, onChange, label }: { layout: Layout; onChange: (l: Layout) => void; label: string }) {
  const opts: [Layout, typeof LayoutGrid, string][] = [
    ['grid', LayoutGrid, 'Grid'],
    ['list', List, 'List'],
    ['masonry', Rows3, 'Masonry'],
  ]
  return (
    <div className="inline-flex rounded-full border bg-card p-1" role="group" aria-label={label}>
      {opts.map(([value, Icon, text]) => (
        <button
          key={value}
          type="button"
          aria-pressed={layout === value}
          onClick={() => onChange(value)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${layout === value ? 'bg-[#00ED64] text-[#001E2B]' : 'text-slate hover:text-foreground'}`}
        >
          <Icon className="size-4" /> {text}
        </button>
      ))}
    </div>
  )
}

const wrap: Record<Layout, string> = {
  grid: 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3',
  list: 'flex flex-col gap-4',
  masonry: 'columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid',
}

type Project = { name: string; cat: string; desc: string; url: string; img: string; alt: string }

export function ProjectCards({ projects, layout }: { projects: Project[]; layout: Layout }) {
  return (
    <div className={wrap[layout]}>
      {projects.map((p, i) =>
        layout === 'list' ? (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group flex overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-lg">
            <img src={p.img} alt={p.alt} loading="lazy" className="h-auto w-40 shrink-0 object-cover sm:w-64" />
            <div className="p-5">
              <span className="flex items-center justify-between"><h3 className="font-semibold">{p.name}</h3><ArrowUpRight className="size-4 text-steel" /></span>
              <p className="mt-1 text-sm text-slate">{p.desc}</p>
              <Badge variant="secondary" className="mt-4 px-1.5 py-0 text-[10px]">{p.cat}</Badge>
            </div>
          </a>
        ) : (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
            <img src={p.img} alt={p.alt} loading="lazy" className={`w-full object-cover ${layout === 'masonry' ? (i % 3 === 0 ? 'h-64' : i % 3 === 1 ? 'h-40' : 'h-52') : 'h-44'}`} />
            <div className="p-5">
              <span className="flex items-center justify-between"><h3 className="font-semibold">{p.name}</h3><ArrowUpRight className="size-4 text-steel" /></span>
              <p className="mt-1 text-sm text-slate">{p.desc}</p>
              <Badge variant="secondary" className="mt-4 px-1.5 py-0 text-[10px]">{p.cat}</Badge>
            </div>
          </a>
        ),
      )}
    </div>
  )
}

type Post = { slug: string; title: string; desc: string; date: string }

export const blogImg: Record<string, string> = {
  'ai-coding-agents-claude-code-codex-mcp-workflow': 'blog-ai-agents.jpg',
  'md2x-articles-import-markdown-to-x': 'blog-md2x.jpg',
  'postlingo-translate-reddit-in-place': 'blog-postlingo.jpg',
  'pow-arcade-mini-game-collection': 'blog-pow.jpg',
  'logicoracly-iphone-app-and-console': 'blog-logicoracly.jpg',
  'certfolio-static-showcase-tanstack-start': 'blog-certfolio.jpg',
  'youtube-behind-the-scenes-storytelling': 'blog-youtube.jpg',
  'creator-topic-radar-japan-trends': 'blog-radar.jpg',
  'hub-architecture-tanstack-magic-ui': 'blog-hub.jpg',
}

export function PostCards({ posts, layout }: { posts: Post[]; layout: Layout }) {
  return (
    <div className={wrap[layout]}>
      {posts.map((post, i) =>
        layout === 'list' ? (
          <Link key={post.slug} to={`/blog/${post.slug}` as never} className="flex overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-lg">
            <img src={`/hub/assets/${blogImg[post.slug] ?? 'blog-hub.jpg'}`} alt={`Cover image for blog post: ${post.title}`} loading="lazy" className="h-auto w-40 shrink-0 object-cover sm:w-64" />
            <div className="p-5">
              <p className="text-xs text-steel"><time dateTime={post.date}>{post.date}</time></p>
              <h3 className="mt-2 font-semibold text-balance">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate">{post.desc}</p>
            </div>
          </Link>
        ) : (
          <Link key={post.slug} to={`/blog/${post.slug}` as never} className="block overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
            <img src={`/hub/assets/${blogImg[post.slug] ?? 'blog-hub.jpg'}`} alt={`Cover image for blog post: ${post.title}`} loading="lazy" className={`w-full object-cover ${layout === 'masonry' ? (i % 3 === 0 ? 'h-60' : i % 3 === 1 ? 'h-36' : 'h-48') : 'h-40'}`} />
            <div className="p-5">
              <p className="text-xs text-steel"><time dateTime={post.date}>{post.date}</time></p>
              <h3 className="mt-2 font-semibold text-balance">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate">{post.desc}</p>
            </div>
          </Link>
        ),
      )}
    </div>
  )
}
