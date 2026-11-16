import ProjectCard from "@/components/ProjectCard";
import { profile, skills } from "@/data/profile";
import { projects } from "@/data/projects";

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

export default function Home() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <p className="text-sm font-medium text-accent">{profile.role}</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
          안녕하세요, {profile.name}입니다.
          <br />
          <span className="text-muted">{profile.headline}</span>
        </h1>
        <div className="mt-8 flex gap-3">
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
      </section>

      <section id="about" className="scroll-mt-20 py-16">
        <h2 className="text-2xl font-bold">소개</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-foreground/90">{profile.intro}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-semibold text-muted">{group.category}</h3>
              <p className="mt-2">{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="scroll-mt-20 py-16">
        <h2 className="text-2xl font-bold">대표 프로젝트</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <h2 className="mt-16 text-2xl font-bold">그 외 프로젝트</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {others.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 py-16">
        <h2 className="text-2xl font-bold">연락처</h2>
        <p className="mt-4 text-foreground/90">함께 일할 기회나 프로젝트에 대한 질문은 언제든 환영합니다.</p>
        <ul className="mt-6 space-y-2">
          <li>
            <span className="inline-block w-20 text-muted">Email</span>
            <a href={`mailto:${profile.email}`} className="hover:text-accent">
              {profile.email}
            </a>
          </li>
          <li>
            <span className="inline-block w-20 text-muted">GitHub</span>
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent">
              {profile.github.replace("https://", "")}
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
