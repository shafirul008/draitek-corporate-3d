import type { Chapter } from './types'

/**
 * BAB SCROLL (STORY CHAPTERS)
 * ------------------------------------------------------------
 * start/end ialah peratus scroll dalam bahagian "cerita" (0 = atas, 1 = bawah).
 * Animasi 3D menggunakan nilai ini untuk menentukan bila objek terurai,
 * menjadi ekosistem dan bercantum semula.
 */
export const chapters: Chapter[] = [
  { id: 'core', number: '01', title: 'The Core', start: 0, end: 0.2 },
  { id: 'layers', number: '02', title: 'The Layers', start: 0.2, end: 0.45 },
  { id: 'ecosystem', number: '03', title: 'The Ecosystem', start: 0.45, end: 0.75 },
  { id: 'vision', number: '04', title: 'One Connected Vision', start: 0.75, end: 1 },
]

/** Jumlah tinggi bahagian cerita dalam unit "vh" (tinggi skrin). Lebih besar = scroll lebih panjang. */
export const STORY_HEIGHT_VH = 600
