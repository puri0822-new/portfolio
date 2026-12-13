// Pure CSS, no client JS: bobs and spins slowly in the hero, and drifts away
// as --launch (from LaunchStage) grows so it clears the rocket's path.
export default function Astronaut({ className = "" }: { className?: string }) {
  return (
    <div className={`astronaut-drift ${className}`}>
      <div className="astronaut-float">
        <svg viewBox="0 0 100 120" className="w-full overflow-visible">
          <defs>
            <linearGradient id="astronaut-visor" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a3570" />
              <stop offset="100%" stopColor="#0c1030" />
            </linearGradient>
          </defs>
          {/* tether trailing off into space */}
          <path
            d="M24 70 C6 82 -10 70 -22 92"
            fill="none"
            stroke="#8b93a7"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* backpack */}
          <rect x="22" y="44" width="56" height="44" rx="10" fill="#b9bfcc" />
          {/* legs */}
          <path d="M36 84 L30 106 Q30 112 37 112 L44 112 L46 86 Z" fill="#e6e8ee" />
          <path d="M64 84 L72 104 Q74 110 67 111 L60 112 L54 86 Z" fill="#e6e8ee" />
          <rect x="28" y="106" width="17" height="7" rx="3" fill="#8b93a7" />
          <rect x="58" y="104" width="17" height="7" rx="3" fill="#8b93a7" transform="rotate(-12 66 108)" />
          {/* body */}
          <rect x="30" y="50" width="40" height="40" rx="12" fill="#e6e8ee" />
          <path d="M58 50 L58 90 L58 90 Q70 90 70 78 L70 62 Q70 50 58 50 Z" fill="#000" opacity="0.08" />
          {/* chest panel */}
          <rect x="40" y="62" width="20" height="13" rx="3" fill="#232838" />
          <circle cx="45" cy="68.5" r="2" fill="var(--accent)" />
          <circle cx="51" cy="68.5" r="2" fill="#ff6a3d" />
          <rect x="54" y="66.5" width="3.5" height="4" rx="1" fill="#8b93a7" />
          {/* arms: one waving */}
          <path d="M31 56 Q14 52 12 36" fill="none" stroke="#e6e8ee" strokeWidth="11" strokeLinecap="round" />
          <circle cx="12" cy="34" r="6.5" fill="#b9bfcc" />
          <path d="M69 58 Q84 66 86 80" fill="none" stroke="#e6e8ee" strokeWidth="11" strokeLinecap="round" />
          <circle cx="86" cy="82" r="6.5" fill="#b9bfcc" />
          {/* helmet */}
          <circle cx="50" cy="32" r="24" fill="#e6e8ee" />
          <path d="M50 8 A24 24 0 0 1 74 32 A24 24 0 0 1 60 54 A26 26 0 0 0 66 32 A24 24 0 0 0 50 8 Z" fill="#000" opacity="0.08" />
          <rect x="31" y="20" width="38" height="25" rx="12.5" fill="url(#astronaut-visor)" />
          <path d="M36 28 Q40 22 50 22" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <circle cx="60" cy="38" r="1.8" fill="#c3d1ff" opacity="0.6" />
        </svg>
      </div>
    </div>
  );
}
