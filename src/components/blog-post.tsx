import { Link } from '@tanstack/react-router'
import { BlurFade } from './magicui/blur-fade'
import { Badge } from './ui/badge'
import { posts, projects, type Post } from '../data/hub'
export function BlogPost({ post }: { post: Post }) {
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3)
  return (
    <main id="main" className="mx-auto w-full max-w-3xl px-6 py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-steel"><Link to="/" className="hover:text-primary">Home</Link> / <Link to="/blog" className="hover:text-primary">Blog</Link></nav>
      <BlurFade delay={0.04}>
        <article className="mt-8">
          <p className="text-sm text-steel"><time dateTime={post.date}>{post.date}</time> · by ppgs8903, full-stack developer</p>
          <h1 className="mt-3 text-4xl font-medium tracking-[-0.5px] text-[#001e2b] dark:text-white text-balance">{post.title}</h1>
          <p className="mt-4 text-lg text-slate">{post.desc}</p>
          <ul className="mt-4 flex flex-wrap gap-1">{post.tags.map((tag) => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
          {post.sections.map(([h, paras]) => (
            <section key={h} className="mt-10">
              <h2 className="text-[28px] leading-9 font-medium text-[#001e2b] dark:text-white">{h}</h2>
              {paras.map((p) => <p key={p.slice(0, 24)} className="mt-3 leading-relaxed text-slate">{p}</p>)}
            </section>
          ))}
        </article>
      </BlurFade>
      <section className="mt-16 border-t pt-10">
        <h2 className="text-[22px] leading-[30px] font-medium text-[#001e2b] dark:text-white">Projects on this hub</h2>
        <ul className="mt-4 flex flex-wrap gap-2">{projects.map((p) => <li key={p.name}><a href={p.url} target="_blank" rel="noopener noreferrer" className="rounded-full border bg-surface px-3 py-1 text-sm hover:text-primary">{p.name}</a></li>)}</ul>
        <h2 className="mt-10 text-[22px] leading-[30px] font-medium text-[#001e2b] dark:text-white">More from the blog</h2>
        <ul className="mt-4 space-y-3">{related.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}` as never} className="font-medium text-link hover:underline">{p.title}</Link></li>)}</ul>
      </section>
    </main>
  )
}
