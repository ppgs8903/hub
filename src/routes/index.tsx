import { useRef } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import Autoplay from 'embla-carousel-autoplay'
import { ArrowRight, ArrowUpRight, BookOpenText, Play, Sparkles } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { Card, CardDescription, CardTitle } from '../components/ui/card'
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel'
import { Marquee } from '../components/magicui/marquee'
import { MagicCard } from '../components/ui/magic-card'
import { ShimmerButton } from '../components/ui/shimmer-button'
import { InteractiveHoverButton } from '../components/ui/interactive-hover-button'
import { BorderBeam } from '../components/ui/border-beam'
import { projects, posts, videos } from '../data/hub'
import { LayoutSwitch, PostCards, ProjectCards, useLayout } from '../components/layout-cards'
import { jsonLd, seo } from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () => ({
    ...seo('/', 'ppgs8903 — Full-Stack Developer, Game Maker, YouTuber | Projects & Blog', 'ppgs8903 hub: a full-stack developer, game maker and YouTuber building small products with AI coding agents (Claude Code, Codex, MCP), TypeScript, Java, Docker and Cloudflare. All projects, blog posts and videos in one place.'),
    scripts: jsonLd({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'ppgs8903 projects', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.url })) }),
  }),
  component: Home,
})

const skills: [string, string][] = [["656bfde99b7e.svg","Claude Code - AI coding agent icon"],["86752c02b3b2.svg","Cursor - AI code editor icon"],["7298e14fd8b0.svg","GitHub Copilot - AI pair programmer icon"],["e1827e66bdf3.svg","AI Agents - autonomous AI workflows icon"],["9d292d36db5a.svg","LLM - large language models icon"],["f44466bcc02f.svg","RAG - retrieval-augmented generation icon"],["df04142dc07c.svg","Python programming language icon"],["7a33f8eff2c1.svg","PyTorch - machine learning framework icon"],["a9de7387d43a.svg","Hugging Face - AI models and datasets icon"],["091e919560fc.svg","TypeScript programming language icon"],["bf412d45c315.svg","JavaScript programming language icon"],["c286407a4d29.svg","React - front-end UI library icon"],["52b3134c49da.svg","HTML5 - web markup language icon"],["396f20a6bd05.svg","CSS3 - web styling language icon"],["5732040f2cd0.svg","Node.js - JavaScript runtime icon"],["741d9eb41898.svg","Java programming language icon"],["6b92bc043643.svg","Cloudflare - CDN, DNS and edge platform icon"],["c4a45e739e5d.svg","Docker - container platform icon"],["6645571cf7dc.svg","Kubernetes - container orchestration icon"],["48f307d83500.svg","Linux operating system icon"],["936e7422db01.svg","PostgreSQL relational database icon"],["b4512984bf1c.svg","Redis in-memory data store icon"],["b403e9207eaa.svg","Nginx web server and reverse proxy icon"],["e5a781569b9c.svg","Git version control icon"],["171758d14875.svg","GitHub - code hosting and collaboration icon"],["c93f9f89d0f7.svg","Codex by OpenAI - AI coding agent icon"],["ec27ae99b240.svg","MCP - Model Context Protocol for AI tools icon"]]
const marqueeItems = ['Claude Code','Codex','MCP','AI coding agents','POW! ARCADE','PostLingo','md2x-articles','LogicOracly','Certfolio','世界有點料','TypeScript','Java','Docker','Cloudflare']

function Home() {
  const { t } = useTranslation()
  const autoplay = useRef(Autoplay({ delay: 4000, stopOnInteraction: true }))
  const [projLayout, setProjLayout] = useLayout('projects')
  const [blogLayout, setBlogLayout] = useLayout('blog')
  const stats: [string, string, string][] = [
    [String(projects.length), 'Projects shipped', '92%'],
    [String(posts.length), 'Blog posts', '84%'],
    ['3', 'GitHub stars', '46%'],
    ['27', 'AI stack & tools', '100%'],
  ]
  return (
    <main id="main" className="w-full bg-white dark:bg-[#0a0a0a]">
      {/* Hero — podx-seo: light canvas, 7/5 grid, chip, green underline, right scorecard */}
      <section id="hero" className="relative w-full overflow-hidden bg-[radial-gradient(circle_at_85%_10%,#e3fcef_0,transparent_38%),linear-gradient(180deg,#fff,#f9fbfa)] pt-10 pb-20 sm:pt-14">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8 relative grid items-center gap-10 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-7 lg:-mr-10">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-[#e3fcef] px-3 py-1 text-[13px] font-semibold text-[#00684a] dark:bg-[#0f2a20] dark:text-[#00ed64]"><span className="size-1.5 rounded-full bg-[#00ed64]" /> AI CODING AGENTS · CLAUDE CODE · CODEX · MCP</p>
            <h1 className="mt-5 text-4xl leading-[44px] font-medium tracking-[-0.5px] text-balance text-[#001e2b] dark:text-white sm:text-5xl sm:leading-[58px] lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.2px]">
              {t('hero.title')}{' '}
              <span className="underline decoration-[#00ed64] decoration-4 underline-offset-8">ppgs8903</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-7 text-[#3d4f5b] dark:text-[#a3a3a3]">{t('hero.sub')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ShimmerButton background="#00684a" shimmerColor="#00ed64" className="px-6 py-3 text-sm font-semibold text-white" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>{t('hero.ctaProjects')}</ShimmerButton>
              <Link to="/blog"><InteractiveHoverButton className="border-[#c1ccd6] dark:border-white/15 bg-white dark:bg-[#0a0a0a] px-6 py-3 text-sm text-[#001e2b] dark:text-white [&_.bg-primary]:bg-[#00684a]">{t('hero.ctaBlog')}</InteractiveHoverButton></Link>
            </div>
            <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <img src="/hub/assets/ae358b2f5ea9.png" alt="ppgs8903 avatar" width={36} height={36} className="size-9 rounded-full border border-[#e1e5e8] dark:border-white/10 object-cover" />
              <a className="font-semibold text-[#00684a] dark:text-[#00ed64] hover:underline" href="https://github.com/ppgs8903" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="font-semibold text-[#00684a] dark:text-[#00ed64] hover:underline" href="https://www.youtube.com/@%E4%B8%96%E7%95%8C%E6%9C%89%E9%BB%9E%E6%96%99" target="_blank" rel="noopener noreferrer">YouTube 世界有點料</a>
            </p>
          </div>
          <div className="relative lg:col-span-5 lg:translate-y-8">
            <div className="absolute -top-8 -left-8 z-10 rotate-[-6deg] rounded-full bg-[#00684a] px-4 py-2 text-sm font-bold text-white shadow-lg">9 projects · live</div>
            <div className="rounded-xl border border-[#e1e5e8] bg-white transition-shadow hover:shadow-[0_4px_12px_rgba(0,30,43,0.08)] dark:border-white/10 dark:bg-[#0a0a0a] rotate-[1.5deg] overflow-hidden shadow-[0_12px_24px_-4px_rgba(0,30,43,0.12)]">
              <div className="grid grid-cols-2 gap-1 bg-[#001e2b] p-1">
                <img src="/hub/assets/project-pow-arcade.jpg" alt="POW! ARCADE mini-game collection preview" className="aspect-video w-full rounded-lg object-cover object-left" />
                <img src="/hub/assets/project-md2x.jpg" alt="md2x-articles editor screenshot" className="aspect-video w-full translate-y-2 rounded-lg object-cover object-left" />
                <img src="/hub/assets/project-youtube.jpg" alt="世界有點料 YouTube video thumbnail" className="aspect-video w-full -translate-y-1 rounded-lg object-cover object-left" />
                <img src="/hub/assets/project-postlingo.jpg" alt="PostLingo Reddit translation extension preview" className="aspect-video w-full rounded-lg object-cover object-left" />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {stats.map(([v,l]) => <span key={l} className="rounded-full bg-[#00684a] px-3 py-1 text-sm font-semibold text-white">{v} {l}</span>)}
                </div>
                <div className="mt-5 border-t border-[#e1e5e8] dark:border-white/10 pt-4">
                  <p className="text-[11px] leading-4 font-semibold tracking-[1px] text-[#00684a] uppercase dark:text-[#00ed64]">{t('sections.skills')}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2" aria-label={t('sections.skills')}>
                    {skills.map(([f, alt]) => <img key={f} src={`/hub/assets/${f}`} alt={alt} title={alt} width={26} height={26} loading="lazy" className="size-[26px] object-contain" />)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee — podx-seo dark strip */}
      <section aria-label="Highlights" className="w-full overflow-hidden bg-[#001e2b] py-3 text-white shadow-inner">
        <Marquee pauseOnHover className="[--duration:28s]">
          {marqueeItems.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm font-medium whitespace-nowrap text-white"><Sparkles className="size-3.5 text-[#00ed64]" /> {item}</li>
          ))}
        </Marquee>
      </section>

      {/* Featured carousel */}
      <section id="projects" aria-labelledby="featured-heading" className="w-full bg-[#f9fbfa] dark:bg-black py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <p className="text-[11px] leading-4 font-semibold tracking-[1px] text-[#00684a] uppercase dark:text-[#00ed64]">Featured</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 id="featured-heading" className="text-[32px] leading-10 font-medium tracking-[-0.3px] text-[#001e2b] md:text-4xl md:leading-[45px] md:tracking-[-0.4px] dark:text-white">{t('sections.featured')}</h2>
            <p className="max-w-md text-base leading-[26px] text-[#3d4f5b] dark:text-[#a3a3a3]">{t('sections.featuredDesc')}</p>
          </div>
          <Carousel
            opts={{ align: 'start', loop: true }}
            plugins={[autoplay.current]}
            className="mt-10 w-full"
            onMouseEnter={autoplay.current.stop}
            onMouseLeave={autoplay.current.reset}
          >
            <CarouselContent>
              {projects.map((p) => (
                <CarouselItem key={p.name} className="pb-1 sm:basis-1/2 lg:basis-1/3">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" draggable={false} className="group block h-full select-none">
                    <MagicCard gradientColor="#00ed64" gradientOpacity={0.14} gradientFrom="#00ed64" gradientTo="#00684a" className="relative flex h-full flex-col overflow-hidden rounded-xl border-[#e1e5e8] dark:border-white/10 bg-white dark:bg-[#0a0a0a] p-0 shadow-none">
                      <span className="block overflow-hidden"><img src={p.img} alt={p.alt} loading="lazy" decoding="async" draggable={false} className="block h-56 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" /></span><BorderBeam size={90} duration={9} colorFrom="#00ed64" colorTo="#00684a" />
                      <div className="flex flex-1 flex-col p-6">
                        <CardTitle className="text-lg font-medium text-[#001e2b] dark:text-white">{p.name}</CardTitle>
                        <CardDescription className="mt-2 flex-1 text-sm leading-[22px] text-[#3d4f5b] dark:text-[#a3a3a3]">{p.desc}</CardDescription>
                        <ul className="mt-4 flex flex-wrap gap-1"><li><Badge variant="secondary" className="rounded-full bg-[#e3fcef] dark:bg-[#0f2a20] px-2.5 py-0.5 text-[13px] font-semibold text-[#00684a] dark:text-[#00ed64]">{p.cat}</Badge></li></ul>
                      </div>
                    </MagicCard>
                  </a>
                </CarouselItem>))}
            </CarouselContent>
            <CarouselPrevious className="left-2" /><CarouselNext className="right-2" />
            <CarouselDots className="mt-5" />
          </Carousel>
        </div>
      </section>

      {/* All projects */}
      <section aria-labelledby="all-heading" className="w-full bg-white dark:bg-[#0a0a0a] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <p className="text-[11px] leading-4 font-semibold tracking-[1px] text-[#00684a] uppercase dark:text-[#00ed64]">Collection</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <h2 id="all-heading" className="text-[32px] leading-10 font-medium tracking-[-0.3px] text-[#001e2b] md:text-4xl md:leading-[45px] md:tracking-[-0.4px] dark:text-white">{t('sections.all')}</h2>
            <LayoutSwitch layout={projLayout} onChange={setProjLayout} label="Project list layout" />
          </div>
          <div className="mt-10"><ProjectCards projects={projects} layout={projLayout} /></div>
        </div>
      </section>

      {/* Blog */}
      <section aria-labelledby="blog-heading" className="w-full bg-[#f9fbfa] dark:bg-black py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <p className="text-[11px] leading-4 font-semibold tracking-[1px] text-[#00684a] uppercase dark:text-[#00ed64]">Writing</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <h2 id="blog-heading" className="text-[32px] leading-10 font-medium tracking-[-0.3px] text-[#001e2b] md:text-4xl md:leading-[45px] md:tracking-[-0.4px] dark:text-white">{t('sections.blog')}</h2>
            <LayoutSwitch layout={blogLayout} onChange={setBlogLayout} label="Blog list layout" />
          </div>
          <div className="mt-10"><PostCards posts={posts} layout={blogLayout} /></div>
        </div>
      </section>

      {/* Videos + stats */}
      <section aria-labelledby="videos-heading" className="w-full bg-white dark:bg-[#0a0a0a] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
          <p className="text-[11px] leading-4 font-semibold tracking-[1px] text-[#00684a] uppercase dark:text-[#00ed64]">YouTube · 世界有點料</p>
          <h2 id="videos-heading" className="text-[32px] leading-10 font-medium tracking-[-0.3px] text-[#001e2b] md:text-4xl md:leading-[45px] md:tracking-[-0.4px] dark:text-white mt-3">{t('sections.videos')}</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map(([title, url]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#e1e5e8] bg-white transition-shadow hover:shadow-[0_4px_12px_rgba(0,30,43,0.08)] dark:border-white/10 dark:bg-[#0a0a0a] overflow-hidden">
                <span className="relative block">
                  <img src={`https://i.ytimg.com/vi/${url.split('v=')[1]}/hqdefault.jpg`} alt={`YouTube thumbnail: ${title}`} loading="lazy" className="h-44 w-full object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center"><span className="flex size-12 items-center justify-center rounded-full bg-[#00684a]"><Play className="size-6 text-white" /></span></span>
                </span>
                <span className="block p-6 font-medium text-[#001e2b] dark:text-white">{title}</span>
              </a>
            ))}
          </div>
          {/* CTA — podx-seo light green band */}
          <div className="mt-16 rounded-xl bg-[#e3fcef] dark:bg-[#0f2a20] p-8 sm:p-12">
            <h2 className="text-[32px] leading-10 font-medium tracking-[-0.3px] text-[#001e2b] md:text-4xl md:leading-[45px] md:tracking-[-0.4px] dark:text-white max-w-2xl">Small products, built in the open with AI coding agents.</h2>
            <p className="mt-3 max-w-2xl text-base leading-[26px] text-[#3d4f5b] dark:text-[#a3a3a3]">Games, extensions, an iPhone app, showcase sites, and a YouTube channel — every project and post collected on this hub.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-[#00ed64] px-6 py-3 text-sm leading-[18px] font-semibold text-[#001e2b] transition-colors hover:bg-[#00b545]">{t('hero.ctaProjects')} <ArrowRight className="size-4" /></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
