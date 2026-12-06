import { visionSection } from '../data/vision'
import { Container, SectionHeader } from '../components/layout/Section'
import { chapterMinHeight } from './chapterHeight'

/** Bab 04 — One Connected Vision */
export function Vision() {
  return (
    <section id="vision" className="relative flex flex-col justify-end" style={{ minHeight: chapterMinHeight('vision') }}>
      <Container className="space-y-12 pb-32">
        <div data-reveal>
          <SectionHeader {...visionSection} align="center" />
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
          {visionSection.pillars.map((pillar) => (
            <div key={pillar.title} data-reveal className="glass rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{pillar.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
