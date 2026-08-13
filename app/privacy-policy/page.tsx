import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page">
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="logo" aria-label="La Fabrica USA home">
            <span className="logo-img" style={{ width: '47px', height: '47px', display: 'block' }} />
            <span>
              LA FABRICA<small>USA</small>
            </span>
          </Link>
          <Link href="/" className="text-link">
            <ArrowLeft size={15} /> BACK HOME
          </Link>
        </div>
      </header>

      <article className="container legal-main">
        <p className="eyebrow lime">LEGAL / 01</p>

        <h1>
          PRIVACY
          <br />
          <em>POLICY.</em>
        </h1>

        <p className="updated">Last updated — August 2026</p>

        <p>
          This Privacy Policy explains how La Fabrica USA (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;)
          collects, uses, and protects your information when you use our mobile
          app and related services — coaching bookings, massage bookings, and
          the in-app store.
        </p>

        <h2>Information We Collect</h2>

        <ul>
          <li>
            <strong>Account information:</strong> your email address (used to sign in) and full name.
          </li>
          <li>
            <strong>Phone number:</strong> required to confirm bookings — your coach or the gym may use this to contact you.
          </li>
          <li>
            <strong>Delivery address:</strong> collected only if you choose delivery for a store order.
          </li>
          <li>
            <strong>Booking &amp; order history:</strong> the coaching sessions, massage appointments, and store orders you make through the app.
          </li>
          <li>
            <strong>Push notification token:</strong> a device identifier used to send booking confirmations, reminders, and order updates. Not shared with third parties.
          </li>
        </ul>

        <p>
          We do not collect payment card details — orders are paid by cash on delivery or in person at the gym.
        </p>

        <h2>How We Use Your Information</h2>

        <p>
          To create and manage your account, process and confirm your bookings and orders, send you push notifications about them, let your coach contact you about a session, and to operate and improve the app.
        </p>

        <h2>Who Can See Your Information</h2>

        <p>
          Your name, phone number, and booking/order details are visible to La Fabrica USA staff and administrators for the purpose of running the gym and fulfilling your bookings and orders. We do not sell your personal information to third parties.
        </p>

        <h2>Data Storage &amp; Security</h2>

        <p>
          Your data is stored securely using Supabase, with encryption in transit and at rest, and access controls restricting who can view your information.
        </p>

        <h2>Data Retention</h2>

        <p>
          We retain your account and booking/order history for as long as your account is active, so you can view your history in the app. You can request deletion of your account and data at any time.
        </p>

        <h2>Your Rights</h2>

        <ul>
          <li>Update your name, phone number, and address any time in the app&apos;s Profile section</li>
          <li>Request a copy of the data we hold about you</li>
          <li>Request that your account and data be deleted</li>
        </ul>

        <h2>Children&apos;s Privacy</h2>

        <p>
          Our services are not directed at children under 16, and we do not knowingly collect information from children under 16.
        </p>

        <h2>Changes to This Policy</h2>

        <p>
          We may update this Privacy Policy from time to time. We&apos;ll update the date above when changes are made.
        </p>

        <h2>Contact Us</h2>

        <p>
          Questions about this policy, or want to request access to or deletion of your data?
          <br />
          Email: <a href="mailto:privacy@lafabricausa.fit">privacy@lafabricausa.fit</a>
        </p>
      </article>
    </main>
  )
}
