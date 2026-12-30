import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Questions from '../../components/Questions'
import QuotedJobs from '../../components/QuotedJobs'
import { bookHref, startProjectHref } from '../../lib/nav'
import { faqPageJsonLd, offerCatalogJsonLd, SITE_URL } from '../../lib/seo'
import { featurePrice, halfDayPrice, ratesAnswer, REEL_PRICE, rollersPrice, SECOND_CAR_PRICE, sessions, startingPrice } from '../data/sessions'

const title = 'Photography Pricing and Packages in Jacksonville'
const description = `ISO.Regret photography rates in Jacksonville, FL: sessions from $${startingPrice}, with rollers $${rollersPrice}, the full feature $${featurePrice}, half days $${halfDayPrice}. Photos in 1–5 days.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: { title: `${title} | ISO.Regret`, description, url: `${SITE_URL}/pricing` },
}

const faqs = [
  { q: 'Do I need to prep the car?', a: 'A clean car shoots best. I’ll send a short checklist before the session.' },
  { q: 'Where do you shoot?', a: 'Anywhere around Jacksonville. I pick the spot for the car and the light.' },
  { q: 'What if it rains?', a: 'Weather permitting, we’re still on. If it looks like rain, we can move to a covered location.' },
  { q: 'Can I get the raw files?', a: 'No. You get the edited gallery in high resolution.' },
]

const jsonLd = [offerCatalogJsonLd(), faqPageJsonLd([{ q: 'How much does a photoshoot cost?', a: ratesAnswer }, ...faqs])]

const steps = [
  { t: 'Tell me about it', p: 'The car, what you’re picturing, and when you want to shoot.' },
  { t: 'Get your price', p: 'You’ll hear back within 24 hours, with travel included if there is any.' },
  { t: 'We shoot', p: 'Bring it clean and I’ll handle the rest. Photos land in 1–5 days.' },
]

export default function PricingPage() {
  const cards = sessions.filter((session) => session.id !== 'half-day')
  return (
    <main className="iso">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="rates-hero" aria-label="Rates">
        <Image src="/gallery/site/rhero.jpg" alt="Red Cadillac parked at the water under a burning orange sunset" fill priority sizes="100vw" />
        <div className="fade" />
        <h1 className="d">
          Let’s break it <span className="s">down.</span>
        </h1>
      </section>
      <section className="rates-intro" aria-label="Introduction">
        <p>Pick a session, or tell me what you have in mind. Every photo is edited by me and in your online gallery in 1–5 days.</p>
        <Link className="btn" href={startProjectHref}>
          Start a project
        </Link>
      </section>

      <section className="cards" aria-label="Sessions">
        {cards.map((session) => (
          <article key={session.id} className={`card card-${session.id}`}>
            <h2 className="d">{session.name}</h2>
            <p className="d big-price">${session.price}</p>
            <ul>
              {session.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className={`btn${session.id === 'rollers' ? ' dark' : ''}`} href={bookHref(session.id)} aria-label={`Book this one: ${session.name}`}>
              Book this one
            </Link>
          </article>
        ))}
      </section>
      <section className="addons" aria-label="Add-ons">
        <div>
          <h2 className="d">Add a reel, ${REEL_PRICE}</h2>
          <p>A short vertical clip with any session.</p>
        </div>
        <div>
          <h2 className="d">Add a car, ${SECOND_CAR_PRICE}</h2>
          <p>Same day, same location.</p>
        </div>
        <div>
          <h2 className="d">Travel, quoted up front</h2>
          <p>St. Augustine, Amelia Island, Daytona and beyond.</p>
        </div>
      </section>

      <section className="half" aria-label="Half day">
        <Image src="/gallery/site/shelby.jpg" alt="Red Shelby GT500 at a downtown Jacksonville car show" fill sizes="100vw" />
        <div className="fade" />
        <div className="half-text">
          <h2 className="d">Half day</h2>
          <p className="d big-price">${halfDayPrice}</p>
          <p>Up to 4 hours at a meet or a show. Atmosphere, detail and owner-ready files.</p>
          <Link className="btn" href={bookHref('half-day')}>
            Book a half day
          </Link>
        </div>
      </section>

      <section className="quoted" aria-labelledby="quoted">
        <h2 id="quoted" className="d xl">
          Everything else, <span className="s red nowrap">I quote.</span>
        </h2>
        <QuotedJobs />
      </section>

      <section className="how" aria-labelledby="how">
        <h2 id="how" className="d xl">
          How booking works
        </h2>
        <ol>
          {steps.map((step, index) => (
            <li key={step.t}>
              <span className="d how-num" aria-hidden>
                {index + 1}
              </span>
              <h3 className="d">{step.t}</h3>
              <p>{step.p}</p>
            </li>
          ))}
        </ol>
      </section>

      <Questions items={faqs}>
        <Link className="lnk" href="/blog/how-to-get-your-dream-car-photographed-in-jacksonville">
          See how a session works
        </Link>
      </Questions>

      <section className="endcap rates-end" aria-labelledby="rates-close">
        <Image src="/gallery/site/rclose.jpg" alt="Red Cadillac with its headlights on under a purple and red dusk sky" fill sizes="100vw" />
        <div className="fade" />
        <div className="endcap-text">
          <h2 id="rates-close" className="d xl">
            So, what are <span className="s nowrap">we shooting?</span>
          </h2>
          <Link className="btn" href={startProjectHref}>
            Start a project
          </Link>
        </div>
      </section>
    </main>
  )
}
