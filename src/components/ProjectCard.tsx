import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import StackList from "./StackList";

function Cover({ project }: { project: Project }) {
  const [first] = project.screenshots;
  if (!first) return null;

  const shots = first.mobile ? project.screenshots.filter((s) => s.mobile).slice(0, 3) : [first];
  return (
    <div className="-mx-6 -mt-6 mb-6 flex aspect-[16/9] gap-3 overflow-hidden rounded-t-2xl border-b border-border bg-white/[0.03] px-6 pt-6">
      {shots.map((shot) => (
        <div key={shot.src} className="relative flex-1 overflow-hidden rounded-t-lg bg-white">
          <Image
            src={shot.src}
            alt={shot.caption}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-cover object-left-top"
          />
        </div>
      ))}
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/60"
    >
      <Cover project={project} />
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold group-hover:text-accent">{project.title}</h3>
        <span className="shrink-0 text-xs text-muted">{project.period}</span>
      </div>
      <p className="mt-1 text-sm text-muted">{project.tagline}</p>
      <p className="mt-4 flex-1 leading-relaxed text-foreground/90">{project.summary}</p>
      <StackList items={project.stack.slice(0, 6)} className="mt-5" />
    </Link>
  );
}
