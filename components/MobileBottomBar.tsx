'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { startProjectHref } from '../lib/nav'

/** One thumb-reachable button on phones. Hidden on the booking page, where it would cover the form. */
export default function MobileBottomBar() {
  if (usePathname() === startProjectHref) return null
  return (
    <nav className="mobile-bottom-bar" aria-label="Quick actions">
      <Link href={startProjectHref} className="is-book">
        Start a project
      </Link>
    </nav>
  )
}
