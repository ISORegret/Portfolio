import Image from 'next/image'
import Link from 'next/link'
import Reveal from './Reveal'
import { bookShootHref } from '../lib/nav'

/**
 * Direction B (Dec 5, 2026) — Speed of Photography structure:
 * the homepage sells the offer as numbered services, each ending in
 * its own Book button, then a 4-step "How it works" so a phone
 * visitor knows the whole shape of a booking in one scroll.
 * Copy is taken from the live /automotive page — nothing invented.
 */
type Service = {
  n: string
  name: string
  summary: string
  detail: string
  href: string
  linkLabel: string
  image?: string
  imageAlt?: string
}

const services: Service[] = [
  {
    n: '01',
    name: 'Rollers',
    summary:
      'Rollers, reveals and recap films — motion that shows the car doing what it was built for. One car, one camera, one driver holding 35 mph, 3–4 usable passes.',
    detail: 'Motion is part of Signature and Cinematic.',
    href: '/films',
    linkLabel: 'Watch the films',
    image: '/gallery/blue-mustang/blue-mustang-roller.jpg',
    imageAlt: 'S650 Mustang GT Premium roller — ISO.Regret',
  },
  {
    n: '02',
    name: 'Commissioned',
    summary:
      'One car, placed for light and background. For a social post, a build, or a sale — the car is the subject, and everything else stays out of the way.',
    detail: 'S650 Mustang GT Premium · 2018 Macan GTS · Dames Point.',
    href: '/gallery/blue-mustang',
    linkLabel: 'See a commissioned shoot',
  },
  {
    n: '03',
    name: 'Meets & shows',
    summary:
      'Coverage for organizers and owners: atmosphere, detail, and owner-ready files — delivered fast, while the event is still trending.',
    detail: 'Caffeine & Octane Jacksonville · Endless Summer Showcase · Waterfront Auto Show 2026.',
    href: '/gallery/caffeine-octane-jacksonville',
    linkLabel: 'See meet coverage',
  },
  {
    n: '04',
    name: 'Film',
    summary:
      'Stills are in every package. Motion — rollers, reveals and recap films — is the other half of the work.',
    detail: 'Signature includes a 60-second highlight film; Cinematic a feature film and social cuts.',
    href: '/films',
    linkLabel: 'See all films',
  },
]

const steps = [
  {
    n: '01',
    name: 'Plan',
    text: 'Tell me the car, the place and the date. Location is chosen for the car and the light; travel across the First Coast is quoted up front.',
  },
  {
    n: '02',
    name: 'Shoot',
    text: 'Bring the car clean — a wash plus a wipe of glass and wheels is enough to start. Natural light, Sony A7 IV, CPL for glass and paint.',
  },
  {
    n: '03',
    name: 'Edit',
    text: 'Edited galleries, high resolution, delivered via Pixieset. Raw files are not included.',
  },
  {
    n: '04',
    name: 'Deliver',
    text: 'Galleries typically within 5 days, films within 10 days.',
  },
] as const

export default function HomeServices() {
  return (
    <>
      <section id="services" className="band band-charcoal" aria-labelledby="services-heading">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h2 id="services-heading" className="display display-md mt-3">
              What I shoot
            </h2>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              <Link href="/automotive" className="text-link">
                Automotive photography
              </Link>{' '}
              — commissioned car shoots, meets and shows, rollers and short films across Jacksonville and the First
              Coast. Wondering what it costs? See{' '}
              <Link href="/car-photoshoot-cost" className="text-link">
                what a car photoshoot costs
              </Link>{' '}
              or the full{' '}
              <Link href="/pricing" className="text-link">
                pricing and packages
              </Link>
              .
            </p>
          </Reveal>

          <div className="mt-10">
            {services.map((service) => (
              <Reveal key={service.n}>
                <article className="service-row">
                  {service.image ? (
                    <Link
                      href={service.href}
                      className="group relative mb-6 block overflow-hidden"
                      aria-label={`${service.name} — ${service.linkLabel}`}
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt ?? service.name}
                        width={1600}
                        height={900}
                        sizes="100vw"
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-[1.02]"
                      />
                    </Link>
                  ) : null}
                  <div className="grid gap-2 md:grid-cols-[auto_1fr] md:gap-8">
                    <p className="service-num">{service.n}</p>
                    <div>
                      <h3 className="display text-4xl md:text-5xl">{service.name}</h3>
                      <p className="mt-4 max-w-2xl leading-relaxed text-[rgb(var(--text-muted))]">{service.summary}</p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[rgb(var(--text-muted))]">
                        {service.detail}
                      </p>
                      <p className="mt-5 flex flex-wrap items-center gap-5">
                        <Link href={service.href} className="text-link">
                          {service.linkLabel}
                        </Link>
                        <Link href={bookShootHref} className="btn btn-line">
                          Book a shoot
                        </Link>
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-ink" aria-labelledby="how-heading">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 id="how-heading" className="display display-md mt-3">
              Plan. Shoot. Edit. Deliver.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.n} delay={index * 0.06}>
                <div>
                  <p className="service-num">{step.n}</p>
                  <h3 className="display mt-3 text-3xl">{step.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--text-muted))]">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
