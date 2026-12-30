import type { Metadata } from 'next'
import BookingForm from '../../components/BookingForm'
import { mergeSocialMetadata, SITE_URL } from '../../lib/seo'
import { withBrand } from '../../lib/brandedTitle'

const title = withBrand('Start a project')
const description = 'Tell me about the car: what it is, where you want to shoot it, and when you are free. Jacksonville, FL.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/contact` },
  ...mergeSocialMetadata({ title: title.absolute, description, url: `${SITE_URL}/contact` }),
}

export default function ContactPage() {
  return (
    <main className="iso">
      <BookingForm />
      <section className="mail" aria-labelledby="mail">
        <h2 id="mail" className="d l">
          Rather just <span className="s red nowrap">email?</span>
        </h2>
        <a href="mailto:Brickel.Ryan@icloud.com" className="d">
          Brickel.Ryan@icloud.com
        </a>
        <p>Based in Jacksonville, shooting across the First Coast.</p>
      </section>
    </main>
  )
}
