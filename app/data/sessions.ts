/**
 * Published rates, Dec 30, 2026 (Ryan approved these with the redesign).
 * This replaces the Dec 5 rule that only the $150 price was published.
 *
 * Every price on the site comes from here: the home page, /pricing,
 * /contact, the FAQs and the structured data Google reads.
 */
const IMG = '/gallery/site/'

export type Picture = { src: string; alt: string; pos?: string }

export type Session = {
  id: string
  name: string
  price: number
  /** One line on the booking tiles. */
  short: string
  /** One line in the booking summary. */
  time: string
  tip?: string
  /** The list on the rates page. */
  includes: string[]
  picture: Picture
}

export const sessions: Session[] = [
  {
    id: 'statics',
    name: 'Statics',
    price: 150,
    short: '1 hour, 15 photos',
    time: 'Up to 1 hour, 15 edited photos',
    includes: ['Up to 1 hour, one car', 'One location in Jacksonville', '15 edited photos', 'Good for a sale, a post or a meet'],
    picture: { src: `${IMG}static.jpg`, alt: 'Red Nissan Skyline parked in golden light' },
  },
  {
    id: 'rollers',
    name: 'Statics + rollers',
    price: 250,
    short: '90 minutes, 25 photos',
    time: 'Up to 90 minutes, 25 edited photos',
    tip: 'Bring a driver who can hold 35 mph',
    includes: ['Up to 90 minutes, one car', 'One location, then the road', '25 edited photos, parked and rolling', 'You bring a driver who can hold 35 mph'],
    picture: { src: `${IMG}roller.jpg`, alt: 'Red Cadillac rolling across a bridge at dusk', pos: '66% 50%' },
  },
  {
    id: 'feature',
    name: 'The full feature',
    price: 450,
    short: '3 hours, 40 photos, a reel',
    time: 'Up to 3 hours, 40 edited photos and a reel',
    includes: ['Up to 3 hours, one car', 'Two locations, timed for the light', '40 edited photos, rollers included', 'A short vertical reel for social'],
    picture: { src: `${IMG}rhero.jpg`, alt: 'Red Cadillac at the water under an orange sunset', pos: '50% 80%' },
  },
  {
    id: 'half-day',
    name: 'Half day',
    price: 550,
    short: '4 hours at a meet or show',
    time: 'Up to 4 hours at a meet or show',
    includes: ['Up to 4 hours at a meet or a show', 'Atmosphere, detail and owner-ready files'],
    picture: { src: `${IMG}shelby.jpg`, alt: 'Red Shelby GT500 at a downtown Jacksonville car show' },
  },
]

export const REEL_PRICE = 125
export const SECOND_CAR_PRICE = 75

/** Work that is always quoted. */
export const quotedJobs: { id: string; name: string; plural: string; picture: Picture }[] = [
  { id: 'film', name: 'Short film', plural: 'Short films', picture: { src: `${IMG}rfilm.jpg`, alt: 'Orange McLaren from behind, a frame from the ISO Regret reel', pos: '44% 50%' } },
  { id: 'build', name: 'Build reveal', plural: 'Build reveals', picture: { src: `${IMG}rbuild.jpg`, alt: 'Red widebody Subaru with its hood up and red underglow' } },
  { id: 'shop', name: 'Shop or dealer', plural: 'Shop and dealer work', picture: { src: `${IMG}rshop.jpg`, alt: 'Turbocharged engine bay with a gold valve cover' } },
  { id: 'event', name: 'Full-day event', plural: 'Full-day events', picture: { src: `${IMG}event.jpg`, alt: 'Spectators watching a classic Chevrolet roll past' } },
  { id: 'real-estate', name: 'Real estate', plural: 'Real estate', picture: { src: `${IMG}estate.jpg`, alt: 'Building exterior lit up under a purple dusk sky', pos: '62% 50%' } },
]

const price = (id: string) => sessions.find((session) => session.id === id)!.price

export const startingPrice = price('statics')
export const rollersPrice = price('rollers')
export const featurePrice = price('feature')
export const halfDayPrice = price('half-day')

/** The plain-English rates answer used in FAQs across the site. */
export const ratesAnswer = `Sessions start at $${startingPrice} for up to an hour around Jacksonville with 15 edited photos. Adding rollers brings it to $${rollersPrice} with 25 photos, the full feature is $${featurePrice}, and a half day at a meet or show is $${halfDayPrice}. Short films, build reveals, shop and dealer work, full-day events and real estate are quoted. Travel outside Jacksonville is quoted up front.`
