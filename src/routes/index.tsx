import { Link, createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ArrowUpRight, BookOpenText, Gamepad2, Globe, Languages, Play, Sparkles } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardDescription, CardTitle } from '../components/ui/card'
import { Carousel, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel'
import { BlurFade } from '../components/magicui/blur-fade'
import { DotPattern } from '../components/magicui/dot-pattern'
import { Marquee } from '../components/magicui/marquee'
import { projects, posts, videos } from '../data/hub'
import { jsonLd, seo } from '../lib/seo'
import BlurText from '../components/reactbits/blur-text'

export const Route = createFileRoute('/')({
  head: () => ({
    ...seo('/', 'ppgs8903 — Full-Stack Developer, Game Maker, YouTuber | Projects & Blog', 'ppgs8903 hub: a full-stack developer, game maker and YouTuber building small products with AI coding agents (Claude Code, Codex, MCP), TypeScript, Java, Docker and Cloudflare. All projects, blog posts and videos in one place.'),
    scripts: jsonLd({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'ppgs8903 projects', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.url })) }),
  }),
  component: Home,
})

const skills: [string, string][] = [["656bfde99b7e.svg","Claude Code - AI coding agent icon"],["86752c02b3b2.svg","Cursor - AI code editor icon"],["7298e14fd8b0.svg","GitHub Copilot - AI pair programmer icon"],["e1827e66bdf3.svg","AI Agents - autonomous AI workflows icon"],["9d292d36db5a.svg","LLM - large language models icon"],["f44466bcc02f.svg","RAG - retrieval-augmented generation icon"],["df04142dc07c.svg","Python programming language icon"],["7a33f8eff2c1.svg","PyTorch - machine learning framework icon"],["a9de7387d43a.svg","Hugging Face - AI models and datasets icon"],["091e919560fc.svg","TypeScript programming language icon"],["bf412d45c315.svg","JavaScript programming language icon"],["c286407a4d29.svg","React - front-end UI library icon"],["52b3134c49da.svg","HTML5 - web markup language icon"],["396f20a6bd05.svg","CSS3 - web styling language icon"],["5732040f2cd0.svg","Node.js - JavaScript runtime icon"],["741d9eb41898.svg","Java programming language icon"],["6b92bc043643.svg","Cloudflare - CDN, DNS and edge platform icon"],["c4a45e739e5d.svg","Docker - container platform icon"],["6645571cf7dc.svg","Kubernetes - container orchestration icon"],["48f307d83500.svg","Linux operating system icon"],["936e7422db01.svg","PostgreSQL relational database icon"],["b4512984bf1c.svg","Redis in-memory data store icon"],["b403e9207eaa.svg","Nginx web server and reverse proxy icon"],["e5a781569b9c.svg","Git version control icon"],["171758d14875.svg","GitHub - code hosting and collaboration icon"],["c93f9f89d0f7.svg","Codex by OpenAI - AI coding agent icon"],["ec27ae99b240.svg","MCP - Model Context Protocol for AI tools icon"]]
const marqueeItems = ['Claude Code','Codex','MCP','AI coding agents','POW! ARCADE','PostLingo','md2x-articles','LogicOracly','Certfolio','世界有點料','TypeScript','Java','Docker','Cloudflare']
const icons = [Gamepad2, Gamepad2, Languages, BookOpenText, Globe, Globe, Play, Sparkles, Globe]

function Home() {
  const { t } = useTranslation()
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-6">
      <section id="hero" className="relative overflow-hidden rounded-b-[2rem] bg-[#001E2B] px-6 py-16 text-center text-white sm:py-24">
        <DotPattern className="[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center">
          <img src="/hub/assets/ae358b2f5ea9.png" alt="ppgs8903 avatar" width={96} height={96} className="mb-6 size-24 rounded-full border-4 border-tint-mint object-cover" />
          <BlurFade delay={0.04}><h1 className="text-4xl font-bold tracking-tighter text-balance sm:text-6xl">{t('hero.title')}</h1></BlurFade>
          <BlurText key={t('hero.sub')} text={t('hero.sub')} animateBy="words" direction="top" delay={25} className="mt-5 max-w-2xl justify-center text-base text-balance text-[#C3E7D5] sm:text-lg" />
          <BlurFade delay={0.16}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="bg-[#00ED64] text-[#001E2B] hover:bg-[#00ED64]/90"><a href="#projects">{t('hero.ctaProjects')} <ArrowRight /></a></Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/blog">{t('hero.ctaBlog')} <BookOpenText /></Link></Button>
            </div>
          </BlurFade>
          <BlurFade delay={0.2}>
            <dl className="mt-12 grid grid-cols-3 gap-8 sm:gap-16">
              {[[String(projects.length),'Projects'],[String(posts.length),'Blog posts'],['3','Stars']].map(([v,l]) => (
                <div key={l} className="flex flex-col"><dd className="order-1 text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">{v}</dd><dt className="order-2 mt-1 text-xs text-steel">{l}</dt></div>
              ))}
            </dl>
          </BlurFade>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label={t('sections.skills')}>
            {skills.map(([f, alt]) => <img key={f} src={`/hub/assets/${f}`} alt={alt} title={alt} width={28} height={28} loading="lazy" className="size-7 object-contain" />)}
          </div>
          <p className="mt-6 flex gap-4 text-sm font-medium [&_a]:text-[#00ED64]">
            <a className="text-link hover:underline" href="https://github.com/ppgs8903" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="text-link hover:underline" href="https://www.youtube.com/@%E4%B8%96%E7%95%8C%E6%9C%89%E9%BB%9E%E6%96%99" target="_blank" rel="noopener noreferrer">YouTube 世界有點料</a>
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

      <section id="projects" aria-labelledby="featured-heading" className="py-16">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <h2 id="featured-heading" className="text-3xl font-bold tracking-tighter text-balance sm:text-5xl">{t('sections.featured')}</h2>
          <p className="mx-auto max-w-[600px] text-balance text-slate md:text-xl/relaxed">{t('sections.featuredDesc')}</p>
        </div>
        <Carousel className="mt-12 w-full">
          {projects.map((p, i) => { const Icon = icons[i]; return (
            <CarouselItem key={p.name} className="pb-1">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-md">
                  {p.img ? <img src={p.img} alt={p.alt} loading="lazy" decoding="async" className="block h-44 w-full object-cover object-top" /> : <div className="flex h-44 items-center justify-center bg-tint-mint"><Icon className="size-10 text-primary" strokeWidth={1.5} /></div>}
                  <div className="flex flex-1 flex-col px-5 py-4">
                    <CardTitle className="text-base">{p.name}</CardTitle>
                    <CardDescription className="mt-2 flex-1 text-sm text-slate">{p.desc}</CardDescription>
                    <ul className="mt-4 flex flex-wrap gap-1"><li><Badge variant="secondary" className="px-1.5 py-0 text-[10px]">{p.cat}</Badge></li></ul>
                  </div>
                </Card>
              </a>
            </CarouselItem>) })}
          <CarouselPrevious className="left-2" /><CarouselNext className="right-2" />
        </Carousel>
      </section>

      <section aria-labelledby="all-heading" className="border-t py-16">
        <h2 id="all-heading" className="text-3xl font-bold tracking-tighter">{t('sections.all')}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => { const Icon = icons[i]; return (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border bg-card p-5 transition-shadow hover:shadow-md">
              <span className="flex items-center justify-between"><Icon className="size-6 text-primary" /><ArrowUpRight className="size-4 text-steel" /></span>
              <h3 className="mt-4 font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-slate">{p.desc}</p>
              <Badge variant="secondary" className="mt-4 px-1.5 py-0 text-[10px]">{p.cat}</Badge>
            </a>) })}
        </div>
      </section>

      <section aria-labelledby="blog-heading" className="border-t py-16">
        <h2 id="blog-heading" className="text-3xl font-bold tracking-tighter">{t('sections.blog')}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}` as never} className="rounded-2xl border bg-card p-5 transition-shadow hover:shadow-md">
              <p className="text-xs text-steel"><time dateTime={post.date}>{post.date}</time></p>
              <h3 className="mt-2 font-semibold text-balance">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate">{post.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="videos-heading" className="border-t py-16">
        <h2 id="videos-heading" className="text-3xl font-bold tracking-tighter">{t('sections.videos')}</h2>
        <ul className="mt-8 space-y-3">
          {videos.map(([title, url]) => (
            <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border bg-card px-5 py-4 font-medium transition-shadow hover:shadow-md"><Play className="size-5 shrink-0 text-primary" />{title}</a></li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <img src="https://github-stats-extended.vercel.app/api?username=ppgs8903&show_icons=true&hide_border=false&disable_animations=true&title_color=1a7f37&icon_color=2da44e&bg_color=f6fef9&text_color=171717&border_color=ebebeb" alt="ppgs8903 GitHub stats: stars, commits, pull requests" title="ppgs8903 GitHub stats" loading="lazy" className="max-w-full rounded-xl" />
        </div>
      </section>
    </main>
  )
}
