export const SITE = 'https://ppgs8903.github.io/hub'
export const OG_IMAGE = `${SITE}/assets/project-pow.png`
export const OG_IMAGE_ALT = 'POW! ARCADE project preview by ppgs8903'

// hreflang note: EN/JA/ZH are switched client-side on the same URL
// (i18next + language cookie), there are no per-language URLs, so
// hreflang annotations would all point at one URL and are intentionally
// omitted. If locale routes (e.g. /ja/, /zh/) are ever added, emit
// reciprocal hreflang + x-default links here.
type SeoOptions = {
  image?: string
  imageAlt?: string
  publishedTime?: string
  modifiedTime?: string
  noindex?: boolean
}

export function seo(path: string, title: string, description: string, type = 'website', opts: SeoOptions = {}) {
  const url = `${SITE}${path}`
  const image = opts.image ?? OG_IMAGE
  const imageAlt = opts.imageAlt ?? OG_IMAGE_ALT
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      {
        name: 'robots',
        content: opts.noindex
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:url', content: url },
      { property: 'og:site_name', content: 'ppgs8903 Hub' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image', content: image },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      ...(opts.publishedTime ? [{ property: 'article:published_time', content: opts.publishedTime }] : []),
      ...(opts.modifiedTime ? [{ property: 'article:modified_time', content: opts.modifiedTime }] : []),
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

export function jsonLd(data: Record<string, unknown>) {
  return [{ type: 'application/ld+json', children: JSON.stringify(data) }]
}

// BreadcrumbList structured data; mirrors the visible Breadcrumbs nav.
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  })
}
