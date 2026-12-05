import Link from 'next/link'
import { startProjectHref } from '../lib/nav'

/**
 * Direction B (Dec 5, 2026): sticky mobile bottom bar — Work /
 * Pricing / Start a project, thumb-reachable and always visible on a
 * phone. Desktop never sees it (the header carries the same actions
 * there). Hidden from assistive tech duplication concerns by being
 * a plain nav with an aria-label; the links are the same targets as
 * the header.
 */
export default function MobileBottomBar() {
  return (
    <nav className="mobile-bottom-bar" aria-label="Quick actions">
      <Link href="/#shoots">Work</Link>
      <Link href="/pricing">Pricing</Link>
      <Link href={startProjectHref} className="is-book">
        Start a project
      </Link>
    </nav>
  )
}
