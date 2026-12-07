"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Pins the hero while the page scrolls through the extra height, exposing
// progress as --launch (0 → 1) for the rocket to read.
export default function LaunchStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const stage = el.firstElementChild as HTMLElement | null;
      const travel = el.offsetHeight - (stage?.offsetHeight ?? 0);
      const pinTop = stage ? parseFloat(getComputedStyle(stage).top) || 0 : 0;
      const progress = travel > 0 ? (pinTop - el.getBoundingClientRect().top) / travel : 0;
      el.style.setProperty("--launch", Math.min(1, Math.max(0, progress)).toFixed(4));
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
    <div ref={ref} className="launch-stage relative">
      {children}
    </div>
  );
}
