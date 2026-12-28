import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import { BlurFade } from '../components/magicui/blur-fade'
import { jsonLd, seo } from '../lib/seo'

// Certificate list. Images are name-masked copies only — never add an
// unmasked original or a certificate PDF here.
const certificates = [
  {
    id: 'gacco-ga149',
    title: 'gacco ga149 · Tohoku University',
    subtitle: '《社会の中のAI》 (AI in Society)',
    meta: 'Completed 2026-12-27 · 85/100',
    img: '/hub/certificates/gacco-ga149-masked.jpg',
    alt: 'gacco ga149 Tohoku University AI in Society certificate, name masked',
  },
] as const

export const Route = createFileRoute('/certificates')({
  head: () => ({
    ...seo(
      '/certificates/',
      'Certificates — ppgs8903 Hub',
      'Certificates earned by ppgs8903, shown as a thumbnail gallery: gacco ga149 Tohoku University AI in Society, completed with 85/100.',
    ),
    scripts: jsonLd({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'ppgs8903 Certificates',
      url: 'https://ppgs8903.github.io/hub/certificates/',
      hasPart: certificates.map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: `${c.title} ${c.subtitle}`,
        image: `https://ppgs8903.github.io${c.img}`,
      })),
    }),
  }),
  component: CertificatesPage,
})

function CertificatesPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <main id="main" className="w-full bg-black py-16 text-white sm:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <p className="text-[11px] leading-4 font-semibold tracking-[1px] text-[#00ed64] uppercase">
          Credentials
        </p>
        <h1 className="mt-3 text-[32px] leading-10 font-medium tracking-[-0.3px] md:text-4xl md:leading-[45px] md:tracking-[-0.4px]">
          Certificates
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-[#a3a3a3]">
          Courses finished and exams passed. Click a thumbnail to view it large,
          right here — no page jump.
        </p>

        <ul className="mt-10 flex flex-wrap gap-6" aria-label="Certificate list">
          {certificates.map((cert, i) => (
            <li key={cert.id}>
              <BlurFade delay={0.05 * i}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`View ${cert.title} certificate large`}
                  className="group block w-[120px] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00ed64]"
                >
                  <img
                    src={cert.img}
                    alt={cert.alt}
                    width={120}
                    loading="lazy"
                    className="w-[120px] rounded-lg border border-white/10 bg-[#111111] object-cover transition-colors group-hover:border-[#00ed64]/60"
                  />
                  <span className="mt-2 block text-[13px] leading-[18px] font-semibold text-white">
                    {cert.title}
                  </span>
                  <span className="block text-xs leading-4 text-[#a3a3a3]">
                    {cert.subtitle}
                  </span>
                  <span className="block text-xs leading-4 text-[#8a8a8a]">
                    {cert.meta}
                  </span>
                </button>
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox
        open={openIndex !== null}
        close={() => setOpenIndex(null)}
        index={openIndex ?? 0}
        on={{ view: ({ index }) => setOpenIndex(index) }}
        plugins={[Captions, Zoom]}
        slides={certificates.map((c) => ({
          src: c.img,
          alt: c.alt,
          title: c.title,
          description: `${c.subtitle} · ${c.meta}`,
        }))}
        styles={{ container: { backgroundColor: 'rgba(0, 0, 0, 0.94)' } }}
      />
    </main>
  )
}
