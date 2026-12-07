import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/layout/Logo'

export default function TermsPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="min-h-screen bg-navy-950 text-slate-300">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-navy-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link to="/"><Logo /></Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/terms" className="text-white font-medium">Terms</Link>
            <Link to="/privacy" className="text-slate-300 hover:text-white transition">Privacy</Link>
            <Link to="/" className="btn-ghost !px-5 !py-2">Home</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-6 pt-32 pb-20 lg:px-10">
        <div className="mb-4">
          <span className="eyebrow">Troqai</span>
        </div>
        <h1 className="mb-2 text-4xl font-display font-bold text-white md:text-5xl">Terms of Service</h1>
        <p className="mb-12 text-sm text-slate-500">Effective Date: 20 June 2026</p>

        <div className="prose-legal space-y-8 text-slate-300 leading-relaxed">
          <p>These Terms of Service (&quot;Terms&quot;) govern your use of the Troqai mobile application and Troqai Merchant platform, both operated by Draitek. By downloading or using the App, you agree to be bound by these Terms.</p>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">1. About Troqai</h2>
            <p>Troqai is a travel discovery application developed by Draitek. The App is available worldwide, welcoming travellers from anywhere in the world to explore local places, upload authentic travel photos, and access personalised itineraries.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">2. Eligibility</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>You must be at least 13 years of age to create an account.</li>
              <li>Users under 18 must have parental or guardian consent.</li>
              <li>One account per person. Duplicate accounts are prohibited.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">3. User Accounts</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
              <li>You are responsible for all activity that occurs under your account.</li>
              <li>You must notify us immediately at support@troqai.com if you suspect unauthorised access.</li>
              <li>We reserve the right to suspend or terminate accounts that violate these Terms.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">4. User-Generated Content</h2>
            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">4.1 Ownership &amp; Licence</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>You retain full ownership of photos and content you upload.</li>
              <li>By uploading, you grant Draitek a non-exclusive, royalty-free, worldwide licence to display and distribute your content within the App and related marketing materials.</li>
              <li>For content rewarded with points, this licence continues after account closure — uploaded photos and contributions already rewarded remain part of the Troqai community platform and are not removed upon account deletion.</li>
              <li>You may delete individual content items at any time prior to account closure.</li>
            </ul>
            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">4.2 Content Rules</h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>All photos must be original images taken by you personally.</li>
              <li>AI-generated, manipulated, or stock images are strictly prohibited and will be rejected without notice.</li>
              <li>Photos containing people or faces are not permitted in community uploads to protect personal privacy.</li>
              <li>Content must not be offensive, misleading, defamatory, sexually explicit, or violate any third-party rights.</li>
              <li>We reserve the right to remove violating content without prior notice.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">5. Premium Subscription (User)</h2>
            <p className="mb-2">Troqai Premium is a user subscription that unlocks itinerary generation, itinerary check-ins, and enhanced reward multipliers. This is separate from Merchant plans.</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>Troqai Premium is available at USD 1.99 per month, billed through Apple App Store or Google Play.</li>
              <li>Payment is charged to your App Store or Google Play account upon confirmation of purchase.</li>
              <li>Subscriptions automatically renew unless cancelled at least 24 hours before the end of the current billing period.</li>
              <li>Manage or cancel your subscription via your App Store or Google Play account settings at any time.</li>
              <li>No refunds for the unused portion of a subscription period, except where required by applicable law.</li>
              <li>Draitek reserves the right to change subscription pricing with at least 30 days&apos; prior notice.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">6. Reward Points System (User)</h2>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-white/10 rounded-lg overflow-hidden">
                <thead className="bg-navy-800 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Action</th>
                    <th className="px-4 py-3 text-center font-medium">Standard User</th>
                    <th className="px-4 py-3 text-center font-medium">Premium User</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr><td className="px-4 py-2">Basic photo (&lt;2 MP) approved</td><td className="px-4 py-2 text-center">+2 pts</td><td className="px-4 py-2 text-center">+3 pts</td></tr>
                  <tr><td className="px-4 py-2">Standard photo (2–8 MP) approved</td><td className="px-4 py-2 text-center">+3 pts</td><td className="px-4 py-2 text-center">+5 pts</td></tr>
                  <tr><td className="px-4 py-2">Premium photo (&gt;8 MP) approved</td><td className="px-4 py-2 text-center">+5 pts</td><td className="px-4 py-2 text-center">+8 pts</td></tr>
                  <tr><td className="px-4 py-2">GPS Verified Check-in</td><td className="px-4 py-2 text-center">+3 pts</td><td className="px-4 py-2 text-center">+5 pts</td></tr>
                  <tr><td className="px-4 py-2">Itinerary stop check-in</td><td className="px-4 py-2 text-center">—</td><td className="px-4 py-2 text-center">+5 pts</td></tr>
                  <tr><td className="px-4 py-2">Complete full itinerary</td><td className="px-4 py-2 text-center">—</td><td className="px-4 py-2 text-center">+20 pts</td></tr>
                  <tr><td className="px-4 py-2">Complete itinerary in order (bonus)</td><td className="px-4 py-2 text-center">—</td><td className="px-4 py-2 text-center">+5 pts</td></tr>
                  <tr><td className="px-4 py-2">Comment / review a place</td><td className="px-4 py-2 text-center">+3 pts</td><td className="px-4 py-2 text-center">+3 pts</td></tr>
                  <tr><td className="px-4 py-2">Update place info (approved)</td><td className="px-4 py-2 text-center">+5 pts</td><td className="px-4 py-2 text-center">+5 pts</td></tr>
                  <tr><td className="px-4 py-2">Refer a friend (friend stays active)</td><td className="px-4 py-2 text-center">+50 pts</td><td className="px-4 py-2 text-center">+50 pts</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">6.1 Tier Multipliers (User XP)</h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-white/10 rounded-lg overflow-hidden">
                <thead className="bg-navy-800 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Tier</th>
                    <th className="px-4 py-3 text-center font-medium">Points Range</th>
                    <th className="px-4 py-3 text-center font-medium">Multiplier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr><td className="px-4 py-2">Scout</td><td className="px-4 py-2 text-center">0 – 999</td><td className="px-4 py-2 text-center">&times;1.0</td></tr>
                  <tr><td className="px-4 py-2">Explorer</td><td className="px-4 py-2 text-center">1,000 – 4,999</td><td className="px-4 py-2 text-center">&times;1.1</td></tr>
                  <tr><td className="px-4 py-2">Voyager</td><td className="px-4 py-2 text-center">5,000 – 19,999</td><td className="px-4 py-2 text-center">&times;1.25</td></tr>
                  <tr><td className="px-4 py-2">Legend</td><td className="px-4 py-2 text-center">20,000+</td><td className="px-4 py-2 text-center">&times;1.5</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">6.2 Redemption &amp; Expiry</h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>Reward points have no monetary value and cannot be withdrawn as cash or transferred to another account.</li>
              <li>1,000 points may be redeemed for one month of Troqai Premium access (equivalent to USD 1.99).</li>
              <li>Voucher and coupon redemption options are coming soon.</li>
              <li>Points expire 12 months after the date they were earned.</li>
              <li>Draitek reserves the right to adjust point values, earn rates, or redemption rates with prior notice.</li>
            </ul>
            <p className="mt-3 rounded-lg border border-yellow-500/20 bg-yellow-500/5 px-4 py-3 text-sm text-yellow-200">
              <strong>Anti-Fraud:</strong> Any attempt to artificially inflate points through fraudulent check-ins, duplicate accounts, scripts, or referral abuse will result in immediate account suspension and forfeiture of all accumulated points.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">7. Prohibited Conduct</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Uploading AI-generated, fake, or stock photography.</li>
              <li>Creating false or misleading place information or reviews.</li>
              <li>Using bots, scripts, or automated tools to interact with the App.</li>
              <li>Attempting to reverse-engineer, decompile, or tamper with the App.</li>
              <li>Using the App for any unlawful purpose or in violation of any applicable law.</li>
              <li>Harassing, threatening, or abusing other users.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">8. Intellectual Property</h2>
            <p>All App content, design, trademarks, logos, and software are the property of Draitek or its licensors. You may not reproduce, redistribute, or create derivative works without prior written permission from Draitek.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">9. Disclaimers</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>The App is provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind.</li>
              <li>Place information is user-generated and may not be accurate or current. Troqai does not guarantee the accuracy of any place listing.</li>
              <li>We do not guarantee uninterrupted or error-free operation of the App.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">10. Limitation of Liability</h2>
            <p>To the maximum extent permitted by applicable law, Draitek shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the App, including but not limited to loss of data, loss of revenue, or personal injury.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">11. Termination</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>You may delete your account at any time via App settings or by contacting support@troqai.com.</li>
              <li>We may suspend or terminate your account immediately for breach of these Terms.</li>
              <li>Upon termination, your right to use the App ceases and any unredeemed points are forfeited.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">12. Changes to These Terms</h2>
            <p>We may update these Terms from time to time. We will notify users of material changes via in-app notification or email. Continued use of the App after changes take effect constitutes your acceptance of the revised Terms.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">13. Governing Law</h2>
            <p>These Terms are governed by and construed in accordance with the laws of Malaysia. Any disputes shall be subject to the exclusive jurisdiction of the courts of Malaysia.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-display font-semibold text-white">14. Merchant Terms (Additional)</h2>
            <p className="mb-4">The following additional terms apply to businesses registered as Troqai Merchants. Merchants must also comply with all general Terms above.</p>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.1 Merchant Eligibility</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>Merchants must be a legally registered business or sole proprietor operating in an eligible country.</li>
              <li>The business must be a real, physical place that users can visit (restaurant, hotel, attraction, spa, shop, etc.).</li>
              <li>Troqai reserves the right to approve or reject any merchant application without obligation to provide reasons.</li>
              <li>One merchant account per business outlet. Multiple branches or outlets require separate listings.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.2 Merchant Plans &amp; Radar Radius</h3>
            <p className="mb-3">All Troqai Merchant plans are paid subscriptions. The only difference between plans is the radar radius — the straight-line distance within which your promo pop-up is shown to nearby Troqai users.</p>
            <div className="grid gap-3 sm:grid-cols-3 mb-4">
              <div className="rounded-lg border border-white/10 bg-navy-900/50 p-4">
                <p className="font-display font-semibold text-white">Tier A</p>
                <p className="text-electric-300 text-sm">5 km radar radius</p>
                <p className="text-xs text-slate-400 mt-1">Reach users within 5 km of your outlet</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-navy-900/50 p-4">
                <p className="font-display font-semibold text-white">Tier B</p>
                <p className="text-electric-300 text-sm">10 km radar radius</p>
                <p className="text-xs text-slate-400 mt-1">Reach users within 10 km of your outlet</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-navy-900/50 p-4">
                <p className="font-display font-semibold text-white">Tier C</p>
                <p className="text-electric-300 text-sm">20 km radar radius</p>
                <p className="text-xs text-slate-400 mt-1">Reach users within 20 km of your outlet</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 mb-4">Note: Radar radius is measured as a straight-line distance from your outlet coordinates, not road distance. Actual reach may vary based on user location and device settings.</p>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.3 What All Merchant Plans Include</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>Radar pop-up promotion shown to nearby Troqai users within your plan&apos;s radius.</li>
              <li>60-second promotional video upload.</li>
              <li>Menu or product image upload.</li>
              <li>Contact / booking button (WhatsApp or website link).</li>
              <li>Featured in unlimited Surprise / Mystery picks for users exploring nearby.</li>
              <li>Performance analytics — reach and views dashboard.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.4 Merchant Content Rules</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>Merchant photos may include staff and customers only with their explicit consent.</li>
              <li>Photos must accurately represent your current business. Misleading imagery is prohibited.</li>
              <li>AI-generated images are strictly prohibited.</li>
              <li>Promotional videos must not contain explicit content and must comply with applicable age-rating guidelines.</li>
              <li>All content is subject to Troqai moderation before publication. Videos may take up to 3 business days to review.</li>
              <li>Promo banners must state accurate prices, validity dates, and terms.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.5 Merchant Responsibilities</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>Keep all business information (name, address, operating hours, category) accurate and up to date.</li>
              <li>Respond to user reviews professionally.</li>
              <li>Comply with all applicable local laws, health regulations, and business licensing requirements.</li>
              <li>Not engage in any practice designed to artificially inflate ratings or solicit fake reviews.</li>
              <li>Notify Troqai immediately if your business permanently closes or changes location.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.6 Merchant Fees &amp; Billing</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>All merchant plans are paid subscriptions billed monthly, every 3 months, or annually as selected.</li>
              <li>Subscriptions auto-renew unless cancelled before the renewal date.</li>
              <li>No refunds for partial subscription periods, except where required by applicable law.</li>
              <li>Troqai reserves the right to suspend listings for non-payment after a 7-day grace period.</li>
              <li>Pricing may vary by country. Current prices are displayed in the Troqai Merchant app at sign-up.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.7 Reviews &amp; Ratings</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>Community reviews are independent and cannot be edited or deleted by merchants.</li>
              <li>Merchants may flag reviews that violate Troqai&apos;s content policies for moderation review.</li>
              <li>Troqai does not guarantee any minimum rating or number of reviews.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.8 Affiliate Links</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>Hotel and accommodation listings may include affiliate booking links (e.g. Agoda) that generate commission for Troqai.</li>
              <li>Merchants may not request removal of affiliate links from their listings.</li>
            </ul>

            <h3 className="mb-2 text-lg font-display font-medium text-electric-200">14.9 Merchant Account Termination</h3>
            <ul className="list-disc space-y-1 pl-6 mb-4">
              <li>Merchants may close their account at any time by contacting merchant@draitek.com.</li>
              <li>Troqai may suspend or terminate a merchant account for breach of these terms or fraudulent activity.</li>
              <li>Upon termination, all merchant-uploaded content will be removed within 14 days. The place listing (community data) may remain as part of the public database.</li>
            </ul>
            <p className="rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-200">
              <strong>Zero Tolerance:</strong> Any merchant found to be engaging in fake reviews, misleading promotions, or harassment of community users will have their account permanently suspended without refund.
            </p>
          </section>

          <section className="mt-12 rounded-xl border border-white/10 bg-navy-900/40 p-6">
            <h2 className="mb-3 text-xl font-display font-semibold text-white">Contact Us</h2>
            <div className="space-y-1 text-sm">
              <p>General &amp; Support: <a href="mailto:support@troqai.com" className="text-electric-400 hover:text-electric-300">support@troqai.com</a></p>
              <p>Merchant Enquiries: <a href="mailto:merchant@draitek.com" className="text-electric-400 hover:text-electric-300">merchant@draitek.com</a></p>
              <p>Draitek International Sdn Bhd, Malaysia</p>
            </div>
          </section>
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Draitek International Sdn. Bhd. All Rights Reserved.</p>
          <p className="mt-1">Troqai &middot; Last updated: 20 June 2026</p>
          <div className="mt-4 flex justify-center gap-6">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/terms" className="text-white">Terms</Link>
            <Link to="/privacy" className="hover:text-white transition">Privacy</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
