import Link from 'next/link'
import type { Metadata } from 'next'
import Breadcrumbs from '../../components/Breadcrumbs'
import BookShootCta from '../../components/BookShootCta'
import FaqAccordion from '../../components/FaqAccordion'
import Reveal from '../../components/Reveal'
import { siteConfig } from '../data/site'
import { faqPageSchema, offerCatalogSchema, pageMetadata } from '../../lib/seo'

const title = 'Photography Pricing & Packages in Jacksonville | ISO.Regret'
const description =
  'Published ISO.Regret pricing in Jacksonville: Essential from $150, Signature from $650, Cinematic from $2,500. Photo and video packages for automotive, listings, and events. Book a shoot.'

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/pricing',
  absoluteTitle: true,
})

const pricingFaqs = [
  {
    q: 'What photography packages does ISO.Regret publish?',
    a: 'Three tiers: Essential from $150 (short session, 15 edited photos), Signature from $650 (half day, 40 photos, 60-second film), and Cinematic from $2,500 (full day, complete gallery, feature film, social cuts).',
  },
  {
    q: 'Do packages work for automotive and real estate?',
    a: 'Yes. The same three packages are published for listings, meets, events, and commissioned car work. Automotive-specific detail lives on the automotive service page; choose the tier that matches time on site and whether you need film.',
  },
  {
    q: 'How fast is delivery?',
    a: 'Edited galleries are typically delivered within 5 days, and films within 10 days, via high-resolution Pixieset.',
  },
  {
    q: 'Can I get raw files?',
    a: 'No. Delivery is the edited gallery only. Raw files are not included.',
  },
  {
    q: 'How do I book?',
    a: 'Use the homepage booking form with shoot type, date, location, budget, and a short description — or email Brickel.Ryan@icloud.com.',
  },
] as const

const offerSchema = offerCatalogSchema('/pricing')
const faqSchema = faqPageSchema([...pricingFaqs])

export default function PricingPage() {
  const { packages } = siteConfig

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="band band-charcoal">
        <div className="shell py-14 md:py-20">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]} />
          <Reveal>
            <p className="eyebrow">Jacksonville, FL</p>
            <h1 className="display display-xl mt-3">Photography pricing and packages in Jacksonville</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[rgb(var(--text-muted))]">
              Published rates for photo and video work in Jacksonville and across the First Coast. Every package ends in
              an edited Pixieset gallery; films are included on Signature and Cinematic when motion is part of the brief.
            </p>
            <BookShootCta className="mt-8" />
          </Reveal>
        </div>
      </section>

      <section id="rates" className="band band-ink scroll-mt-24">
        <div className="shell py-14 md:py-16">
          <div className="m-sec-head">
            <div>
              <span className="caps">Published pricing</span>
              <h2 className="display display-md mt-3">Rates</h2>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {packages.map((pkg) => (
              <article
                key={pkg.name}
                className={`rate-card flex h-full flex-col border bg-bg-card p-5 md:p-7 ${
                  pkg.featured ? 'border-[rgb(var(--accent))]' : 'border-[rgb(var(--border-muted))]'
                }`}
              >
                <p className="eyebrow">{pkg.name}</p>
                <p className="rate-price mt-4">
                  {pkg.price}
                  <small>&nbsp;{pkg.priceNote}</small>
                </p>
                <ul className="rate-list mt-6 flex-1 text-sm text-[rgb(var(--text-muted))]">
                  {pkg.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <Link href="/#contact" className={`btn mt-6 ${pkg.featured ? 'btn-gold' : 'btn-line'}`}>
                  {pkg.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-charcoal">
        <div className="shell py-14 md:py-16">
          <h2 className="display display-md">Where each package fits</h2>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-[rgb(var(--text-muted))]">
            <p>
              <strong className="font-semibold text-[rgb(var(--text))]">Essential</strong> — short sessions for a single
              car, a small listing set, or quick meet coverage when you need a tight set of stills.
            </p>
            <p>
              <strong className="font-semibold text-[rgb(var(--text))]">Signature</strong> — half-day coverage when you
              need more angles and a 60-second highlight film (car shows, fuller listings, event recaps).
            </p>
            <p>
              <strong className="font-semibold text-[rgb(var(--text))]">Cinematic</strong> — full-day production with a
              complete gallery, feature film, and social cuts when stills and motion both need room to breathe.
            </p>
            <p>
              Hiring for cars? Start with{' '}
              <Link href="/automotive" className="text-link">
                Jacksonville automotive photography
              </Link>{' '}
              and{' '}
              <Link href="/car-photoshoot-cost" className="text-link">
                car photoshoot cost
              </Link>
              .
            </p>
          </div>
          <BookShootCta className="mt-10" variant="line" />
        </div>
      </section>

      <section className="band band-ink">
        <div className="shell py-14 md:py-16">
          <h2 className="display display-md">Frequently asked questions</h2>
          <div className="mt-6 max-w-3xl">
            <FaqAccordion items={[...pricingFaqs]} />
          </div>
        </div>
      </section>
    </main>
  )
}