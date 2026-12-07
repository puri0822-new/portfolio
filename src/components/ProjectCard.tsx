import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import StackList from "./StackList";

function Cover({ project, className = "" }: { project: Project; className?: string }) {
  const [first] = project.screenshots;
  const shots = project.cover
    ? [project.cover]
    : first?.mobile
      ? project.screenshots.filter((s) => s.mobile).slice(0, 3)
      : first
        ? [first]
        : [];
  if (shots.length === 0) return null;

  return (
    <div className={`relative aspect-[16/9] overflow-hidden bg-white/[0.03] md:aspect-auto md:min-h-80 ${className}`}>
      <div className="absolute inset-6 flex gap-3">
        {shots.map((shot) => (
          <div key={shot.src} className="relative flex-1 overflow-hidden rounded-xl bg-white">
            <Image
              src={shot.src}
              alt={shot.caption}
              fill
              sizes="(min-width: 768px) 520px, 100vw"
              className="object-cover object-left-top"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-6 flex items-center justify-center rounded-xl bg-background/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="text-sm font-semibold">프로젝트 자세히 보기</span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, reverse = false }: { project: Project; reverse?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/60 grid-cols-1 md:grid-cols-2"
    >
      <Cover project={project} className={reverse ? "md:order-2" : ""} />
      <div className="flex flex-col justify-center p-6 md:p-10">
        <h3 className="text-2xl font-semibold group-hover:text-accent">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-foreground/90">{project.summary}</p>
        <StackList items={project.stack.slice(0, 5)} singleLine className="mt-6" />
      </div>
    </Link>
  );
}
