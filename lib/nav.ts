/**
 * Easton Chang minimal nav: one row of small-caps links, top-right —
 * Portfolio (the work) / Automotive / Motion (films) / Rates /
 * Contact. Automotive is a top-level service page, so it gets a header
 * link instead of living only in the footer and the homepage strip.
 *
 * Booking lives on its own page now (Dec 5, 2026 rebuild, sikkshoots
 * model): /contact — "Tell me about the car." — with the short
 * five-field form. The CTA everywhere is "Start a project".
 */
export const navLinks = [
  { href: '/#shoots', label: 'Portfolio' },
  { href: '/automotive', label: 'Automotive' },
  { href: '/films', label: 'Motion' },
  { href: '/pricing', label: 'Rates' },
  { href: '/contact', label: 'Contact' },
] as const

export const startProjectHref = '/contact'

export function isNavActive(href: string, pathname: string, hash: string): boolean {
  if (href === '/#shoots') {
    return pathname === '/' && hash === '#shoots'
  }
  if (href === '/automotive') return pathname === '/automotive' || pathname.startsWith('/automotive/')
  if (href === '/films') return pathname === '/films' || pathname.startsWith('/films/')
  if (href === '/pricing') return pathname === '/pricing'
  if (href === '/contact') return pathname === '/contact'
  return false
}
