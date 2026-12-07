"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Rocket from "./Rocket";

type Trip = { cx: number; cy: number; radius: number; light: string; base: string };

const ARRIVE_MS = 1250; // rocket touches down (matches .rocket-arrive)
const NAVIGATE_MS = 1900; // after diving into the planet

// Link to a project that first lands a rocket on the planet inside it, then dives in.
export default function PlanetLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLAnchorElement>(null);
  const [trip, setTrip] = useState<Trip | null>(null);
  const [diving, setDiving] = useState(false);

  useEffect(() => {
    if (!trip) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden"; // keep the planet where the rocket is aiming
    const dive = setTimeout(() => setDiving(true), ARRIVE_MS);
    const go = setTimeout(() => router.push(href), NAVIGATE_MS);
    return () => {
      clearTimeout(dive);
      clearTimeout(go);
      html.style.overflow = previous;
    };
  }, [trip, href, router]);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (trip) {
      e.preventDefault();
      return;
    }
    // new tab / window and reduced motion keep the plain link behaviour
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const planet = ref.current?.querySelector<HTMLElement>(".project-planet");
    if (!planet) return;

    e.preventDefault();
    router.prefetch(href);
    const rect = planet.getBoundingClientRect();
    const style = getComputedStyle(planet);
    setTrip({
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      radius: planet.offsetWidth / 2, // ignores the hover scale, which drops once the overlay covers it
      light: style.getPropertyValue("--planet-light"),
      base: style.getPropertyValue("--planet-base"),
    });
  };

  return (
    <>
      <Link ref={ref} href={href} onClick={onClick} className={className} data-landing={trip ? "" : undefined}>
        {children}
      </Link>
      {trip &&
        createPortal(
          <div aria-hidden className="fixed inset-0 z-50">
            <div
              className="planet-dive"
              style={
                {
                  "--planet-light": trip.light,
                  "--planet-base": trip.base,
                  // light spot sits at 32% / 28% of the planet, like .project-planet
                  "--lx": `${trip.cx - trip.radius * 0.36}px`,
                  "--ly": `${trip.cy - trip.radius * 0.44}px`,
                  "--shade": `${trip.radius * 1.98}px`,
                  clipPath: diving
                    ? `circle(150vmax at ${trip.cx}px ${trip.cy}px)`
                    : `circle(${trip.radius}px at ${trip.cx}px ${trip.cy}px)`,
                  opacity: diving ? 1 : 0,
                } as CSSProperties
              }
            />
            <div
              className={`absolute transition-opacity duration-300 ${diving ? "opacity-0" : ""}`}
              style={{ left: trip.cx, top: trip.cy - trip.radius }}
            >
              <Rocket variant="arrive" className="absolute top-0 w-12 -translate-x-1/2 -translate-y-[76%] sm:w-16" />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
