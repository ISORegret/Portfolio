import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import HomeShoots from '../components/HomeShoots'
import Questions from '../components/Questions'
import Waterfront, { WaterfrontStrip } from '../components/Waterfront'
import { startProjectHref } from '../lib/nav'
import { faqPageJsonLd, mergeSocialMetadata, SITE_URL } from '../lib/seo'
import { daysToShow } from '../lib/waterfront'
import { halfDayPrice, rollersPrice, startingPrice } from './data/sessions'
import { siteConfig } from './data/site'

/** Rebuilt hourly so the Waterfront countdown stays right and takes itself down after the show. */
export const revalidate = 3600

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  ...mergeSocialMetadata({
    title: `${siteConfig.brandName} | Jacksonville photographer · automotive, real estate & events`,
    description: siteConfig.defaultDescription,
    url: SITE_URL,
  }),
}

const faqs = [
  { q: 'How fast is turnaround?', a: 'Photos are delivered within 1–5 days.' },
  { q: 'What if it rains?', a: 'Weather permitting, we’re still on. If it looks like rain, we can move to a covered location.' },
  { q: 'Do you travel outside Jacksonville?', a: 'Regularly: St. Augustine, Amelia Island and Daytona, with travel quoted up front.' },
  { q: 'Can I get the raw files?', a: 'No. You get the edited gallery in high resolution.' },
]

const wheels = [
  'Polished split-spoke wheel on a dark Porsche',
  'Bronze multi-spoke wheel on a red car',
  'Bronze mesh wheel with a red brake caliper',
  'Silver multi-spoke wheel with a red brake caliper',
  'Gold wire wheel on a lowrider',
  'Forged spoke wheel on an orange truck',
]

export default function HomePage() {
  const days = daysToShow()
  return (
    <main className="iso">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }} />
      <WaterfrontStrip initialDays={days} />

      <section aria-label="Recent shoots">
        <HomeShoots />
        <div className="home-intro">
          <h1 className="d">
            Your dream deserves better than a <span className="s red">parking lot photo.</span>
          </h1>
          <div>
            <Link className="btn" href={startProjectHref}>
              Start a project
            </Link>
            <p>
              <Link href="/automotive">Automotive photographer</Link> in Jacksonville, Florida. Sessions from&nbsp;${startingPrice}.
            </p>
          </div>
        </div>
      </section>

      <Waterfront initialDays={days} />

      <section id="work" aria-label="What I shoot">
        <div className="roller">
          <Image src="/gallery/site/roller.jpg" alt="Red Cadillac at speed on the Dames Point Bridge at dusk" fill sizes="100vw" />
          <div className="fade" />
          <div className="roller-text">
            <h2 className="d">Rollers</h2>
            <p>One car, one camera, and one driver who can hold 35 mph. A short briefing, then three or four passes that count.</p>
          </div>
        </div>
        <div className="services">
          <article>
            <div className="shot">
              <Image src="/gallery/site/static.jpg" alt="Red Nissan Skyline parked in low sun under the Dames Point Bridge" fill sizes="(max-width: 960px) 100vw, 50vw" />
            </div>
            <h2 className="d xl">Statics</h2>
            <p>One car, placed for light and background. For a post, a build or a sale. Everything else stays out of the way.</p>
          </article>
          <article>
            <div className="shot">
              <Image src="/gallery/site/shelby.jpg" alt="Red Shelby GT500 with the downtown Jacksonville skyline behind it" fill sizes="(max-width: 960px) 100vw, 50vw" />
            </div>
            <h2 className="d xl">Meets</h2>
            <p>Atmosphere, detail and owner-ready files, for the people who run the show and the people who bring the cars.</p>
          </article>
        </div>
        <p className="work-more">
          <Link className="lnk" href="/collections/automotive">
            See every car gallery
          </Link>
        </p>
      </section>

      <section aria-label="Wheel details">
        <div className="wheels">
          {wheels.map((alt, index) => (
            <Image key={alt} src={`/gallery/site/w${index + 1}.jpg`} alt={alt} width={560} height={560} sizes="(max-width: 760px) 33vw, 17vw" />
          ))}
        </div>
        <p className="d l wheels-line">
          The parts you saved up for <span className="s red nowrap">get their own frames.</span>
        </p>
      </section>

      <section id="rates" aria-label="Rates">
        <div className="start-at">
          <h2 className="d">
            <span className="start-line">Sessions start at</span> <span className="start-price">${startingPrice}</span>
          </h2>
          <Image src="/gallery/site/r8.webp" alt="White Audi R8, cut out from its background" width={1782} height={724} sizes="(max-width: 760px) 94vw, 52vw" />
        </div>
        <div className="start-facts">
          <div>
            <p className="d">1 hour</p>
            <p>A short session around Jacksonville.</p>
          </div>
          <div>
            <p className="d">15 photos</p>
            <p>Every one edited by me.</p>
          </div>
          <div>
            <p className="d">1–5 days</p>
            <p>Then they’re in your online gallery.</p>
          </div>
          <div className="start-more">
            <p>
              Add rollers for ${rollersPrice} total, or book a half day for ${halfDayPrice}.
            </p>
            <Link className="btn" href="/pricing">
              See all rates
            </Link>
          </div>
        </div>
      </section>

      <section className="also" aria-labelledby="also">
        <h2 id="also" className="d xl">
          Not a car? <span className="s red nowrap">Still my job.</span>
        </h2>
        <div>
          <article>
            <div className="shot">
              <Image src="/gallery/site/event.jpg" alt="Spectators watching a classic Chevrolet roll past at Turkey Rod Run" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <h3 className="d">Events</h3>
            <p>Half days, recap films or full coverage, priced for the event.</p>
          </article>
          <article>
            <div className="shot">
              <Image src="/gallery/site/estate.jpg" alt="Building exterior lit up under a purple dusk sky" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <h3 className="d">Real estate</h3>
            <p>MLS-ready photos, inside and out, delivered in high resolution.</p>
          </article>
        </div>
      </section>

      <Questions id="questions" items={faqs} />

      <section className="endcap" aria-labelledby="close">
        <Image src="/gallery/site/sun.jpg" alt="Silhouette of a sports car against a low golden sun" fill sizes="100vw" />
        <div className="fade" />
        <div className="endcap-text">
          <h2 id="close" className="d xl">
            It’s been your dream for&nbsp;a&nbsp;while. <span className="s">Let’s show it off.</span>
          </h2>
          <Link className="btn" href={startProjectHref}>
            Start a project
          </Link>
        </div>
      </section>
    </main>
  )
}
