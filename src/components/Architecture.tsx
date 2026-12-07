import type { Project } from "@/data/projects";

type Arch = NonNullable<Project["architecture"]>;

// Request flow as boxes and arrows; external APIs hang off the server box.
export default function Architecture({ architecture }: { architecture: Arch }) {
  const { flow, external, server } = architecture;
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {flow.map((node, i) => (
          <li key={node.title} className="contents">
            {i > 0 && (
              <span aria-hidden className="self-center text-muted md:px-1">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
            <div
              className={`flex-1 rounded-xl border p-4 ${
                node.title === server ? "border-accent/60 bg-accent/10" : "border-border bg-background/40"
              }`}
            >
              <p className="font-semibold">{node.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{node.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 border-t border-dashed border-border pt-5">
        <p className="text-xs text-muted">
          <span className="font-semibold text-accent">{server}</span>에서 호출하는 외부 API
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {external.map((api) => (
            <li key={api.title} className="rounded-xl border border-dashed border-border p-3">
              <p className="text-sm font-semibold">{api.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{api.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
