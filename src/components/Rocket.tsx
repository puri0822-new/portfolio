// Pure CSS, no client JS: "launch" reads --launch from LaunchStage,
// "land" reads --land from PlanetLanding, "arrive" plays once (PlanetLink).
export default function Rocket({
  variant,
  className = "",
}: {
  variant: "launch" | "land" | "arrive";
  className?: string;
}) {
  return (
    <div className={`rocket-${variant} ${className}`}>
      {variant === "launch" ? (
        <>
          <div className="rocket-trail" />
          <div className="rocket-glow" />
        </>
      ) : (
        <div className="rocket-dust" />
      )}
      <svg viewBox="0 0 64 128" className="relative w-full overflow-visible">
        <g className="rocket-flame">
          <path d="M19 92 Q32 150 45 92 Z" fill="#ff6a3d" opacity="0.85" />
          <path d="M22 92 Q32 140 42 92 Z" fill="#ffb347" />
          <path d="M26 92 Q32 124 38 92 Z" fill="#fff3c4" />
          <path d="M29 92 Q32 108 35 92 Z" fill="#e8f0ff" />
        </g>
        {/* fins */}
        <path d="M18 70 L4 96 L18 92 Z" fill="#5b74d6" />
        <path d="M46 70 L60 96 L46 92 Z" fill="#5b74d6" />
        {/* body */}
        <path d="M32 4 C48 18 50 50 46 92 L18 92 C14 50 16 18 32 4 Z" fill="#e6e8ee" />
        <path d="M32 4 C40 11 44 22 46 34 L18 34 C20 22 24 11 32 4 Z" fill="var(--accent)" />
        <path d="M32 4 C48 18 50 50 46 92 L38 92 C42 50 40 18 32 4 Z" fill="#000" opacity="0.12" />
        {/* window */}
        <circle cx="32" cy="52" r="8" fill="#1b2350" stroke="#8b93a7" strokeWidth="3" />
        <circle cx="29" cy="49" r="2.5" fill="#c3d1ff" opacity="0.8" />
        <rect x="26" y="92" width="12" height="5" rx="1.5" fill="#8b93a7" />
      </svg>
    </div>
  );
}
