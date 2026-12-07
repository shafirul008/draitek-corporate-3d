import type { NavLink, Stat } from './types'

/**
 * MAKLUMAT SYARIKAT
 * ------------------------------------------------------------
 * Ubah teks di sini untuk mengemas kini nama, slogan, alamat dan
 * maklumat hubungan di seluruh website. Simpan fail, dan website
 * akan dikemas kini secara automatik semasa `npm run dev`.
 */
export const company = {
  shortName: 'Draitek',
  legalName: 'Draitek International Sdn Bhd',
  registrationNo: '202501057626 (1659032-T)',
  tagline: 'Draitek — A Malaysian Technology Startup, Built for the World.',
  founder: 'Ts. Shafirul Azmi Suhaimi',
  founderTitle: 'MBOT Registered Professional Technologist — Art, Design & Multimedia Technology',
  intro:
    'We design the digital infrastructure behind trusted products, smarter journeys and connected businesses — from identity and data layers to the platforms people use every day.',
  country: 'Malaysia',

  contact: {
    email: 'partners@draitek.com',
    phone: '',
    address: '65-2, Tingkat 2, Jalan Melati Utama 4, Taman Melati Utama, Setapak, 53100 Kuala Lumpur, Malaysia',
    hours: 'Monday – Friday, 9:00 AM – 6:00 PM (MYT)',
  },

  credentials: [
    'Founder: MBOT Registered Professional Technologist (Ts.)',
    'Madani Digital Trade',
    'PMKS / MSME status',
  ],

  // Pautan media sosial — biarkan kosong ('') untuk sembunyikan
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
    x: '',
  },
}

/** Menu navigasi di bahagian atas. href mesti sama dengan id seksyen. */
export const navLinks: NavLink[] = [
  { label: 'Core', href: '#core' },
  { label: 'Technology', href: '#layers' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Vision', href: '#vision' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Draitek International · 2027',
  title: 'The core of a connected technology ecosystem.',
  subtitle: company.tagline,
  primaryCta: { label: 'Explore the ecosystem', href: '#ecosystem' },
  secondaryCta: { label: 'Partner with us', href: '#contact' },
  scrollHint: 'Scroll to open the core',
}

export const about = {
  eyebrow: 'About Draitek',
  title: 'Malaysian-built. Engineered for global scale.',
  paragraphs: [
    'Draitek International Sdn Bhd is a Malaysian technology startup founded by Ts. Shafirul Azmi Suhaimi. We build intelligent software platforms for product authentication, travel discovery and everyday digital assistance.',
    'Our team combines software engineering, cloud infrastructure and applied AI to turn complex problems into simple, trustworthy experiences for businesses and the people they serve.',
    'From our base in Malaysia, we design technology for global scale — trusted by the Malaysian Board of Technologists (MBOT) and certified under Madani Digital Trade.',
  ],
  mission:
    'To build trusted digital infrastructure that helps businesses protect their products, reach their customers and grow across borders.',
  vision: 'One connected ecosystem — from Malaysia, for the world.',
  stats: [
    { value: '3+', label: 'Platforms' },
    { value: '2025', label: 'Year founded' },
    { value: 'MY', label: 'Headquartered in Malaysia' },
  ] satisfies Stat[],
}

export const services: string[] = [
  'Web & mobile applications',
  'Backend & API engineering',
  'IT consultancy',
  'Managed services',
  'Software publishing',
  'Blockchain solutions',
]

export const contactSection = {
  eyebrow: 'Contact',
  title: 'Let’s build what’s next, together.',
  description:
    'Strategic partnerships, pilots, investment or integration — tell us what you’re working on and our team will get back to you.',
  cta: 'Start a conversation',
}
