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
 * title, one short line, type · date · frames) → All work, the
 * rates line, and the guide link, all in the same band → close
 * line → FAQ. Pictures first. No labelled "sections", no numbered
 * services, no "How it works" block, no homepage form — booking
 * lives on its own /contact page.
 *
 * Rates (Dec 5, 2026 — Ryan): the homepage carries NO package
 * block at all, not even Essential $150. The rates area is just
 * the one line "Sessions from $150. See rates →" to /pricing. The
 * full "Let's break it down" copy lives on /pricing only.
 *
 * Spacing (Dec 5, 2026 — Ryan's screenshot): the old rates band
 * and guide band stacked two bands' worth of padding (9–12rem of
 * black) around one-line links, so the page read as dead voids.
 * The rates + guide lines now sit in the work band with the sets,
 * and band padding is tighter sitewide. The close + FAQ band is
 * also NOT wrapped in Reveal — its content is server-rendered and
 * must never sit invisible at opacity 0 while scrolling fast, or
 * the bottom half of the page looks blank.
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
    a: 'Photos are delivered within 1–5 days.',
  },
  {
    q: 'What if it rains on event day?',
    a: 'Weather permitting we are still on! If it looks like rain, the location can be moved to a covered location.',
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
          {/* Dec 5, 2026 — Ryan's screenshots: the two bottom links
              sat far apart and read as unrelated. mt-3 / mt-2 keeps
              them a tight pair, one right under the other. */}
          <p className="mt-3">
            <Link href="/pricing" className="text-link">
              Sessions from $150. See rates →
            </Link>
          </p>
          <p className="measure mt-2 text-lg leading-relaxed">
            New to this?{' '}
            <Link href={guideHref} className="text-link">
              Here&rsquo;s how a session works
            </Link>
          </p>
          {/* Dec 28, 2026 — Ryan: one line for Waterfront Auto Show III
              (he's shooting it for Culture Driven) with the live
              registration link, same tight stack as the two lines above. */}
          <p className="measure mt-2 text-lg leading-relaxed">
            Waterfront Auto Show III — Sat, April 3, 2027 · St. Mary&rsquo;s Waterfront Park. I&rsquo;ll be there shooting it.{' '}
            <a
              href="https://tickets.thefoat.com/CultureDrivenEvents/The+Waterfront+Auto+Show+III/tickets/id-5Ed2zfiZ_cQ0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Register your ride →
            </a>
          </p>
        </div>
      </section>

      <section className="band band-ink" aria-label="Start a project">
        <div className="shell">
          <p className="display display-md max-w-3xl">
            It&rsquo;s been your dream for a while. Let&rsquo;s show it off.
          </p>
          <p className="mt-7">
            <Link href={startProjectHref} className="btn btn-gold">
              Start a project
            </Link>
          </p>
          <div className="mt-14 max-w-3xl">
            <FaqAccordion items={[...faqs]} />
          </div>
        </div>
      </section>
    </main>
  )
}
