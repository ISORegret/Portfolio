'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { siteConfig } from '../app/data/site'
import { bookShootHref } from '../lib/nav'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Direction B (Dec 5, 2026) — Speed of Photography structure:
 * - The hero image is a SHORT opener (~76svh on a phone, full-screen
 *   on desktop), so the next section peeks in from the bottom.
 * - The headline, niche + location line and Book button live BELOW
 *   the image (.hero-intro), never stamped across its centre — the
 *   car is the subject, nothing covers it.
 * - Loader entrance: the SiteLoader morphs the S650 into this hero's
 *   frame — that IS the entrance, so the hero image stays at scale 1
 *   (no second Ken Burns zoom) and the Scroll cue simply fades up
 *   once the loader lands ('iso-loader-complete', fallback ~2s).
 *   Reduced motion: instant.
 */
export default function HomeHero() {
  const { hero, brandName } = siteConfig
  const reduce = useReducedMotion()
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (reduce) {
      setStarted(true)
      return
    }
    // The loader always plays on a full page load now (once per
    // session — see SiteLoader), so always wait for it to land; the
    // fallback covers a loader that never fires.
    const onDone = () => setStarted(true)
    window.addEventListener('iso-loader-complete', onDone)
    const fallback = window.setTimeout(() => setStarted(true), 2000)
    return () => {
      window.removeEventListener('iso-loader-complete', onDone)
      window.clearTimeout(fallback)
    }
  }, [reduce])

  const instant = Boolean(reduce)
  // The morph IS the entrance: the hero image is already landed at
  // scale 1 by it — hold it there, no second zoom.
  const imageScale = 1

  return (
    <section className="home-hero" aria-label={brandName}>
      <div className="hero-main">
        <motion.div
          className="absolute inset-0"
          initial={instant ? false : { scale: imageScale }}
          animate={started ? { scale: 1 } : {}}
          transition={{ duration: 1.6, ease: EASE }}
        >
          <Image
            src={hero.imageSrc}
            alt={hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="hero-shade absolute inset-0" aria-hidden />
        <h1 className="sr-only">
          {brandName} — Jacksonville photographer · automotive, real estate &amp; events
        </h1>
        <motion.a
          href="#services"
          className="hero-scroll-cue"
          aria-label="Scroll to what I shoot"
          initial={instant ? false : { opacity: 0 }}
          animate={started ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
        >
          <span>Scroll</span>
        </motion.a>
      </div>

      <div className="hero-intro band band-ink">
        <div className="shell">
          <motion.div
            initial={instant ? false : { opacity: 0, y: 12 }}
            animate={started ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p className="eyebrow">Jacksonville car photographer</p>
            <p className="display display-md mt-3">Built to be seen.</p>
            <p className="measure mt-5 leading-relaxed text-[rgb(var(--text-muted))]">
              Cars, listings and nights worth remembering — shot in Jacksonville and across the First Coast.
            </p>
            <p className="mt-7">
              <Link href={bookShootHref} className="btn btn-gold">
                Book a shoot
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
