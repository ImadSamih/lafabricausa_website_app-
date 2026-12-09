import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, AtSign, MapPin } from 'lucide-react'

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="La Fabrica USA home">
      <span className="logo-img" aria-hidden="true" />
      <span>
        LA FABRICA<small>USA</small>
      </span>
    </Link>
  )
}

export function SiteHeader({ back = false }: { back?: boolean }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        {!back && (
          <nav className="nav" aria-label="Page sections">
            <a href="/#app">The app</a>
            <a href="/#how">How it works</a>
          </nav>
        )}
        <div className="header-end">
          {back ? (
            <Link href="/" className="link-ghost">
              <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
              <span>Back home</span>
            </Link>
          ) : (
            <a
              className="btn btn-outline btn-sm"
              href="https://www.lafabricausa.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Official website
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <Logo />
        <ul className="footer-meta">
          <li>
            <span>
              <MapPin size={18} strokeWidth={1.75} aria-hidden="true" /> Agadir, Morocco
            </span>
          </li>
          <li>
            <a href="https://instagram.com/lafabricausa" target="_blank" rel="noopener noreferrer">
              <AtSign size={18} strokeWidth={1.75} aria-hidden="true" /> lafabricausa
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 La Fabrica USA. All rights reserved.</span>
        <nav aria-label="Legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-service">Terms of Service</Link>
        </nav>
      </div>
    </footer>
  )
}
