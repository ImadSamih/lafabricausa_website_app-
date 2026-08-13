'use client'

import Link from 'next/link'
import { ArrowUpRight, AtSign, MapPin, Zap } from 'lucide-react'

function Logo() {
  return (
    <Link href="#top" className="logo" aria-label="La Fabrica USA home">
      <span className="logo-img" style={{ width: '50px', height: '50px', display: 'block' }} />
      <span>
        LA FABRICA<small>USA</small>
      </span>
    </Link>
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <a className="header-cta" href="https://www.lafabricausa.com/" target="_blank" rel="noopener noreferrer">
          OFFICIAL WEBSITE <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  )
}

export default function Page() {
  return (
    <main id="top">
      <Header />

      <section className="hero">
        <div className="hero-image" aria-hidden="true">
          <div className="hero-lines" />
          <div className="hero-figure">
            LIFT
            <br />
            <span>HEAVY</span>
          </div>
          <div className="hero-sun" />
        </div>

        <div className="container hero-content-wrapper">
          <div className="hero-left">
            <p className="eyebrow lime">
              <span className="eyebrow-dot" /> The Official Gym App
            </p>
            <h1>
              TRAIN WITH
              <br />
              <em>PURPOSE.</em>
            </h1>
            <div className="store-links-hero" style={{ marginTop: '40px' }}>
              <a href="#download" className="store-link">
                <img src="/assets/img/google_play.png" alt="Get it on Google Play" />
              </a>
              <a href="#download" className="store-link">
                <img src="/assets/img/app_store.png" alt="Download on the App Store" />
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="phone-wrapper-premium">
              <img src="/assets/img/phone_screen.png" alt="La Fabrica app mockup" className="hero-phone" />
            </div>
          </div>
        </div>

        <div className="hero-meta">
          <span>AGADIR, MOROCCO</span>
          <span>BUILD YOUR STANDARD</span>
          <span>EST. 2026</span>
        </div>
      </section>

      <section className="ticker" aria-label="La Fabrica values">
        <div className="ticker-track">
          <span>TRAIN WITH PURPOSE</span>
          <Zap size={16} fill="currentColor" />
          <span>RECOVER WITH INTENT</span>
          <Zap size={16} fill="currentColor" />
          <span>BUILD YOUR STANDARD</span>
          <Zap size={16} fill="currentColor" />
          <span>TRAIN WITH PURPOSE</span>
          <Zap size={16} fill="currentColor" />
          <span>RECOVER WITH INTENT</span>
          <Zap size={16} fill="currentColor" />
          <span>BUILD YOUR STANDARD</span>
          <Zap size={16} fill="currentColor" />
        </div>
      </section>

      <footer>
        <div className="container footer-top">
          <Logo />
          <p className="footer-location">
            <MapPin size={14} /> Agadir, MA
          </p>
          <a className="footer-instagram" href="https://instagram.com/lafabricausa" target="_blank" rel="noreferrer">
            <AtSign size={14} /> @lafabricausa
          </a>
        </div>
        <div className="container footer-bottom">
          <div>© 2026 La Fabrica USA. All rights reserved.</div>
          <div>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
