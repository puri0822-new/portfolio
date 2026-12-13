import type { CSSProperties } from "react";
import Link from "next/link";
import Astronaut from "@/components/Astronaut";
import CopyEmail from "@/components/CopyEmail";
import LaunchStage from "@/components/LaunchStage";
import PlanetLanding from "@/components/PlanetLanding";
import PlanetLink from "@/components/PlanetLink";
import ProjectCard from "@/components/ProjectCard";
import ProjectPlanet from "@/components/ProjectPlanet";
import Reveal from "@/components/Reveal";
import Rocket from "@/components/Rocket";
import Starfield from "@/components/Starfield";
import StackIcon from "@/components/StackIcon";
import { about, facts, focusStack, profile, timeline } from "@/data/profile";
import { projects } from "@/data/projects";

const heroDelay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

export default function Home() {
  return (
    <>
      <LaunchStage>
      <section className="sticky top-14 flex min-h-[calc(100svh-3.5rem)] items-center py-24 sm:py-32">
        {/* full-bleed so the circle is clipped by the viewport edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#06070d]"
        >
          <Starfield />
          <div className="hero-glow absolute -right-[16%] -top-[34%] size-[min(55vw,440px)] rounded-full bg-accent/50 blur-2xl" />
          <div className="absolute -right-[18%] -top-[36%] size-[min(55vw,440px)] rounded-full planet" />
          <div className="hero-glow hero-glow-late absolute -bottom-[40%] left-[10%] size-[min(36vw,260px)] rounded-full bg-accent/50 blur-2xl" />
          <div className="absolute -bottom-[42%] left-[8%] size-[min(36vw,260px)] rounded-full planet" />
          {/* drifts in the open space between the text and the big planet */}
          <div className="hero-in absolute right-[6%] top-[13%] w-16 sm:right-[30%] sm:top-[16%] sm:w-24" style={heroDelay(2200)}>
            <Astronaut />
          </div>
          {/* joins the hero sequence after the buttons */}
          <div className="hero-in absolute bottom-[14%] right-[12%] w-12 sm:right-[22%] sm:w-16" style={heroDelay(2600)}>
            <Rocket variant="launch" className="relative" />
          </div>
          {/* continues into the space above the about planet */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#06070d]" />
        </div>
        <div className="relative w-full">
          <p className="hero-in text-sm font-medium text-accent" style={heroDelay(0)}>
            {profile.role}
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
            <span className="hero-in block" style={heroDelay(720)}>
              안녕하세요, {profile.name}입니다.
            </span>
            <span className="hero-in block text-muted" style={heroDelay(1360)}>
              {profile.headline}
            </span>
          </h1>
          <div className="hero-in mt-8 flex gap-3" style={heroDelay(1960)}>
            <a
              href="#projects"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              프로젝트 보기
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-foreground/40"
            >
              GitHub
            </a>
          </div>
        </div>
        <a
          href="#about"
          aria-label="소개로 이동"
          className="hero-in absolute bottom-6 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-foreground sm:bottom-10"
          style={heroDelay(3300)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="launch-hide size-7 motion-safe:animate-bounce"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </a>
      </section>
      </LaunchStage>

      <PlanetLanding id="about" className="relative scroll-mt-14 pb-16 pt-[280px] sm:pt-[350px]">
        {/* the about section is a planet: space on top, curved surface below */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#06070d]"
        >
          <Starfield seed={7} count={70} nebula={false} className="absolute inset-x-0 top-0 h-[300px]" />
          <div className="planet-surface absolute bottom-0 left-1/2 top-[200px] w-[160vw] -translate-x-1/2 sm:top-[260px] sm:w-[130vw]">
            <span className="crater left-[38%] top-[90px] size-16" />
            <span className="crater left-[58%] top-[150px] size-9" />
            <span className="crater left-[30%] top-[260px] size-24" />
            <span className="crater left-[66%] top-[340px] size-20" />
            <span className="crater left-[45%] top-[520px] size-12" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#06070d]" />
        </div>
        {/* clipped sideways only: the rocket waits off to the right but still comes in from above */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-x-clip">
          <div className="absolute left-1/2 top-[200px] sm:top-[260px]">
            <Rocket variant="land" className="absolute top-0 w-12 -translate-x-1/2 -translate-y-[76%] sm:w-16" />
          </div>
        </div>
        <div className="relative">
          <div className="landing-content">
            <h2 className="text-2xl font-bold">소개</h2>
            <p className="mt-8 text-3xl font-bold leading-snug sm:text-4xl">
              {profile.motto.before}
              <br />
              <span className="text-accent">{profile.motto.highlight}</span>
              {profile.motto.after}
            </p>
            <p className="mt-5 max-w-3xl leading-relaxed text-foreground/90">{profile.intro}</p>
            <dl className="mt-8 grid gap-4 border-y border-border py-5 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs text-muted">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {about.map((item) => (
                <div key={item.title} className="h-full rounded-2xl border border-border bg-surface p-5">
                  <h3 className="text-sm font-semibold text-accent">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
          <Reveal as="div" className="mt-14">
            <h3 className="text-xl font-bold">이력</h3>
          </Reveal>
          <ol className="mt-6 space-y-5 border-l border-border pl-6">
            {timeline.map((item, i) => (
              <Reveal as="li" key={item.title} delay={80 + i * 60} className="relative">
                <span aria-hidden className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-accent" />
                <p className="text-xs text-muted">{item.date}</p>
                <p className="mt-1 text-sm font-semibold">
                  {"href" in item ? (
                    <Link href={item.href} className="transition-colors hover:text-accent">
                      {item.title} <span aria-hidden>→</span>
                    </Link>
                  ) : (
                    item.title
                  )}
                </p>
                {"detail" in item && <p className="mt-1 text-sm leading-relaxed text-foreground/80">{item.detail}</p>}
              </Reveal>
            ))}
          </ol>
          <Reveal as="div" className="mt-14">
            <h3 className="text-xl font-bold">사용해본 기술 스택</h3>
          </Reveal>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {focusStack.map((item, i) => (
              <Reveal as="li" key={item.name} delay={80 + i * 60} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6">
                <span className="flex items-center gap-2.5 text-sm font-semibold">
                  <StackIcon name={item.name} />
                  {item.name}
                </span>
                <span className="text-sm leading-relaxed">
                  <span className="text-foreground/90">{item.did}</span>
                  <span className="text-muted"> · {item.used}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </PlanetLanding>

      <section id="projects" className="relative scroll-mt-14 py-28">
        {/* back out in space after leaving the about planet */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#06070d]"
        >
          <Starfield seed={11} count={110} />
          <div className="planet absolute right-[14%] top-[14%] size-8 rounded-full opacity-30 blur-[1px]" />
          <div className="planet absolute bottom-[22%] left-[6%] size-5 rounded-full opacity-25 blur-[1px]" />
        </div>
        <Reveal className="relative text-center">
          <p className="text-sm font-medium text-accent">프로젝트</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">어느 행성에 가볼까요?</h2>
          <p className="mt-3 text-muted">행성을 누르면 그 프로젝트로 착륙합니다.</p>
        </Reveal>
        {/* planets float freely in space: big one upper left, the next lower right, and so on */}
        <ul className="relative mt-16 space-y-20 sm:mt-20 md:space-y-8">
          {featured.map((project, i) => {
            const right = i % 2 === 1;
            return (
              <Reveal as="li" key={project.slug} delay={150 + i * 250} className={right ? "flex justify-end" : "flex"}>
                <PlanetLink
                  href={`/projects/${project.slug}`}
                  className={`group flex max-w-2xl flex-col gap-8 md:flex-row md:items-center md:gap-20 ${
                    right ? "items-end text-right md:flex-row-reverse" : "items-start"
                  }`}
                >
                  <ProjectPlanet
                    project={project}
                    delay={i * -2400}
                    className={right ? "size-36 sm:size-48" : "size-44 sm:size-64"}
                  />
                  <div className="max-w-sm">
                    <h3 className="text-2xl font-bold transition-colors group-hover:text-accent">{project.title} 행성</h3>
                    <p className="mt-1 text-sm text-muted">{project.tagline}</p>
                    <p className="mt-4 leading-relaxed text-foreground/90">{project.summary}</p>
                    <span className="mt-5 inline-block text-sm font-semibold text-accent">
                      착륙하기{" "}
                      <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </PlanetLink>
              </Reveal>
            );
          })}
        </ul>
        {others.length > 0 && (
          <>
            <Reveal className="relative mt-16">
              <h2 className="text-2xl font-bold">그 외 프로젝트</h2>
            </Reveal>
            <div className="relative mt-8 space-y-10">
              {others.map((project, i) => (
                <Reveal key={project.slug}>
                  <ProjectCard project={project} reverse={i % 2 === 1} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>

      <section id="contact" className="relative scroll-mt-14 pb-16 pt-24 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#06070d]"
        >
          <Starfield seed={23} count={70} nebula={false} />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
        </div>
        <Reveal className="relative">
          {/* antenna sending out signal waves */}
          <div aria-hidden className="relative mx-auto flex size-28 items-center justify-center">
            <span className="signal-wave" />
            <span className="signal-wave [animation-delay:0.8s]" />
            <span className="signal-wave [animation-delay:1.6s]" />
            <svg
              viewBox="0 0 48 48"
              className="relative size-12 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M24 26v16M16 42h16" />
              <circle cx="24" cy="22" r="4" fill="currentColor" />
              <path d="M15 13a13 13 0 0 0 0 18M33 13a13 13 0 0 1 0 18" />
              <path d="M9 7a21 21 0 0 0 0 30M39 7a21 21 0 0 1 0 30" opacity="0.6" />
            </svg>
          </div>
          <p className="mt-6 text-sm font-medium text-accent">연락처</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">교신을 기다리고 있습니다</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/90">
            함께 다음 궤도를 그릴 팀을 찾고 있습니다. 함께 일할 기회나 프로젝트에 대한 질문은 언제든 편하게 연락 주세요.
          </p>
          <p className="mt-4 text-sm text-muted">{profile.availability}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="rounded-full px-5 py-2.5 text-sm font-semibold transition-colors bg-accent text-background hover:opacity-90">
              이메일 보내기
            </a>
            <CopyEmail email={profile.email} className="rounded-full px-5 py-2.5 text-sm font-semibold transition-colors border border-border hover:border-foreground/40" />
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-5 py-2.5 text-sm font-semibold transition-colors border border-border hover:border-foreground/40"
            >
              GitHub
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">{profile.email}</p>
          <a href="#" className="mt-16 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground">
            발사대로 돌아가기 <span aria-hidden>↑</span>
          </a>
        </Reveal>
      </section>
    </>
  );
}
