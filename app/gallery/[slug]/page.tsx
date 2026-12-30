import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProjectBySlug } from '../../data/projects'
import AlbumGallery from '../../../components/AlbumGallery'
import { resolveAlbumBack } from '../../../lib/albumBackNavigation'
import { imageSize } from '../../../lib/imageSize'
import { withBrand } from '../../../lib/brandedTitle'
import { startProjectHref } from '../../../lib/nav'
import { startingPrice } from '../../data/sessions'
import { SITE_URL } from '../../data/site'
import { adjacentPhotoAlbums, type ArchiveFile, formatLongDate, visibleImageSrcs } from '../../../lib/files'

type Props = {
  params: { slug: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = getProjectBySlug(params.slug)
  if (!project) return { title: withBrand('Album') }

  const branded = withBrand(project.seoTitle ?? project.title)
  const description =
    project.seoDescription ??
    project.blurb ??
    `${project.category} photography by ISO.Regret — Jacksonville, FL`
  const url = `${SITE_URL}/gallery/${encodeURIComponent(project.slug)}`

  return {
    title: branded,
    description,
    openGraph: {
      title: branded.absolute,
      description,
      url,
      siteName: 'ISO.Regret',
      locale: 'en_US',
      type: 'website',
      images: project.cover ? [{ url: project.cover, alt: project.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: branded.absolute,
      description,
      images: project.cover ? [project.cover] : undefined,
    },
    alternates: { canonical: url },
  }
}

/** "Under the Streetlight" sets "Under the" in script over a big "Streetlight". */
function splitTitle(title: string): { lead: string; big: string } {
  const words = title.split(' ')
  const last = words[words.length - 1]
  if (words.length < 2 || last.length < 4) return { lead: '', big: title }
  return { lead: words.slice(0, -1).join(' '), big: last }
}

function MoreShoot({ file, label }: { file: ArchiveFile; label: string }) {
  return (
    <Link href={file.href} className="more-shoot">
      <Image src={file.cover} alt="" fill sizes="(max-width: 960px) 100vw, 50vw" />
      <span className="fade" />
      <span className="more-text">
        <span>{label}</span>
        <span className="d l">{file.title}</span>
      </span>
    </Link>
  )
}

export default function AlbumPage({ params, searchParams }: Props) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()

  // Without its own hero, the cover fills the top of the page, so it goes last in the set instead of repeating right below.
  const [cover, ...rest] = visibleImageSrcs(project)
  const images = (project.hero ? [cover, ...rest] : [...rest, cover]).map((src) => ({ src, ...imageSize(src) }))
  const { previous, next } = adjacentPhotoAlbums(project.slug)
  const { lead, big } = splitTitle(project.title)
  const back = searchParams?.from ? resolveAlbumBack(searchParams.from) : null
  const facts = [project.location, formatLongDate(project.date), `${images.length} photos`].filter(Boolean).join('. ')
  // Sizes the title so it fits across the cover. Anything past 18 letters wraps to a second line.
  const letters = Math.min(18, Math.max(9, big.length))

  return (
    <main className="iso">
      <section className={`cover${project.heroCar ? ' cover-top' : ''}`} aria-label="Cover">
        <Image src={project.hero ?? project.cover} alt={project.heroCar ? '' : project.title} fill priority sizes="100vw" />
        {project.heroCar ? null : <div className="fade" />}
        <h1 className="d" style={{ '--letters': letters } as React.CSSProperties}>
          {lead ? <span className="s">{lead}</span> : null} <span className="cover-big">{big}</span>
        </h1>
        {project.heroCar ? <Image src={project.heroCar} alt={project.subject ?? project.title} fill priority sizes="100vw" /> : null}
      </section>

      <section className="about-shoot" aria-label="About this shoot">
        <div>
          {project.subject ? <h2 className="d l">{project.subject}</h2> : null}
          {project.blurb ? <p className={project.subject ? undefined : 'lead'}>{project.blurb}</p> : null}
          <p>{facts}.</p>
          {project.story ? <p className="story">{project.story}</p> : null}
        </div>
        <div className="about-links">
          <Link className="btn" href={startProjectHref}>
            {project.category === 'Automotive' ? 'Book one like this' : 'Start a project'}
          </Link>
          {project.album ? (
            <a className="lnk" href={project.album} target="_blank" rel="noopener noreferrer">
              View the full gallery
            </a>
          ) : null}
          {project.downloadUrl ? (
            <a className="lnk" href={project.downloadUrl} target="_blank" rel="noopener noreferrer">
              Download full resolution
            </a>
          ) : null}
          {back ? (
            <Link className="lnk" href={back.href}>
              Back to {back.label}
            </Link>
          ) : null}
        </div>
      </section>

      <section aria-label="The full set">
        <AlbumGallery slug={project.slug} title={project.title} images={images} downloadAccess={project.downloadAccess ?? 'none'} downloadCode={project.downloadCode} />
      </section>

      <section className="yours" aria-label="Book">
        <h2 className="d">Yours next?</h2>
        <div>
          <p>Sessions start at ${startingPrice}: up to an hour, 15 edited photos, in your gallery in 1–5 days.</p>
          <Link className="btn dark" href={startProjectHref}>
            Start a project
          </Link>
        </div>
      </section>

      {previous || next ? (
        <nav className="more" aria-label="More shoots">
          {previous ? <MoreShoot file={previous} label="Previous shoot" /> : null}
          {next ? <MoreShoot file={next} label="Next shoot" /> : null}
        </nav>
      ) : null}
    </main>
  )
}
