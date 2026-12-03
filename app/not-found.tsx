import Link from 'next/link'

/**
 * 404 page, per the rebuild page map: point back to Home, Automotive, and
 * Pricing. (/real-estate is held until listing work exists, so it is not
 * linked here yet.)
 */
export default function NotFound() {
  return (
    <main className="band band-ink">
      <div className="shell py-16 md:py-24">
        <p className="eyebrow">404</p>
        <h1 className="display display-xl mt-3">That page isn’t here.</h1>
        <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
          The link may have moved, or the page may not exist yet. These are good places to start.
        </p>
        <p className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-gold">
            Home
          </Link>
          <Link href="/automotive" className="btn btn-line">
            Automotive photography
          </Link>
          <Link href="/pricing" className="btn btn-line">
            Pricing
          </Link>
        </p>
      </div>
    </main>
  )
}
