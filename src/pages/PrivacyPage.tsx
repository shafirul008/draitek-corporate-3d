import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/layout/Logo'

export default function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="min-h-screen bg-navy-950 text-slate-300">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-navy-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link to="/"><Logo /></Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/terms" className="text-slate-300 hover:text-white transition">Terms</Link>
            <Link to="/privacy" className="text-white font-medium">Privacy</Link>
            <Link to="/" className="btn-ghost !px-5 !py-2">Home</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-6 pt-32 pb-20 lg:px-10">
        <div className="mb-4">
          <span className="eyebrow">Troqai</span>
        </div>
        <h1 className="mb-2 text-4xl font-display font-bold text-white md:text-5xl">Privacy Policy</h1>
        <p className="mb-12 text-sm text-slate-500">Effective Date: 20 June 2026</p>

        <div className="prose-legal space-y-8 text-slate-300 leading-relaxed">
          <p>This Privacy Policy explains how Draitek collects, uses, stores, and protects your personal information when you use the Troqai App or Troqai Merchant platform. By using either platform, you consent to the practices described in this policy.</p>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">1. Data Controller</h2>
            <p>Draitek International Sdn Bhd is the data controller responsible for your personal information collected through the Troqai App and Troqai Merchant platform. Contact: <a href="mailto:support@troqai.com" className="text-electric-400 hover:text-electric-300">support@troqai.com</a></p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">2. Information We Collect</h2>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">2.1 Information You Provide (Users)</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li><strong>Account data:</strong> Name, username, email address, password (hashed), profile photo, and country of residence.</li>
              <li><strong>User content:</strong> Photos, reviews, comments, and place updates you submit.</li>
              <li><strong>Support communications:</strong> Any messages you send to our support team.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">2.2 Information You Provide (Merchants)</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li><strong>Business data:</strong> Business name, address, GPS coordinates, category, operating hours, contact details.</li>
              <li><strong>Merchant content:</strong> Photos, promotional videos, banners, and menu images uploaded to your listing.</li>
              <li><strong>Billing information:</strong> Processed via Stripe. Draitek does not store full card details.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">2.3 Information Collected Automatically</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li><strong>Location data:</strong> Precise GPS coordinates — collected only when you actively perform a check-in (users) or when setting your outlet location (merchants). We do not track your location in the background.</li>
              <li><strong>Usage data:</strong> Features used, itineraries generated, check-ins performed, and session duration.</li>
              <li><strong>Device data:</strong> Device model, operating system version, app version, and unique device identifiers.</li>
              <li><strong>Log data:</strong> IP address, timestamps, and crash reports for debugging purposes.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">2.4 Information from Third Parties</h3>
            <ul className="list-disc space-y-1 pl-6">
              <li><strong>Apple / Google Sign-In:</strong> Name and email as permitted by those services.</li>
              <li><strong>Payment data:</strong> User subscriptions processed by Apple App Store or Google Play. Merchant subscriptions processed by Stripe. Draitek does not receive or store your payment card details.</li>
              <li><strong>Google Places API:</strong> Used to populate place data, subject to Google&apos;s Privacy Policy.</li>
              <li><strong>Agoda affiliate:</strong> Hotel listing links generate anonymised click data for commission tracking. No personal user data is shared with Agoda.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">3. How We Use Your Information</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-white/10 rounded-lg overflow-hidden">
                <thead className="bg-navy-800 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Purpose</th>
                    <th className="px-4 py-3 text-left font-medium">Legal Basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr><td className="px-4 py-2">Operate and deliver the App features</td><td className="px-4 py-2">Contract performance</td></tr>
                  <tr><td className="px-4 py-2">Verify GPS check-ins</td><td className="px-4 py-2">Contract performance</td></tr>
                  <tr><td className="px-4 py-2">Calculate and award reward points</td><td className="px-4 py-2">Contract performance</td></tr>
                  <tr><td className="px-4 py-2">Process Premium subscription (users)</td><td className="px-4 py-2">Contract performance</td></tr>
                  <tr><td className="px-4 py-2">Process Merchant subscription (Stripe)</td><td className="px-4 py-2">Contract performance</td></tr>
                  <tr><td className="px-4 py-2">Display merchant radar pop-ups to nearby users</td><td className="px-4 py-2">Contract performance</td></tr>
                  <tr><td className="px-4 py-2">Moderate user-uploaded content (Sightengine AI)</td><td className="px-4 py-2">Legitimate interest</td></tr>
                  <tr><td className="px-4 py-2">Personalise itinerary recommendations</td><td className="px-4 py-2">Legitimate interest / Consent</td></tr>
                  <tr><td className="px-4 py-2">Send service notifications and updates</td><td className="px-4 py-2">Legitimate interest</td></tr>
                  <tr><td className="px-4 py-2">Prevent fraud and enforce Terms</td><td className="px-4 py-2">Legitimate interest</td></tr>
                  <tr><td className="px-4 py-2">Comply with legal obligations</td><td className="px-4 py-2">Legal obligation</td></tr>
                  <tr><td className="px-4 py-2">Analyse app performance and fix bugs</td><td className="px-4 py-2">Legitimate interest</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">4. Location Data</h2>
            <p>Troqai requests location permission only when you tap the check-in button (users) or when setting your outlet location (merchants). Location is not tracked in the background. Merchant radar radius is calculated from your registered outlet GPS coordinates — user precise location is never shared with merchants.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">5. Content Moderation &amp; Privacy</h2>
            <p>Troqai uses automated AI content moderation (Sightengine) to ensure community photos are appropriate and respect human rights. Photos containing faces or identifiable people are automatically rejected — this is by design to protect personal privacy. Images are processed in real-time and not stored by Sightengine beyond the moderation check.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">6. How We Share Your Information</h2>
            <p className="mb-2 font-semibold text-white">We do not sell your personal data to any third party.</p>
            <ul className="list-disc space-y-1 pl-6">
              <li><strong>Other users:</strong> Your username, profile photo, uploaded photos, reviews, and tier level are visible to other App users as part of the community features.</li>
              <li><strong>Merchants:</strong> Merchants only see anonymised analytics (views, radar reach counts). Individual user identities are never disclosed to merchants.</li>
              <li><strong>Service providers:</strong> Supabase (database), Google (Places API), Stripe (merchant payments), Sightengine (content moderation) — all contractually obligated to protect your data.</li>
              <li><strong>Legal requirements:</strong> We may disclose your data if required by law, court order, or to protect the rights and safety of Draitek or its users.</li>
              <li><strong>Business transfer:</strong> In a merger or acquisition, your data may transfer to the successor entity under the same privacy protections.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">7. Data Retention</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Account data is retained for as long as your account is active.</li>
              <li>Uploaded photos and reviews are retained until you delete them or close your account.</li>
              <li>Merchant listing data is retained while the merchant account is active. Upon closure, content is removed within 14 days.</li>
              <li>Reward point transaction logs are retained for 24 months for audit purposes.</li>
              <li>Log data and crash reports are retained for a maximum of 90 days.</li>
              <li>Upon account deletion, personal data is deleted or anonymised within 30 days, except where retention is required by law.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">8. Your Rights</h2>
            <p className="mb-3">Depending on your jurisdiction, you may have the following rights regarding your personal data:</p>
            <ul className="list-disc space-y-1 pl-6">
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
              <li><strong>Deletion:</strong> Request deletion of your account and associated personal data.</li>
              <li><strong>Portability:</strong> Request your data in a machine-readable format.</li>
              <li><strong>Objection:</strong> Object to processing based on legitimate interest.</li>
              <li><strong>Withdraw consent:</strong> Where processing is based on consent, withdraw at any time.</li>
            </ul>
            <p className="mt-3">Contact <a href="mailto:support@troqai.com" className="text-electric-400 hover:text-electric-300">support@troqai.com</a> to exercise any of these rights. We will respond within 30 days.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">9. Children&apos;s Privacy</h2>
            <p>The App is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, contact <a href="mailto:support@troqai.com" className="text-electric-400 hover:text-electric-300">support@troqai.com</a> for immediate deletion.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">10. Data Security</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>All data transmission between the App and our servers is encrypted using TLS/HTTPS.</li>
              <li>Passwords are hashed using industry-standard algorithms and never stored in plain text.</li>
              <li>Access to user data is restricted to authorised Draitek personnel on a need-to-know basis.</li>
              <li>We conduct regular security reviews of our infrastructure.</li>
              <li>Despite these measures, no system is completely secure. We cannot guarantee absolute security of your data.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">11. International Data Transfers</h2>
            <p>Your data may be processed and stored on servers located outside your country of residence. We ensure that such transfers are protected by appropriate safeguards in compliance with applicable data protection laws.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">12. Third-Party Links &amp; Services</h2>
            <p>The App integrates with third-party services including Google Maps, Apple / Google Sign-In, Stripe, Sightengine, and Agoda. This Privacy Policy does not apply to those services. We encourage you to review their respective privacy policies.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">13. Cookies &amp; Tracking</h2>
            <p>The Troqai mobile app does not use browser cookies. We use anonymous analytics identifiers to understand App usage patterns. These identifiers are not linked to your name or email address.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">14. Changes to This Privacy Policy</h2>
            <p>We will notify you of significant changes via in-app notification or email at least 14 days before the change takes effect. The &quot;Effective Date&quot; at the top of this page reflects the most recent update.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">15. Governing Law</h2>
            <p>This Privacy Policy is governed by the laws of Malaysia (Personal Data Protection Act 2010 — PDPA). As Troqai serves users globally, we also endeavour to comply with applicable data protection laws in other jurisdictions, including Singapore (PDPA), Thailand (PDPA 2019), Indonesia (UU PDP), Philippines (Data Privacy Act 2012), and the European Union (GDPR) where applicable.</p>
          </section>

          <section className="mt-12 rounded-xl border border-white/10 bg-navy-900/40 p-6">
            <h2 className="mb-3 text-xl font-display font-semibold text-white">Privacy Contact</h2>
            <div className="space-y-1 text-sm">
              <p>Email: <a href="mailto:support@troqai.com" className="text-electric-400 hover:text-electric-300">support@troqai.com</a></p>
              <p>Draitek International Sdn Bhd, Malaysia</p>
              <p>Response time: within 30 days</p>
            </div>
          </section>
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Draitek International Sdn. Bhd. All Rights Reserved.</p>
          <p className="mt-1">Troqai &middot; Last updated: 20 June 2026</p>
          <div className="mt-4 flex justify-center gap-6">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/terms" className="hover:text-white transition">Terms</Link>
            <Link to="/privacy" className="text-white">Privacy</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
