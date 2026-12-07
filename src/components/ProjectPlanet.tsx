import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";

const fallback = { light: "#c3d1ff", base: "#7c9cff" };

export default function ProjectPlanet({
  project,
  delay = 0,
  className = "size-40 sm:size-52",
}: {
  project: Project;
  delay?: number;
  className?: string;
}) {
  const { light, base, ring } = { ...fallback, ...project.planet };
  return (
    <div
      aria-hidden
      className={`planet-float relative shrink-0 ${className}`}
      style={{ animationDelay: `${delay}ms` } as CSSProperties}
    >
      {ring && <span className="planet-ring planet-ring-back" />}
      <span
        className="project-planet absolute inset-0 rounded-full transition-transform duration-500 group-hover:scale-105"
        style={{ "--planet-light": light, "--planet-base": base } as CSSProperties}
      >
        <span className="crater left-[22%] top-[30%] size-7" />
        <span className="crater left-[58%] top-[56%] size-10" />
        <span className="crater left-[46%] top-[18%] size-4" />
      </span>
      {ring && <span className="planet-ring planet-ring-front" />}
    </div>
  );
}
