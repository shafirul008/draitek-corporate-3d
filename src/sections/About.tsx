import { about, company, services } from '../data/company'
import { Container, SectionHeader } from '../components/layout/Section'

export function About() {
  return (
    <section id="about" className="relative z-10 border-t border-white/5 bg-navy-950/85 py-28 backdrop-blur-md">
      <Container className="grid gap-16 lg:grid-cols-2">
        <div className="space-y-8" data-reveal>
          <SectionHeader eyebrow={about.eyebrow} title={about.title} />
          {about.paragraphs.map((para) => (
            <p key={para.slice(0, 24)} className="leading-relaxed text-slate-400">{para}</p>
          ))}
          <dl className="grid grid-cols-3 gap-4">
            {about.stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4">
                <dt className="text-xs text-slate-400">{s.label}</dt>
                <dd className="font-display mt-1 text-2xl font-semibold text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-6" data-reveal>
          <div className="glass space-y-4 rounded-3xl p-8">
            <p className="eyebrow">Mission</p>
            <p className="text-lg text-white">{about.mission}</p>
            <p className="eyebrow pt-4">Vision</p>
            <p className="text-lg text-white">{about.vision}</p>
          </div>
          <div className="glass rounded-3xl p-8">
            <p className="eyebrow mb-4">What we do</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s} className="flex gap-2 text-sm">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <ul className="flex flex-wrap gap-2">
            {company.credentials.map((c) => (
              <li key={c} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">{c}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
