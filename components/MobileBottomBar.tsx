import Link from 'next/link'
import { startProjectHref } from '../lib/nav'

/**
 * Direction B (Dec 5, 2026): sticky mobile bottom bar — thumb-
 * reachable and always visible on a phone. Desktop never sees it
 * (the header carries the same actions there).
 *
 * Dec 5, 2026 — Ryan trimmed it to a single button: just
 * "Start a project" (gold, as before). Work and Pricing came out —
 * they duplicate the header nav. The header keeps its Work and
 * Pricing links; only this bar is one button now.
 */
export default function MobileBottomBar() {
  return (
    <nav className="mobile-bottom-bar" aria-label="Quick actions">
      <Link href={startProjectHref} className="is-book">
        Start a project
      </Link>
    </nav>
  )
}
