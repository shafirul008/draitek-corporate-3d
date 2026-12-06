import { chapters } from '../../data/chapters'
import { useActiveChapter } from './useActiveChapter'

/** Penunjuk bab di sisi kanan skrin (desktop). */
export function ChapterIndicator() {
  const active = useActiveChapter()
  return (
    <nav
      aria-label="Story chapters"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-4 lg:flex"
    >
      {chapters.map((c, i) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          className="group flex items-center justify-end gap-3"
          aria-current={i === active ? 'step' : undefined}
        >
          <span
            className={`text-xs tracking-[0.2em] uppercase transition-all duration-500 ${
              i === active ? 'text-electric-300 opacity-100' : 'text-slate-400 opacity-0 group-hover:opacity-100'
            }`}
          >
            {c.number}
            <span className="hidden group-hover:inline"> · {c.title}</span>
          </span>
          <span
            className={`block h-px transition-all duration-500 ${
              i === active ? 'w-10 bg-electric-400' : 'w-4 bg-slate-600 group-hover:bg-slate-400'
            }`}
          />
        </a>
      ))}
    </nav>
  )
}
