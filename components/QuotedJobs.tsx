'use client'

import Image from 'next/image'
import { useState } from 'react'
import { quotedJobs } from '../app/data/sessions'
import Corners from './Corners'

/** The "I quote" list. Hover or tap a line to see that kind of work. */
export default function QuotedJobs() {
  const [active, setActive] = useState(0)
  const { picture } = quotedJobs[active]
  return (
    <div className="jobs">
      <div>
        <div className="jobs-list">
          {quotedJobs.map((job, index) => (
            <button key={job.id} type="button" className="d" aria-pressed={index === active} onClick={() => setActive(index)} onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}>
              {job.plural}
            </button>
          ))}
        </div>
        <p>Time on site and film are what move the price. I’d rather give you a real number than a package that doesn’t fit.</p>
      </div>
      <div className="jobs-pic">
        <Corners />
        <div className="shot">
          <Image src={picture.src} alt={picture.alt} fill sizes="(max-width: 760px) 100vw, 45vw" style={{ objectPosition: picture.pos }} />
        </div>
      </div>
    </div>
  )
}
