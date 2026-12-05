import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '../../components/Breadcrumbs'
import FaqAccordion from '../../components/FaqAccordion'
import Reveal from '../../components/Reveal'
import { SITE_URL, faqPageJsonLd, offerCatalogJsonLd } from '../../lib/seo'

export const metadata: Metadata = {
  title: 'What a Car Photoshoot Costs in Jacksonville',
  description:
    'Car photoshoot pricing in Jacksonville, FL: packages from $150 for a short session, $650 half-day with film, $2,500 full-day cinematic. Galleries in 5 days. Start a project.',
  alternates: { canonical: `${SITE_URL}/car-photoshoot-cost` },
  openGraph: {
    title: 'What a Car Photoshoot Costs in Jacksonville | ISO.Regret',
    description:
      'Car photoshoot pricing in Jacksonville, FL: packages from $150 for a short session, $650 half-day with film, $2,500 full-day cinematic. Galleries in 5 days.',
    url: `${SITE_URL}/car-photoshoot-cost`,
  },
}

const faqs = [
  {
    q: 'How much does a car photoshoot cost in Jacksonville?',
    a: 'Packages start at $150 for a short session with 15 edited photos. A half-day with 40 edited photos and a 60-second highlight film starts at $650. Full-day cinematic coverage with a feature film and social cuts starts at $2,500. Travel outside Jacksonville is quoted up front.',
  },
  {
    q: 'What is included in the price?',
    a: 'Every package includes edited stills and an online gallery. Essential ($150 from) is a short session up to 1 hour with 15 edited photos. Signature ($650 from) is a half day up to 4 hours with 40 edited photos and a 60-second highlight film. Cinematic ($2,500 from) is full-day coverage with a complete edited gallery, a feature film, and social cuts.',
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
    q: 'Do you charge extra for travel outside Jacksonville?',
    a: 'Travel across the First Coast — St. Augustine, Amelia Island, and Daytona — is quoted up front, so the quote you get is the price you plan around.',
  },
  {
    q: 'Can I get the raw files?',
    a: 'No. Delivery is the edited gallery only (Pixieset, high resolution). Raw files are not included.',
  },
] as const

const jsonLd = [offerCatalogJsonLd(), faqPageJsonLd(faqs)]

export default function CarPhotoshootCostPage() {
  return (
    <main className="band band-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell py-12 md:py-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Automotive photography', href: '/automotive' }, { label: 'Car photoshoot cost' }]} />

        <Reveal>
          <p className="eyebrow">Pricing · Jacksonville, FL</p>
          <h1 className="display display-xl mt-3">What a Car Photoshoot Costs in Jacksonville</h1>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="measure mt-8 text-lg leading-relaxed">
            A car photoshoot in Jacksonville starts at $150 for a short session with 15 edited photos. A half-day
            with 40 edited photos and a 60-second highlight film starts at $650. Full-day cinematic coverage with a
            feature film and social cuts starts at $2,500. Those are the published starting prices — the quote you get
            after the booking form is a real answer, not a back-and-forth.
          </p>
          <p className="mt-6">
            <Link href="/contact" className="btn btn-gold">
              Start a project
            </Link>
          </p>
          <p className="mt-4">
            New to this?{' '}
            <Link href="/blog/how-to-get-your-dream-car-photographed-in-jacksonville" className="text-link">
              Here&rsquo;s how a shoot works
            </Link>
          </p>
        </Reveal>

        <section aria-labelledby="packages" className="mt-16">
          <Reveal>
            <p className="eyebrow">Packages</p>
            <h2 id="packages" className="display display-md mt-3">
              The three packages, side by side
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[color:var(--line)] text-[rgb(var(--text-muted))]">
                    <th className="py-3 pr-4 font-medium">Package</th>
                    <th className="py-3 pr-4 font-medium">From</th>
                    <th className="py-3 pr-4 font-medium">Time</th>
                    <th className="py-3 font-medium">What’s included</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[color:var(--line)]">
                    <td className="py-3 pr-4 font-display text-lg">Essential</td>
                    <td className="py-3 pr-4">$150</td>
                    <td className="py-3 pr-4">Short session, up to 1 hour</td>
                    <td className="py-3">15 edited photos, online gallery — listings, meets, and single-car shoots</td>
                  </tr>
                  <tr className="border-b border-[color:var(--line)]">
                    <td className="py-3 pr-4 font-display text-lg">Signature</td>
                    <td className="py-3 pr-4">$650</td>
                    <td className="py-3 pr-4">Half day, up to 4 hours</td>
                    <td className="py-3">40 edited photos and a 60-second highlight film — full listings and event coverage</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-display text-lg">Cinematic</td>
                    <td className="py-3 pr-4">$2,500</td>
                    <td className="py-3 pr-4">Full-day coverage</td>
                    <td className="py-3">Complete edited gallery, feature film, and social cuts</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        <section aria-labelledby="what-decides-cost" className="mt-16">
          <Reveal>
            <p className="eyebrow">How pricing works</p>
            <h2 id="what-decides-cost" className="display display-md mt-3">
              What decides the cost
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Time on site and film are what move the price. A short single-car session is Essential. A half day with
              a 60-second film is Signature. A full day with a feature film and social cuts is Cinematic. The form
              asks for your name, your email, the car, your preferred date, and what you have in mind, so the first
              reply can be a real quote — and travel outside Jacksonville is quoted up front.
            </p>
            <p className="measure mt-4 leading-relaxed text-[rgb(var(--text-muted))]">
              What does not change the price: the delivery. Every package delivers the same way — an edited gallery,
              high resolution, via Pixieset, typically within 5 days, films within 10 days. Raw files are not included
              in any package.
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="which-package" className="mt-16">
          <Reveal>
            <p className="eyebrow">Choosing</p>
            <h2 id="which-package" className="display display-md mt-3">
              Which package fits your shoot
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Selling a car or shooting one car for social? Essential covers it. Covering a meet or a show, or a full
              listing that needs film? Signature — it is the package built for event coverage. A feature-level shoot
              with a film to match? Cinematic. The full service page walks through each kind of shoot:{' '}
              <Link href="/automotive" className="text-link">
                Jacksonville automotive photographer
              </Link>
              . All three packages are also on the{' '}
              <Link href="/pricing" className="text-link">
                pricing page
              </Link>
              .
            </p>
            <p className="mt-6">
              <Link href="/contact" className="btn btn-gold">
                Start a project
              </Link>
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="faq" className="mt-16">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 id="faq" className="display display-md mt-3">
              Frequently asked questions
            </h2>
            <div className="mt-8 max-w-3xl">
              <FaqAccordion items={[...faqs]} />
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  )
}
