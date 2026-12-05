import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import FilmGallery from '../components/FilmGallery'
import HomeHero from '../components/HomeHero'
import HomeServices from '../components/HomeServices'
import PricingPackages from '../components/PricingPackages'
import Reveal from '../components/Reveal'
import ShootFilter, { type MockTile } from '../components/ShootFilter'
import FaqAccordion from '../components/FaqAccordion'
import SpecBuilder from '../components/SpecBuilder'
import { buildArchive } from '../lib/files'
import { albumHrefWithFrom } from '../lib/albumBackNavigation'
import { faqPageJsonLd, mergeSocialMetadata, SITE_URL } from '../lib/seo'
import { siteConfig } from '../app/data/site'

import { projects } from '../app/data/projects'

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
 * Direction B (Dec 5, 2026) — Speed of Photography structure.
 * Homepage order: short hero (niche + location, Book below the
 * image) → numbered services, each ending in its own Book button →
 * How it works (Plan → Shoot → Edit → Deliver) → Selected work
 * (the 7 real albums + films) → Films → Rates (stacked on mobile)
 * → booking form → FAQ. The old statement band and the "What I
 * shoot" paragraph section are gone — their words live in the hero
 * intro and the numbered services now.
 *
 * The Shoots wall itself is unchanged: 7 numbered tiles, 12-col
 * grid (wide 7, narrow 5, third 4), STILLS/FILM tag pills, caption
 * + gold category line, working All / Automotive / Real Estate /
 * Events / Film filters — Ryan's REAL albums, not stand-ins.
 * Covers/titles come from app/data/projects.ts so they stay in sync.
 * Order: newest first. No real-estate albums exist in the repo, so
 * the Real Estate filter shows the empty state (see ShootFilter).
 */
const wallSpec = [
  { slug: 'cruise-2026', caption: 'MSC Grandiosa · Nov 2026', cats: ['events'], span: 'wide' },
  { slug: 'endless-summer-showcase-2026-09-26', caption: 'Downtown Jacksonville', cats: ['automotive'], span: 'narrow' },
  { slug: 'blue-mustang', caption: 'Jacksonville', cats: ['automotive'], span: 'third' },
  { slug: 'green-macan', caption: 'Jacksonville', cats: ['automotive'], span: 'third' },
  { slug: 'caffeine-octane-jacksonville-2026-09-12', caption: 'Jacksonville · Sep 2026', cats: ['automotive', 'events'], span: 'third' },
  { slug: 'waterfront-auto-show-2026', caption: 'St. Marys, GA', cats: ['automotive', 'events'], span: 'narrow' },
  { slug: 'caffeine-octane-jacksonville', caption: 'Jacksonville', cats: ['automotive', 'events'], span: 'wide' },
] as const

const realTiles: MockTile[] = wallSpec.map((spec, index) => {
  const project = projects.find((p) => p.slug === spec.slug)
  if (!project) throw new Error(`Wall album missing from projects.ts: ${spec.slug}`)
  return {
    n: String(index + 1).padStart(2, '0'),
    title: project.title,
    caption: spec.caption,
    cats: [...spec.cats],
    span: spec.span,
    img: project.cover,
    alt: `${project.title} — photographed by ISO.Regret`,
    tag: 'Stills',
    href: albumHrefWithFrom(spec.slug, '/'),
  }
})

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

export default function Page() {
  const films = buildArchive().filter((file) => file.kind === 'film' && file.src && file.poster)
  const filmTiles: MockTile[] = films.map((film) => ({
    n: '',
    title: film.title,
    caption: 'Film',
    cats: ['film'],
    span: 'third',
    img: film.poster ?? film.cover,
    alt: `${film.title} — film by ISO.Regret`,
    tag: 'Film',
    film: true,
    href: `/films#${film.slug}`,
  }))

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }} />
      <HomeHero />

      <HomeServices />

      <section id="shoots" className="band band-charcoal" aria-labelledby="shoots-heading">
        <div className="shell">
          <Reveal>
            <ShootFilter tiles={realTiles} films={filmTiles} />
          </Reveal>
        </div>
      </section>

      <section id="films" className="band band-ink" aria-labelledby="films-heading">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Motion</p>
            <h2 id="films-heading" className="display display-md mt-3">
              Films
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <figure className="film-band mt-10 md:mt-14">
            <Image
              src="/mock/coastal-911.webp"
              alt="Porsche 911 Turbo on a coastal road at dusk, film still"
              width={1600}
              height={686}
              sizes="100vw"
              className="film-band-media"
            />
            <figcaption className="film-band-caption">
              <p className="eyebrow">Showreel</p>
              <p className="film-band-title">Rollers, reveals &amp; recap films</p>
              <a
                href="https://www.instagram.com/iso.regret/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-line film-band-cta"
              >
                <span aria-hidden>▶</span> Watch on Instagram
              </a>
            </figcaption>
          </figure>
          </Reveal>
          <div className="mt-10 md:mt-14">
            <FilmGallery
              films={films.map((film) => ({
                slug: film.slug,
                title: film.title,
                src: film.src ?? '',
                poster: film.poster ?? film.cover,
                fileNumber: film.fileNumber,
              }))}
            />
          </div>
          <p className="mt-8">
            <Link href="/films" className="text-link">
              All films
            </Link>
          </p>
        </div>
      </section>

      <PricingPackages />

      <section id="contact" className="band band-charcoal">
        <span id="spec" />
        <div className="shell">
          <div className="m-sec-head">
            <div>
              <span className="caps">Booking</span>
              <h2 className="display display-md mt-3">Start a shoot</h2>
            </div>
          </div>
          <Reveal>
            <div className="book-grid">
            <div className="book-info">
              <p>
                Tell me what you’re shooting and when. The form asks for the details that decide a quote — shoot type, date,
                location and budget — so the first reply can be a real answer, not a back-and-forth.
              </p>
              <p>Rather just email?</p>
              <a className="mail" href="mailto:Brickel.Ryan@icloud.com">
                Brickel.Ryan@icloud.com
              </a>
              <p style={{ marginTop: 16 }}>Based in Jacksonville, FL — shooting across the First Coast.</p>
            </div>
            <SpecBuilder />
          </div>
          </Reveal>
          <div className="mt-9 max-w-3xl">
            <Reveal delay={0.08}>
              <FaqAccordion items={[...faqs]} />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
