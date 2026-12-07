import { ecosystemSection, products } from '../data/products'
import { Container, SectionHeader } from '../components/layout/Section'
import { chapterMinHeight } from './chapterHeight'

/** Bab 03 — The Ecosystem */
export function Ecosystem() {
  return (
    <section
      id="ecosystem"
      className="relative flex flex-col justify-end"
      style={{ minHeight: chapterMinHeight('ecosystem') }}
    >
      <Container className="space-y-12 pt-[70vh] pb-24">
        <div data-reveal>
          <SectionHeader {...ecosystemSection} align="center" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.id} data-reveal className="glass flex flex-col gap-5 overflow-hidden rounded-3xl">
              {p.image && (
                <img
                  src={p.image}
                  alt={`${p.name} — ${p.tagline}`}
                  className="h-36 w-full object-cover object-top"
                  loading="lazy"
                />
              )}
              <div className="flex flex-col gap-5 p-7 pt-0">
              <div className={`flex items-center justify-between gap-3 ${p.image ? '' : 'pt-7'}`}>
                <span className="text-xs tracking-widest text-slate-400 uppercase">{p.category}</span>
                <span className="rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                  {p.status}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{p.name}</h3>
                <p className="text-electric-300">{p.tagline}</p>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">{p.description}</p>
              <ul className="space-y-2 text-sm">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-400" />
                    {h}
                  </li>
                ))}
              </ul>
              {p.steps && (
                <ol className="grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  {p.steps.map((s, i) => (
                    <li key={s.title} className="space-y-1">
                      <p className="text-xs text-electric-400">Step {i + 1}</p>
                      <p className="text-sm font-semibold text-white">{s.title}</p>
                      <p className="text-xs text-slate-400">{s.description}</p>
                    </li>
                  ))}
                </ol>
              )}
              {(p.playStoreUrl || p.appStoreUrl) && (
                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  {p.playStoreUrl && (
                    <a href={p.playStoreUrl} target="_blank" rel="noreferrer" className="transition hover:opacity-80">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="h-10" />
                    </a>
                  )}
                  {p.appStoreUrl && (
                    <a href={p.appStoreUrl} target="_blank" rel="noreferrer" className="transition hover:opacity-80">
                      <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" className="h-10" />
                    </a>
                  )}
                </div>
              )}
              {p.url && (
                <a href={p.url} target={p.url.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className="mt-auto text-sm font-semibold text-electric-300 hover:text-white">
                  {p.url.startsWith('mailto:') ? 'Contact us →' : `Visit ${new URL(p.url).hostname} →`}
                </a>
              )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
