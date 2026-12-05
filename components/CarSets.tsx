import Image from 'next/image'
import Link from 'next/link'
import Reveal from './Reveal'
import { projects } from '../app/data/projects'
import { albumHrefWithFrom } from '../lib/albumBackNavigation'

/**
 * Dec 5, 2026 rebuild — sikkshoots layout, Amy Shore sets:
 * the work is 3–5 car sets, one at a time. One big photo, a serif
 * title, one short line, and the sikkshoots block — type · date ·
 * frames — repeated the same way every time. No tiles, no filters,
 * no labelled "sections". Titles are Ryan's names for the albums
 * (Dec 5, 2026 — applied to projects.ts); two albums still carry
 * their old titles because Ryan held their suggested names back
 * ("Spring Lineup", "December Lineup" — he doesn't recognise them).
 *
 * ORDER (Dec 5, 2026 — Ryan spotted the mismatch): the caption
 * (title, type · date · frames, short line) comes FIRST and the
 * photo sits UNDER it. The photo used to come first with the
 * caption below, so scrolling down, a caption read as the intro
 * to the NEXT set's photo — "Under the Streetlight" (Mustang)
 * above a green Macan, "Chasing the Last Light" (Macan) above a
 * red Nissan Z. The files and the data pairing were correct all
 * along (every cover was verified as its own album's photo); the
 * layout was what paired them wrong. Caption first, photo under
 * it, and each photo is its own set's cover.
 *
 * Types follow the existing site copy: the blue Mustang is the
 * roller set, the Macan is statics, the rest are meet coverage.
 * Frame counts are the albums' real on-site image counts.
 * Short lines are the albums' existing blurbs, used only where the
 * blurb is a real sentence (the meet blurbs are just date captions,
 * so those sets carry no line — the type · date · frames block
 * already says when and where).
 *
 * GAP (Dec 5, 2026 — Ryan's screenshots): a set's title sat tight
 * under the previous set's photo and read as that photo's caption.
 * The gap lives on the Reveal wrapper (.car-set-gap in globals.css)
 * — the old `.car-set + .car-set` rule never applied, because each
 * article is wrapped in its own Reveal div. First set gets no top gap.
 *
 * CAPTION (Dec 5, 2026 — Ryan: "tighten the gaps between these"):
 * title → meta → line → photo read as one block, so the gaps inside
 * the caption are tight (meta mt-2, line mt-2, photo mt-3). The gap
 * BELOW the photo (photo → next title, .car-set-gap 4rem) is
 * untouched — that one stays open.
 */
type FeaturedSet = {
  slug: string
  type: 'Roller' | 'Static' | 'Meet'
  line?: string
}

const featuredSets: FeaturedSet[] = [
  {
    slug: 'blue-mustang',
    type: 'Roller',
    line: 'Motion, street light, and a Mustang that owns the frame.',
  },
  {
    slug: 'green-macan',
    type: 'Static',
    line: 'A Porsche Macan in the last light of the day.',
  },
  { slug: 'caffeine-octane-jacksonville-2026-09-12', type: 'Meet' },
  { slug: 'endless-summer-showcase-2026-09-26', type: 'Meet' },
  {
    slug: 'waterfront-auto-show-2026',
    type: 'Meet',
    line: 'Waterfront show in St. Marys, Georgia.',
  },
]

function formatMonthYear(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function CarSets() {
  return (
    <div>
      {featuredSets.map((set, index) => {
        const project = projects.find((p) => p.slug === set.slug)
        if (!project) throw new Error(`Featured set missing from projects.ts: ${set.slug}`)
        const frames = project.images?.length ?? 0
        const meta = `${set.type} · ${formatMonthYear(project.date)} · ${frames} frames`
        return (
          <Reveal key={set.slug} delay={index === 0 ? 0 : 0.05} className={index === 0 ? undefined : 'car-set-gap'}>
            <article className="car-set">
              <h3 className="display text-4xl md:text-5xl">
                <Link href={albumHrefWithFrom(set.slug, '/')}>{project.title}</Link>
              </h3>
              <p className="car-set-meta mt-2">{meta}</p>
              {set.line ? (
                <p className="mt-2 max-w-2xl leading-relaxed text-[rgb(var(--text-muted))]">{set.line}</p>
              ) : null}
              <Link
                href={albumHrefWithFrom(set.slug, '/')}
                className="car-set-media group mt-3 block"
                aria-label={`${project.title} — view the shoot`}
              >
                <Image
                  src={project.cover}
                  alt={`${project.title} — photographed by ISO.Regret`}
                  width={1600}
                  height={900}
                  sizes="100vw"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="transition duration-700 group-hover:scale-[1.02]"
                />
              </Link>
            </article>
          </Reveal>
        )
      })}
      <p className="mt-8">
        <Link href="/gallery" className="text-link">
          All work
        </Link>
      </p>
    </div>
  )
}
