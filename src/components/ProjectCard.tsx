import Link from "next/link";
import type { Project } from "@/data/projects";
import StackList from "./StackList";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/60"
    >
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
