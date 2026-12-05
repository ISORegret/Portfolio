import type { Metadata } from 'next'
import ProjectForm from '../../components/ProjectForm'
import Reveal from '../../components/Reveal'
import { mergeSocialMetadata, SITE_URL } from '../../lib/seo'
import { withBrand } from '../../lib/brandedTitle'

export const metadata: Metadata = {
  title: withBrand('Start a project'),
  description:
    'Tell me about the car — what it is, where you want to shoot it, and when you are free. Jacksonville, FL.',
  alternates: { canonical: `${SITE_URL}/contact` },
  ...mergeSocialMetadata({
    title: withBrand('Start a project').absolute,
    description: 'Tell me about the car — what it is, where you want to shoot it, and when you are free.',
    url: `${SITE_URL}/contact`,
  }),
}

/**
 * Dec 5, 2026 rebuild — booking on its own page, sikkshoots
 * model. Headline is Ryan's own line. The form asks about the
 * dream first: name, email, the car / project, preferred date,
 * what you're looking for, message. Only the $150 starting price
 * is published (Dec 5 pricing change) — everything else is quoted.
 *
 * "Tell me about the car." stays as written (Dec 5, ~6:40am):
 * the form field is "The car / project", which already covers
 * bikes and trucks as a project.
 */
export default function ContactPage() {
  return (
    <main className="shell py-14 md:py-20">
      <Reveal>
        <p className="eyebrow">Start a project</p>
        <h1 className="display mt-3 text-[clamp(2.8rem,6vw,4.75rem)]">Tell me about the car.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[rgb(var(--text-muted))]">
          Tell me your ride, the place, and the date. I&rsquo;ll take it from there.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <Reveal delay={0.05}>
          <ProjectForm />
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <p className="eyebrow">Rather just email?</p>
            <p className="mt-4">
              <a className="text-link" href="mailto:Brickel.Ryan@icloud.com">
                Brickel.Ryan@icloud.com
              </a>
            </p>
            <p className="mt-6 text-[rgb(var(--text-muted))]">Instagram is where new work shows up first:</p>
            <p className="mt-2">
              <a
                className="text-link"
                href="https://www.instagram.com/iso.regret/"
                target="_blank"
                rel="noreferrer"
              >
                @iso.regret
              </a>
            </p>
            <p className="mt-6 text-[rgb(var(--text-muted))]">
              Based in Jacksonville, FL — shooting across the First Coast.
            </p>
          </div>
        </Reveal>
      </div>
    </main>
  )
}
