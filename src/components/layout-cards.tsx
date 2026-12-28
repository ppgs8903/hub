import { useEffect, useState } from 'react'
import { MagicCard } from './ui/magic-card'
import { BlurFade } from './ui/blur-fade'
import { HoverCard, HoverCardContent, HoverCardTrigger } from './ui/hover-card'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, ChevronLeft, ChevronRight, LayoutGrid, List, Rows3 } from 'lucide-react'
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
    <div className="inline-flex rounded-full border border-[#e1e5e8] bg-white p-1" role="group" aria-label={label}>
      {opts.map(([value, Icon, text]) => (
        <button
          key={value}
          type="button"
          aria-pressed={layout === value}
          onClick={() => onChange(value)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${layout === value ? 'bg-[#00684a] text-white' : 'text-slate hover:text-foreground'}`}
        >
          <Icon className="size-4" /> {text}
        </button>
      ))}
    </div>
  )
}

const wrap: Record<Layout, string> = {
  grid: 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
  list: 'flex flex-col gap-4',
  masonry: 'columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid',
}



type Project = { name: string; cat: string; desc: string; url: string; img: string; alt: string }

function ProjectCarouselCell({ projects }: { projects: Project[] }) {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIdx((v) => (v + 1) % projects.length), 3000)
    return () => clearInterval(id)
  }, [paused, projects.length])
  const p = projects[idx]
  const go = (d: number) => setIdx((v) => (v + d + projects.length) % projects.length)
  return (
    <div
      className="group relative block overflow-hidden rounded-xl bg-[#001e2b] shadow-[0_12px_24px_-4px_rgba(0,30,43,0.25)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured projects carousel"
    >
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
        <img key={p.name} src={p.img} alt={p.alt} loading="lazy" className="h-52 w-full object-cover transition-opacity duration-500" />
        <div className="p-6">
          <span className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-white">{p.name}</h3>
            <ArrowUpRight className="size-4 text-[#00ed64]" />
          </span>
          <p className="mt-1 line-clamp-2 text-sm text-[#c8d6cf]">{p.desc}</p>
          <Badge variant="secondary" className="mt-4 rounded-full bg-[#00684a] px-2.5 py-0.5 text-[13px] font-semibold text-white">{p.cat}</Badge>
        </div>
      </a>
      <button type="button" aria-label="Previous project" onClick={() => go(-1)} className="absolute top-[70px] left-2 flex size-8 items-center justify-center rounded-full bg-[#00684a] text-white hover:bg-[#00563d]">
        <ChevronLeft className="size-5" />
      </button>
      <button type="button" aria-label="Next project" onClick={() => go(1)} className="absolute top-[70px] right-2 flex size-8 items-center justify-center rounded-full bg-[#00684a] text-white hover:bg-[#00563d]">
        <ChevronRight className="size-5" />
      </button>
      <div className="absolute right-0 bottom-3 left-0 flex justify-center gap-1.5">
        {projects.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-label={`Show ${item.name}`}
            aria-current={i === idx}
            onClick={() => setIdx(i)}
            className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-5 bg-[#00ed64]' : 'w-1.5 bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  )
}

export function ProjectCards({ projects, layout }: { projects: Project[]; layout: Layout }) {
  const mid = Math.floor(projects.length / 2)
  return (
    <div className={wrap[layout]}>
      {projects.map((p, i) =>
        layout === 'grid' && i === mid ? (
          <ProjectCarouselCell key="project-carousel" projects={projects} />
        ) : (
        layout === 'list' ? (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group flex podx-card overflow-hidden">
            <img src={p.img} alt={p.alt} loading="lazy" className="h-auto transition-transform duration-700 ease-out group-hover:scale-105 w-40 shrink-0 object-cover sm:w-64" />
            <div className="p-6">
              <span className="flex items-center justify-between"><h3 className="text-lg font-medium text-[#001e2b]">{p.name}</h3><ArrowUpRight className="size-4 text-steel" /></span>
              <p className="mt-1 text-sm text-slate">{p.desc}</p>
              <Badge variant="secondary" className="mt-4 rounded-full bg-[#e3fcef] px-2.5 py-0.5 text-[13px] font-semibold text-[#00684a]">{p.cat}</Badge>
            </div>
          </a>
        ) : (
          <BlurFade key={p.name} delay={0.08*(i%3)} inView><MagicCard gradientColor="#00ed64" gradientOpacity={0.14} gradientFrom="#00ed64" gradientTo="#00684a" className="overflow-hidden rounded-xl border-[#e1e5e8] bg-white p-0 shadow-none">
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="relative block overflow-hidden">
              <img src={p.img} alt={p.alt} loading="lazy" className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${layout === 'masonry' ? (i % 3 === 0 ? 'h-64' : i % 3 === 1 ? 'h-40' : 'h-52') : 'h-44'}`} />
              <span className="absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-[#00684a] px-3 py-1.5 text-[13px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">Open project <ArrowUpRight className="size-4" /></span>
            </span>
            <div className="p-6">
              <span className="flex items-center justify-between"><h3 className="text-lg font-medium text-[#001e2b]">{p.name}</h3><ArrowUpRight className="size-4 text-steel transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00684a]" /></span>
              <p className="mt-1 text-sm text-slate">{p.desc}</p>
              <HoverCard openDelay={150}><HoverCardTrigger asChild><span><Badge variant="secondary" className="mt-4 rounded-full bg-[#e3fcef] px-2.5 py-0.5 text-[13px] font-semibold text-[#00684a]">{p.cat}</Badge></span></HoverCardTrigger><HoverCardContent className="w-72"><p className="text-sm font-semibold text-[#001e2b]">{p.name}</p><p className="mt-1 text-sm text-slate">{p.desc}</p><p className="mt-2 text-[13px] font-semibold text-[#00684a]">{p.cat} · Open project</p></HoverCardContent></HoverCard>
            </div>
          </a>
          </MagicCard></BlurFade>
        )),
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
          <Link key={post.slug} to={`/blog/${post.slug}` as never} className="flex podx-card overflow-hidden">
            <img src={`/hub/assets/${blogImg[post.slug] ?? 'blog-hub.jpg'}`} alt={`Cover image for blog post: ${post.title}`} loading="lazy" className="h-auto transition-transform duration-700 ease-out group-hover:scale-105 w-40 shrink-0 object-cover sm:w-64" />
            <div className="p-6">
              <p className="text-xs text-steel"><time dateTime={post.date}>{post.date}</time></p>
              <h3 className="mt-2 text-lg font-medium text-balance text-[#001e2b]">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate">{post.desc}</p>
            </div>
          </Link>
        ) : (
          <BlurFade key={post.slug} delay={0.08*(i%3)} inView><MagicCard gradientColor="#00ed64" gradientOpacity={0.14} gradientFrom="#00ed64" gradientTo="#00684a" className="overflow-hidden rounded-xl border-[#e1e5e8] bg-white p-0 shadow-none">
          <Link to={`/blog/${post.slug}` as never} className="group block">
            <span className="relative block overflow-hidden">
              <img src={`/hub/assets/${blogImg[post.slug] ?? 'blog-hub.jpg'}`} alt={`Cover image for blog post: ${post.title}`} loading="lazy" className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${layout === 'masonry' ? (i % 3 === 0 ? 'h-60' : i % 3 === 1 ? 'h-36' : 'h-48') : 'h-40'}`} />
              <span className="absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-[#00684a] px-3 py-1.5 text-[13px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">Read article <ArrowUpRight className="size-4" /></span>
            </span>
            <div className="p-6">
              <p className="text-xs text-steel"><time dateTime={post.date}>{post.date}</time></p>
              <h3 className="mt-2 text-lg font-medium text-balance text-[#001e2b]">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate">{post.desc}</p>
            </div>
          </Link>
          </MagicCard></BlurFade>
        ),
      )}
    </div>
  )
}
