import Link from 'next/link'
import { Banknote, ChevronRight, Clock, Dumbbell, Leaf, ShieldCheck, ShoppingBag } from 'lucide-react'
import StoreRedirect from "@/components/StoreRedirect";
import { PhoneMock } from '@/components/phone-mock'
import { SiteFooter, SiteHeader } from '@/components/site-chrome'

// TODO: replace with the real App Store and Google Play URLs once the app is live.
const STORE_LINKS = {
  ios: 'https://apps.apple.com/us/app/la-fabrica-usa/id6801368146',
  android: 'https://play.google.com/store/apps/details?id=com.lafabricausa.app',
}

const services = [
  {
    icon: Dumbbell,
    title: 'Coaching',
    text: 'Browse the gym’s coaches and their specialties, then book a session with the one you want.',
  },
  {
    icon: Leaf,
    title: 'Recovery',
    text: 'Book a massage appointment. Choose the date and the time that suit you.',
  },
  {
    icon: ShoppingBag,
    title: 'Store',
    text: 'Order supplements and accessories. Pay by cash on delivery or at the gym.',
  },
]

const steps = [
  {
    title: 'Choose a coach or a massage',
    text: 'Open Coaching or Recovery and pick who or what you want to book.',
  },
  {
    title: 'Pick a date and time',
    text: 'You choose the slot yourself. Nothing is selected for you, and you confirm only when you are ready.',
  },
  {
    title: 'Get your confirmation',
    text: 'The app sends a push notification to confirm your booking and remind you before it starts.',
  },
]

export default function Page() {
  return (
    <>
      <StoreRedirect />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <section className="container hero" aria-labelledby="hero-title">
          <div>
            <h1 id="hero-title">
              Train with
              <br />
              purpose.
            </h1>
            <span className="bar" aria-hidden="true" />
            <p className="lead">
              The official app of La Fabrica USA. Book coaching and massage at the gym in Agadir, and order
              supplements and accessories, all from your phone.
            </p>
            <div className="stores">
              <a href={STORE_LINKS.ios}>
                <img src="/assets/img/app_store.png" alt="Download on the App Store" width={654} height={218} />
              </a>
              <a href={STORE_LINKS.android}>
                <img src="/assets/img/google_play.png" alt="Get it on Google Play" width={654} height={218} />
              </a>
            </div>
            <p className="place">Agadir, Morocco</p>
          </div>

          <figure className="hero-panel on-navy">
            <PhoneMock />
            <figcaption className="sr-only">
              The La Fabrica USA app home screen, showing sessions left, a book a session button, and shortcuts
              to coaching, recovery and the store.
            </figcaption>
          </figure>
        </section>

        <section id="app" className="section container" aria-labelledby="app-title">
          <div className="section-head">
            <h2 id="app-title">Inside the app</h2>
            <span className="bar" aria-hidden="true" />
          </div>
          <div className="cards">
            {services.map(({ icon: Icon, title, text }) => (
              <article className="card" key={title}>
                <Icon size={32} strokeWidth={1.75} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="section container" aria-labelledby="how-title">
          <div className="how">
            <div>
              <div className="section-head">
                <h2 id="how-title">How booking works</h2>
                <span className="bar" aria-hidden="true" />
              </div>
              <ol className="steps">
                {steps.map((step, i) => (
                  <li className="step" key={step.title}>
                    <span className="step-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <ul className="rows" aria-labelledby="good-title">
              <li>
                <h3 id="good-title">Good to know</h3>
              </li>
              <li className="row">
                <Clock size={22} strokeWidth={1.75} aria-hidden="true" />
                <span className="row-text">Cancel a booking in the app up to 2 hours before it starts.</span>
              </li>
              <li className="row">
                <Banknote size={22} strokeWidth={1.75} aria-hidden="true" />
                <span className="row-text">Pay at the gym or on delivery. The app never collects card details.</span>
              </li>
              <li>
                <Link href="/privacy-policy" className="row">
                  <ShieldCheck size={22} strokeWidth={1.75} aria-hidden="true" />
                  <span className="row-text">See what data we keep and how to delete it</span>
                  <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
