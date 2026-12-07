import { useEffect, useState } from 'react'
import { navLinks, hero } from '../../data/company'
import { Logo } from './Logo'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'border-b border-white/5 bg-navy-950/70 backdrop-blur-xl' : ''
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Logo />

        {/* Desktop nav — always visible */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-slate-300 transition hover:text-white">
              {l.label}
            </a>
          ))}
          <a href={hero.secondaryCta.href} className="btn-primary !px-5 !py-2">
            {hero.secondaryCta.label}
          </a>
        </nav>

        {/* Mobile: hamburger + inline links */}
        <div className="flex items-center gap-4 md:hidden">
          <a href={hero.secondaryCta.href} className="btn-primary !px-5 !py-2 hidden sm:inline-flex">
            {hero.secondaryCta.label}
          </a>
          <button
            type="button"
            className="relative z-50 rounded-lg p-2 text-white"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile expanded row — appears below header */}
      <div
        className={`overflow-hidden border-t border-white/5 bg-navy-950/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex items-center gap-6 overflow-x-auto px-6 py-3 lg:px-10">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="shrink-0 text-sm font-medium text-slate-200 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
