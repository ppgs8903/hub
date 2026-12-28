import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { useEffect, useState, type ReactNode } from 'react'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import Cookies from 'js-cookie'
import { useUiStore } from '../lib/stores'
import { AnimatedThemeToggler, Dock } from '../components/magicui/extra'
import { useTranslation } from 'react-i18next'
import { Code2 } from 'lucide-react'
import appCss from '../styles.css?url'
import i18n, { languages } from '../i18n'
import { externalSites } from '../lib/sites'
import { OG_IMAGE, OG_IMAGE_ALT, SITE, jsonLd } from '../lib/seo'
import { Separator } from '../components/ui/separator'
import { cn } from '../lib/utils'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ppgs8903 Hub — Projects, Blog and Videos' },
      {
        name: 'description',
        content: 'ppgs8903 hub: full-stack developer, game maker and YouTuber. Projects, blog and videos collected in one place, built with AI coding agents Claude Code, Codex and MCP.',
      },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' },
      { name: 'author', content: 'ppgs8903' },
      { name: 'theme-color', content: '#1a7f37' },
      { property: 'og:site_name', content: 'ppgs8903 Hub' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:image:alt', content: OG_IMAGE_ALT },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      // Font: preconnect + stylesheet with display=swap (no @import chain)
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/hub/favicon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/hub/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { rel: 'icon', href: '/hub/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { rel: 'apple-touch-icon', href: '/hub/apple-touch-icon.png' },
      { rel: 'manifest', href: '/hub/manifest.webmanifest' },
    ],
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: 'ppgs8903 Hub',
        url: `${SITE}/`,
        inLanguage: ['en', 'ja', 'zh'],
        description: 'Projects, blog and videos by ppgs8903, full-stack developer building with AI coding agents.',
        author: { '@id': `${SITE}/#person` },
      }),
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${SITE}/#person`,
        url: 'https://github.com/ppgs8903',
        sameAs: externalSites.map((s) => s.url),
      }),
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-lg text-slate">The page you are looking for does not exist on this hub.</p>
      <p className="mt-6">
        <Link to="/" className="font-semibold text-link underline-offset-4 hover:underline">
          Back to the home page
        </Link>
      </p>
    </main>
  )
}

const navLink =
  'inline-flex shrink-0 items-center whitespace-nowrap text-sm font-medium text-charcoal transition-colors hover:text-primary xl:text-[15px] [&.active]:text-primary'

function LanguageSwitcher() {
  const { i18n: inst } = useTranslation()
  const setLang = useUiStore((s) => s.setLang)
  useEffect(() => {
    // Language preference priority: cookie > localStorage > default (en)
    const saved = Cookies.get('hub-lang') ?? window.localStorage.getItem('hub-lang')
    if (saved && languages.some((l) => l.code === saved)) {
      setLang(saved)
      if (saved !== inst.language) void inst.changeLanguage(saved)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div
      className="inline-flex h-9 shrink-0 flex-nowrap items-center gap-0.5 rounded-full border bg-surface p-1 whitespace-nowrap sm:gap-1"
      role="group"
      aria-label="Language"
    >
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => {
            void i18n.changeLanguage(l.code)
            setLang(l.code)
            document.documentElement.lang = l.code
          }}
          className={cn(
            'inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2 text-[13px] leading-none font-semibold whitespace-nowrap transition-colors sm:px-2.5',
            inst.language.startsWith(l.code) ? 'bg-primary text-white' : 'text-charcoal hover:bg-accent',
          )}
          aria-pressed={inst.language.startsWith(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

// TanStack Query: fetch static llms.txt for footer site info (client fetch, cached)
function SiteInfo() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const { data, isLoading } = useQuery({
    enabled: mounted,
    queryKey: ['llms'],
    queryFn: async () => {
      const r = await fetch('/hub/llms.txt')
      if (!r.ok) throw new Error('llms.txt')
      const text = await r.text()
      return text.split('\n').filter((l) => l.startsWith('- [')).length
    },
    staleTime: 5 * 60 * 1000,
  })
  return (
    <p className="mt-2 text-xs text-tint-sky/60">
      {isLoading ? 'Loading site index…' : data ? `Site index: ${data} pages (llms.txt)` : ''}
    </p>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())
  const { t } = useTranslation()
  const nav = [
    { to: '/', label: t('nav.home') },
    { to: '/blog', label: t('nav.blog') },
  ] as const
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-6xl flex-nowrap items-center gap-3 px-4 sm:gap-4 sm:px-6">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight whitespace-nowrap"
            >
              <img src="/hub/favicon.svg" alt="" width={28} height={28} className="size-7 shrink-0 rounded-md" />
              <span>
                ppgs8903<span className="text-primary"> hub</span>
              </span>
            </Link>
            <nav className="ml-auto hidden flex-nowrap items-center gap-4 lg:flex xl:gap-5" aria-label="Primary">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className={navLink}
                  activeProps={{ className: `${navLink} active` }}
                  activeOptions={{ exact: n.to === '/' }}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="ml-auto flex shrink-0 flex-nowrap items-center gap-2 whitespace-nowrap lg:ml-0">
              <LanguageSwitcher />
              <AnimatedThemeToggler />
            </div>
          </div>
          <nav
            className="flex [scrollbar-width:none] flex-nowrap items-center gap-5 overflow-x-auto px-4 pb-3 whitespace-nowrap [-ms-overflow-style:none] sm:px-6 lg:hidden [&::-webkit-scrollbar]:hidden"
            aria-label="Primary mobile"
          >
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={navLink}
                activeProps={{ className: `${navLink} active` }}
                activeOptions={{ exact: n.to === '/' }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </header>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        <footer className="bg-brand-navy text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="flex items-center gap-2 text-xl font-bold">
                <img src="/hub/favicon.svg" alt="" width={28} height={28} className="size-7 rounded-md" />
                <span>
                  ppgs8903<span className="text-brand-purple-300"> hub</span>
                </span>
              </p>
              <p className="mt-3 text-sm text-tint-sky/80">{t('footer.tagline')}</p>
              <QueryClientProvider client={queryClient}>
                <SiteInfo />
              </QueryClientProvider>
              <address className="mt-4 not-italic">
                <a
                  href="https://github.com/ppgs8903"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-tint-sky hover:text-white"
                >
                  <Code2 className="size-4" /> github.com/ppgs8903
                </a>
              </address>
            </div>
            <nav aria-label={t('footer.explore')}>
              <h2 className="font-semibold">{t('footer.explore')}</h2>
              <ul className="mt-3 space-y-2 text-sm text-tint-sky/85">
                {nav.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="hover:text-white">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t('footer.sites')}>
              <h2 className="font-semibold">{t('footer.sites')}</h2>
              <ul className="mt-3 space-y-2 text-sm text-tint-sky/85">
                {externalSites.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t('footer.legal')}>
              <h2 className="font-semibold">{t('footer.legal')}</h2>
              <ul className="mt-3 space-y-2 text-sm text-tint-sky/85">
                <li>
                  <Link to="/privacy" className="hover:text-white">
                    {t('footer.privacy')}
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-white">
                    {t('footer.terms')}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <Separator className="bg-white/10" />
          <p className="px-6 py-6 text-center text-sm text-tint-sky/70">© 2026 ppgs8903 · {t('footer.rights')}</p>
        </footer>
        <Dock
          items={[
            { label: 'Home', href: '/hub/' },
            { label: 'Projects', href: '/hub/#projects' },
            { label: 'Blog', href: '/hub/blog/' },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
