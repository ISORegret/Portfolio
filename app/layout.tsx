import './globals.css'
import type { Metadata, Viewport } from 'next'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import MobileBottomBar from '../components/MobileBottomBar'
import SiteLoader from '../components/SiteLoader'
import { SITE_URL, siteConfig, seoKeywords } from './data/site'
import { OG_IMAGE_ALT, OG_IMAGE_PATH, OG_IMAGE_URL, siteLocalBusinessJsonLd } from '../lib/seo'

const googleFontsStylesheet =
  'https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700;1,800&display=swap'

const ogImage = {
  url: OG_IMAGE_URL,
  width: 1200,
  height: 630,
  alt: OG_IMAGE_ALT,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.brandName} | Jacksonville photographer · automotive, real estate & events`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.defaultDescription,
  keywords: [...seoKeywords],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} | Jacksonville, FL photographer — automotive & real estate`,
    description: siteConfig.defaultDescription,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.brandName} | Jacksonville photographer`,
    description: siteConfig.defaultDescription,
    images: [OG_IMAGE_URL],
  },
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png', sizes: '48x48' }],
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '32x32' }],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#090909',
  colorScheme: 'dark',
}

const jsonLd = { ...siteLocalBusinessJsonLd(), description: siteConfig.defaultDescription }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={googleFontsStylesheet} rel="stylesheet" />
        {/* The loader's vertical photo — preload so it is there on
            the first paint instead of popping in mid-count. */}
        <link rel="preload" as="image" href="/gallery/blue-mustang/s550-roller-vertical.webp" />
      </head>
      <body className="min-h-screen bg-bg font-sans text-[rgb(var(--text))] antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-[rgb(var(--text))] focus:px-4 focus:py-2 focus:text-[rgb(var(--ink))]"
        >
          Skip to content
        </a>
        <SiteLoader />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBottomBar />
      </body>
    </html>
  )
}
