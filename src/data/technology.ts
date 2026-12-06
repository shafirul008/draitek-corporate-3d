import type { Layer } from './types'

/**
 * LAPISAN TEKNOLOGI (Bab 02 — The Layers)
 * ------------------------------------------------------------
 * Setiap lapisan muncul satu demi satu semasa pengunjung scroll.
 * Susunan di sini = susunan dari dalam (teras) ke luar.
 */
export const technologySection = {
  eyebrow: 'Chapter 02 — The Layers',
  title: 'Open the core. See how it works.',
  description:
    'Every Draitek product is built on the same layered foundation. As you scroll, each layer separates to reveal what powers our platforms.',
}

export const layers: Layer[] = [
  {
    id: 'core',
    name: 'Core Infrastructure',
    description: 'Secure cloud foundation, backend APIs and microservices that every Draitek platform runs on.',
  },
  {
    id: 'identity',
    name: 'Identity Layer',
    description: 'AVIT visual identity tokens and multi-factor verification that prove what is genuine.',
  },
  {
    id: 'data',
    name: 'Data Layer',
    description: 'Product traceability, scan analytics, heatmaps and real-time dashboards built on trusted data.',
  },
  {
    id: 'smart',
    name: 'Smart Systems',
    description: 'Applied AI for place recommendations, fraud alerts and personal assistance.',
  },
  {
    id: 'platforms',
    name: 'Connected Platforms',
    description: 'AVIT, Troqai and future platforms for brands, travellers and everyday users — all connected by one core.',
  },
]
