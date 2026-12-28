import { createFileRoute } from '@tanstack/react-router'
import { BlogPost } from '../../components/blog-post'
import { posts } from '../../data/hub'
import { breadcrumbLd, jsonLd, seo, SITE } from '../../lib/seo'
const post = posts.find((p) => p.slug === 'pow-arcade-mini-game-collection')!
export const Route = createFileRoute('/blog/pow-arcade-mini-game-collection')({
  head: () => ({ ...seo('/blog/pow-arcade-mini-game-collection/', post.title, post.desc, 'article', { publishedTime: post.date }), scripts: [...jsonLd({ '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.desc, datePublished: post.date, author: { '@type': 'Person', name: 'ppgs8903', url: 'https://github.com/ppgs8903' }, mainEntityOfPage: `${SITE}/blog/pow-arcade-mini-game-collection/` }), ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: post.title, path: '/blog/pow-arcade-mini-game-collection/' }])] }),
  component: () => <BlogPost post={post} />,
})
