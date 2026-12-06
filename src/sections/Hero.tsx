import { hero } from '../data/company'
import { Container } from '../components/layout/Section'
import { chapterMinHeight } from './chapterHeight'

/** Bab 01 — The Core */
export function Hero() {
  return (
    <section id="core" className="relative flex items-center" style={{ minHeight: chapterMinHeight('core') }}>
      <Container className="pt-28 pb-24">
        <div className="max-w-2xl space-y-8 max-md:pt-[30vh]">
          <p className="eyebrow" data-reveal>{hero.eyebrow}</p>
          <h1 className="text-5xl leading-[1.05] font-semibold md:text-7xl" data-reveal>
            <span className="text-gradient">{hero.title}</span>
          </h1>
          <p className="max-w-xl text-lg text-slate-300 md:text-xl" data-reveal>{hero.subtitle}</p>
          <div className="flex flex-wrap gap-4" data-reveal>
            <a href={hero.primaryCta.href} className="btn-primary">{hero.primaryCta.label}</a>
            <a href={hero.secondaryCta.href} className="btn-ghost">{hero.secondaryCta.label}</a>
          </div>
        </div>
      </Container>
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-xs tracking-[0.3em] text-slate-500 uppercase">
        {hero.scrollHint}
        <span className="block h-10 w-px animate-pulse bg-gradient-to-b from-electric-400 to-transparent" />
      </div>
    </section>
  )
}
