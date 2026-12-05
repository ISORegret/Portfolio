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
    'ISO.Regret photography pricing in Jacksonville, FL: shoots start at $150. Everything else is quoted. Photos in 1–5 days. Start a project.',
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: 'Photography Pricing and Packages in Jacksonville | ISO.Regret',
    description:
      'ISO.Regret photography pricing in Jacksonville, FL: shoots start at $150. Everything else is quoted. Photos in 1–5 days.',
    url: `${SITE_URL}/pricing`,
  },
}

const faqs = [
  {
    q: 'How much does a photoshoot cost?',
    a: 'Sessions start at $150 for a short session around Jacksonville with 15 edited photos. Everything else — half-day sessions, short films, rolling shots, build reveals, shop and dealer work, events — is quoted, because every one of those is different. Travel outside Jacksonville is quoted up front.',
  },
  {
    q: 'How long until I get my photos?',
    a: 'Photos are delivered within 1–5 days, as a high-resolution Pixieset gallery. Raw files are not included.',
  },
  {
    q: 'What if it rains on the session day?',
    a: 'Weather permitting we are still on! If it looks like rain, the location can be moved to a covered location.',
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
            <p className="eyebrow">Pricing · Jacksonville, FL</p>
            <h1 className="display display-xl mt-3">Let&rsquo;s break it down.</h1>
            <p className="measure mt-6 text-lg leading-relaxed">
              Sessions start at $150.
            </p>
            <p className="measure mt-4 leading-relaxed text-[rgb(var(--text-muted))]">
              That gets you a short session around Jacksonville (surrounding areas are a little more due to travel)
              and 15 photos, all edited by me. It&rsquo;s the easiest way to get your car shot the way you want.
            </p>
            <p className="measure mt-4 leading-relaxed text-[rgb(var(--text-muted))]">
              Everything else, I quote. Half-day sessions, short films, rolling shots, build reveals, shop and dealer
              work, events. Every one of those is different, so I&rsquo;d rather give you a real number than a package
              that doesn&rsquo;t fit.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="display display-md mt-14">How a quote works</h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Tell me about the subject, what your vision is and when. I&rsquo;ll get back to you with a price within
              24 hours.
            </p>
            <p className="mt-6">
              <Link href="/contact" className="btn btn-gold">
                Start a project
              </Link>
            </p>
            <p className="mt-4">
              New to this?{' '}
              <Link href="/blog/how-to-get-your-dream-car-photographed-in-jacksonville" className="text-link">
                Here&rsquo;s how a session works
              </Link>
            </p>
          </Reveal>
        </div>
      </div>

      <PricingPackages />

      <section aria-labelledby="quick-answers" className="band band-charcoal">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Quick answers</p>
            <h2 id="quick-answers" className="display display-md mt-3">
              Quick answers
            </h2>
            <div className="mt-8 max-w-3xl space-y-6">
              <div>
                <h3 className="font-display text-2xl">Where do you shoot?</h3>
                <p className="mt-2 leading-relaxed text-[rgb(var(--text-muted))]">
                  Anywhere around Jacksonville and surrounding areas.
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl">What if it rains?</h3>
                <p className="mt-2 leading-relaxed text-[rgb(var(--text-muted))]">
                  Weather permitting we are still on! Location can be moved to a covered location.
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl">How long until I get photos?</h3>
                <p className="mt-2 leading-relaxed text-[rgb(var(--text-muted))]">1–5 days.</p>
              </div>
              <div>
                <h3 className="font-display text-2xl">Do I need to prep the car?</h3>
                <p className="mt-2 leading-relaxed text-[rgb(var(--text-muted))]">
                  A clean car shoots best. I&rsquo;ll send a short checklist before the session.
                </p>
              </div>
            </div>
            <p className="mt-8">
              <Link href="/contact" className="btn btn-gold">
                Start a project
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="whats-included" className="band band-ink">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Included in every session</p>
            <h2 id="whats-included" className="display display-md mt-3">
              What every session includes
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Edited stills and an online gallery, delivered high resolution via Pixieset — photos within 1–5 days.
              Raw files are not included. Weather permitting we are still on; if it looks like rain, the location can
              be moved to a covered location. Travel across the First Coast — St. Augustine, Amelia Island, and
              Daytona — is quoted up front.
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
