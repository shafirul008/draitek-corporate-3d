import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { layers, technologySection } from '../data/technology'
import { Container, SectionHeader } from '../components/layout/Section'
import { chapterMinHeight } from './chapterHeight'


/**
 * Bab 02 — The Layers
 * Demo GSAP ScrollTrigger: kad lapisan muncul satu demi satu mengikut scroll (scrub),
 * selari dengan plat objek 3D yang sedang terurai.
 */
export function Technology() {
  const section = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-layer-card]')
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section.current, start: 'top 60%', end: 'bottom bottom', scrub: 1 },
        })
        // Setiap lapisan "keluar" dari objek 3D (dari kanan) satu demi satu
        cards.forEach((card, i) => {
          tl.fromTo(
            card,
            { x: 80, opacity: 0, filter: 'blur(6px)' },
            { x: 0, opacity: 1, filter: 'blur(0px)', ease: 'power2.out', duration: 1 },
            i * 0.8,
          ).to(card, { borderColor: 'rgba(58,184,255,0.55)', duration: 0.4 }, i * 0.8 + 0.6)
          if (i > 0) tl.to(cards[i - 1], { borderColor: 'rgba(255,255,255,0.1)', duration: 0.4 }, i * 0.8 + 0.6)
        })
      })
      // Tanpa animasi: kad terus dipaparkan dalam senarai
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(cards, { opacity: 1, x: 0 })
      })
    },
    { scope: section },
  )

  return (
    <section ref={section} id="layers" className="relative" style={{ minHeight: chapterMinHeight('layers') }}>
      <div className="sticky top-0 flex min-h-screen items-center py-24">
        <Container>
          <div className="max-w-xl space-y-10">
            <SectionHeader {...technologySection} />
            <div className="space-y-3">
              {layers.map((layer, i) => (
                <article
                  key={layer.id}
                  data-layer-card
                  className="glass flex items-start gap-4 rounded-2xl p-4"
                >
                  <span className="font-display mt-0.5 text-sm text-electric-400">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-base font-semibold">{layer.name}</h3>
                    <p className="text-sm text-slate-400">{layer.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
