'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Corners from './Corners'
import { daysToShow, waterfront } from '../lib/waterfront'

/** Starts from the server's count, then corrects itself in the browser if the page was cached overnight. */
function useDays(initial: number) {
  const [days, setDays] = useState(initial)
  useEffect(() => setDays(daysToShow()), [])
  return days
}

const unit = (days: number) => (days === 1 ? 'day to go' : 'days to go')

export function WaterfrontStrip({ initialDays }: { initialDays: number }) {
  const days = useDays(initialDays)
  if (days < 0) return null
  return (
    <a href="#waterfront" className="wf-strip">
      <span>The Waterfront Auto Show III, Saturday, April 3</span>
      <span className="d desk">{days === 0 ? 'Today' : `${days} ${unit(days)}`}</span>
    </a>
  )
}

export default function Waterfront({ initialDays }: { initialDays: number }) {
  const days = useDays(initialDays)
  if (days < 0) return null
  return (
    <section id="waterfront" className="wf" aria-label="The Waterfront Auto Show III">
      <div className="wf-row">
        <div>
          <p className="s wf-script">I’ll be there shooting</p>
          <h2 className="d">
            <span className="wf-line1">The Waterfront</span>{' '}
            <span className="wf-line2">
              Auto Show <span className="wf-three">III</span>
            </span>
          </h2>
          <p className="d wf-date">Saturday, April 3, 2027</p>
          <p className="wf-place">St. Marys Waterfront Park, St. Marys, Georgia</p>
          <a className="btn" href={waterfront.registerHref} target="_blank" rel="noopener noreferrer">
            Register your ride
          </a>
        </div>
        <div className="wf-car">
          <Corners />
          <Image src="/gallery/site/wfcar.webp" alt="Red and black Acura NSX from The Waterfront Auto Show in 2026" width={1409} height={744} sizes="(max-width: 760px) 100vw, 45vw" />
        </div>
      </div>
      <div className="wf-grid">
        <div className="wf-count">
          {days === 0 ? (
            <span className="d wf-today">Today</span>
          ) : (
            <>
              <span className="d wf-num">{days}</span>
              <span className="d wf-unit">{unit(days)}</span>
            </>
          )}
        </div>
        <div className="shot">
          <Image src="/gallery/site/wa.jpg" alt="White Porsche GT3 with racing stripes at the 2026 show" fill sizes="(max-width: 760px) 50vw, 25vw" />
        </div>
        <div className="shot">
          <Image src="/gallery/site/wb.jpg" alt="White Toyota Supra with pink wheels at the 2026 show" fill sizes="(max-width: 760px) 50vw, 25vw" />
        </div>
        <Link href={waterfront.albumHref} className="shot wf-album">
          <Image src="/gallery/site/wc.jpg" alt="Black McLaren at the 2026 show" fill sizes="(max-width: 760px) 50vw, 25vw" />
          <span className="d">See 99 photos from 2026</span>
        </Link>
      </div>
    </section>
  )
}
