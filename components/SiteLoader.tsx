'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { siteConfig } from '../app/data/site'
import { Logo } from './Wordmark'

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
 * Behaviour now (Dec 5, 2026 — simplified, once per session;
 * Ryan: the morph "reads like a swipe up" and "I don't get the
 * zoom out and bounce back in of the mustang"):
 * 1. A VERTICAL roller of the same blue S650, FULL-SCREEN, behind a
 *    giant wordmark + slow 0–100% counter (~0.6s). The splash photo
 *    is a STILL — no Ken Burns push, no scale change, nothing on
 *    the splash moves at any point. Dec 5, 2026 — Ryan asked for
 *    the flash screen to be a vertical full-screen photo that then
 *    becomes the hero: the loader photo is the vertical S650 roller
 *    (s550-roller-vertical.webp, 1200×1800). Dec 5, 2026 — Ryan:
 *    the splash stays the Mustang but the hero is now a DIFFERENT
 *    car (yellow Lamborghini), so the dissolve goes Mustang → Lambo.
 * 2. At 100%: SETTLE (~0.2s) — the wordmark, counter and the
 *    legibility scrim fade out while the photo is still full-screen.
 *    Then DISSOLVE (~1.2s): the whole loader fades out on one slow,
 *    clean opacity crossfade — no wipe, no clip-path, no frame
 *    shrink, no zoom, no pop, no cut — revealing the page hero
 *    underneath. The hero image itself settles very gently
 *    (scale 1.04 → 1.0, see HomeHero) as it arrives. ~2s total.
 *    The hero image underneath the splash is the exact same URL
 *    as the page hero, so there is no flash or jump.
 * 3. Once per session: after the first play, a sessionStorage flag
 *    skips the loader on later full loads in the same tab — the
 *    entrance is a first-impression moment, not a toll on every
 *    page. `?loader=1` forces it, `?loader=0` skips it.
 * Tap anywhere to skip the count (the settle + dissolve still play);
 * tap again during the dissolve to land instantly. Timer-driven,
 * hard cap.
 * Reduced motion: no loader at all, hero appears instantly.
 * 4. REFRESH FREEZE (Dec 5, 2026 — Ryan: "refresh the page and it
 *    freezes on the home splash"). Root cause: the old useState
 *    initializer returned 'done' on the client when the session
 *    flag was set, but the server ALWAYS renders the splash — so on
 *    a refresh the first client render (no loader) mismatched the
 *    server HTML (loader), and React hydrated the rest of the page
 *    but left the server-rendered splash orphaned in the DOM,
 *    frozen at 0%, covering the page forever. Reproduced locally
 *    (jsdom + production build): fresh session plays and completes;
 *    refresh leaves the SSR splash stuck at 0% while the menu and
 *    the rest of the page work fine. FIX: the first render is
 *    ALWAYS 'loading' on both server and client, and the skip
 *    decision moved to an effect after mount. Belt and braces: a
 *    CSS failsafe fades the loader out by itself after 5s (see
 *    globals.css), so the splash can never stick even if JS dies.
 *
 * COLOUR — Ryan, Nov 23: "only dislike in the transition from the
 * loading screen to the front hero is the color change of the
 * picture." The loader shade used to be much darker than the hero
 * shade and faded to nothing mid-morph, so the picture brightened
 * as it landed. Fixed two ways: (a) the loader shade is now the
 * EXACT hero shade (same Easton gradients) and never fades during
 * the dissolve, so as the loader fades the hero's own shade takes
 * over pixel-for-pixel; (b) the extra darkening the wordmark needs
 * lives in a separate scrim that fades out during the settle,
 * BEFORE the dissolve starts. The photo is colour-identical from
 * the first frame through the landing — the dissolve itself is
 * colour-stable.
 */
const COUNT_MS = 600
const SETTLE_MS = 200
const LAND_MS = 1200 // the dissolve itself: one slow opacity crossfade

// Once per session: the loader is a first-impression moment, not a
// toll on every full load in the same tab.
const SEEN_KEY = 'iso-loader-seen'

type Phase = 'loading' | 'settle' | 'land' | 'done'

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
  // First render is ALWAYS 'loading' — on the server AND on the
  // client. The old code returned 'done' here on a refresh (session
  // flag set), which mismatched the server-rendered splash: React
  // hydrated the rest of the page but left the server-rendered
  // splash orphaned in the DOM, frozen at 0%, covering the page
  // forever (Dec 5, 2026 — Ryan: "refresh the page and it freezes
  // on the home splash"). The skip decision now happens in an
  // effect after mount (see below), so server and client agree.
  const [phase, setPhase] = useState<Phase>('loading')
  const [count, setCount] = useState(0)
  const finishedRef = useRef(false)
  const announcedRef = useRef(false)
  const dissolveStartedRef = useRef(false)
  const timersRef = useRef<number[]>([])

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
  }, [])

  // Clear any pending dissolve timers if the component unmounts mid-flight.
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

  // Finish, shared by the counter, the safety cap and tap-to-skip:
  // first SETTLE — the wordmark, counter and scrim fade out while
  // the photo is still full-screen and static — then DISSOLVE: the
  // whole loader fades out on one slow opacity crossfade, revealing
  // the page hero underneath. Nothing moves, nothing wipes, nothing
  // zooms. The hero's gentle settle starts with the dissolve (see
  // announceDone below), so it arrives as the splash fades.
  const startDissolve = useCallback(() => {
    // Guard: the settle timer and a tap during the settle can both
    // ask for the dissolve — only the first one runs.
    if (dissolveStartedRef.current) return
    dissolveStartedRef.current = true
    setPhase('land')
    // Tell the hero now, so its gentle 1.04 → 1.0 settle runs while
    // the splash is dissolving — the hero arrives as the splash fades.
    announceDone()
    later(() => {
      setPhase('done')
    }, LAND_MS)
  }, [announceDone, later])

  const finish = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    setCount(100)
    // Settle first: text + scrim fade while the photo is static.
    setPhase('settle')
    later(() => startDissolve(), SETTLE_MS)
  }, [later, startDissolve])

  // Tap during the dissolve: land instantly instead of waiting it out.
  const landNow = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
    announceDone()
    setPhase('done')
  }, [announceDone])

  // Lock scroll while the loader / dissolve is on screen — and hide the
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

  // REFRESH FREEZE FIX (Dec 5, 2026) — the skip decision lives here,
  // in an effect after mount, NOT in the initial state (see above).
  // On a refresh the loader mounts, then instantly unmounts if it
  // should be skipped — reduced motion, ?loader=0, or the session
  // flag (unless ?loader=1 forces it). Each check is individually
  // guarded so one failing API (e.g. matchMedia) can't block the
  // session skip. Declared before the count effect so it runs first
  // in the same commit; the count effect's cleanup cancels the rAF
  // loop if this already finished the loader.
  useEffect(() => {
    if (phase !== 'loading') return
    let skip = false
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) skip = true
    } catch {
      /* matchMedia unavailable — fall through to the other checks */
    }
    const param = loaderParam()
    if (param === 'skip') skip = true
    if (param !== 'force') {
      try {
        if (window.sessionStorage.getItem(SEEN_KEY) === '1') skip = true
      } catch {
        /* storage unavailable — the loader just plays again */
      }
    }
    if (skip) {
      announceDone()
      setPhase('done')
    }
  }, [phase, announceDone])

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
    const safety = window.setTimeout(finish, COUNT_MS + SETTLE_MS + LAND_MS + 900)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(safety)
    }
  }, [phase, finish])

  if (phase === 'done') return null

  const dissolving = phase === 'land'

  return (
    <div
      className={`site-loader${phase === 'settle' ? ' site-loader--settling' : ''}${dissolving ? ' site-loader--dissolving' : ''}${phase === 'land' ? ' site-loader--landing' : ''}`}
      role="status"
      aria-label="Loading ISO Regret Media"
      onClick={() => {
        // Tap once to skip the count (the settle + dissolve still
        // play, so the landing feels intentional); tap during the
        // settle to jump straight to the dissolve; tap again
        // mid-dissolve to land now.
        if (phase === 'loading') finish()
        else if (phase === 'settle') startDissolve()
        else if (dissolving) landNow()
      }}
    >
      {/* Two stacked photos. On top: the vertical S650 roller,
          full-screen, holding STILL for the whole sequence — no
          zoom, no push, no wipe. Beneath it: the hero image
          itself, same URL as the page hero. During the land the
          WHOLE loader fades out on one slow opacity crossfade,
          revealing the page hero underneath (Dec 5, 2026:
          different car by design — Mustang splash → yellow Lambo
          hero), no flash on unmount. */}
      <div className="site-loader-media" aria-hidden>
        {/* Plain <img>s: the hero URL is the same as the hero's
            priority image, so the browser serves it from cache. */}
        <img src={siteConfig.hero.imageSrc} alt="" className="site-loader-img site-loader-img--hero" />
        <img
          src="/gallery/blue-mustang/s550-roller-vertical.webp"
          alt=""
          className="site-loader-img site-loader-img--vertical"
        />
      </div>
      <div className="site-loader-shade" aria-hidden />
      {/* Legibility scrim for the wordmark only — fades out during the
          settle, before the dissolve, so the photo's colour never
          moves while it fades. See the COLOUR note at the top of
          this file. */}
      <div className="site-loader-scrim" aria-hidden />
      <div className="site-loader-inner">
        <p className="site-loader-kicker">Stills + Motion</p>
        <p className="site-loader-wordmark" aria-hidden>
          <Logo />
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
