import { company } from '../../data/company'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#core" className={`flex items-center gap-3 ${className}`} aria-label={`${company.shortName} — home`}>
      <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3ab8ff" />
            <stop offset="1" stopColor="#7c5cff" />
          </linearGradient>
        </defs>
        <path d="M32 6 54 19v26L32 58 10 45V19Z" fill="none" stroke="url(#logo-g)" strokeWidth="4" strokeLinejoin="round" />
        <path d="M32 24 v16 a8 8 0 0 0 0-16Z" fill="#3ab8ff" />
      </svg>
      <span className="font-display text-sm font-semibold tracking-[0.2em] text-white uppercase leading-tight">
        {company.legalName}
      </span>
    </a>
  )
}
