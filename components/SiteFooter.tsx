import Link from 'next/link'
import BackToTop from './BackToTop'

const footerLinks = [
  { href: '/automotive', label: 'Automotive' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/car-photoshoot-cost', label: 'Car shoot cost' },
  { href: '/files', label: 'Photos' },
  { href: '/films', label: 'Films' },
  { href: '/connect', label: 'Connect' },
] as const

export default function SiteFooter() {
  return (
    <>
      <footer className="m-foot">
        <span>© ISO.Regret Media — Jacksonville, FL</span>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <a href="https://www.instagram.com/iso.regret" target="_blank" rel="noreferrer">
          Instagram — @iso.regret
        </a>
        <a href="mailto:Brickel.Ryan@icloud.com">Brickel.Ryan@icloud.com</a>
      </footer>
      <BackToTop />
    </>
  )
}
