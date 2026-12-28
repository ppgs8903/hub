import { createFileRoute } from '@tanstack/react-router'
import { BlurFade } from '../components/magicui/blur-fade'
import { breadcrumbLd, jsonLd, seo, SITE } from '../lib/seo'
import { Breadcrumbs } from '../components/breadcrumbs'

export const Route = createFileRoute('/privacy')({
  head: () => ({
    ...seo(
      '/privacy/',
      'Privacy Policy — ppgs8903 Hub',
      'ppgs8903 Hub is a fully static site with no tracking and no accounts; the only cookie is your language preference.',
    ),
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy — ppgs8903 Hub',
        url: `${SITE}/privacy/`,
        dateModified: '2026-12-27',
      }),
      ...breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy/' },
      ]),
    ],
  }),
  component: Privacy,
})

const sections: [string, string][] = [
  [
    'Static site, no tracking',
    'ppgs8903 Hub is a fully static website. It runs no analytics or advertising trackers and has no accounts or comment system. The only cookie it sets is your language preference (English, Japanese, or Chinese), also mirrored in local storage; it is used solely to remember your language, never for tracking, and never leaves your device. Demo forms on the blog validate locally and send nothing.',
  ],
  [
    'Hosting',
    'The site is hosted on GitHub Pages. GitHub may log standard server access data (such as IP address and user agent) under its own privacy policy; ppgs8903 Hub does not receive or process that data.',
  ],
  [
    'Certificate images',
    'Certificate images shown on this site have the recipient\u2019s name masked before publication. The unmasked certificate and its PDF are not published here.',
  ],
  [
    'Encrypted downloads',
    'The questions-and-answers PDF offered on the blog is password protected. Downloading it does not send any personal data to this site.',
  ],
  [
    'External links',
    'Pages link to external sites (POW! ARCADE, LogicOracly, PostLingo, GitHub, and gacco). Those sites have their own privacy policies, which apply once you leave ppgs8903 Hub.',
  ],
  ['Contact', 'Questions about this policy can be raised via the GitHub profile linked in the footer.'],
]

function Privacy() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-14 pb-20">
      <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: 'Privacy Policy' }]} />
      <BlurFade>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3.5 text-lg text-slate">
          Last updated: <time dateTime="2026-12-27">December 27, 2026</time>.
        </p>
      </BlurFade>
      {sections.map(([h, p]) => (
        <section key={h} aria-labelledby={`${h.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-heading`} className="mt-9">
          <h2
            id={`${h.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-heading`}
            className="text-2xl font-semibold tracking-tight"
          >
            {h}
          </h2>
          <p className="mt-2.5 text-charcoal">{p}</p>
        </section>
      ))}
    </main>
  )
}
