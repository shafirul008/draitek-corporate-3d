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

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? 'border-b border-white/5 bg-navy-950/70 backdrop-blur-xl' : ''
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Logo />
          <div className="flex items-center gap-4">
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
      </header>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Slide-down nav panel from top */}
      <nav
        aria-label="Main navigation"
        className={`fixed inset-x-0 top-0 z-45 border-b border-white/10 bg-navy-950/95 px-6 pt-20 pb-8 backdrop-blur-xl transition-transform duration-300 ease-out lg:px-10 ${
          open ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-3">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-lg font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="mx-auto mt-6 max-w-7xl">
          <a
            href={hero.secondaryCta.href}
            onClick={() => setOpen(false)}
            className="btn-primary inline-flex"
          >
            {hero.secondaryCta.label}
          </a>
        </div>
      </nav>
    </>
  )
}
