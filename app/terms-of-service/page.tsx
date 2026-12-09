import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = { title: 'Terms of Service | La Fabrica USA' }

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="August 2026">
      <p>
        Welcome to La Fabrica USA. By creating an account or using our mobile app, you agree to the following terms.
      </p>

      <h2>1. The Service</h2>
      <p>
        La Fabrica USA&apos;s app lets you book coaching sessions and massage appointments with our gym, and purchase
        supplements and accessories from our in-app store.
      </p>

      <h2>2. Your Account</h2>
      <p>
        You must provide accurate information (name and phone number) when creating your account. You are responsible
        for keeping your account secure and for all activity under your account.
      </p>

      <h2>3. Bookings</h2>
      <ul>
        <li>Bookings are confirmed on a first-come, first-served basis and are subject to coach/service availability.</li>
        <li>You may cancel a booking through the app up until 2 hours before the scheduled time.</li>
        <li>We reserve the right to cancel or reschedule a booking, and will notify you if this happens.</li>
        <li>Repeated no-shows or last-minute cancellations may result in booking restrictions on your account.</li>
      </ul>

      <h2>4. Store Orders</h2>
      <ul>
        <li>
          Prices shown in the app are in Moroccan Dirham (Dh) and include any applicable service charge shown at
          checkout.
        </li>
        <li>Orders can be paid for by cash on delivery or in person at the gym.</li>
        <li>Product availability is subject to stock on hand; we&apos;ll notify you if an item becomes unavailable.</li>
        <li>
          Once placed, an order can be cancelled by contacting the gym before it&apos;s been prepared for
          delivery/pickup.
        </li>
      </ul>

      <h2>5. Acceptable Use</h2>
      <p>
        You agree not to misuse the app — including attempting to access another user&apos;s account or data,
        interfering with the app&apos;s normal operation, or reserving slots you do not intend to attend.
      </p>

      <h2>6. Health &amp; Physical Activity</h2>
      <p>
        Coaching and massage services involve physical activity. You are responsible for informing your coach of any
        relevant health conditions or physical limitations before a session. La Fabrica USA is not liable for injuries
        resulting from participation in sessions where relevant health information was not disclosed.
      </p>

      <h2>7. Changes to the Service</h2>
      <p>We may update, modify, or discontinue features of the app at any time.</p>

      <h2>8. Termination</h2>
      <p>
        We may suspend or terminate your account if you violate these terms. You may stop using the app and request
        account deletion at any time.
      </p>

      <h2>9. Limitation of Liability</h2>
      <p>
        The app is provided &quot;as is.&quot; To the extent permitted by law, La Fabrica USA is not liable for
        indirect or incidental damages arising from your use of the app.
      </p>

      <h2>10. Governing Law</h2>
      <p>These terms are governed by the laws of Morocco.</p>

      <h2>11. Changes to These Terms</h2>
      <p>
        We may update these Terms of Service from time to time. Continued use of the app after changes means you
        accept the updated terms.
      </p>

      <h2>Contact Us</h2>
      <p>
        Questions about these terms? Email <a href="mailto:privacy@lafabricausa.fit">privacy@lafabricausa.fit</a>
      </p>

      <p className="legal-note">
        This is a general template and has not been reviewed by a lawyer. Consider having it reviewed for your specific
        situation, especially the health/liability and governing law sections.
      </p>
    </LegalPage>
  )
}
