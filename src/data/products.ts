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
    id: 'avit',
    name: 'AVIT',
    tagline: 'Adaptive Visual Identity Token',
    category: 'Anti-counterfeit & traceability',
    status: 'Pilot-ready',
    description:
      'A secure authenticity and traceability platform that links a physical identity token on a product to a digital verification record. Detects counterfeit copies, tampering, grey-market diversion and duplicate scans. Built for luxury goods, FMCG, pharmaceuticals, electronics, logistics and government enforcement.',
    highlights: [
      'Instant verification at point of sale, warehouse or in the field',
      'Fraud & anomaly alerts — tampering, duplicate scans, location anomalies',
      'Traceability & lifecycle visibility across distribution stages',
      'Analytics: geographic heatmaps, incident breakdowns, exportable reports',
      'Multi-tenant dashboard with role-based views for brands & partners',
      'API integration with ERP / CRM / WMS systems',
    ],
    steps: [
      { title: 'Create', description: 'A unique AVIT token is generated and applied to each product.' },
      { title: 'Scan', description: 'Customers scan the token with any smartphone camera.' },
      { title: 'Verify', description: 'Cloud confirms authenticity instantly and returns product details.' },
      { title: 'Monitor', description: 'Brands track scans, fraud alerts and hotspot heatmaps in real time.' },
    ],
  },
  {
    id: 'troqai-discovery',
    name: 'Troqai',
    tagline: 'Smart Place Discovery',
    category: 'Travel technology',
    status: 'Available worldwide',
    description:
      'The name combines “Terokai” (Malay for explore) with AI. Unlike apps that promote the same popular attractions, Troqai asks where you can go next — combining community-submitted photos, tips and recommendations with AI to surface hidden gems and unexpected places.',
    highlights: [
      'Surprise Place: let Troqai choose a new destination for you',
      'Troqai Premium: AI-generated itinerary planning',
      'Troqai Points: earn 50 points per referral, unlock premium at 1,000',
      'Merchant subscriptions with 5 km / 10 km / 20 km reach tiers',
      'Available on Google Play & Apple App Store worldwide',
      'Multilingual support across countries',
    ],
    url: 'https://troqai.com',
  },
  {
    id: 'troqai-helper',
    name: 'Troqai',
    tagline: 'Personal Helper',
    category: 'AI assistant',
    status: 'Coming soon',
    description:
      'An AI-powered personal helper that plans, reminds and assists — bringing the intelligence of the Draitek core into everyday life.',
    highlights: [
      'Personal planning & reminders',
      'Context-aware suggestions',
      'Connected to the Troqai discovery engine',
    ],
  },
]
