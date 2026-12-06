import { useEffect, useState } from 'react'
import { scrollStore } from './scrollStore'
import { chapterIndexAt } from './progress'

/** Returns the active chapter index; re-renders only when the chapter changes. */
export function useActiveChapter() {
  const [index, setIndex] = useState(() => chapterIndexAt(scrollStore.progress))
  useEffect(
    () => scrollStore.subscribe((p) => setIndex((prev) => {
      const next = chapterIndexAt(p)
      return next === prev ? prev : next
    })),
    [],
  )
  return index
}
