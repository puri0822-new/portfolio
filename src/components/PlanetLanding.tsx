"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Exposes --land (0 → 1) as the section scrolls in: 0 when its top edge is near
// the bottom of the screen, 1 once it has risen to 30% from the top.
export default function PlanetLanding({
  children,
  id,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const progress = (vh * 0.95 - el.getBoundingClientRect().top) / (vh * 0.65);
      el.style.setProperty("--land", Math.min(1, Math.max(0, progress)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} id={id} className={`planet-landing ${className}`}>
      {children}
    </section>
  );
}
