import type { Metadata } from 'next'
import { SITE_URL, siteConfig } from '../app/data/site'

export type FaqEntry = { q: string; a: string }

export function canonical(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

export function absoluteAsset(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

export const DEFAULT_OG_IMAGE_PATH = '/og.jpg'

/** Canonical @id for the sitewide LocalBusiness JSON-LD node. */
export function siteBusinessId(): string {
  return `${SITE_URL}/#business`
}

export function pageMetadata(opts: {
  title: string
  description: string
  path: string
  absoluteTitle?: boolean
  ogImagePath?: string
  ogImageAlt?: string
}): Metadata {
  const url = canonical(opts.path)
  const title = opts.absoluteTitle ? { absolute: opts.title } : opts.title
  const imagePath = opts.ogImagePath ?? DEFAULT_OG_IMAGE_PATH
  const imageUrl = absoluteAsset(imagePath)
  const imageAlt = opts.ogImageAlt ?? 'ISO.Regret — Jacksonville photo and film'
  const displayTitle = opts.absoluteTitle ? opts.title : `${opts.title} | ${siteConfig.brandName}`

  return {
    title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: displayTitle,
      description: opts.description,
      url,
      type: 'website',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: displayTitle,
      description: opts.description,
      images: [imageUrl],
    },
  }
}

/** Single sitewide LocalBusiness entity — emitted once in the root layout. */
export function siteLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@id': siteBusinessId(),
    '@type': ['Photographer', 'ProfessionalService', 'LocalBusiness'],
    name: siteConfig.brandName,
    url: SITE_URL,
    image: absoluteAsset(DEFAULT_OG_IMAGE_PATH),
    email: 'Brickel.Ryan@icloud.com',
    description: siteConfig.defaultDescription,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jacksonville',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    areaServed: [...AREA_SERVED],
    sameAs: ['https://www.instagram.com/iso.regret/'],
    priceRange: '$150–$2,500',
  }
}

const AREA_SERVED = [
  'Jacksonville, FL',
  'St. Augustine, FL',
  'Amelia Island, FL',
  'Daytona, FL',
  'First Coast, FL',
] as const

const businessEntityRef = () => ({ '@id': siteBusinessId() })

export function faqPageSchema(items: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function serviceSchema(opts: {
  name: string
  description: string
  path: string
  serviceType: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    provider: businessEntityRef(),
    areaServed: [...AREA_SERVED],
    url: canonical(opts.path),
  }
}

export function offerCatalogSchema(path: string) {
  const packages = [
    { name: 'Essential', price: 150, description: 'Short session, up to 1 hour — 15 edited photos' },
    { name: 'Signature', price: 650, description: 'Half day — 40 edited photos and 60-second highlight film' },
    { name: 'Cinematic', price: 2500, description: 'Full-day coverage — complete gallery, feature film, social cuts' },
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'ISO.Regret photography packages',
    url: canonical(path),
    itemListElement: packages.map((pkg) => ({
      '@type': 'Offer',
      name: pkg.name,
      price: pkg.price,
      priceCurrency: 'USD',
      description: pkg.description,
      seller: businessEntityRef(),
    })),
  }
}