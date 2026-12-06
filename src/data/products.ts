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
      'Anti-counterfeit product authentication and traceability for brands. Each item carries a unique visual identity token that customers verify in seconds with a smartphone scan. Built for luxury goods, FMCG, pharmaceuticals, electronics, logistics and government.',
    highlights: [
      'Smartphone scan verification — instant authenticity check',
      'Cloud dashboard with fraud alerts & scan heatmaps',
      'Multi-tenant platform for brands and distributors',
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
    status: 'In development',
    description:
      'A smarter way to discover places. Troqai learns what you like, suggests where to go next, rewards travellers for sharing their experiences, and connects them with local merchants through voucher campaigns.',
    highlights: [
      'Explore: 7 curated nearby suggestions',
      '”Surprise Me”: 3 instant random picks',
      'Reward points for sharing photos & reviews',
      'Merchant voucher campaigns & white-label engine',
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
