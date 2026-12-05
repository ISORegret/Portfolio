import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '../../components/Breadcrumbs'
import FaqAccordion from '../../components/FaqAccordion'
import PricingPackages from '../../components/PricingPackages'
import Reveal from '../../components/Reveal'
import { SITE_URL, faqPageJsonLd, offerCatalogJsonLd } from '../../lib/seo'

export const metadata: Metadata = {
  title: 'Photography Pricing and Packages in Jacksonville',
  description:
    'ISO.Regret photography packages in Jacksonville, FL: Essential from $150, Signature from $650, Cinematic from $2,500. Galleries in 5 days, films in 10. Start a project.',
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: 'Photography Pricing and Packages in Jacksonville | ISO.Regret',
    description:
      'ISO.Regret photography packages in Jacksonville, FL: Essential from $150, Signature from $650, Cinematic from $2,500. Galleries in 5 days, films in 10.',
    url: `${SITE_URL}/pricing`,
  },
}

const faqs = [
  {
    q: 'How much does a photoshoot cost?',
    a: 'Packages start at $150 for a short session with 15 edited photos. A half-day with 40 edited photos and a 60-second highlight film starts at $650. Full-day cinematic coverage with a feature film and social cuts starts at $2,500. Travel outside Jacksonville is quoted up front.',
  },
  {
    q: 'How long until I get my photos and film?',
    a: 'Edited galleries are typically delivered within 5 days, and films within 10 days, as a high-resolution Pixieset gallery. Raw files are not included.',
  },
  {
    q: 'What if it rains on the shoot day?',
    a: 'Shoots go ahead rain or shine where it is safe to do so. If severe weather makes the shoot impossible, the date is rescheduled free of charge.',
  },
  {
    q: 'Do you travel outside Jacksonville?',
    a: 'Yes. ISO.Regret regularly shoots across the First Coast — St. Augustine, Amelia Island, and Daytona — with travel quoted up front.',
  },
  {
    q: 'Can I get the raw files?',
    a: 'No. Delivery is the edited gallery only (Pixieset, high resolution). Raw files are not included.',
  },
] as const

const jsonLd = [offerCatalogJsonLd(), faqPageJsonLd(faqs)]

export default function PricingPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="band band-ink">
        <div className="shell pt-12 md:pt-16">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]} />
          <Reveal>
            <p className="eyebrow">Published pricing · Jacksonville, FL</p>
            <h1 className="display display-xl mt-3">Photography Pricing and Packages in Jacksonville</h1>
            <p className="measure mt-6 text-lg leading-relaxed text-[rgb(var(--text-muted))]">
              Three packages, published up front. Essential from $150 for a short session, Signature from $650 for a
              half day with film, Cinematic from $2,500 for full-day coverage with a feature film. The same packages
              cover automotive shoots, meets and shows, and events — the{' '}
              <Link href="/automotive" className="text-link">
                automotive page
              </Link>{' '}
              walks through each kind of shoot, and the{' '}
              <Link href="/car-photoshoot-cost" className="text-link">
                car photoshoot cost page
              </Link>{' '}
              breaks the numbers down.
            </p>
          </Reveal>
        </div>
      </div>

      <PricingPackages />

      <section aria-labelledby="whats-included" className="band band-charcoal">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Included in every package</p>
            <h2 id="whats-included" className="display display-md mt-3">
              What every package includes
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Edited stills and an online gallery, delivered high resolution via Pixieset — typically within 5 days,
              films within 10 days. Raw files are not included. Shoots go ahead rain or shine where it is safe to do
              so; severe weather means a free reschedule. Travel across the First Coast — St. Augustine, Amelia
              Island, and Daytona — is quoted up front.
            </p>
            <p className="mt-6">
              <Link href="/contact" className="btn btn-gold">
                Start a project
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="faq" className="band band-ink">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 id="faq" className="display display-md mt-3">
              Frequently asked questions
            </h2>
            <div className="mt-8 max-w-3xl">
              <FaqAccordion items={[...faqs]} />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
