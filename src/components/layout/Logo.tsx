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
          <linearGradient id="water-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3ab8ff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#1a6dd4" stopOpacity="1" />
          </linearGradient>
          <clipPath id="circle-clip">
            <circle cx="32" cy="32" r="11" />
          </clipPath>
        </defs>
        {/* Outer hexagon */}
        <path d="M32 6 54 19v26L32 58 10 45V19Z" fill="none" stroke="url(#logo-g)" strokeWidth="3" strokeLinejoin="round" />
        {/* Wireframe grid lines — hex vertices to inner circle */}
        <line x1="32" y1="6" x2="32" y2="21" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="54" y1="19" x2="43" y2="25.5" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="54" y1="45" x2="43" y2="38.5" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="32" y1="58" x2="32" y2="43" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="10" y1="45" x2="21" y2="38.5" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        <line x1="10" y1="19" x2="21" y2="25.5" stroke="#3ab8ff" strokeWidth="0.8" opacity="0.5" />
        {/* Inner hexagon wireframe */}
        <path d="M32 20 43 26v12L32 44 21 38V26Z" fill="none" stroke="#3ab8ff" strokeWidth="1" opacity="0.4" strokeLinejoin="round" />
        {/* Circle outline */}
        <circle cx="32" cy="32" r="11" fill="none" stroke="#3ab8ff" strokeWidth="1.5" opacity="0.6" />
        {/* Water fill — bottom half with wavy crown-like surface, clipped to circle */}
        <g clipPath="url(#circle-clip)">
          <path
            d="M21 33 Q23.5 29, 26 33 Q28.5 37, 31 33 Q33.5 29, 36 33 Q38.5 37, 41 33 L43 33 L43 44 L21 44 Z"
            fill="url(#water-g)"
          />
        </g>
      </svg>
      <span className="font-display text-sm font-semibold tracking-[0.2em] text-white uppercase leading-tight">
        {company.legalName}
      </span>
    </a>
  )
}
