import { pressSection, pressItems } from '../data/press'
import { Container, SectionHeader } from '../components/layout/Section'

export function Press() {
  if (pressItems.length === 0) return null
  return (
    <section id="press" className="relative z-10 border-t border-white/5 bg-navy-950/85 py-28 backdrop-blur-md">
      <Container className="space-y-12">
        <div data-reveal>
          <SectionHeader {...pressSection} />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pressItems.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              data-reveal
              className="glass group flex flex-col gap-4 rounded-2xl p-6 transition hover:border-electric-400/40"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium tracking-wider text-electric-300 uppercase">{item.outlet}</span>
                <time className="text-xs text-slate-500">
                  {new Date(item.date).toLocaleDateString('en-MY', { year: 'numeric', month: 'short', day: 'numeric' })}
                </time>
              </div>
              <h3 className="text-lg leading-snug font-semibold text-white group-hover:text-electric-200 transition">
                {item.title}
              </h3>
              {item.titleMs && (
                <p className="text-sm italic text-slate-500">{item.titleMs}</p>
              )}
              <p className="text-sm leading-relaxed text-slate-400">{item.summary}</p>
              <span className="mt-auto text-sm font-semibold text-electric-300 group-hover:text-white transition">
                Read article →
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  )
}
