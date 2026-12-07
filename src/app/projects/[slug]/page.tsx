import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Architecture from "@/components/Architecture";
import Carousel from "@/components/Carousel";
import PlanetLink from "@/components/PlanetLink";
import ProjectPlanet from "@/components/ProjectPlanet";
import Reveal from "@/components/Reveal";
import Rocket from "@/components/Rocket";
import StackIcon from "@/components/StackIcon";
import StackList from "@/components/StackList";
import Starfield from "@/components/Starfield";
import ZoomableShot from "@/components/ZoomableShot";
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

  const slides = project.cover ? [project.cover, ...project.screenshots] : project.screenshots;
  const shotFor = (src?: string) => slides.find((shot) => shot.src === src);

  const planet = { light: "#c3d1ff", base: "#7c9cff", ...project.planet };
  const nextPlanets = projects.filter((p) => p.featured && p.slug !== project.slug);

  const meta = [
    { label: "기간", value: project.period },
    { label: "구성", value: project.team },
    { label: "역할", value: project.role },
  ];

  return (
    // the planet's colour becomes this page's accent
    <article
      className="pb-16"
      style={{ "--accent": planet.light, "--planet-light": planet.light, "--planet-base": planet.base } as CSSProperties}
    >
      {/* touchdown: space on top, this project's planet surface below, the rocket parked on it */}
      <header className="relative pt-[230px] sm:pt-[290px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#06070d]"
        >
          <Starfield seed={31} count={60} nebula={false} className="absolute inset-x-0 top-0 h-[260px]" />
          <div className="horizon-surface absolute bottom-0 left-1/2 top-[150px] w-[160vw] -translate-x-1/2 sm:top-[190px] sm:w-[130vw]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
        </div>
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[150px] sm:top-[190px]">
          <Rocket variant="land" className="absolute top-0 w-10 -translate-x-1/2 -translate-y-[76%] sm:w-12" />
        </div>
        <Link
          href="/#projects"
          className="absolute left-0 top-6 text-sm text-muted transition-colors hover:text-foreground"
        >
          ← 우주로 돌아가기
        </Link>

        <div className="relative pb-6">
          <p className="hero-in text-sm font-medium text-accent">{project.title} 행성에 착륙했습니다</p>
          <h1 className="hero-in mt-3 text-4xl font-bold sm:text-5xl" style={{ "--hero-delay": "150ms" } as CSSProperties}>
            {project.title}
          </h1>
          <p className="hero-in mt-3 text-lg text-foreground/80" style={{ "--hero-delay": "300ms" } as CSSProperties}>
            {project.tagline}
          </p>
          {project.links.length > 0 && (
            <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ "--hero-delay": "450ms" } as CSSProperties}>
              {[...project.links]
                // the live demo first, as the main button
                .sort((a, b) => Number(a.label === "GitHub") - Number(b.label === "GitHub"))
                .map((link) => {
                  const primary = link.label !== "GitHub";
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                        primary
                          ? "bg-accent text-background hover:opacity-90"
                          : "border border-border bg-background/40 hover:border-foreground/40"
                      }`}
                    >
                      {link.label === "GitHub" && <StackIcon name="GitHub" />}
                      {link.icon && <Image src={link.icon} alt="" width={16} height={16} className="size-4 shrink-0" />}
                      {link.label} ↗
                    </a>
                  );
                })}
            </div>
          )}
        </div>
      </header>

      {project.metrics && project.metrics.length > 0 && (
        <section className="mt-12">
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {project.metrics.map((m, i) => (
              <Reveal as="li" key={m.label} delay={i * 90} className="rounded-2xl border border-border bg-surface p-5">
                <p className="text-3xl font-bold text-accent sm:text-4xl">{m.value}</p>
                <p className="mt-2 text-sm font-semibold">{m.label}</p>
                {m.note && <p className="mt-1 text-xs leading-relaxed text-muted">{m.note}</p>}
              </Reveal>
            ))}
          </ul>
          {project.metricsAsOf && <p className="mt-3 text-right text-xs text-muted">{project.metricsAsOf}</p>}
        </section>
      )}

      <dl className="mt-10 grid gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-3">
        {meta.map((m) => (
          <div key={m.label}>
            <dt className="text-xs text-muted">{m.label}</dt>
            <dd className="mt-1 text-sm">{m.value}</dd>
          </div>
        ))}
      </dl>
      <StackList items={project.stack} className="mt-6" />

      <Section title="어떤 문제를 풀었나">
        <p className="leading-relaxed text-foreground/90">{project.summary}</p>
        <p className="mt-3 leading-relaxed text-foreground/90">{project.problem}</p>
      </Section>

      {project.roles && (
        <Section title="내 역할">
          <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
            <div className="rounded-2xl border border-accent/40 bg-accent/[0.06] p-6">
              <p className="text-sm font-semibold text-accent">내가 맡은 일</p>
              <ul className="mt-3 space-y-2">
                {project.roles.mine.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed">
                    <span aria-hidden className="text-accent">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-sm font-semibold text-muted">팀원</p>
              <ul className="mt-3 space-y-3">
                {project.roles.team.map((member) => (
                  <li key={member.name} className="text-sm leading-relaxed">
                    <span className="font-semibold">{member.name}</span>
                    <span className="text-foreground/80"> · {member.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      {project.architecture && (
        <Section title="구조">
          <Architecture architecture={project.architecture} />
        </Section>
      )}

      <Section title="핵심 구현">
        <ol className="space-y-6">
          {project.highlights.map((h, i) => {
            const shot = shotFor(h.image);
            return (
              <Reveal
                as="li"
                key={h.title}
                className={`grid gap-6 rounded-2xl border border-border bg-surface p-6 ${shot ? "md:grid-cols-2 md:items-center" : ""}`}
              >
                <div>
                  <h3 className="text-lg font-semibold">
                    <span className="mr-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {h.title}
                  </h3>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                    {(
                      [
                        ["문제", h.problem],
                        ["해결", h.solution],
                        ["결과", h.result],
                      ] as const
                    ).map(([label, text]) => (
                      <div key={label} className="grid grid-cols-[2.5rem_1fr] gap-2">
                        <dt className={label === "결과" ? "font-semibold text-accent" : "font-semibold text-muted"}>{label}</dt>
                        <dd className={label === "결과" ? "text-foreground" : "text-foreground/85"}>{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                {shot && <ZoomableShot shot={shot} position={h.imagePosition} />}
              </Reveal>
            );
          })}
        </ol>
        {project.moreHighlights && project.moreHighlights.length > 0 && (
          <details className="group/more mt-6 rounded-2xl border border-border bg-surface">
            <summary className="cursor-pointer list-none px-6 py-4 text-sm font-semibold text-muted transition-colors hover:text-foreground">
              구현 더 보기 ({project.moreHighlights.length})
              <span aria-hidden className="ml-1 inline-block transition-transform group-open/more:rotate-180">
                ⌄
              </span>
            </summary>
            <ul className="space-y-5 border-t border-border px-6 py-5">
              {project.moreHighlights.map((note) => (
                <li key={note.title}>
                  <p className="font-semibold">{note.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/85">{note.description}</p>
                </li>
              ))}
            </ul>
          </details>
        )}
      </Section>

      {project.troubleshooting && project.troubleshooting.length > 0 && (
        <Section title="트러블슈팅">
          <ol className="space-y-4">
            {project.troubleshooting.map((t) => (
              <Reveal as="li" key={t.title} className="border-l-2 border-accent/60 pl-5">
                <p className="font-semibold">{t.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{t.description}</p>
              </Reveal>
            ))}
          </ol>
        </Section>
      )}

      {project.lessons && project.lessons.length > 0 && (
        <Section title="배운 점">
          <ul className="space-y-2">
            {project.lessons.map((lesson) => (
              <li key={lesson} className="leading-relaxed text-foreground/90">
                — {lesson}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {slides.length > 0 && (
        <Section title="화면 둘러보기">
          <Carousel screenshots={slides} />
        </Section>
      )}

      {nextPlanets.length > 0 && (
        <section className="relative mt-24 py-16 text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#06070d]"
          >
            <Starfield seed={47} count={60} nebula={false} />
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
          </div>
          <Reveal className="relative">
            <p className="text-sm text-muted">다음 행성으로</p>
            <ul className="mt-10 flex flex-wrap justify-center gap-16">
              {nextPlanets.map((next) => (
                <li key={next.slug}>
                  <PlanetLink href={`/projects/${next.slug}`} className="group flex flex-col items-center">
                    <ProjectPlanet project={next} className="size-32 sm:size-40" />
                    <span
                      className="mt-8 text-xl font-bold transition-colors group-hover:text-[var(--next-light)]"
                      style={{ "--next-light": next.planet?.light ?? "var(--accent)" } as CSSProperties}
                    >
                      {next.title} 행성
                    </span>
                    <span className="mt-1 text-sm text-muted">{next.tagline}</span>
                  </PlanetLink>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <Reveal>
        <h2 className="text-xl font-bold">{title}</h2>
      </Reveal>
      <div className="mt-5">{children}</div>
    </section>
  );
}
