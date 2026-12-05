import Link from 'next/link'
import type { Metadata } from 'next'
import CarSets from '../components/CarSets'
import FaqAccordion from '../components/FaqAccordion'
import HomeHero from '../components/HomeHero'
import Reveal from '../components/Reveal'
import { startProjectHref } from '../lib/nav'
import { faqPageJsonLd, mergeSocialMetadata, SITE_URL } from '../lib/seo'
import { siteConfig } from '../app/data/site'

const homeTitle = `${siteConfig.brandName} | Jacksonville photographer · automotive, real estate & events`

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  ...mergeSocialMetadata({
    title: homeTitle,
    description: siteConfig.defaultDescription,
    url: SITE_URL,
  }),
}

/**
 * Dec 5, 2026 rebuild — sikkshoots layout, Amy Shore sets, dream
 * voice (Ryan's own lines). Homepage order: short hero, one line,
 * Start a project → 3–5 car sets, one at a time (big photo, serif
 * title, one short line, type · date · frames) → compact rates →
 * guide link → close line → FAQ. Pictures first. No labelled
 * "sections", no numbered services, no "How it works" block, no
 * homepage form — booking lives on its own /contact page.
 *
 * The old Direction B homepage (numbered services, How it works,
 * Shoots wall, Films band, full rates, homepage form) is gone.
 * Its components (HomeServices, ShootFilter, SpecBuilder) are now
 * unused; they stay in the repo because this push route cannot
 * delete files — delete them in a follow-up if wanted.
 *
 * Voice rule (Dec 5, ~6:40am, Ryan): the new headline/hero/close
 * copy says "it" / "your dream", never "car" — some clients have a
 * motorcycle, a truck, or something else. SEO pages keep their
 * car-photography terms for Google.
 */
const faqs = [
  {
    q: 'How fast is turnaround?',
    a: 'Edited galleries are typically delivered within 5 days, and films within 10 days.',
  },
  {
    q: 'What if it rains on event day?',
    a: 'Shoots go ahead rain or shine where it’s safe to do so — I work around the weather and chase the light. If severe weather makes the shoot impossible, we reschedule your date free of charge.',
  },
  {
    q: 'Do you travel outside Jacksonville?',
    a: 'Regularly across the First Coast — St. Augustine, Amelia Island, Daytona — with travel quoted up front.',
  },
  {
    q: 'Can I get the raw files?',
    a: 'No — delivery is the edited gallery only (Pixieset, high resolution). Raw files are not included.',
  },
] as const

const guideHref = '/blog/how-to-get-your-dream-car-photographed-in-jacksonville'

export default function Page() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }} />
      <HomeHero />

      <section id="shoots" className="band band-charcoal" aria-label="Selected work">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Selected work</p>
          </Reveal>
          <div className="mt-10">
            <CarSets />
          </div>
        </div>
      </section>

      <section className="band band-ink" aria-label="Rates">
        <div className="shell">
          <Reveal>
            <ul className="quiet-list max-w-3xl">
              {siteConfig.packages.map((pkg) => (
                <li key={pkg.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                  <span>
                    <span className="font-display text-3xl font-medium">{pkg.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[rgb(var(--text-muted))]">
                      {pkg.bullets[0]}
                      {pkg.bullets[1] ? ` · ${pkg.bullets[1]}` : ''}
                    </span>
                  </span>
                  <span className="font-display text-3xl font-medium">
                    {pkg.price}
                    <span className="ml-2 text-sm text-[rgb(var(--text-muted))]">{pkg.priceNote}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Link href="/pricing" className="text-link">
                Shoots from $150. See rates →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="band band-charcoal" aria-label="How a shoot works">
        <div className="shell">
          <Reveal>
            <p className="measure text-lg leading-relaxed">
              New to this?{' '}
              <Link href={guideHref} className="text-link">
                Here&rsquo;s how a shoot works
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="band band-ink" aria-label="Start a project">
        <div className="shell">
          <Reveal>
            <p className="display display-md max-w-3xl">
              It&rsquo;s been your dream for a while. Let&rsquo;s show it off.
            </p>
            <p className="mt-7">
              <Link href={startProjectHref} className="btn btn-gold">
                Start a project
              </Link>
            </p>
          </Reveal>
          <div className="mt-14 max-w-3xl">
            <Reveal delay={0.08}>
              <FaqAccordion items={[...faqs]} />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
