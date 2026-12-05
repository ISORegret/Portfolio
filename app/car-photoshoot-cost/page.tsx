import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '../../components/Breadcrumbs'
import FaqAccordion from '../../components/FaqAccordion'
import Reveal from '../../components/Reveal'
import { SITE_URL, faqPageJsonLd, offerCatalogJsonLd } from '../../lib/seo'

export const metadata: Metadata = {
  title: 'What a Car Photoshoot Costs in Jacksonville',
  description:
    'Car photoshoot cost in Jacksonville, FL: shoots start at $150 for a short session with 15 edited photos. Everything else is quoted. Photos in 1–5 days. Start a project.',
  alternates: { canonical: `${SITE_URL}/car-photoshoot-cost` },
  openGraph: {
    title: 'What a Car Photoshoot Costs in Jacksonville | ISO.Regret',
    description:
      'Car photoshoot cost in Jacksonville, FL: shoots start at $150 for a short session with 15 edited photos. Everything else is quoted. Photos in 1–5 days.',
    url: `${SITE_URL}/car-photoshoot-cost`,
  },
}

const faqs = [
  {
    q: 'How much does a car photoshoot cost in Jacksonville?',
    a: 'Sessions start at $150 for a short session around Jacksonville with 15 edited photos. Everything else — half-day sessions, short films, rolling shots, build reveals, shop and dealer work, events — is quoted, because every one of those is different. Travel outside Jacksonville is quoted up front.',
  },
  {
    q: 'What is included in the price?',
    a: 'The $150 short session includes 15 edited photos and an online gallery. Everything else is quoted for your session — half-day sessions, short films, rolling shots, build reveals, shop and dealer work, events.',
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
          <h1 className="display display-xl mt-3">Let&rsquo;s break it down.</h1>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="measure mt-8 text-lg leading-relaxed">Sessions start at $150.</p>
          <p className="measure mt-4 leading-relaxed text-[rgb(var(--text-muted))]">
            That gets you a short session around Jacksonville (surrounding areas are a little more due to travel) and
            15 photos, all edited by me. It&rsquo;s the easiest way to get your car shot the way you want.
          </p>
          <p className="measure mt-4 leading-relaxed text-[rgb(var(--text-muted))]">
            Everything else, I quote. Half-day sessions, short films, rolling shots, build reveals, shop and dealer
            work, events. Every one of those is different, so I&rsquo;d rather give you a real number than a package
            that doesn&rsquo;t fit.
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

        <section aria-labelledby="how-a-quote-works" className="mt-16">
          <Reveal>
            <p className="eyebrow">Quotes</p>
            <h2 id="how-a-quote-works" className="display display-md mt-3">
              How a quote works
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Tell me about the subject, what your vision is and when. I&rsquo;ll get back to you with a price within
              24 hours.
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="what-decides-cost" className="mt-16">
          <Reveal>
            <p className="eyebrow">How pricing works</p>
            <h2 id="what-decides-cost" className="display display-md mt-3">
              What decides the cost
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Time on site and film are what move the price. A short single-car session is $150. A half day, a
              feature-level session, a meet or a show — those are quoted for the day, because no two are the same. The
              form asks for your name, your email, the car, your preferred date, and what you&rsquo;re looking for, so
              the first reply can be a real quote — and travel outside Jacksonville is quoted up front.
            </p>
            <p className="measure mt-4 leading-relaxed text-[rgb(var(--text-muted))]">
              What does not change: the delivery. Every session delivers the same way — an edited gallery, high
              resolution, via Pixieset, photos within 1–5 days. Raw files are not included.
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="quick-answers" className="mt-16">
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
        </section>

        <section aria-labelledby="which-session" className="mt-16">
          <Reveal>
            <p className="eyebrow">Choosing</p>
            <h2 id="which-session" className="display display-md mt-3">
              Which session fits yours
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Selling a car or shooting one car for social? The $150 short session covers it. Covering a meet or a
              show, or a full listing that needs film? That&rsquo;s a quote — tell me about the day and I&rsquo;ll give
              you a real number. A feature-level session with a film to match? Same — start a project and we&rsquo;ll
              price it for what it is. The full service page walks through each kind of session:{' '}
              <Link href="/automotive" className="text-link">
                Jacksonville automotive photographer
              </Link>
              . The{' '}
              <Link href="/pricing" className="text-link">
                pricing page
              </Link>{' '}
              has the same breakdown.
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
