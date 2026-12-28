import { Link, createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ArrowUpRight, BookOpenText, Play, Sparkles } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardDescription, CardTitle } from '../components/ui/card'
import { Carousel, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel'
import { DotPattern } from '../components/magicui/dot-pattern'
import { Marquee } from '../components/magicui/marquee'
import { projects, posts, videos } from '../data/hub'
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
const blogImg: Record<string, string> = {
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

function Home() {
  const { t } = useTranslation()
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-6">
      <section id="hero" className="relative overflow-hidden rounded-b-[2rem] bg-[#001E2B] px-6 py-14 text-center text-white sm:py-20">
        <DotPattern className="[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center">
          <img src="/hub/assets/ae358b2f5ea9.png" alt="ppgs8903 avatar" width={96} height={96} className="mb-6 size-24 rounded-full border-4 border-tint-mint object-cover" />
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">{t('hero.title')}</h1>
          <p className="mt-5 max-w-2xl text-base text-balance text-[#C3E7D5] sm:text-lg">{t('hero.sub')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-[#00ED64] text-[#001E2B] hover:bg-[#00ED64]/90"><a href="#projects">{t('hero.ctaProjects')} <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/blog">{t('hero.ctaBlog')} <BookOpenText /></Link></Button>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-8 sm:gap-16">
            {[[String(projects.length), 'Projects'], [String(posts.length), 'Blog posts'], ['3', 'Stars']].map(([v, l]) => (
              <div key={l} className="flex flex-col"><dd className="order-1 text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">{v}</dd><dt className="order-2 mt-1 text-xs text-steel">{l}</dt></div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label={t('sections.skills')}>
            {skills.map(([f, alt]) => <img key={f} src={`/hub/assets/${f}`} alt={alt} title={alt} width={28} height={28} loading="lazy" className="size-7 object-contain" />)}
          </div>
          <p className="mt-6 flex gap-4 text-sm font-medium">
            <a className="text-[#00ED64] hover:underline" href="https://github.com/ppgs8903" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="text-[#00ED64] hover:underline" href="https://www.youtube.com/@%E4%B8%96%E7%95%8C%E6%9C%89%E9%BB%9E%E6%96%99" target="_blank" rel="noopener noreferrer">YouTube 世界有點料</a>
          </p>
        </div>
      </section>

      <section aria-label="Highlights" className="border-y py-5">
        <Marquee pauseOnHover className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [--duration:28s]">
          {marqueeItems.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-full border bg-surface px-4 py-1.5 text-sm font-medium whitespace-nowrap text-charcoal"><Sparkles className="size-3.5 text-primary" /> {item}</li>
          ))}
        </Marquee>
      </section>

      <section id="projects" aria-labelledby="featured-heading" className="py-14">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <h2 id="featured-heading" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">{t('sections.featured')}</h2>
          <p className="mx-auto max-w-[600px] text-balance text-slate md:text-xl/relaxed">{t('sections.featuredDesc')}</p>
        </div>
        <Carousel className="mt-10 w-full">
          {projects.map((p) => (
            <CarouselItem key={p.name} className="pb-1">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                <Card className="flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                  <img src={p.img} alt={p.alt} loading="lazy" decoding="async" className="block h-44 w-full object-cover" />
                  <div className="flex flex-1 flex-col px-5 py-4">
                    <CardTitle className="text-base">{p.name}</CardTitle>
                    <CardDescription className="mt-2 flex-1 text-sm text-slate">{p.desc}</CardDescription>
                    <ul className="mt-4 flex flex-wrap gap-1"><li><Badge variant="secondary" className="px-1.5 py-0 text-[10px]">{p.cat}</Badge></li></ul>
                  </div>
                </Card>
              </a>
            </CarouselItem>))}
          <CarouselPrevious className="left-2" /><CarouselNext className="right-2" />
        </Carousel>
      </section>

      <section aria-labelledby="all-heading" className="border-t py-14">
        <h2 id="all-heading" className="text-3xl font-bold tracking-tight">{t('sections.all')}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <img src={p.img} alt={p.alt} loading="lazy" className="h-44 w-full object-cover" />
              <div className="p-5">
                <span className="flex items-center justify-between"><h3 className="font-semibold">{p.name}</h3><ArrowUpRight className="size-4 text-steel" /></span>
                <p className="mt-1 text-sm text-slate">{p.desc}</p>
                <Badge variant="secondary" className="mt-4 px-1.5 py-0 text-[10px]">{p.cat}</Badge>
              </div>
            </a>))}
        </div>
      </section>

      <section aria-labelledby="blog-heading" className="border-t py-14">
        <h2 id="blog-heading" className="text-3xl font-bold tracking-tight">{t('sections.blog')}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}` as never} className="overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <img src={`/hub/assets/${blogImg[post.slug] ?? 'blog-hub.jpg'}`} alt={`Cover image for blog post: ${post.title}`} loading="lazy" className="h-40 w-full object-cover" />
              <div className="p-5">
                <p className="text-xs text-steel"><time dateTime={post.date}>{post.date}</time></p>
                <h3 className="mt-2 font-semibold text-balance">{post.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-slate">{post.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="videos-heading" className="border-t py-14">
        <h2 id="videos-heading" className="text-3xl font-bold tracking-tight">{t('sections.videos')}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map(([title, url]) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <span className="relative block">
                <img src={`https://i.ytimg.com/vi/${url.split('v=')[1]}/hqdefault.jpg`} alt={`YouTube thumbnail: ${title}`} loading="lazy" className="h-44 w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center"><span className="flex size-12 items-center justify-center rounded-full bg-[#001E2B]/85"><Play className="size-6 text-[#00ED64]" /></span></span>
              </span>
              <span className="block p-5 font-medium">{title}</span>
            </a>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <img src="https://github-stats-extended.vercel.app/api?username=ppgs8903&show_icons=true&hide_border=false&disable_animations=true&title_color=00684a&icon_color=00b545&bg_color=f6fef9&text_color=171717&border_color=ebebeb" alt="ppgs8903 GitHub stats: stars, commits, pull requests" title="ppgs8903 GitHub stats" loading="lazy" className="max-w-full rounded-xl" />
        </div>
      </section>
    </main>
  )
}
