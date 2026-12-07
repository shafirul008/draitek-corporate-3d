/**
 * LIPUTAN AKHBAR / PRESS COVERAGE
 * ------------------------------------------------------------
 * Tambah liputan baru dengan menyalin satu blok { ... } dan mengubah isinya.
 * Paparan akan muncul secara automatik dalam seksyen Press.
 */
export interface PressItem {
  date: string
  outlet: string
  title: string
  titleMs?: string
  summary: string
  url: string
}

export const pressSection = {
  eyebrow: 'In the Press',
  title: 'What people are saying.',
  description:
    'Media coverage and announcements from Draitek International and the Troqai platform.',
}

export const pressItems: PressItem[] = [
  {
    date: '2026-08-14',
    outlet: 'SAYS / Seismik',
    title: 'Draitek International Launches Troqai App — Local AI Tourism Platform',
    titleMs: 'Draitek International Lancar Aplikasi Troqai, Platform AI Pelancongan Tempatan',
    summary:
      'SAYS/Seismik covers the worldwide launch of Troqai: Smart Place Discovery by Draitek International. The article highlights the Surprise Place feature, Troqai Points referral system, and merchant subscription tiers connecting local businesses with nearby travellers.',
    url: 'https://says.com/my/seismik/draitek-international-lancar-aplikasi-troqai-platform-ai-pelancongan-tempatan',
  },
  {
    date: '2026-08-11',
    outlet: 'Kosmo Online',
    title: 'App for Finding Hidden Attractive Destinations',
    titleMs: 'Aplikasi Mencari Destinasi Menarik Tersembunyi',
    summary:
      'Kosmo covers Troqai: Smart Place Discovery, highlighting AI-powered recommendations for lesser-known places, the Surprise Place feature, community-driven hidden spot sharing, and multilingual support for global travellers.',
    url: 'https://www.kosmo.com.my/2026/08/11/aplikasi-mencari-destinasi-menarik-tersembunyi/',
  },
]
