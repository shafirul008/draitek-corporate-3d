import { lazy, Suspense, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScrollStory } from './components/scroll/ScrollStory'
import { ChapterIndicator } from './components/scroll/ChapterIndicator'
import { Hero } from './sections/Hero'
import { Technology } from './sections/Technology'
import { Ecosystem } from './sections/Ecosystem'
import { Vision } from './sections/Vision'
import { About } from './sections/About'
import { Press } from './sections/Press'
import { Contact } from './sections/Contact'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Scene 3D dimuatkan secara berasingan supaya teks muncul dengan pantas
const SceneCanvas = lazy(() => import('./components/3d/SceneCanvas'))

export default function App() {
  const main = useRef<HTMLElement>(null)

  // Animasi "fade up" untuk semua elemen bertanda data-reveal
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-reveal]', { opacity: 0, y: 32 })
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 88%',
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
        })
      })
    },
    { scope: main },
  )

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded bg-electric-400 px-4 py-2 text-navy-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <Suspense fallback={<div className="fixed inset-0 bg-navy-950" />}>
        <SceneCanvas />
      </Suspense>
      <Navbar />
      <ChapterIndicator />
      <main id="main" ref={main} className="relative z-10">
        <ScrollStory>
          <Hero />
          <Technology />
          <Ecosystem />
          <Vision />
        </ScrollStory>
        <About />
        <Press />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
