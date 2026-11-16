import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import StackList from "@/components/StackList";
import { getProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: `${project.title} | 프로젝트`, description: project.tagline } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const meta = [
    { label: "기간", value: project.period },
    { label: "구성", value: project.team },
    { label: "역할", value: project.role },
  ];

  return (
    <article className="py-16">
      <Link href="/#projects" className="text-sm text-muted hover:text-foreground">
        ← 프로젝트 목록
      </Link>

      <header className="mt-8">
        <h1 className="text-4xl font-bold">{project.title}</h1>
        <p className="mt-2 text-lg text-muted">{project.tagline}</p>
        <dl className="mt-8 grid gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-3">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="text-xs text-muted">{m.label}</dt>
              <dd className="mt-1 text-sm">{m.value}</dd>
            </div>
          ))}
        </dl>
        <StackList items={project.stack} className="mt-6" />
        {project.links.length > 0 && (
          <div className="mt-6 flex gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-foreground/40"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </header>

      <section className="mt-14">
        <h2 className="text-xl font-bold">개요</h2>
        <p className="mt-3 leading-relaxed text-foreground/90">{project.summary}</p>
      </section>

      {project.screenshots.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold">화면</h2>
          <div className="mt-5">
            <Gallery screenshots={project.screenshots} />
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-bold">해결하려 한 문제</h2>
        <p className="mt-3 leading-relaxed text-foreground/90">{project.problem}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">핵심 구현</h2>
        <ol className="mt-5 space-y-5">
          {project.highlights.map((h, i) => (
            <li key={h.title} className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-semibold">
                <span className="mr-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
                {h.title}
              </h3>
              <p className="mt-2 leading-relaxed text-foreground/85">{h.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
