import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { useEffect, useState, type ReactNode } from 'react'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import Cookies from 'js-cookie'
import { useUiStore } from '../lib/stores'
import { AnimatedThemeToggler } from '../components/magicui/animated-theme-toggler'
import { Dock, DockIcon } from '../components/magicui/dock'
import { ToggleGroup, ToggleGroupItem } from '../components/ui/toggle-group'
import { useTranslation } from 'react-i18next'
import { Award, BookOpenText, Home, LayoutGrid } from 'lucide-react'
import appCss from '../styles.css?url'
import i18n, { languages } from '../i18n'
import { externalSites } from '../lib/sites'
import { OG_IMAGE, OG_IMAGE_ALT, SITE, jsonLd } from '../lib/seo'
import { Separator } from '../components/ui/separator'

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
      { name: 'theme-color', content: '#001e2b' },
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
      {
        // Apply the saved theme before first paint (no light flash, survives reload)
        children:
          "try{var t=localStorage.getItem('theme')||localStorage.getItem('hub-theme')||localStorage.getItem('certfolio-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}",
      },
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
  'inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-[#3b4b3b] dark:text-[#d4d4d4] transition-colors hover:bg-[#f4f7f6] dark:hover:bg-white/10 hover:text-[#001e2b] dark:hover:text-white [&.active]:bg-[#f4f7f6] dark:[&.active]:bg-white/10 [&.active]:text-[#001e2b] dark:[&.active]:text-white'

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
    <ToggleGroup
      type="single"
      value={languages.find((l) => inst.language.startsWith(l.code))?.code}
      onValueChange={(code) => {
        if (!code) return
        void i18n.changeLanguage(code)
        setLang(code)
        document.documentElement.lang = code
      }}
      aria-label="Language"
      className="h-9 shrink-0 flex-nowrap rounded-full border bg-surface p-1 whitespace-nowrap"
    >
      {languages.map((l) => (
        <ToggleGroupItem
          key={l.code}
          value={l.code}
          aria-label={l.label}
          className="h-7 shrink-0 !rounded-full px-2 text-[13px] leading-none font-semibold whitespace-nowrap sm:px-2.5 data-[state=on]:bg-primary data-[state=on]:text-white"
        >
          {l.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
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
    <p className="mt-2 text-xs text-[#5c6c7a] dark:text-[#8a8a8a]">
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
    { to: '/certificates', label: t('nav.certificates') },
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
        <header className="sticky top-0 z-40 bg-white/90 dark:bg-black/90 shadow-[0_1px_8px_rgba(0,30,43,0.06)] backdrop-blur-lg">
          <aside className="w-full bg-[#001e2b] px-6 py-2 text-center">
            <Link to="/blog" className="text-[13px] font-medium text-[#00ed64] hover:underline">★ AI coding agents in the open: Claude Code, Codex &amp; MCP — read the workflow →</Link>
          </aside>
          <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8 flex h-20 flex-nowrap items-center gap-3">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 text-[22px] font-bold tracking-tight whitespace-nowrap text-[#1a1c1c] dark:text-white"
            >
              <img src="/hub/favicon.svg" alt="" width={28} height={28} className="size-7 shrink-0 rounded-md" />
              <span>
                ppgs8903<span className="text-[#00684a] dark:text-[#00ed64]"> hub</span>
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
              <a href="https://github.com/ppgs8903" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#00ed64] px-6 py-3 text-sm leading-[18px] font-semibold text-[#001e2b] transition-colors hover:bg-[#00b545] hidden !px-5 !py-2.5 md:inline-flex">GitHub</a>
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
        <footer className="bg-[#f9fbfa] dark:bg-black text-[#1a1c1c] dark:text-white shadow-[0_-1px_0_rgba(0,30,43,0.06)]">
          <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8 grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-3">
              <p className="flex items-center gap-2 text-[22px] font-bold">
                <img src="/hub/favicon.svg" alt="" width={28} height={28} className="size-7 rounded-md" />
                <span>
                  ppgs8903<span className="text-[#00684a] dark:text-[#00ed64]"> hub</span>
                </span>
              </p>
              <p className="mt-3 text-sm leading-[22px] text-[#5c6c7a] dark:text-[#8a8a8a]">{t('footer.tagline')}</p>
              <QueryClientProvider client={queryClient}>
                <SiteInfo />
              </QueryClientProvider>
            </div>
            <nav aria-label={t('footer.explore')}>
              <h2 className="text-sm font-semibold tracking-wider text-[#1a1c1c] dark:text-white uppercase">{t('footer.explore')}</h2>
              <ul className="mt-3 space-y-2 text-sm leading-[22px] text-[#5c6c7a] dark:text-[#8a8a8a]">
                {nav.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="hover:text-[#006e2a]">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t('footer.sites')}>
              <h2 className="text-sm font-semibold tracking-wider text-[#1a1c1c] dark:text-white uppercase">{t('footer.sites')}</h2>
              <ul className="mt-3 space-y-2 text-sm leading-[22px] text-[#5c6c7a] dark:text-[#8a8a8a]">
                {externalSites.filter((s) => s.name !== 'GitHub').map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#006e2a]">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t('footer.legal')}>
              <h2 className="text-sm font-semibold tracking-wider text-[#1a1c1c] dark:text-white uppercase">{t('footer.legal')}</h2>
              <ul className="mt-3 space-y-2 text-sm leading-[22px] text-[#5c6c7a] dark:text-[#8a8a8a]">
                <li>
                  <Link to="/privacy" className="hover:text-[#006e2a]">
                    {t('footer.privacy')}
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-[#006e2a]">
                    {t('footer.terms')}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <Separator className="bg-[#e1e5e8] dark:bg-white/10" />
          <p className="mx-auto w-full max-w-[1280px] px-6 lg:px-8 py-6 text-[13px] text-[#5c6c7a] dark:text-[#8a8a8a]">© 2026 ppgs8903 · {t('footer.rights')}</p>
        </footer>
        <Dock
          disableMagnification
          className="fixed bottom-5 left-1/2 z-40 mt-0 -translate-x-1/2 bg-background/85 shadow-lg md:hidden"
        >
          <DockIcon>
            <a href="/hub/" aria-label="Home" className="flex flex-col items-center gap-0.5 text-[11px] font-medium"><Home className="size-5" />Home</a>
          </DockIcon>
          <DockIcon>
            <a href="/hub/#projects" aria-label="Projects" className="flex flex-col items-center gap-0.5 text-[11px] font-medium"><LayoutGrid className="size-5" />Projects</a>
          </DockIcon>
          <DockIcon>
            <a href="/hub/blog/" aria-label="Blog" className="flex flex-col items-center gap-0.5 text-[11px] font-medium"><BookOpenText className="size-5" />Blog</a>
          </DockIcon>
          <DockIcon>
            <a href="/hub/certificates/" aria-label="Certificates" className="flex flex-col items-center gap-0.5 text-[11px] font-medium"><Award className="size-5" />Certificates</a>
          </DockIcon>
        </Dock>
        <Scripts />
      </body>
    </html>
  )
}
