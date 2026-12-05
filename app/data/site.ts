/**
 * Site-wide marketing copy, hero, pricing, and featured strip.
 * Edit here — no code changes needed for most updates.
 */

// Canonical host, decided Dec 2, 2026: https://isoregretmedia.com (no www).
// Hardcoded on purpose — the sitemap used to list www.isoregret.com URLs
// (from the Vercel env var) and that host times out.
export const SITE_URL = 'https://isoregretmedia.com';

/** Used in <meta name="keywords"> and for internal consistency — search engines weigh content & titles more, but this helps focus. */
export const seoKeywords = [
  'Jacksonville photographer',
  'Florida automotive photography',
  'car show photographer Jacksonville',
  'real estate photographer Jacksonville',
  'MLS photography Florida',
  'architecture photography',
  'street photography Jacksonville',
  'cinematic photography',
  'event photographer Jacksonville',
  'ISO.Regret',
  'Northeast Florida photographer',
] as const;

export const siteConfig = {
  brandName: 'ISO.Regret',
  /**
   * Default meta description (~155–160 chars is ideal for Google snippets).
   * Location + services + outcome + trust signal.
   */
  defaultDescription:
    'Jacksonville, FL photographer for automotive events, MLS-ready real estate, and street work. Cinematic photos & video — online galleries, high-res delivery.',
  /** Short line under the hero headline (your “look”) */
  colorStory:
    'True-to-life color for listings, punch and atmosphere for cars and events, and mood when the story calls for it—graded for wherever your images live.',
  hero: {
    /**
     * Poster still. Shown on its own when video is off or motion is reduced.
     * Dec 5, 2026 — Ryan: splash (loader) stays the blue S650 Mustang,
     * hero is a DIFFERENT car — the yellow Lamborghini from the
     * Waterfront Auto Show (Chrome by the Water cover). The loader
     * crossfades Mustang splash → Lambo hero by design.
     */
    imageSrc: '/gallery/waterfront-auto-show-2026/cover.jpg',
    imageAlt: 'Yellow Lamborghini at the Waterfront Auto Show — ISO.Regret',
    /**
     * Muted full-bleed loop. H.264, 1080p, faststart, no audio.
     * Set to '' to use the poster only. Homepage hero is a still roller
     * (design mock), so this stays empty.
     */
    videoSrc: '',
  },
  /** Slugs of projects to show in the horizontal “selected work” strip (order preserved) */
  featuredStripSlugs: [
    'blue-mustang',
    'green-macan',
    'waterfront-auto-show-2026',
    'caffeine-octane-jacksonville',
    'opening-of-the-beaches',
    'candid-randoms',
    'damespoint',
    'morning-motor-events',
    'wingsanwheels',
    'turkeyrodrun',
  ] as const,
  /** Optional “as seen in” — name + link; leave empty to hide */
  press: [] as { name: string; href: string }[],
  /**
   * Published rates, Dec 5, 2026 (Ryan): only the $150 starting
   * price is published — everything else is quoted. The old
   * higher tiers were removed sitewide; they must not come back.
   */
  packages: [
    {
      name: 'Essential',
      price: '$150',
      priceNote: 'from',
      bullets: [
        'Short session, up to 1 hour',
        '15 edited photos',
        'Online gallery delivery',
        'Suits listings, meets & single-car sessions',
      ],
      cta: 'Start a project',
      href: '/contact',
      featured: true,
    },
  ],
} as const;
