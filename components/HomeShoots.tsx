'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const shoots = [
  { slug: 'blue-mustang', title: 'Under the Streetlight', meta: 'S650 Mustang GT Premium, September 2026', img: 'mustang', pos: '62% 60%', alt: 'Blue Mustang rolling past at speed' },
  { slug: 'green-macan', title: 'Chasing the Last Light', meta: '2018 Porsche Macan GTS, September 2026', img: 'macan', pos: '46% 60%', alt: 'Green Porsche Macan with the sun setting behind it' },
  { slug: 'caffeine-octane-jacksonville-2026-09-12', title: 'Cold Brew, Warm Engines', meta: 'Caffeine & Octane Jacksonville, September 2026', img: 'redz', pos: '45% 60%', alt: 'Red Nissan Z on deep silver wheels at a morning meet' },
  { slug: 'waterfront-auto-show-2026', title: 'Chrome by the Water', meta: 'The Waterfront Auto Show, St. Marys, GA, April 2026', img: 'purple', pos: '62% 55%', alt: 'Purple widebody Subaru at the waterfront' },
  { slug: 'endless-summer-showcase-2026-09-26', title: 'Summer, Extended', meta: 'Endless Summer Showcase, September 2026', img: 'copper', pos: '14% 60%', alt: 'Copper Audi R8 parked downtown' },
  { slug: 'damespoint', title: 'Blue Hour at the Bridge', meta: 'Dames Point, October 2025', img: 'dames', pos: '54% 50%', alt: 'Red Cadillac under the Dames Point Bridge' },
]

/** Six recent shoots. Hover, tap or tab to a panel to open it. */
export default function HomeShoots() {
  const [active, setActive] = useState(0)
  return (
    <div className="shoots">
      {shoots.map((shoot, index) => {
        const open = index === active
        return (
          <div key={shoot.slug} className={`panel${open ? ' is-open' : ''}`}>
            <Image src={`/gallery/site/${shoot.img}.jpg`} alt={shoot.alt} fill priority={index === 0} sizes="(max-width: 760px) 100vw, 60vw" style={{ objectPosition: shoot.pos }} />
            {open ? (
              <div className="panel-cap">
                <div>
                  <p className="d">{shoot.title}</p>
                  <p className="panel-meta">{shoot.meta}</p>
                </div>
                <Link className="lnk" href={`/gallery/${shoot.slug}`} aria-label={`See the shoot: ${shoot.title}`}>
                  See the shoot
                </Link>
              </div>
            ) : (
              <button type="button" aria-label={`Show ${shoot.title}`} onClick={() => setActive(index)} onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}>
                <span className="d spine">{shoot.title}</span>
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
