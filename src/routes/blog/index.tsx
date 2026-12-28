import { createFileRoute } from '@tanstack/react-router'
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
    <main id="main" className="w-full bg-white dark:bg-[#0a0a0a] py-16 sm:py-20"><div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <p className="text-[11px] leading-4 font-semibold tracking-[1px] text-[#00684a] uppercase dark:text-[#00ed64]">Writing</p>
        <h1 className="text-[32px] leading-10 font-medium tracking-[-0.3px] text-[#001e2b] md:text-4xl md:leading-[45px] md:tracking-[-0.4px] dark:text-white mt-3">Blog</h1>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-[#3d4f5b] dark:text-[#a3a3a3]">AI coding agents, small products, games, and videos — notes from building everything on this hub.</p>
        <div className="mt-8 flex justify-end"><LayoutSwitch layout={layout} onChange={setLayout} label="Blog list layout" /></div>
        <div className="mt-6"><PostCards posts={posts} layout={layout} /></div>
      </div>
    </main>
  )
}
