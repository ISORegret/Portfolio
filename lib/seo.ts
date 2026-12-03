/**
 * Shared SEO helpers for the rebuild.
 * Canonical host is https://isoregretmedia.com (no www) — Ryan's Dec 2, 2026
 * decision. No phone number, street address, geo, hours, ratings, or review
 * counts anywhere: none are published on the site.
 */

export const SITE_URL = 'https://isoregretmedia.com'

export const BUSINESS = {
  name: 'ISO.Regret',
  url: SITE_URL,
  email: 'Brickel.Ryan@icloud.com',
  areaServed: ['Jacksonville', 'St. Augustine', 'Amelia Island', 'Daytona', 'First Coast'],
  sameAs: ['https://www.instagram.com/iso.regret/'],
} as const

export type Faq = { q: string; a: string }

export function faqPageJsonLd(faqs: readonly Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function offerCatalogJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'ISO.Regret photography packages',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Essential',
        price: '150',
        priceCurrency: 'USD',
        description: 'Short session, up to 1 hour. 15 edited photos. Online gallery delivery.',
      },
      {
        '@type': 'Offer',
        name: 'Signature',
        price: '650',
        priceCurrency: 'USD',
        description: 'Half day, up to 4 hours. 40 edited photos and a 60-second highlight film.',
      },
      {
        '@type': 'Offer',
        name: 'Cinematic',
        price: '2500',
        priceCurrency: 'USD',
        description: 'Full-day coverage. Complete edited gallery, feature film and social cuts.',
      },
    ],
  }
}

export function serviceJsonLd(url: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url,
    provider: {
      '@type': 'ProfessionalService',
      name: BUSINESS.name,
      url: BUSINESS.url,
      email: BUSINESS.email,
      areaServed: [...BUSINESS.areaServed],
      sameAs: [...BUSINESS.sameAs],
    },
    areaServed: [...BUSINESS.areaServed],
  }
}
