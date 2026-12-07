import type { Product } from './types'

/**
 * PRODUK / PLATFORM (Bab 03 — The Ecosystem)
 * ------------------------------------------------------------
 * Tambah produk baru dengan menyalin satu blok { ... } dan mengubah isinya.
 * Produk akan muncul secara automatik dalam seksyen Ecosystem dan dalam
 * paparan 3D (sebagai modul yang mengorbit teras).
 */
export const ecosystemSection = {
  eyebrow: 'Chapter 03 — The Ecosystem',
  title: 'One core. Many platforms.',
  description:
    'The layers become an ecosystem of products — each solving a real problem, all sharing the same trusted foundation.',
}

export const products: Product[] = [
  {
    id: 'draitek-core',
    name: 'Draitek',
    tagline: 'Technology Core',
    category: 'Digital infrastructure',
    status: 'Active',
    description:
      'The central technology foundation powering every Draitek product. A unified platform layer that provides shared identity, security, analytics and integration services across the entire ecosystem — from anti-counterfeit authentication to hyper-local services.',
    highlights: [
      'Unified identity & authentication layer',
      'Shared analytics & real-time dashboards',
      'API gateway connecting all Draitek platforms',
      'Cloud-native infrastructure built for scale',
      'Modular architecture — add new products without rebuilding',
    ],
  },
  {
    id: 'avit',
    name: 'AVIT',
    tagline: 'Adaptive Visual Identity Token',
    category: 'Anti-counterfeit & traceability',
    status: 'Pilot-ready',
    description:
      'Secure Digital Anti-Counterfeit Technology powered by Ternary Binding Code — a new era of anti-counterfeit authentication. AVIT is a Secure Visual Cryptographic Marker that links a physical identity token on a product to a digital verification record. Chipless & Battery-Free. Powered by EGGCODE with a 32×32 grid offering over 79 septillion unique code combinations.',
    highlights: [
      'Ternary Binding Code: advanced cryptographic marker technology',
      'Powered by EGGCODE — 32×32 grid with 79+ septillion unique combinations',
      'Secure Visual Cryptographic Marker — chipless & battery-free',
      'Mobile Verification: easy scan with any smartphone',
      'Scan & Geo-Validation: cloud data & analytics',
      'Real-Time Geo-Validation: detect suspicious activity',
      'Authenticate & Trace: track lifecycle movements',
      'Built for luxury goods, FMCG, pharmaceuticals, electronics & logistics',
    ],
    image: './images/avit-brochure.png',
    steps: [
      { title: 'Mobile Verification', description: 'Easy scan with any smartphone at point of sale or in the field.' },
      { title: 'Scan & Geo-Validation', description: 'Cloud data & analytics validate location and authenticity.' },
      { title: 'Real-Time Geo-Validation', description: 'Detect suspicious activity and anomalies instantly.' },
      { title: 'Authenticate & Trace', description: 'Track lifecycle movements across the entire supply chain.' },
    ],
  },
  {
    id: 'troqai-discovery',
    name: 'Troqai',
    tagline: 'Smart Place Discovery',
    category: 'Travel technology',
    status: 'Available worldwide',
    description:
      'Discover places you didn\'t know existed. The name combines “Terokai” (Malay for explore) with AI. Troqai helps you discover hidden gems, plan smarter itineraries and enjoy exclusive deals — all in one app. Available on Google Play and the App Store worldwide.',
    highlights: [
      'Hidden Gems: discover unique places near you',
      'Smart Itinerary: AI-powered plans made for you (Craft Your Perfect Day)',
      'Surprise Place: let Troqai choose a new destination',
      'Exclusive Deals: special offers from local merchants',
      'Troqai Premium: personalised plans with itinerary usage tracking',
      'Troqai Picks: top community picks near you',
      'Troqai Points: earn 50 points per referral, unlock premium at 1,000',
      'Merchant subscriptions with 5 km / 10 km / 20 km reach tiers',
    ],
    image: './images/troqai-promo.png',
    url: 'https://troqai.com',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.draitek.troqai&hl=en',
    appStoreUrl: 'https://apps.apple.com/my/app/troqai-smart-place-discovery/id6790469925?l=ms',
  },
  {
    id: 'troqai-helper',
    name: 'Troqai',
    tagline: 'Hyper Local Assistants',
    category: 'GIG Economy Platform',
    status: 'Coming soon',
    description:
      'A hyper-local service marketplace that connects customers with verified local service providers for everyday tasks. Post a need, receive offers from nearby providers, choose the best match and get the job done — from personal shopping and errands to deliveries and community events.',
    highlights: [
      'Post your need: describe the task, location, timing and budget',
      'Offers & Match: verified providers send offers, you pick the best fit',
      'Individual accountability: every booking has its own record and proof of work',
      'Bulk Tasking: organise group events and community service with multiple providers',
      'Provider verification and rating system for trust and safety',
      'Connected to the Troqai ecosystem',
    ],
    image: './images/troqai-helper-mascot.jpg',
  },
  {
    id: 'custom-dev',
    name: 'Draitek',
    tagline: 'Custom Development',
    category: 'Technology services',
    status: 'Available',
    description:
      'We build websites, mobile apps, backend systems and digital platforms tailored to your business needs. From concept to launch, our team delivers production-ready solutions with clean architecture, modern tech stacks and ongoing support.',
    highlights: [
      'Website development — corporate, e-commerce, landing pages',
      'Mobile app development — Android & iOS (native & cross-platform)',
      'Backend & API engineering — scalable, secure, cloud-ready',
      'IT consultancy & managed services',
      'Software publishing & digital content distribution',
      'Blockchain & emerging technology solutions',
    ],
    url: 'mailto:partners@draitek.com',
  },
]
