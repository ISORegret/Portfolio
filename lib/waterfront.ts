/**
 * Waterfront Auto Show III, Saturday April 3, 2027.
 * The home page features it until the show, then it takes itself down the next day.
 */
export const waterfront = {
  registerHref:
    'https://tickets.thefoat.com/CultureDrivenEvents/The+Waterfront+Auto+Show+III/tickets/id-5Ed2zfiZ_cQ0/',
  albumHref: '/gallery/waterfront-auto-show-2026',
}

const SHOW_DAY = Date.UTC(2027, 3, 3)

/** Whole days until the show on a Jacksonville calendar. Negative once it is over. */
export function daysToShow(now: Date = new Date()): number {
  const [year, month, day] = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now).split('-').map(Number)
  return Math.round((SHOW_DAY - Date.UTC(year, month - 1, day)) / 86_400_000)
}
