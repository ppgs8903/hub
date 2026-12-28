import { Link, createFileRoute } from '@tanstack/react-router'
import { BlurFade } from '../../components/magicui/blur-fade'
import { DotPattern } from '../../components/magicui/dot-pattern'
import { posts } from '../../data/hub'
import { jsonLd, seo } from '../../lib/seo'
export const Route = createFileRoute('/blog/')({
  head: () => ({ ...seo('/blog/', 'Blog — ppgs8903 Hub', 'Blog by ppgs8903, full-stack developer: AI coding agents, Claude Code, Codex, MCP, and the projects on this hub — POW! ARCADE, PostLingo, md2x-articles, LogicOracly, Certfolio.'), scripts: jsonLd({ '@context': 'https://schema.org', '@type': 'Blog', name: 'ppgs8903 Hub Blog', url: 'https://ppgs8903.github.io/hub/blog/', blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `https://ppgs8903.github.io/hub/blog/${p.slug}/`, datePublished: p.date })) }) }),
  component: BlogIndex,
})
function BlogIndex() {
  return (
    <main id="main" className="relative mx-auto w-full max-w-6xl px-6 py-16">
      <DotPattern className="[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]" />
      <div className="relative">
        <h1 className="text-center text-4xl font-bold tracking-tighter sm:text-5xl">Blog</h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate">AI coding agents, small products, games, and videos — notes from building everything on this hub.</p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <BlurFade key={post.slug} delay={0.04 * (i + 1)}>
              <Link to={`/blog/${post.slug}` as never} className="block h-full rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md">
                <p className="text-xs text-steel"><time dateTime={post.date}>{post.date}</time></p>
                <h2 className="mt-2 text-lg font-semibold text-balance">{post.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm text-slate">{post.desc}</p>
                <p className="mt-4 text-sm font-medium text-link">Read article</p>
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </main>
  )
}
