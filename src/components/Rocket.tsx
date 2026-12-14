import type { CSSProperties } from "react";

// Pure CSS, no client JS: "launch" reads --launch from LaunchStage,
// "land" reads --land from PlanetLanding, "arrive" plays once (PlanetLink).

// cartoon smoke puffs at the pad: where each one drifts (x, y) and how big it gets
const puffs = [
  { x: -1, y: 0.1, r: 15 },
  { x: -0.62, y: 0.45, r: 19 },
  { x: -0.25, y: 0.2, r: 22 },
  { x: 0.25, y: 0.25, r: 21 },
  { x: 0.6, y: 0.5, r: 18 },
  { x: 1, y: 0.05, r: 14 },
  { x: 0, y: 0.6, r: 17 },
];

// speed lines streaming past the rocket once it is moving
const streaks = [
  { left: "-70%", h: "60%", delay: "0s" },
  { left: "-35%", h: "38%", delay: "-0.11s" },
  { left: "130%", h: "52%", delay: "-0.05s" },
  { left: "165%", h: "34%", delay: "-0.17s" },
  { left: "-100%", h: "28%", delay: "-0.2s" },
  { left: "195%", h: "44%", delay: "-0.08s" },
];

const vars = (v: Record<string, string | number>) => v as CSSProperties;

export default function Rocket({
  variant,
  className = "",
}: {
  variant: "launch" | "land" | "arrive";
  className?: string;
}) {
  const ink = variant === "launch" ? "rocket-ink" : undefined;
  const body = (
    <svg viewBox="0 0 64 128" className="relative w-full overflow-visible">
      <g className="rocket-flame">
        <path className={ink} d="M19 92 Q32 150 45 92 Z" fill="#ff6a3d" opacity="0.85" />
        <path d="M22 92 Q32 140 42 92 Z" fill="#ffb347" />
        <path d="M26 92 Q32 124 38 92 Z" fill="#fff3c4" />
        <path d="M29 92 Q32 108 35 92 Z" fill="#e8f0ff" />
      </g>
      {/* fins */}
      <path className={ink} d="M18 70 L4 96 L18 92 Z" fill="#5b74d6" />
      <path className={ink} d="M46 70 L60 96 L46 92 Z" fill="#5b74d6" />
      {/* body */}
      <path className={ink} d="M32 4 C48 18 50 50 46 92 L18 92 C14 50 16 18 32 4 Z" fill="#e6e8ee" />
      <path d="M32 4 C40 11 44 22 46 34 L18 34 C20 22 24 11 32 4 Z" fill="var(--accent)" />
      <path d="M32 4 C48 18 50 50 46 92 L38 92 C42 50 40 18 32 4 Z" fill="#000" opacity="0.12" />
      {/* window */}
      <circle cx="32" cy="52" r="8" fill="#1b2350" stroke="#8b93a7" strokeWidth="3" />
      <circle cx="29" cy="49" r="2.5" fill="#c3d1ff" opacity="0.8" />
      <rect className={ink} x="26" y="92" width="12" height="5" rx="1.5" fill="#8b93a7" />
    </svg>
  );

  if (variant !== "launch") {
    return (
      <div className={`rocket-${variant} ${className}`}>
        <div className="rocket-dust" />
        {body}
      </div>
    );
  }

  return (
    <div className={`rocket-pad ${className}`}>
      {/* stays on the pad while the rocket leaves */}
      <svg viewBox="-80 -40 224 80" className="launch-puffs" aria-hidden>
        {/* outline layer underneath so overlapping puffs read as one cloud */}
        {["launch-puff-ink", "launch-puff"].map((layer) => (
          <g key={layer} className={layer}>
            {puffs.map((p, i) => (
              <circle key={i} cx="32" cy="8" r={p.r} style={vars({ "--px": p.x, "--py": p.y })} />
            ))}
          </g>
        ))}
      </svg>
      <svg viewBox="0 0 64 64" className="launch-burst" aria-hidden>
        <polygon
          points="32,2 36,19.6 49.6,7.7 42.5,24.4 60.5,22.7 45,32 60.5,41.3 42.5,39.6 49.6,56.3 36,44.4 32,62 28,44.4 14.4,56.3 21.5,39.6 3.5,41.3 19,32 3.5,22.7 21.5,24.4 14.4,7.7 28,19.6"
          fill="#ffd84a"
          stroke="#1a1030"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="9" fill="#fff6d0" />
      </svg>
      <div className="rocket-launch">
        <div className="rocket-trail" />
        <div className="rocket-glow" />
        {streaks.map((s, i) => (
          <span key={i} className="launch-streak" style={vars({ left: s.left, height: s.h, animationDelay: s.delay })} />
        ))}
        {body}
      </div>
    </div>
  );
}
