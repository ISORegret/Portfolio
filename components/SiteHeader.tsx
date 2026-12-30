'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Wordmark from './Wordmark'
import { homeNavLinks, navLinks, startProjectHref } from '../lib/nav'

export default function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const links = pathname === '/' ? homeNavLinks : navLinks
  const close = () => setOpen(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header iso-ui">
      <div className="site-header-row">
        <Wordmark onClick={close} />
        <nav className="site-nav" aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link" aria-current={link.href === pathname ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href={startProjectHref} className="btn site-book">
          Start a project
        </Link>
        <button type="button" className="site-menu-button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open ? (
        <nav id="site-menu" className="site-menu" aria-label="Phone menu">
          {[...links, { href: startProjectHref, label: 'Start a project' }].map((link) => (
            <Link key={link.href} href={link.href} className="d" onClick={close} aria-current={link.href === pathname ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
