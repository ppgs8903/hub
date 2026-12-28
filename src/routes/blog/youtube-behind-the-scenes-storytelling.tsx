import { createFileRoute } from '@tanstack/react-router'
import { BlogPost } from '../../components/blog-post'
import { posts } from '../../data/hub'
import { breadcrumbLd, jsonLd, seo, SITE } from '../../lib/seo'
const post = posts.find((p) => p.slug === 'youtube-behind-the-scenes-storytelling')!
export const Route = createFileRoute('/blog/youtube-behind-the-scenes-storytelling')({
  head: () => ({ ...seo('/blog/youtube-behind-the-scenes-storytelling/', post.title, post.desc, 'article', { publishedTime: post.date }), scripts: [...jsonLd({ '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.desc, datePublished: post.date, author: { '@type': 'Person', name: 'ppgs8903', url: 'https://github.com/ppgs8903' }, mainEntityOfPage: `${SITE}/blog/youtube-behind-the-scenes-storytelling/` }), ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: post.title, path: '/blog/youtube-behind-the-scenes-storytelling/' }])] }),
  component: () => <BlogPost post={post} />,
})
