import { useEffect, useState } from 'react'
import { MagicCard } from './ui/magic-card'
import { BlurFade } from './magicui/blur-fade'
import { HoverCard, HoverCardContent, HoverCardTrigger } from './ui/hover-card'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, LayoutGrid, List, Rows3 } from 'lucide-react'
import { Badge } from './ui/badge'
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group'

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
    <ToggleGroup
      type="single"
      value={layout}
      onValueChange={(v) => v && onChange(v as Layout)}
      aria-label={label}
      className="rounded-full border bg-background p-1"
    >
      {opts.map(([value, Icon, text]) => (
        <ToggleGroupItem key={value} value={value} aria-label={text} className="!rounded-full px-3.5 data-[state=on]:bg-[#00684a] data-[state=on]:text-white">
          <Icon className="size-4" /> {text}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

const wrap: Record<Layout, string> = {
  grid: 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
  list: 'flex flex-col gap-4',
  masonry: 'columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid',
}



type Project = { name: string; cat: string; desc: string; url: string; img: string; alt: string }

export function ProjectCards({ projects, layout }: { projects: readonly Project[]; layout: Layout }) {
  return (
    <div className={wrap[layout]}>
      {projects.map((p, i) =>
        layout === 'list' ? (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group flex rounded-xl border border-[#e1e5e8] bg-white transition-shadow hover:shadow-[0_4px_12px_rgba(0,30,43,0.08)] dark:border-white/10 dark:bg-[#0a0a0a] overflow-hidden">
            <img src={p.img} alt={p.alt} loading="lazy" className="h-auto transition-transform duration-700 ease-out group-hover:scale-105 w-40 shrink-0 object-cover sm:w-64" />
            <div className="p-6">
              <span className="flex items-center justify-between"><h3 className="text-lg font-medium text-[#001e2b] dark:text-white">{p.name}</h3><ArrowUpRight className="size-4 text-steel" /></span>
              <p className="mt-1 text-sm text-slate">{p.desc}</p>
              <Badge variant="secondary" className="mt-4 rounded-full bg-[#e3fcef] dark:bg-[#0f2a20] px-2.5 py-0.5 text-[13px] font-semibold text-[#00684a] dark:text-[#00ed64]">{p.cat}</Badge>
            </div>
          </a>
        ) : (
          <BlurFade key={p.name} delay={0.08*(i%3)}><MagicCard gradientColor="#00ed64" gradientOpacity={0.14} gradientFrom="#00ed64" gradientTo="#00684a" className="overflow-hidden rounded-xl border-[#e1e5e8] dark:border-white/10 bg-white dark:bg-[#0a0a0a] p-0 shadow-none">
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="relative block overflow-hidden">
              <img src={p.img} alt={p.alt} loading="lazy" className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${layout === 'masonry' ? (i % 3 === 0 ? 'h-64' : i % 3 === 1 ? 'h-40' : 'h-52') : 'h-44'}`} />
              <span className="absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-[#00684a] px-3 py-1.5 text-[13px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">Open project <ArrowUpRight className="size-4" /></span>
            </span>
            <div className="p-6">
              <span className="flex items-center justify-between"><h3 className="text-lg font-medium text-[#001e2b] dark:text-white">{p.name}</h3><ArrowUpRight className="size-4 text-steel transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00684a] dark:text-[#00ed64]" /></span>
              <p className="mt-1 text-sm text-slate">{p.desc}</p>
              <HoverCard openDelay={150}><HoverCardTrigger asChild><span><Badge variant="secondary" className="mt-4 rounded-full bg-[#e3fcef] dark:bg-[#0f2a20] px-2.5 py-0.5 text-[13px] font-semibold text-[#00684a] dark:text-[#00ed64]">{p.cat}</Badge></span></HoverCardTrigger><HoverCardContent className="w-72"><p className="text-sm font-semibold text-[#001e2b] dark:text-white">{p.name}</p><p className="mt-1 text-sm text-slate">{p.desc}</p><p className="mt-2 text-[13px] font-semibold text-[#00684a] dark:text-[#00ed64]">{p.cat} · Open project</p></HoverCardContent></HoverCard>
            </div>
          </a>
          </MagicCard></BlurFade>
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
          <Link key={post.slug} to={`/blog/${post.slug}` as never} className="group flex rounded-xl border border-[#e1e5e8] bg-white transition-shadow hover:shadow-[0_4px_12px_rgba(0,30,43,0.08)] dark:border-white/10 dark:bg-[#0a0a0a] overflow-hidden">
            <span className="relative block w-40 shrink-0 overflow-hidden sm:w-64">
              <img src={`/hub/assets/${blogImg[post.slug] ?? 'blog-hub.jpg'}`} alt={`Cover image for blog post: ${post.title}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            </span>
            <div className="min-w-0 p-6">
              <p className="flex items-center justify-between text-xs text-steel"><time dateTime={post.date}>{post.date}</time><ArrowUpRight className="size-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00684a] dark:group-hover:text-[#00ed64]" /></p>
              <h3 className="mt-2 text-lg leading-snug font-medium text-balance text-[#001e2b] dark:text-white">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate">{post.desc}</p>
            </div>
          </Link>
        ) : (
          <BlurFade key={post.slug} delay={0.08*(i%3)} className="h-full"><MagicCard gradientColor="#00ed64" gradientOpacity={0.14} gradientFrom="#00ed64" gradientTo="#00684a" className="h-full overflow-hidden rounded-xl border-[#e1e5e8] dark:border-white/10 bg-white dark:bg-[#0a0a0a] p-0 shadow-none">
          <Link to={`/blog/${post.slug}` as never} className="group flex h-full flex-col">
            <span className="relative block overflow-hidden">
              <img src={`/hub/assets/${blogImg[post.slug] ?? 'blog-hub.jpg'}`} alt={`Cover image for blog post: ${post.title}`} loading="lazy" className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${layout === 'masonry' ? (i % 3 === 0 ? 'aspect-[4/3] object-top' : i % 3 === 1 ? 'aspect-[2/1] object-top' : 'aspect-[3/2] object-top') : 'aspect-video'}`} />
              <span className="absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-[#00684a] px-3 py-1.5 text-[13px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">Read article <ArrowUpRight className="size-4" /></span>
            </span>
            <div className="flex flex-1 flex-col p-6">
              <p className="flex items-center justify-between text-xs text-steel"><time dateTime={post.date}>{post.date}</time><ArrowUpRight className="size-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00684a] dark:group-hover:text-[#00ed64]" /></p>
              <h3 className="mt-2.5 text-lg leading-snug font-medium text-balance text-[#001e2b] dark:text-white">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate">{post.desc}</p>
            </div>
          </Link>
          </MagicCard></BlurFade>
        ),
      )}
    </div>
  )
}
