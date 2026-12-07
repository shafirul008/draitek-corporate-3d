import { company } from '../../data/company'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#core" className={`flex items-center gap-3 ${className}`} aria-label={`${company.shortName} — home`}>
      <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3ab8ff" />
            <stop offset="1" stopColor="#7c5cff" />
          </linearGradient>
        </defs>
        {/* Outer hexagon */}
        <path d="M32 6 54 19v26L32 58 10 45V19Z" fill="none" stroke="url(#logo-g)" strokeWidth="3" strokeLinejoin="round" />
        {/* Inner wireframe grid — connecting hexagon vertices to circle */}
        <line x1="32" y1="6" x2="32" y2="20" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="54" y1="19" x2="42" y2="26" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="54" y1="45" x2="42" y2="38" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="32" y1="58" x2="32" y2="44" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="10" y1="45" x2="22" y2="38" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="10" y1="19" x2="22" y2="26" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        {/* Inner hexagon wireframe (smaller) */}
        <path d="M32 20 42 26v12L32 44 22 38V26Z" fill="none" stroke="#3ab8ff" strokeWidth="1" opacity="0.4" strokeLinejoin="round" />
        {/* Center D shape (half circle) */}
        <path d="M32 24 v16 a8 8 0 0 0 0-16Z" fill="#3ab8ff" />
      </svg>
      <span className="font-display text-sm font-semibold tracking-[0.2em] text-white uppercase leading-tight">
        {company.legalName}
      </span>
    </a>
  )
}
