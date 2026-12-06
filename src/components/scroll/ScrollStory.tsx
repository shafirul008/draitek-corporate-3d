import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { scrollStore } from './scrollStore'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Membalut bab 01–04. Satu ScrollTrigger menukar kedudukan scroll
 * dalam bahagian ini kepada nilai 0–1 untuk scene 3D.
 */
export function ScrollStory({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => scrollStore.set(self.progress),
        onRefresh: (self) => scrollStore.set(self.progress),
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className="relative">
      {children}
    </div>
  )
}
