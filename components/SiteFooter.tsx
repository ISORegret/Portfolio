import BackToTop from './BackToTop'
import { Logo } from './Wordmark'

export default function SiteFooter() {
  return (
    <>
      <footer className="site-footer iso-ui">
        <div>
          <Logo size={50} />
          <p>Focus optional. Jacksonville, Florida.</p>
        </div>
        <div className="site-footer-links">
          <a href="https://www.instagram.com/iso.regret" target="_blank" rel="noreferrer">
            @iso.regret on Instagram
          </a>
          <a href="mailto:Brickel.Ryan@icloud.com">Brickel.Ryan@icloud.com</a>
        </div>
      </footer>
      <BackToTop />
    </>
  )
}
