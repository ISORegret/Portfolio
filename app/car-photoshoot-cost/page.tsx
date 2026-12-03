import Link from 'next/link'
import type { Metadata } from 'next'
import Breadcrumbs from '../../components/Breadcrumbs'
import BookShootCta from '../../components/BookShootCta'
import FaqAccordion from '../../components/FaqAccordion'
import Reveal from '../../components/Reveal'
import { siteConfig } from '../data/site'
import { faqPageSchema, offerCatalogSchema, pageMetadata } from '../../lib/seo'

const title = 'Car Photoshoot Cost in Jacksonville | ISO.Regret'
const description =
  'What a car photoshoot costs in Jacksonville: Essential from $150, Signature half-day with film from $650, Cinematic full-day from $2,500. Travel quoted up front. Book a shoot.'

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/car-photoshoot-cost',
  absoluteTitle: true,
})

const costFaqs = [
  {
    q: 'How much does a car photoshoot cost in Jacksonville?',
    a: 'Packages start at $150 for a short session with 15 edited photos. A half-day with 40 edited photos and a 60-second highlight film starts at $650. Full-day cinematic coverage with a feature film and social cuts starts at $2,500. Travel outside Jacksonville is quoted up front.',
  },
  {
    q: 'What is included in the $150 Essential package?',
    a: 'A short session up to 1 hour, 15 edited photos, and an online Pixieset gallery. It suits listings, meets, and single-car shoots.',
  },
  {
    q: 'When does the $650 Signature package make sense?',
    a: 'For half-day coverage (up to 4 hours): 40 edited photos plus a 60-second highlight film. It fits car meets, shows, and fuller listings.',
  },
  {
    q: 'What does the $2,500 Cinematic package include?',
    a: 'Full-day coverage with a complete edited gallery, a feature film, and social cuts — for owners who want stills and motion at the same level of finish.',
  },
  {
    q: 'Are there per-photo or rush fees published on the site?',
    a: 'No. Only the three published packages and their listed inclusions. Anything outside that is quoted after you submit the booking form.',
  },
  {
    q: 'How long until I receive files?',
    a: 'Edited galleries are typically delivered within 5 days; films within 10 days, via high-resolution Pixieset. Raw files are not included.',
  },
] as const

const offerSchema = offerCatalogSchema('/car-photoshoot-cost')
const faqSchema = faqPageSchema([...costFaqs])

export default function CarPhotoshootCostPage() {
  const { packages } = siteConfig

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="band band-charcoal">
        <div className="shell py-14 md:py-20">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Automotive photography', href: '/automotive' },
              { label: 'Car photoshoot cost' },
            ]}
          />
          <Reveal>
            <p className="eyebrow">Pricing</p>
            <h1 className="display display-xl mt-3">What a car photoshoot costs in Jacksonville</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[rgb(var(--text-muted))]">
              ISO.Regret publishes three starting packages for automotive stills and film. Prices below are starting
              points — travel outside Jacksonville and scope beyond the listed inclusions are quoted after you share shoot
              type, date, location, and budget in the{' '}
              <Link href="/#contact" className="text-link">
                booking form
              </Link>
              .
            </p>
            <BookShootCta className="mt-8" />
          </Reveal>
        </div>
      </section>

      <section className="band band-ink">
        <div className="shell py-14 md:py-16">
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
          <p className="mt-10 max-w-2xl text-base leading-relaxed text-[rgb(var(--text-muted))]">
            Compare packages in context on{' '}
            <Link href="/automotive" className="text-link">
              Jacksonville automotive photography
            </Link>{' '}
            or see all services on{' '}
            <Link href="/pricing" className="text-link">
              pricing and packages
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="band band-charcoal">
        <div className="shell py-14 md:py-16">
          <h2 className="display display-md">What drives the quote</h2>
          <ul className="mt-6 max-w-2xl list-disc space-y-3 pl-5 text-base leading-relaxed text-[rgb(var(--text-muted))]">
            <li>Shoot type — commissioned single car, meet coverage, or stills plus rollers/film.</li>
            <li>Time on site — Essential (up to 1 hour), Signature (half day), or Cinematic (full day).</li>
            <li>Delivery — stills only vs. stills plus highlight or feature film.</li>
            <li>Location — Jacksonville vs. First Coast travel (St. Augustine, Amelia Island, Daytona, and beyond).</li>
          </ul>
          <BookShootCta className="mt-10" variant="line" />
        </div>
      </section>

      <section className="band band-ink">
        <div className="shell py-14 md:py-16">
          <h2 className="display display-md">Frequently asked questions</h2>
          <div className="mt-6 max-w-3xl">
            <FaqAccordion items={[...costFaqs]} />
          </div>
        </div>
      </section>
    </main>
  )
}