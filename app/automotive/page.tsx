import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs from '../../components/Breadcrumbs'
import FaqAccordion from '../../components/FaqAccordion'
import Reveal from '../../components/Reveal'
import { SITE_URL, faqPageJsonLd, offerCatalogJsonLd, serviceJsonLd } from '../../lib/seo'

export const metadata: Metadata = {
  title: 'Jacksonville Automotive Photographer',
  description:
    'ISO.Regret is a Jacksonville automotive photographer for commissioned car shoots, meets, and rollers. Packages from $150. Galleries in 5 days. Book a shoot.',
  alternates: { canonical: `${SITE_URL}/automotive` },
  openGraph: {
    title: 'Jacksonville Automotive Photographer | ISO.Regret',
    description:
      'ISO.Regret is a Jacksonville automotive photographer for commissioned car shoots, meets, and rollers. Packages from $150. Galleries in 5 days. Book a shoot.',
    url: `${SITE_URL}/automotive`,
    images: [{ url: '/gallery/blue-mustang/blue-mustang-roller.jpg', width: 2048, height: 1152, alt: 'S650 Mustang GT Premium roller — ISO.Regret' }],
  },
}

const faqs = [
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
    a: 'If you will be in the frame, wear simple clothes that do not fight the car’s color. This is guidance for commissioned owner shots, not a dress code.',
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

const jsonLd = [serviceJsonLd(`${SITE_URL}/automotive`, 'Automotive photography', 'Commissioned car shoots, car meet and show coverage, and automotive film in Jacksonville, FL.'), offerCatalogJsonLd(), faqPageJsonLd(faqs)]

const work = [
  {
    href: '/gallery/blue-mustang',
    img: '/gallery/blue-mustang/blue-mustang-crosswalk.jpg',
    alt: 'S650 Mustang GT Premium — commissioned automotive photography in Jacksonville, FL by ISO.Regret',
    caption: 'S650 Mustang GT Premium — commissioned',
  },
  {
    href: '/gallery/green-macan',
    img: '/gallery/green-macan/green-macan.jpg',
    alt: '2018 Porsche Macan GTS photographed in Jacksonville by ISO.Regret',
    caption: '2018 Macan GTS — commissioned',
  },
  {
    href: '/gallery/caffeine-octane-jacksonville',
    img: '/gallery/caffeine-octane-jacksonville/cover.jpg',
    alt: 'Caffeine & Octane Jacksonville car meet photography by ISO.Regret',
    caption: 'Caffeine & Octane Jacksonville',
  },
  {
    href: '/gallery/endless-summer-showcase-2026-09-26',
    img: '/gallery/endless-summer-showcase-2026-09-26/EndlessSummershowcase-46.webp',
    alt: 'Endless Summer Showcase car show in downtown Jacksonville, photographed by ISO.Regret',
    caption: 'Endless Summer Showcase — downtown Jacksonville',
  },
  {
    href: '/gallery/damespoint',
    img: '/gallery/damespoint/cover.jpg',
    alt: 'Automotive still at Dames Point, Jacksonville, photographed by ISO.Regret at blue hour',
    caption: 'Dames Point — blue hour',
  },
] as const

export default function AutomotivePage() {
  return (
    <main className="band band-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell py-12 md:py-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Automotive photography' }]} />

        <Reveal>
          <p className="eyebrow">Automotive photography · Jacksonville, FL</p>
          <h1 className="display display-xl mt-3">Jacksonville Automotive Photographer</h1>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg">
            <Image
              src="/gallery/blue-mustang/blue-mustang-roller.jpg"
              alt="S650 Mustang GT Premium roller — ISO.Regret"
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="measure mt-8 text-lg leading-relaxed">
            ISO.Regret is a Jacksonville automotive photographer for commissioned car shoots, car meets, and rollers,
            working across the First Coast. Packages start at $150. Edited galleries typically go out within 5 days.
            Stills and film, built around light, motion, and the details that make a car worth remembering.
          </p>
          <p className="mt-6">
            <Link href="/#contact" className="btn btn-gold">
              Book a shoot
            </Link>
          </p>
        </Reveal>

        <section aria-labelledby="what-i-shoot" className="mt-16">
          <Reveal>
            <p className="eyebrow">What I shoot</p>
            <h2 id="what-i-shoot" className="display display-md mt-3">
              Automotive photography for owners, meets, and events
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-10 md:grid-cols-3">
            <Reveal>
              <h3 className="font-display text-2xl">Commissioned car shoots</h3>
              <p className="mt-3 leading-relaxed text-[rgb(var(--text-muted))]">
                One car, placed for light and background. For a social post, a build, or a sale — the car is the
                subject, and everything else stays out of the way. The{' '}
                <Link href="/gallery/blue-mustang" className="text-link">
                  S650 Mustang GT Premium
                </Link>{' '}
                and{' '}
                <Link href="/gallery/green-macan" className="text-link">
                  2018 Macan GTS
                </Link>{' '}
                galleries, and the{' '}
                <Link href="/gallery/damespoint" className="text-link">
                  Dames Point
                </Link>{' '}
                shoot, are that work. Essential is the natural fit for a short single-car session: up to 1 hour, 15
                edited photos.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="font-display text-2xl">Car meets and shows</h3>
              <p className="mt-3 leading-relaxed text-[rgb(var(--text-muted))]">
                Coverage for organizers and owners: atmosphere, detail, and owner-ready files. I have shot{' '}
                <Link href="/gallery/caffeine-octane-jacksonville" className="text-link">
                  Caffeine &amp; Octane Jacksonville
                </Link>
                ,{' '}
                <Link href="/gallery/endless-summer-showcase-2026-09-26" className="text-link">
                  Endless Summer Showcase
                </Link>{' '}
                in downtown Jacksonville,{' '}
                <Link href="/gallery/waterfront-auto-show-2026" className="text-link">
                  Waterfront Auto Show 2026
                </Link>{' '}
                in St. Marys, GA, Morning Motor Events, Wings and Wheels, and Turkey Rod Run. Signature is the natural
                fit for event coverage: half day, 40 stills, and a 60-second film.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <h3 className="font-display text-2xl">Stills, rollers, and short films</h3>
              <p className="mt-3 leading-relaxed text-[rgb(var(--text-muted))]">
                Stills are in every package. Motion — rollers, reveals, and recap films — is the other half of the
                work, and the showreel on the homepage is where it lives. Signature includes a 60-second highlight
                film; Cinematic includes a feature film and social cuts. See the full set on the{' '}
                <Link href="/films" className="text-link">
                  Films
                </Link>{' '}
                page.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="how-a-shoot-works" className="mt-16">
          <Reveal>
            <p className="eyebrow">Process</p>
            <h2 id="how-a-shoot-works" className="display display-md mt-3">
              What a Jacksonville car shoot looks like
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Light leads. A lot of the work happens early or late — the Dames Point blue-hour still was shot with no
              flash, just the last daylight and the bridge lights, after scouting the spot the day before. Morning
              Motor Events runs around sunrise: rollers and statics before the crowd shows up. For rollers, the setup
              is simple — one car, one camera, one driver who can hold 35 mph, a short briefing, and 3–4 usable
              passes. I shoot a Sony A7 IV with the 24-70mm GM and 70-200mm GM lenses, in natural light, with a CPL
              to kill reflections on glass and paint.
            </p>
            <p className="measure mt-4 leading-relaxed text-[rgb(var(--text-muted))]">
              How to prepare: bring the car clean — a wash plus a wipe of glass and wheels is enough to start. If
              rollers are planned, come with a comfortable amount of fuel. If you will be in frame, simple clothes
              that do not fight the car’s color work best. That is practical guidance, not a formal checklist.
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="packages" className="mt-16">
          <Reveal>
            <p className="eyebrow">Packages</p>
            <h2 id="packages" className="display display-md mt-3">
              Packages and what’s included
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
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Edited galleries are typically delivered within 5 days; films within 10 days. Delivery is the edited
              gallery only, high resolution, via Pixieset. Raw files are not included. See the full breakdown on the{' '}
              <Link href="/pricing" className="text-link">
                pricing page
              </Link>{' '}
              and the{' '}
              <Link href="/car-photoshoot-cost" className="text-link">
                car photoshoot cost page
              </Link>
              , or the rates on the{' '}
              <Link href="/#rates" className="text-link">
                homepage
              </Link>
              .
            </p>
            <p className="mt-6">
              <Link href="/#contact" className="btn btn-gold">
                Book a shoot
              </Link>
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="locations" className="mt-16">
          <Reveal>
            <p className="eyebrow">Where I shoot</p>
            <h2 id="locations" className="display display-md mt-3">
              Locations across Jacksonville and the First Coast
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Jacksonville work so far includes Dames Point, downtown Jacksonville, Jacksonville Beach, a Jacksonville
              boat-ramp meet, sunrise meets, and Caffeine &amp; Octane Jacksonville. The portfolio also reaches the
              Waterfront Auto Show in St. Marys, GA. I regularly travel across the First Coast — St. Augustine, Amelia
              Island, and Daytona — with travel quoted up front. Location is chosen for the car and the light, and
              travel is confirmed in the quote.
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="selected-work" className="mt-16">
          <Reveal>
            <p className="eyebrow">Proof</p>
            <h2 id="selected-work" className="display display-md mt-3">
              Selected automotive work
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {work.map((item) => (
              <Reveal key={item.href}>
                <Link href={item.href} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-lg">
                    <Image src={item.img} alt={item.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </span>
                  <span className="mt-3 block text-sm text-[rgb(var(--text-muted))]">{item.caption}</span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-6">
            <Link href="/collections/automotive" className="text-link">
              All automotive albums
            </Link>{' '}
            ·{' '}
            <Link href="/films" className="text-link">
              Films
            </Link>
          </p>
        </section>

        <section aria-labelledby="how-to-book" className="mt-16">
          <Reveal>
            <p className="eyebrow">Booking</p>
            <h2 id="how-to-book" className="display display-md mt-3">
              How to book a shoot
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              The booking form asks for shoot type, date, location, budget, and what you are shooting, so the first
              reply can be a real answer. Or email me directly at{' '}
              <a href="mailto:Brickel.Ryan@icloud.com" className="text-link">
                Brickel.Ryan@icloud.com
              </a>
              . Instagram is where new work shows up — not the booking path.
            </p>
            <p className="mt-6">
              <Link href="/#contact" className="btn btn-gold">
                Book a shoot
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
