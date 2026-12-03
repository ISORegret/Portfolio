import Link from 'next/link'
import BackToTop from './BackToTop'

/**
 * Mock footer: exactly three lines.
 * © ISO.Regret Media — Jacksonville, FL · Instagram — @iso.regret · Brickel.Ryan@icloud.com
 * Plus a links row to the service and pricing pages (rebuild page map).
 */
const footerLinks = [
  { href: '/automotive', label: 'Automotive' },
  { href: '/car-photoshoot-cost', label: 'Car photoshoot cost' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/films', label: 'Films' },
  { href: '/files', label: 'Photos' },
  { href: '/connect', label: 'Connect' },
] as const

export default function SiteFooter() {
  return (
    <>
      <nav className="shell flex flex-wrap gap-x-6 gap-y-2 py-6 text-sm text-[rgb(var(--text-muted))]" aria-label="Footer">
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href} className="text-link">
            {link.label}
          </Link>
        ))}
      </nav>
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
