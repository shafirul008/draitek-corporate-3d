import { Link } from 'react-router-dom'
import { company, navLinks } from '../../data/company'
import { Logo } from './Logo'

export function Footer() {
  const socials = Object.entries(company.social).filter(([, url]) => url)
  return (
    <footer className="relative z-10 border-t border-white/5 bg-navy-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr] lg:px-10">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm text-slate-400">{company.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-start gap-x-6 gap-y-2 text-sm md:justify-end">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-slate-400 hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="space-y-2 text-sm text-slate-400">
          {company.contact.email && <a href={`mailto:${company.contact.email}`} className="block hover:text-white">{company.contact.email}</a>}
          {company.contact.phone && <p>{company.contact.phone}</p>}
          {socials.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" className="block capitalize hover:text-white">
              {name}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-6 sm:flex-row sm:justify-between lg:px-10">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {company.legalName} · {company.registrationNo}. All rights reserved.
          </p>
          <nav className="flex gap-4 text-xs text-slate-500">
            <Link to="/terms" className="hover:text-white transition">Terms of Service</Link>
            <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
