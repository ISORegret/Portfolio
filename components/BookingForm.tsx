'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { quotedJobs, REEL_PRICE, SECOND_CAR_PRICE, sessions } from '../app/data/sessions'
import Corners from './Corners'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mldwlpkk'
const LIGHT = ['Sunrise', 'Midday', 'Sunset', 'You pick']
const OTHER = 'other'
const EMPTY = { car: '', place: '', date: '', name: '', email: '', message: '' }

type Fields = typeof EMPTY
type Status = 'idle' | 'sending' | 'sent' | 'error'

function longDay(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return ''
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

function joinList(items: string[]): string {
  return items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0]
}

function Chips({ label, options }: { label: string; options: { name: string; on: boolean; pick: () => void }[] }) {
  return (
    <fieldset className="chips wide">
      <legend>{label}</legend>
      <div>
        {options.map((option) => (
          <button key={option.name} type="button" aria-pressed={option.on} onClick={option.pick}>
            {option.name}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function BookingForm() {
  const [sessionId, setSessionId] = useState('statics')
  const [jobId, setJobId] = useState(quotedJobs[0].id)
  const [light, setLight] = useState(LIGHT[3])
  const [wantsReel, setWantsReel] = useState(false)
  const [wantsSecondCar, setWantsSecondCar] = useState(false)
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const topRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // "Book this one" on the rates page arrives as /contact?session=rollers
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('session')
    if (wanted && (wanted === OTHER || sessions.some((session) => session.id === wanted))) setSessionId(wanted)
  }, [])

  const session = sessions.find((item) => item.id === sessionId)
  const job = quotedJobs.find((item) => item.id === jobId)!
  const isEvent = sessionId === 'half-day' || (!session && jobId === 'event')
  const isHome = !session && jobId === 'real-estate'

  const hasExtras = Boolean(session) && sessionId !== 'half-day'
  const reelIncluded = sessionId === 'feature'
  const reel = hasExtras && !reelIncluded && wantsReel
  const secondCar = hasExtras && wantsSecondCar
  const total = session ? session.price + (reel ? REEL_PRICE : 0) + (secondCar ? SECOND_CAR_PRICE : 0) : 0

  const label = session ? session.name : job.name
  const picture = session ? session.picture : job.picture
  const thing = isHome ? 'the property' : isEvent ? 'the event' : session ? 'the car' : 'the project'
  const carLabel = isHome ? 'The property' : isEvent ? 'The event' : session ? 'The car' : 'The car or project'
  const carHint = isHome
    ? 'Address or neighborhood, and the size'
    : isEvent
      ? 'What it is and roughly how many cars'
      : session
        ? 'Year, make, model'
        : 'What it is and what you need from it'

  const day = longDay(fields.date)
  const lines = [
    session ? session.time : 'Priced for the job',
    session?.tip,
    reel && `Reel, $${REEL_PRICE}`,
    secondCar && `Second car, $${SECOND_CAR_PRICE}`,
    fields.car.trim(),
    day && (light === LIGHT[3] ? day : `${day}, ${light.toLowerCase()}`),
  ].filter(Boolean) as string[]

  const missing = {
    car: !fields.car.trim() && thing,
    name: !fields.name.trim() && 'your name',
    email: !/^\S+@\S+\.\S+$/.test(fields.email.trim()) && 'your email',
  }
  const need = Object.values(missing).filter(Boolean) as string[]
  const sending = status === 'sending'

  const bind = (name: keyof Fields) => ({
    name,
    value: fields[name],
    disabled: sending,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setFields({ ...fields, [name]: event.target.value }),
  })
  const check = (name: keyof typeof missing) => {
    const bad = tried && Boolean(missing[name])
    return { 'aria-invalid': bad || undefined, 'aria-describedby': bad ? `${name}-error` : undefined }
  }
  const error = (name: keyof typeof missing, text: string) =>
    tried && missing[name] ? (
      <span className="field-error" id={`${name}-error`}>
        {text}
      </span>
    ) : null

  function scrollToTop() {
    window.setTimeout(() => topRef.current?.scrollIntoView(), 30)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (need.length) {
      setTried(true)
      const first = missing.car ? 'car' : missing.name ? 'name' : 'email'
      formRef.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus()
      return
    }
    const data = new FormData(event.currentTarget)
    setStatus('sending')
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      setStatus(response.ok ? 'sent' : 'error')
      if (response.ok) scrollToTop()
    } catch {
      setStatus('error')
    }
  }

  function startOver() {
    setFields({ ...EMPTY, name: fields.name, email: fields.email })
    setWantsReel(false)
    setWantsSecondCar(false)
    setTried(false)
    setStatus('idle')
    scrollToTop()
  }

  if (status === 'sent') {
    return (
      <div ref={topRef} className="scroll-top">
        <section className="done" role="status">
          <Image src="/gallery/site/rhero.jpg" alt="Red Cadillac parked at the water under a burning orange sunset" fill sizes="100vw" />
          <div className="fade" />
          <div className="done-text">
            <h1 className="d">
              Got it, {fields.name.trim().split(/\s+/)[0]}.
              <br />
              <span className="s">Talk soon.</span>
            </h1>
            <p>
              {label}
              {total ? `, $${total}` : ''}
              {day ? `, ${day}` : ''}. I’ll get back to you within 24 hours.
            </p>
            <div>
              <Link className="btn" href="/gallery/blue-mustang">
                See a recent shoot
              </Link>
              <button type="button" className="lnk" onClick={startOver}>
                Send another request
              </button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  const tiles = [
    ...sessions.map((item) => ({ id: item.id, name: item.name, price: `$${item.price}`, short: item.short })),
    { id: OTHER, name: 'Something else', price: 'Quote', short: 'Films, reveals, shops, homes' },
  ]
  const extras = [
    ...(reelIncluded ? [] : [{ name: `A reel, $${REEL_PRICE}`, on: wantsReel, pick: () => setWantsReel(!wantsReel) }]),
    { name: `A second car, $${SECOND_CAR_PRICE}`, on: wantsSecondCar, pick: () => setWantsSecondCar(!wantsSecondCar) },
  ]

  return (
    <div ref={topRef} className="scroll-top">
      <section className="book-hero" aria-label="Book a session">
        <Image src="/gallery/site/bhero.jpg" alt="Red-topped steering wheel in a dark McLaren cockpit" width={2048} height={1536} priority sizes="(max-width: 760px) 100vw, 72vw" />
        <div className="fade" />
        <div className="book-hero-text">
          <h1 className="d">
            Tell me about
            <br />
            <span className="s red">the car.</span>
          </h1>
          <p>Tell me your ride, the place, and the date. I’ll take it from there.</p>
        </div>
      </section>

      <form ref={formRef} action={FORMSPREE_ENDPOINT} method="POST" onSubmit={handleSubmit} noValidate>
        <input type="hidden" name="looking_for" value={label} />
        <input type="hidden" name="price_shown" value={total ? `$${total}` : 'Quote'} />
        <input type="hidden" name="light" value={light} />
        <input type="hidden" name="extras" value={[reel && 'Reel', secondCar && 'Second car'].filter(Boolean).join(', ') || 'None'} />
        <input type="text" name="_gotcha" className="trap" tabIndex={-1} autoComplete="off" aria-hidden />

        <section className="pick" aria-labelledby="pick">
          <h2 id="pick" className="d l">
            Pick your <span className="s red nowrap">session.</span>
          </h2>
          <div className="tiles">
            {tiles.map((tile) => (
              <button key={tile.id} type="button" className="tile" aria-pressed={tile.id === sessionId} onClick={() => setSessionId(tile.id)}>
                <span className="d tile-name">{tile.name}</span>
                <span className="d tile-price">{tile.price}</span>
                <span className="tile-short">{tile.short}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="desk-split" aria-label="Your details and total">
          <div className="details">
            <h2 className="d l">The details</h2>
            <div className="fields">
              {session ? null : (
                <Chips label="What do you need?" options={quotedJobs.map((item) => ({ name: item.name, on: item.id === jobId, pick: () => setJobId(item.id) }))} />
              )}
              <label className="wide">
                {carLabel}
                <input type="text" placeholder={carHint} required {...bind('car')} {...check('car')} />
                {error('car', `Tell me about ${thing}.`)}
              </label>
              <label>
                <span>
                  Where should we shoot? <em>(optional)</em>
                </span>
                <input type="text" placeholder="A city, a spot, or my pick" {...bind('place')} />
              </label>
              <label>
                <span>
                  Preferred date <em>(optional)</em>
                </span>
                <input type="date" {...bind('date')} />
              </label>
              <Chips label="Best light" options={LIGHT.map((name) => ({ name, on: name === light, pick: () => setLight(name) }))} />
              {hasExtras ? <Chips label="Add to it" options={extras} /> : null}
              <label>
                Your name
                <input type="text" autoComplete="name" required {...bind('name')} {...check('name')} />
                {error('name', 'Add your name.')}
              </label>
              <label>
                Your email
                <input type="email" autoComplete="email" required {...bind('email')} {...check('email')} />
                {error('email', 'Add an email I can reply to.')}
              </label>
              <label className="wide">
                <span>
                  Anything else I should know? <em>(optional)</em>
                </span>
                <textarea rows={4} placeholder="The look you’re after, the mods worth showing, a photo you love." {...bind('message')} />
              </label>
            </div>
          </div>
          <div className="summary">
            <div className="summary-stick">
              <div className="summary-pic">
                <Corners />
                <div className="shot">
                  <Image src={picture.src} alt={picture.alt} fill sizes="(max-width: 760px) 100vw, 36vw" style={{ objectPosition: picture.pos }} />
                </div>
              </div>
              <h2 className="d">{label}</h2>
              <p className={`d summary-total${total ? '' : ' is-quote'}`} aria-live="polite">
                {total ? `$${total}` : 'I’ll quote it'}
              </p>
              <ul>
                {lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <button type="submit" className="btn dark send" disabled={sending}>
                {sending ? 'Sending' : 'Send my request'}
              </button>
              {tried && need.length ? (
                <p role="alert" className="notice">
                  Still missing {joinList(need)}.
                </p>
              ) : null}
              {status === 'error' ? (
                <p role="alert" className="notice">
                  That didn’t send. Try again, or email me at <a href="mailto:Brickel.Ryan@icloud.com">Brickel.Ryan@icloud.com</a>.
                </p>
              ) : null}
              <p className="summary-note">Nothing to pay now. I’ll get back to you within 24 hours.</p>
            </div>
          </div>
        </section>
      </form>
    </div>
  )
}
