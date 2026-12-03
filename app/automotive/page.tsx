import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import Breadcrumbs from '../../components/Breadcrumbs'
import BookShootCta from '../../components/BookShootCta'
import FaqAccordion from '../../components/FaqAccordion'
import Reveal from '../../components/Reveal'
import { albumHrefWithFrom } from '../../lib/albumBackNavigation'
import { bookShootHref } from '../../lib/nav'
import { faqPageSchema, pageMetadata, serviceSchema } from '../../lib/seo'

const title = 'Jacksonville Automotive Photographer | ISO.Regret'
const description =
  'ISO.Regret is a Jacksonville automotive photographer for commissioned car shoots, meets, and rollers. Packages from $150. Galleries in 5 days. Book a shoot.'

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/automotive',
  absoluteTitle: true,
  ogImagePath: '/gallery/damespoint/cover.jpg',
  ogImageAlt: 'Automotive still at Dames Point, Jacksonville, photographed by ISO.Regret',
})

const automotiveFaqs = [
  {
    q: 'How much does a car photoshoot cost in Jacksonville?',
    a: 'Packages start at $150 for a short session with 15 edited photos. A half-day with 40 edited photos and a 60-second highlight film starts at $650. Full-day cinematic coverage with a feature film and social cuts starts at $2,500. Travel outside Jacksonville is quoted up front.',
  },
  {
    q: 'How should I prepare my car?',
    a: 'Bring the car clean — a wash plus a wipe of glass and wheels is enough to start. Location and light do the rest; you do not need a studio. If rollers are planned, come with a comfortable amount of fuel and a driver who can hold a steady 35 mph.',
  },
  {
    q: 'What should I wear if I’m in the photos?',
    a: 'If you will be in the frame, wear simple clothes that do not fight the car’s color. This is optional guidance for commissioned owner shots, not a formal dress code.',
  },
  {
    q: 'Where are good locations in Jacksonville for a car photoshoot?',
    a: 'ISO.Regret has photographed cars at Dames Point, downtown Jacksonville, Jacksonville Beach, local boat-ramp and sunrise meets, and Caffeine & Octane Jacksonville. Location is chosen for the car and the light. Travel across the First Coast — St. Augustine, Amelia Island, and Daytona — is quoted up front.',
  },
  {
    q: 'Do you shoot rollers, or only still photos?',
    a: 'Both. Every package includes edited stills. Rollers, reveals, and recap films are part of the motion work; the Signature package includes a 60-second highlight film, and the Cinematic package includes a feature film and social cuts.',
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

const schema = serviceSchema({
  name: 'Automotive photography',
  description,
  path: '/automotive',
  serviceType: 'Automotive photography',
})

const faqSchema = faqPageSchema([...automotiveFaqs])

const workStills = [
  {
    src: '/gallery/caffeine-octane-jacksonville/cover.jpg',
    alt: 'Caffeine & Octane Jacksonville car meet photography by ISO.Regret',
    href: albumHrefWithFrom('caffeine-octane-jacksonville', '/automotive'),
    label: 'Caffeine & Octane Jacksonville',
  },
  {
    src: '/gallery/endless-summer-showcase-2026-09-26/EndlessSummershowcase-46.webp',
    alt: 'Endless Summer Showcase downtown Jacksonville automotive photography by ISO.Regret',
    href: albumHrefWithFrom('endless-summer-showcase-2026-09-26', '/automotive'),
    label: 'Endless Summer Showcase',
  },
  {
    src: '/gallery/blue-mustang/blue-mustang-crosswalk.jpg',
    alt: 'S650 Mustang GT Premium — commissioned automotive photography in Jacksonville, FL by ISO.Regret',
    href: albumHrefWithFrom('blue-mustang', '/automotive'),
    label: 'S650 Mustang GT Premium',
  },
  {
    src: '/gallery/green-macan/green-macan.jpg',
    alt: '2018 Porsche Macan GTS photographed in Jacksonville by ISO.Regret',
    href: albumHrefWithFrom('green-macan', '/automotive'),
    label: '2018 Macan GTS',
  },
  {
    src: '/gallery/damespoint/cover.jpg',
    alt: 'Automotive still at Dames Point, Jacksonville, photographed by ISO.Regret at blue hour',
    href: albumHrefWithFrom('damespoint', '/automotive'),
    label: 'Dames Point',
  },
  {
    src: '/gallery/morning-motor-events/Cover.jpg',
    alt: 'Morning Motor Events sunrise automotive photography in Jacksonville by ISO.Regret',
    href: albumHrefWithFrom('Morning Motor Events', '/automotive'),
    label: 'Morning Motor Events',
  },
] as const

export default function AutomotivePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="band band-charcoal">
        <div className="shell py-14 md:py-20">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Automotive photography' }]} />
          <Reveal>
            <p className="eyebrow">Jacksonville, FL</p>
            <h1 className="display display-xl mt-3">Jacksonville Automotive Photographer</h1>
            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-start">
              <div className="max-w-xl space-y-5 text-base leading-relaxed text-[rgb(var(--text-muted))]">
                <p>
                  ISO.Regret is a Jacksonville automotive photographer for commissioned car shoots, car meets, and rollers,
                  working across the First Coast. Packages start at $150. Edited galleries typically go out within 5 days.
                </p>
                <p>
                  Stills and short film share the same eye for light, motion, and the details that make a car worth
                  remembering — the same voice you will find on{' '}
                  <Link href="/connect" className="text-link">
                    Connect
                  </Link>
                  .
                </p>
                <BookShootCta />
              </div>
              <figure className="relative aspect-[4/3] overflow-hidden border border-[color:var(--line)]">
                <Image
                  src="/gallery/damespoint/cover.jpg"
                  alt="Automotive still at Dames Point, Jacksonville, photographed by ISO.Regret at blue hour"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 420px"
                  priority
                />
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band band-ink">
        <div className="shell py-14 md:py-16">
          <Reveal>
            <h2 className="display display-md">Automotive photography for owners, meets, and events</h2>
            <div className="mt-8 max-w-3xl space-y-8 text-base leading-relaxed text-[rgb(var(--text-muted))]">
              <div>
                <h3 className="font-display text-2xl text-[rgb(var(--text))]">Commissioned car shoots</h3>
                <p className="mt-3">
                  One car, placed for light and background. Recent work includes the{' '}
                  <Link href={albumHrefWithFrom('blue-mustang', '/automotive')} className="text-link">
                    S650 Mustang GT Premium
                  </Link>
                  ,{' '}
                  <Link href={albumHrefWithFrom('green-macan', '/automotive')} className="text-link">
                    2018 Macan GTS
                  </Link>
                  , and a blue-hour session at{' '}
                  <Link href={albumHrefWithFrom('damespoint', '/automotive')} className="text-link">
                    Dames Point
                  </Link>
                  . The Essential package is the natural fit for a short single-car session (up to 1 hour, 15 edited
                  photos).
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl text-[rgb(var(--text))]">Car meets and shows</h3>
                <p className="mt-3">
                  Coverage for organizers and owners: atmosphere, detail, and owner-ready files. Galleries include{' '}
                  <Link href={albumHrefWithFrom('caffeine-octane-jacksonville', '/automotive')} className="text-link">
                    Caffeine & Octane Jacksonville
                  </Link>
                  ,{' '}
                  <Link href={albumHrefWithFrom('endless-summer-showcase-2026-09-26', '/automotive')} className="text-link">
                    Endless Summer Showcase
                  </Link>{' '}
                  downtown, the{' '}
                  <Link href={albumHrefWithFrom('waterfront-auto-show-2026', '/automotive')} className="text-link">
                    Waterfront Auto Show
                  </Link>{' '}
                  in St. Marys, GA, plus Morning Motor Events, Wings and Wheels, and Turkey Rod Run. Signature (half day,
                  40 stills + 60-second film) fits event coverage.
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl text-[rgb(var(--text))]">Stills, rollers, and short films</h3>
                <p className="mt-3">
                  Stills are in every package. Motion — rollers, reveals, and recap films — is in the homepage showreel
                  and on{' '}
                  <Link href="/films" className="text-link">
                    Films
                  </Link>
                  . Signature includes a 60-second highlight film; Cinematic includes a feature film and social cuts.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band band-charcoal">
        <div className="shell py-14 md:py-16">
          <Reveal>
            <h2 className="display display-md">What a Jacksonville car shoot looks like</h2>
            <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-[rgb(var(--text-muted))]">
              <p>
                Light leads the day — often early or late. A Dames Point still used the last daylight and bridge lights
                at blue hour (scouted the day before, no flash). At Morning Motor Events, rollers and statics happened
                around sunrise before the crowd.
              </p>
              <p>
                For rollers, the setup is simple: one car, one camera, one driver who can hold about 35 mph, a short
                briefing, and a handful of usable passes. Gear is a Sony A7 IV with 24–70mm GM and 70–200mm GM lenses,
                natural light, and a CPL when reflections need control.
              </p>
              <p>
                Practical prep: wash the car, wipe glass and wheels, and keep a comfortable amount of fuel if rollers are
                on the plan. If you will be in frame, simple clothes that do not fight the paint help — guidance, not a
                studio checklist.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band band-ink">
        <div className="shell py-14 md:py-16">
          <Reveal>
            <h2 className="display display-md">Packages and what’s included</h2>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm text-[rgb(var(--text-muted))]">
                <thead>
                  <tr className="border-b border-[color:var(--line)] text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[rgb(var(--text-subtle))]">
                    <th className="py-3 pr-4">Package</th>
                    <th className="py-3 pr-4">From</th>
                    <th className="py-3 pr-4">Time</th>
                    <th className="py-3">Best for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[color:var(--line)]">
                    <td className="py-4 pr-4 font-medium text-[rgb(var(--text))]">Essential</td>
                    <td className="py-4 pr-4">$150</td>
                    <td className="py-4 pr-4">Up to 1 hour</td>
                    <td className="py-4">15 edited photos — listings, meets, single-car</td>
                  </tr>
                  <tr className="border-b border-[color:var(--line)]">
                    <td className="py-4 pr-4 font-medium text-[rgb(var(--text))]">Signature</td>
                    <td className="py-4 pr-4">$650</td>
                    <td className="py-4 pr-4">Half day</td>
                    <td className="py-4">40 stills + 60-second film — events &amp; full listings</td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-medium text-[rgb(var(--text))]">Cinematic</td>
                    <td className="py-4 pr-4">$2,500</td>
                    <td className="py-4 pr-4">Full day</td>
                    <td className="py-4">Complete gallery, feature film, social cuts</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[rgb(var(--text-muted))]">
              Edited galleries are typically delivered within 5 days; films within 10 days. Delivery is high-resolution
              Pixieset only — raw files are not included. See{' '}
              <Link href="/car-photoshoot-cost" className="text-link">
                what a car photoshoot costs in Jacksonville
              </Link>
              , full{' '}
              <Link href="/pricing" className="text-link">
                pricing and packages
              </Link>
              , or homepage{' '}
              <Link href="/#rates" className="text-link">
                rates
              </Link>
              .
            </p>
            <BookShootCta className="mt-8" />
          </Reveal>
        </div>
      </section>

      <section className="band band-charcoal">
        <div className="shell py-14 md:py-16">
          <Reveal>
            <h2 className="display display-md">Locations across Jacksonville and the First Coast</h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[rgb(var(--text-muted))]">
              Work already on the site spans Dames Point, downtown Jacksonville, Jacksonville Beach (Opening of the
              Beaches), boat-ramp meets, sunrise at Morning Motor Events, and Caffeine & Octane Jacksonville. St.
              Augustine, Amelia Island, and Daytona are regular travel with cost quoted up front — the portfolio also
              includes St. Marys, GA. Location is chosen for the car and the light, and confirmed in your quote.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="band band-ink">
        <div className="shell py-14 md:py-16">
          <Reveal>
            <h2 className="display display-md">Selected automotive work</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {workStills.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block overflow-hidden border border-[color:var(--line)] bg-bg-card"
                >
                  <figure className="relative aspect-[4/3]">
                    <Image src={item.src} alt={item.alt} fill className="object-cover transition duration-500 group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 33vw" />
                  </figure>
                  <p className="px-4 py-3 text-sm text-[rgb(var(--text-muted))]">{item.label}</p>
                </Link>
              ))}
            </div>
            <p className="mt-8 text-base text-[rgb(var(--text-muted))]">
              <Link href="/collections/automotive" className="text-link">
                All automotive albums
              </Link>
              {' · '}
              <Link href="/films" className="text-link">
                Films &amp; motion
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="band band-charcoal">
        <div className="shell py-14 md:py-16">
          <Reveal>
            <h2 className="display display-md">How to book a shoot</h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[rgb(var(--text-muted))]">
              The booking form asks for shoot type, date, location, budget, and what you are shooting so the first reply
              can be a real quote.{' '}
              <Link href={bookShootHref} className="text-link">
                Book a shoot
              </Link>{' '}
              on the homepage, or email{' '}
              <a href="mailto:Brickel.Ryan@icloud.com" className="text-link">
                Brickel.Ryan@icloud.com
              </a>
              . New work posts on{' '}
              <a href="https://www.instagram.com/iso.regret/" target="_blank" rel="noreferrer" className="text-link">
                Instagram
              </a>
              .
            </p>
            <BookShootCta className="mt-8" variant="line" />
          </Reveal>
          <div className="mt-12 max-w-3xl">
            <h2 className="display display-md">Frequently asked questions</h2>
            <div className="mt-6">
              <FaqAccordion items={[...automotiveFaqs]} />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}