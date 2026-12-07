/**
 * Jenis data (types) untuk semua kandungan website.
 * Anda tidak perlu ubah fail ini untuk mengemas kini teks — ubah fail lain dalam src/data/.
 */

export interface NavLink {
  label: string
  href: string
}

export interface Chapter {
  /** id mesti sama dengan id seksyen (contoh: "core" → <section id="core">) */
  id: 'core' | 'layers' | 'ecosystem' | 'vision'
  number: string
  title: string
  /** Peratus scroll di mana bab ini bermula dan tamat (0–1). */
  start: number
  end: number
}

export interface Layer {
  id: string
  name: string
  description: string
}

export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  category: string
  status: string
  highlights: string[]
  /** Imej produk (pilihan) — laluan relatif dari public/ */
  image?: string
  /** Langkah aliran (pilihan) — contoh: aliran 4 langkah AVIT */
  steps?: { title: string; description: string }[]
  url?: string
  playStoreUrl?: string
  appStoreUrl?: string
}

export interface Stat {
  value: string
  label: string
}
