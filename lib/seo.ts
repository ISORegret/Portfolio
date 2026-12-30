/**
 * Shared SEO helpers for the rebuild.
 * Canonical host is https://isoregretmedia.com (no www) — Ryan's Dec 2, 2026
 * decision. No phone number, street address, geo, hours, ratings, or review
 * counts anywhere: none are published on the site.
 */

import type { Metadata } from 'next'
import { sessions, startingPrice } from '../app/data/sessions'

export const SITE_URL = 'https://isoregretmedia.com'

export const BUSINESS_ID = `${SITE_URL}/#business`

export const OG_IMAGE_PATH = '/og.jpg'
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`
export const OG_IMAGE_ALT = 'ISO.Regret — Jacksonville photo and film'

export const BUSINESS = {
  name: 'ISO.Regret',
  url: SITE_URL,
  email: 'Brickel.Ryan@icloud.com',
  areaServed: ['Jacksonville', 'St. Augustine', 'Amelia Island', 'Daytona', 'First Coast'],
  sameAs: ['https://www.instagram.com/iso.regret/'],
} as const

export type Faq = { q: string; a: string }

export function businessEntityRef() {
  return { '@id': BUSINESS_ID }
}

/** Single sitewide LocalBusiness node — emit once in root layout. */
export function siteLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@id': BUSINESS_ID,
    '@type': ['Photographer', 'ProfessionalService', 'LocalBusiness'],
    name: BUSINESS.name,
    url: BUSINESS.url,
    image: OG_IMAGE_URL,
    email: BUSINESS.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jacksonville',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    areaServed: [...BUSINESS.areaServed],
    sameAs: [...BUSINESS.sameAs],
    priceRange: `$${startingPrice}+`,
  }
}

/** Page-level OG + Twitter (matches layout defaults; required when a page exports its own metadata). */
export function mergeSocialMetadata(opts: {
  title: string
  description: string
  url: string
  type?: 'website' | 'article'
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = { url: OG_IMAGE_URL, width: 1200, height: 630, alt: OG_IMAGE_ALT }
  return {
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.url,
      type: opts.type ?? 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE_URL],
    },
  }
}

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

/** Every published session, straight from the price list. */
export function offerCatalogJsonLd() {
  const seller = businessEntityRef()
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'ISO.Regret photography sessions',
    itemListElement: sessions.map((session) => ({
      '@type': 'Offer',
      name: session.name,
      price: String(session.price),
      priceCurrency: 'USD',
      description: `${session.includes.join('. ')}.`,
      seller,
    })),
  }
}

export function serviceJsonLd(url: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url,
    provider: businessEntityRef(),
    areaServed: [...BUSINESS.areaServed],
  }
}