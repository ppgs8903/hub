import { createFileRoute } from '@tanstack/react-router'
import { BlurFade } from '../components/magicui/blur-fade'
import { breadcrumbLd, jsonLd, seo, SITE } from '../lib/seo'
import { Breadcrumbs } from '../components/breadcrumbs'

export const Route = createFileRoute('/terms')({
  head: () => ({
    ...seo(
      '/terms/',
      'Terms of Use — ppgs8903 Hub',
      'Terms for using ppgs8903 Hub: personal showcase content, masked certificate images, encrypted downloads, and external links.',
    ),
    scripts: [
      ...jsonLd({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Terms of Use — ppgs8903 Hub',
        url: `${SITE}/terms/`,
        dateModified: '2026-12-27',
      }),
      ...breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Terms of Use', path: '/terms/' },
      ]),
    ],
  }),
  component: Terms,
})

const sections: [string, string][] = [
  [
    'About this site',
    'ppgs8903 Hub is a personal showcase of completed online-course certificates, published websites, and learning notes. Content is provided for information only and may change or be removed at any time.',
  ],
  [
    'Certificate images',
    'Certificate images are published with the recipient\u2019s name masked. They are shown to document course completion and must not be altered, re-issued, or presented as belonging to anyone else. Course names and marks belong to their respective institutions (Tohoku University, gacco / JMOOC).',
  ],
  [
    'Downloads',
    'The questions-and-answers PDF is password protected and shared for personal study. Do not redistribute it or attempt to bypass its password protection.',
  ],
  [
    'External links',
    'Links to POW! ARCADE, LogicOracly, PostLingo, GitHub, gacco, and other external sites are provided for convenience. ppgs8903 Hub is not responsible for the content, availability, or policies of external sites.',
  ],
  [
    'No warranty',
    'The site is provided \u201cas is\u201d without warranties of any kind. Course difficulty notes and answer explanations reflect one learner\u2019s experience and may not match future course editions.',
  ],
  ['Changes', 'These terms may be updated; the version published on this page applies.'],
]

function Terms() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-14 pb-20">
      <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: 'Terms of Use' }]} />
      <BlurFade>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Terms of Use</h1>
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
