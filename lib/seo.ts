import type { Metadata } from 'next'
import { SITE_URL, siteConfig } from '../app/data/site'

export type FaqEntry = { q: string; a: string }

export function canonical(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

export function pageMetadata(opts: {
  title: string
  description: string
  path: string
  absoluteTitle?: boolean
}): Metadata {
  const url = canonical(opts.path)
  const title = opts.absoluteTitle ? { absolute: opts.title } : opts.title
  return {
    title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.absoluteTitle ? opts.title : `${opts.title} | ${siteConfig.brandName}`,
      description: opts.description,
      url,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.absoluteTitle ? opts.title : `${opts.title} | ${siteConfig.brandName}`,
      description: opts.description,
    },
  }
}

export function localBusinessBase() {
  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    name: siteConfig.brandName,
    url: SITE_URL,
    email: 'Brickel.Ryan@icloud.com',
    areaServed: [
      'Jacksonville, FL',
      'St. Augustine, FL',
      'Amelia Island, FL',
      'Daytona, FL',
      'First Coast, FL',
    ],
    sameAs: ['https://www.instagram.com/iso.regret/'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jacksonville',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
  }
}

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
    '@graph': [
      { '@context': 'https://schema.org', ...localBusinessBase() },
      {
        '@type': 'Service',
        name: opts.name,
        description: opts.description,
        serviceType: opts.serviceType,
        provider: { '@type': 'LocalBusiness', name: siteConfig.brandName, url: SITE_URL },
        areaServed: localBusinessBase().areaServed,
        url: canonical(opts.path),
      },
    ],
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
    '@graph': [
      { '@context': 'https://schema.org', ...localBusinessBase() },
      {
        '@type': 'OfferCatalog',
        name: 'ISO.Regret photography packages',
        url: canonical(path),
        itemListElement: packages.map((pkg) => ({
          '@type': 'Offer',
          name: pkg.name,
          price: pkg.price,
          priceCurrency: 'USD',
          description: pkg.description,
          seller: { '@type': 'LocalBusiness', name: siteConfig.brandName },
        })),
      },
    ],
  }
}