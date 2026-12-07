import type { CSSProperties } from "react";

// fixed seed so server and client render the same stars
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function makeStars(seed: number, count: number) {
  const rand = seeded(seed);
  return Array.from({ length: count }, () => {
    const big = rand() < 0.12;
    return {
      left: rand() * 100,
      top: rand() * 100,
      size: big ? 2 + rand() : 1 + rand() * 0.6,
      opacity: 0.35 + rand() * 0.65,
      twinkle: rand() < 0.45,
      duration: 2.5 + rand() * 4,
      delay: -rand() * 6,
    };
  });
}

export default function Starfield({
  seed = 42,
  count = 140,
  nebula = true,
  className = "absolute inset-0",
}: {
  seed?: number;
  count?: number;
  nebula?: boolean;
  className?: string;
}) {
  const stars = makeStars(seed, count);
  return (
    <div aria-hidden className={className}>
      {nebula && <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_30%,rgba(124,156,255,0.14),transparent_70%),radial-gradient(ellipse_45%_40%_at_75%_65%,rgba(168,108,255,0.12),transparent_70%),radial-gradient(ellipse_35%_30%_at_55%_15%,rgba(64,200,255,0.07),transparent_70%)]" />}

      {stars.map((s, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-white${s.twinkle ? " star-twinkle" : ""}`}
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              boxShadow: s.size > 2 ? `0 0 ${s.size * 3}px rgba(200,215,255,0.8)` : undefined,
              "--star-opacity": s.opacity,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            } as CSSProperties
          }
        />
      ))}

      {nebula && <span className="shooting-star" />}

    </div>
  );
}
