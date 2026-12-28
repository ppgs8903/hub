import { createFileRoute } from '@tanstack/react-router'
import { DotPattern } from '../../components/magicui/dot-pattern'
import { LayoutSwitch, PostCards, useLayout } from '../../components/layout-cards'
import { posts } from '../../data/hub'
import { jsonLd, seo } from '../../lib/seo'
export const Route = createFileRoute('/blog/')({
  head: () => ({ ...seo('/blog/', 'Blog — ppgs8903 Hub', 'Blog by ppgs8903, full-stack developer: AI coding agents, Claude Code, Codex, MCP, and the projects on this hub — POW! ARCADE, PostLingo, md2x-articles, LogicOracly, Certfolio.'), scripts: jsonLd({ '@context': 'https://schema.org', '@type': 'Blog', name: 'ppgs8903 Hub Blog', url: 'https://ppgs8903.github.io/hub/blog/', blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `https://ppgs8903.github.io/hub/blog/${p.slug}/`, datePublished: p.date })) }) }),
  component: BlogIndex,
})
function BlogIndex() {
  const [layout, setLayout] = useLayout('blog')
  return (
    <main id="main" className="relative mx-auto w-full max-w-6xl px-6 py-14">
      <DotPattern className="[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]" />
      <div className="relative">
        <h1 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate">AI coding agents, small products, games, and videos — notes from building everything on this hub.</p>
        <div className="mt-8 flex justify-end"><LayoutSwitch layout={layout} onChange={setLayout} label="Blog list layout" /></div>
        <div className="mt-6"><PostCards posts={posts} layout={layout} /></div>
      </div>
    </main>
  )
}
