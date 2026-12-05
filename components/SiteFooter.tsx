import BackToTop from './BackToTop'

/**
 * Mock footer: exactly three lines.
 * © ISO.Regret Media — Jacksonville, FL · Instagram — @iso.regret · Brickel.Ryan@icloud.com
 *
 * Dec 5, 2026 — Ryan asked for the footer link index to go (the
 * AUTOMOTIVE / CAR PHOTOSHOOT COST / PRICING and FILMS / PHOTOS /
 * CONNECT rows): confusing, not needed. The top nav still links
 * those pages. Only the three lines above stay, plus TOP.
 */

export default function SiteFooter() {
  return (
    <>
      <footer className="m-foot">
        <span>© ISO.Regret Media — Jacksonville, FL</span>
        <a href="https://www.instagram.com/iso.regret" target="_blank" rel="noreferrer">
          Instagram — @iso.regret
        </a>
        <a href="mailto:Brickel.Ryan@icloud.com">Brickel.Ryan@icloud.com</a>
      </footer>
      <BackToTop />
    </>
  )
}
