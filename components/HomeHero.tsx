'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { siteConfig } from '../app/data/site'
import { startProjectHref } from '../lib/nav'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Dec 5, 2026 rebuild (sikkshoots layout, dream-car voice):
 * - The hero image is a SHORT opener (~76svh on a phone, full-screen
 *   on desktop), so the next set peeks in from the bottom.
 * - One line of copy, in Ryan's own words, and the Start a project
 *   button live BELOW the image (.hero-intro), never stamped across
 *   its centre — the car is the subject, nothing covers it.
 * - Loader entrance: the SiteLoader dissolves away to reveal this
 *   hero — that IS the entrance. The hero image settles very gently
 *   (scale 1.04 → 1.0) as it arrives, and the Scroll cue simply
 *   fades up once the loader starts dissolving
 *   ('iso-loader-complete', fallback ~2s). Dec 5, 2026 — Ryan:
 *   splash stays the blue S650, hero is the yellow Lamborghini, so
 *   the dissolve goes Mustang → Lambo by design. Dec 5, 2026 —
 *   Ryan: the morph "reads like a swipe up", so no morph any more:
 *   the splash holds still and fades, the hero settles in.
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
  // The dissolve IS the entrance: the hero is revealed as the splash
  // fades, and settles very gently from 1.04 to 1 as it arrives —
  // a settle, not a zoom. (Dec 5, 2026 — Ryan: no morph, no bounce.)
  const imageScale = 1.04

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
          href="#shoots"
          className="hero-scroll-cue"
          aria-label="Scroll to the work"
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
            <p className="eyebrow">Jacksonville automotive photographer</p>
            <p className="display display-md mt-3">Your dream deserves better than a parking lot photo.</p>
            <p className="mt-7">
              <Link href={startProjectHref} className="btn btn-gold">
                Start a project
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
