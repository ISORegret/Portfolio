'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { siteConfig } from '../app/data/site'

/**
 * Bottega53-style intro — FIXED Nov 23 after Ryan reported "no full
 * screen s650 or shrink to hero" on the v2 preview.
 *
 * Root causes found:
 * 1. The loader only played ONCE PER SESSION (a sessionStorage flag).
 *    Ryan had already watched the v1 loader in the same tab, so on
 *    the v2 preview the loader returned null — no S650, no shrink.
 *    FIX (Nov 23): no session gate any more. The loader plays on
 *    EVERY full page load. `?loader=0` skips it, `?loader=1` forces it.
 *    Dec 5, 2026 (Direction B): the gate is back on purpose, now
 *    that the loader is ~1.5s and the first play is the only one
 *    that matters — a short entrance once per session, not a toll
 *    on every load. `?loader=1` still forces it for testing.
 * 2. The v2 push landed 16:26:24Z and Ryan watched ~16:29Z while
 *    Vercel still said "deploying" — the preview was still serving
 *    the old v1 code. (Not a code bug; confirm the deployment is
 *    Ready before asking Ryan to look again.)
 * 3. Even when it played, the "shrink" was invisible by construction:
 *    the hero frame is the full viewport minus a 72px header, so the
 *    morph only moved ~8%. FIX: two-stage morph — the photo first
 *    visibly shrinks into a framed inset (rounded corners, dark
 *    surround), then lands on the hero's real frame.
 *
 * Behaviour now (Direction B, Dec 5, 2026 — shortened, once per
 * session; cinematic morph, Dec 5, 2026 — Ryan: "not a basic fade";
 * smoothed, Dec 5, 2026 — Ryan: "it just kinda does a zoom out pop
 * then changes"):
 * 1. A VERTICAL roller of the same blue S650, FULL-SCREEN, behind a
 *    giant wordmark + slow 0–100% counter (~0.8s). The splash photo
 *    pushes in on ONE continuous 2.1s animation (scale 1 → 1.13,
 *    gentle ease-out) that runs from mount to unmount and never
 *    restarts or re-eases at a phase boundary — so the zoom is one
 *    slow push, not a pop. Dec 5, 2026 — Ryan asked for the flash
 *    screen to be a vertical full-screen photo that then becomes
 *    the hero: the loader photo is the vertical S650 roller
 *    (s550-roller-vertical.webp, 1200×1800). Dec 5, 2026 — Ryan:
 *    the splash stays the Mustang but the hero is now a DIFFERENT
 *    car (yellow Lamborghini), so the morph is deliberately
 *    Mustang → Lambo, not the same photo becoming the hero.
 * 2. At 100%: SETTLE (~0.25s) — the wordmark, counter and the
 *    legibility scrim fade out while the photo is still full-screen.
 *    Then shrink to a framed inset (~0.45s), then land on the hero
 *    frame (~0.6s). ~2.1s total. The landing is a soft blend, not
 *    a hard cut: the splash wipes upward (clip-path) with a
 *    feathered mask edge AND a gentle opacity crossfade, while the
 *    hero image beneath settles from scale 1.08 → 1.0 — the
 *    Mustang splash dissolves into the Lambo hero instead of
 *    switching. The hero image underneath is the exact same URL
 *    as the page hero, so when the loader unmounts there is no
 *    flash or jump.
 * 3. Once per session: after the first play, a sessionStorage flag
 *    skips the loader on later full loads in the same tab — the
 *    entrance is a first-impression moment, not a toll on every
 *    page. `?loader=1` forces it, `?loader=0` skips it.
 * No hero on this page: falls back to the curtain lift.
 * Tap anywhere to skip the count (the settle + shrink still play);
 * tap again during the morph to land instantly. Timer-driven, hard cap.
 * Reduced motion: no loader at all, hero appears instantly.
 *
 * COLOUR — Ryan, Nov 23: "only dislike in the transition from the
 * loading screen to the front hero is the color change of the
 * picture." The loader shade used to be much darker than the hero
 * shade and faded to nothing mid-morph, so the picture brightened
 * as it landed. Fixed two ways: (a) the loader shade is now the
 * EXACT hero shade (same Easton gradients) and never fades during
 * the morph, so at the landing the hero's own shade takes over
 * pixel-for-pixel; (b) the extra darkening the wordmark needs lives
 * in a separate scrim that fades out during the settle, BEFORE the
 * morph starts. The photo is colour-identical from the first frame
 * through the landing — the morph itself is colour-stable.
 */
const COUNT_MS = 800
const SETTLE_MS = 250
const SHRINK_MS = 450
const LAND_MS = 600

// Once per session: the loader is a first-impression moment, not a
// toll on every full load in the same tab.
const SEEN_KEY = 'iso-loader-seen'

type Rect = { left: number; top: number; width: number; height: number }
type Phase = 'loading' | 'settle' | 'shrink' | 'land' | 'done'

function loaderParam(): 'force' | 'skip' | null {
  try {
    const v = new URLSearchParams(window.location.search).get('loader')
    if (v === '0' || v === 'off') return 'skip'
    if (v === '1' || v === 'on') return 'force'
  } catch {
    // URL parsing unavailable — fall through to the default.
  }
  return null
}

export default function SiteLoader() {
  const [phase, setPhase] = useState<Phase>(() => {
    if (typeof window === 'undefined') return 'loading'
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
      const param = loaderParam()
      if (param === 'skip') return 'done'
      // Once per session — unless explicitly forced with ?loader=1.
      if (param !== 'force' && window.sessionStorage.getItem(SEEN_KEY) === '1') return 'done'
    } catch {
      return 'loading'
    }
    return 'loading'
  })
  const [count, setCount] = useState(0)
  const [target, setTarget] = useState<Rect | null>(null)
  const finishedRef = useRef(false)
  const announcedRef = useRef(false)
  const shrinkStartedRef = useRef(false)
  const heroRectRef = useRef<Rect | null>(null)
  const timersRef = useRef<number[]>([])

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
  }, [])

  // Clear any pending morph timers if the component unmounts mid-flight.
  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const announceDone = useCallback(() => {
    if (announcedRef.current) return
    announcedRef.current = true
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* private mode — the loader just plays again next load */
    }
    window.dispatchEvent(new Event('iso-loader-complete'))
  }, [])

  // If the loader was skipped (reduced motion / ?loader=0), tell the
  // hero immediately instead of making it wait out its fallback timer.
  useEffect(() => {
    if (phase === 'done') announceDone()
  }, [phase, announceDone])

  // Two-stage finish, shared by the counter, the safety cap and
  // tap-to-skip: first SETTLE — the wordmark, counter and scrim fade
  // out while the photo is still full-screen and static, so the
  // photo reaches hero colour BEFORE anything moves — then shrink
  // into a framed inset, then land on the hero.
  const startShrink = useCallback(
    (heroRect: Rect | null) => {
      // Guard: the settle timer and a tap during the settle can both
      // ask for the shrink — only the first one runs.
      if (shrinkStartedRef.current) return
      shrinkStartedRef.current = true
      if (!heroRect) {
        // No hero to land on: curtain-lift the whole loader instead.
        setTarget(null)
        setPhase('land')
        later(() => {
          announceDone()
          setPhase('done')
        }, LAND_MS)
        return
      }
      const vw = window.innerWidth
      const vh = window.innerHeight
      // Stage 1 target: a clearly smaller framed inset — this is the
      // shrink Ryan asked for. Deliberately much smaller than the hero
      // frame (which is ~full viewport), so it reads unmistakably.
      const inset: Rect = {
        left: Math.round(vw * 0.05),
        top: Math.round(vh * 0.14),
        width: Math.round(vw * 0.9),
        height: Math.round(vh * 0.68),
      }
      setTarget(inset)
      setPhase('shrink')
      later(() => {
        setTarget(heroRect)
        setPhase('land')
      }, SHRINK_MS)
      later(() => {
        announceDone()
        setPhase('done')
      }, SHRINK_MS + LAND_MS)
    },
    [announceDone, later],
  )

  const finish = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    setCount(100)
    // Stage 2 target: the hero's real frame, measured at runtime —
    // header height, svh, min-height and viewport all included.
    // Measured NOW, before the settle, so the target can't drift.
    let heroRect: Rect | null = null
    const hero = document.querySelector('.hero-main')
    if (hero) {
      const r = hero.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) {
        heroRect = { left: r.left, top: r.top, width: r.width, height: r.height }
      }
    }
    // Settle first: text + scrim fade while the photo is static.
    // The morph itself is then colour-stable — the photo is already
    // at hero colour before it starts shrinking.
    heroRectRef.current = heroRect
    setPhase('settle')
    later(() => startShrink(heroRect), SETTLE_MS)
  }, [later, startShrink])

  // Tap during the morph: land instantly instead of waiting it out.
  const landNow = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
    announceDone()
    setPhase('done')
  }, [announceDone])

  // Lock scroll while the loader / morph is on screen — and hide the
  // sticky gold bottom bar for the same window, so no gold element
  // can sit at the bottom of the splash (Dec 5, 2026 — Ryan: the bar
  // was still there after the progress bar came out. The loader is
  // z-999 and opaque, so the bar cannot show through the loader
  // itself; hiding it outright while the loader is mounted closes
  // every remaining route. The bar returns the moment the loader
  // unmounts. When the loader is skipped (session flag / ?loader=0),
  // phase starts 'done', the class is never added, and the bar
  // shows immediately — correct, since no splash is playing then.
  useEffect(() => {
    const loading = phase !== 'done'
    document.body.style.overflow = loading ? 'hidden' : ''
    document.body.classList.toggle('is-loading', loading)
    return () => {
      document.body.style.overflow = ''
      document.body.classList.remove('is-loading')
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'loading') return
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / COUNT_MS)
      // Ease-out cubic, but slower overall — the count lingers, then
      // settles into 100 rather than rushing past it.
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else finish()
    }
    raf = requestAnimationFrame(tick)
    // Hard cap: the loader can never block the site, even if rAF stalls.
    const safety = window.setTimeout(finish, COUNT_MS + SETTLE_MS + SHRINK_MS + LAND_MS + 900)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(safety)
    }
  }, [phase, finish])

  if (phase === 'done') return null

  const morphing = phase === 'shrink' || phase === 'land'
  // No hero to land on: curtain-lift the whole loader instead.
  const curtain = morphing && !target

  return (
    <div
      className={`site-loader${phase === 'settle' ? ' site-loader--settling' : ''}${morphing ? ' site-loader--morphing' : ''}${phase === 'land' ? ' site-loader--landing' : ''}${curtain ? ' site-loader--leaving' : ''}`}
      role="status"
      aria-label="Loading ISO Regret Media"
      onClick={() => {
        // Tap once to skip the count (the settle + shrink still play,
        // so the landing feels intentional); tap during the settle to
        // jump straight to the shrink; tap again mid-morph to land now.
        if (phase === 'loading') finish()
        else if (phase === 'settle') startShrink(heroRectRef.current)
        else if (morphing) landNow()
      }}
    >
      {/* Two stacked photos. On top: the vertical S650 roller,
          full-screen during the count, pushing in on ONE continuous
          2.1s animation (see globals.css — it never restarts at a
          phase boundary, so there is no pop). Beneath it: the hero
          image itself, same URL as the page hero. During the land
          the vertical photo wipes upward (clip-path, feathered mask
          edge) and crossfades (opacity) while the hero settles from
          scale 1.08 to 1.0, so the splash dissolves into the hero
          (Dec 5, 2026: different car by design — Mustang splash →
          yellow Lambo hero), no flash on unmount. */}
      <div
        className={`site-loader-media${phase === 'shrink' ? ' site-loader-media--framed' : ''}`}
        style={
          morphing && target
            ? { left: target.left, top: target.top, width: target.width, height: target.height }
            : undefined
        }
        aria-hidden
      >
        {/* Plain <img>s: the hero URL is the same as the hero's
            priority image, so the browser serves it from cache and
            the landing frame matches. */}
        <img src={siteConfig.hero.imageSrc} alt="" className="site-loader-img site-loader-img--hero" />
        <img
          src="/gallery/blue-mustang/s550-roller-vertical.webp"
          alt=""
          className="site-loader-img site-loader-img--vertical"
        />
      </div>
      <div className="site-loader-shade" aria-hidden />
      {/* Legibility scrim for the wordmark only — fades out during the
          settle, before the morph, so the photo's colour never moves
          while it shrinks. See the COLOUR note at the top of this file. */}
      <div className="site-loader-scrim" aria-hidden />
      <div className="site-loader-inner">
        <p className="site-loader-kicker">Stills + Motion</p>
        <p className="site-loader-wordmark display" aria-hidden>
          ISO Regret
        </p>
        <p className="site-loader-sub">Jacksonville, Florida</p>
      </div>
      <p className="site-loader-count" aria-hidden>
        {count}
        <span>%</span>
      </p>
      <button type="button" className="site-loader-skip" aria-label="Skip loading animation">
        Skip
      </button>
      {/* Dec 5, 2026 — Ryan: the gold bar at the bottom of the splash
          is STILL there after the progress bar was removed. Hardened,
          not just patched: the loader is z-999 (above everything),
          opaque dark from the first frame, and the sticky gold bottom
          bar is hidden for the whole time the loader is mounted
          (body.is-loading — see the scroll-lock effect). No gold
          element can sit at the bottom of the splash now, from any
          route. The bar returns once the loader unmounts. */}
    </div>
  )
}
