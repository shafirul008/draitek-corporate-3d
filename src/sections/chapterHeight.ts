import { chapters, STORY_HEIGHT_VH } from '../data/chapters'
import type { Chapter } from '../data/types'

/** Tinggi minimum setiap bab, supaya peratus scroll sepadan dengan src/data/chapters.ts */
export function chapterMinHeight(id: Chapter['id']) {
  const c = chapters.find((ch) => ch.id === id)!
  return `${Math.round((c.end - c.start) * STORY_HEIGHT_VH)}vh`
}
