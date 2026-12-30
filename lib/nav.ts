export type NavLink = { href: string; label: string }

/** The home page links to its own sections. Every other page links back home. */
export const homeNavLinks: NavLink[] = [
  { href: '/#work', label: 'Work' },
  { href: '/films', label: 'Films' },
  { href: '/pricing', label: 'Rates' },
  { href: '/#questions', label: 'Questions' },
]

export const navLinks: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/files', label: 'All shoots' },
  { href: '/films', label: 'Films' },
  { href: '/pricing', label: 'Rates' },
]

export const startProjectHref = '/contact'

export function bookHref(sessionId: string): string {
  return `/contact?session=${sessionId}`
}
