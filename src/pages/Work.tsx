import { useMemo, useState } from "react";
import clsx from "clsx";
import { projects, type ProjectCategory } from "../data/projects";
import { ProjectTile } from "../components/projects/ProjectCard";
import { ButtonLink } from "../components/ui/Button";
import { Reveal } from "../components/ui/Reveal";
import { SectionLabel } from "../components/ui/SectionLabel";
import { Seo } from "../components/seo/Seo";

const filters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "live", label: "Live sites" },
  { id: "client", label: "Client work" },
  { id: "ai", label: "AI platforms" },
  { id: "rd", label: "R&D" },
];

export function Work() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visible = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.categories.includes(filter));
  }, [filter]);

  return (
    <main className="page-shell">
      <Seo
        title="Selected work"
        path="/work"
        description="Selected work by Atharva Chavan, web developer & designer — production AI platforms, SEO directories, lead-generation sites and browser tools, each with a full case study and real screenshots."
        image="/assets/og-techxtreme.jpg"
      />
      <Reveal>
        <SectionLabel>Portfolio</SectionLabel>
        <h1 className="text-balance font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-tight tracking-tight">
          Real builds,
          <br />
          <span className="text-gradient">running in production.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-lg text-muted">
          {projects.length} projects across SEO directories, AI platforms, lead-generation tools and browser
          experiments. Each case study carries the brief, the stack, the screenshots and the outcome — filter by
          type, or open one straight away.
        </p>
      </Reveal>

      <Reveal className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-10">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={clsx(
              "rounded-full border px-5 py-2.5 text-sm font-semibold transition",
              filter === f.id
                ? "border-accent bg-accent text-bg"
                : "border-line text-muted hover:border-accent/40 hover:text-accent"
            )}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto font-mono text-xs uppercase tracking-widest text-muted" aria-live="polite">
          {visible.length} / {projects.length} builds
        </span>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {visible.map((p) => (
          <ProjectTile key={p.slug} project={p} />
        ))}
      </div>

      <Reveal className="mt-16 flex flex-wrap items-center gap-4 border-t border-line pt-10">
        <p className="max-w-sm text-sm text-muted">
          Got something similar in mind? I take one build at a time and reply to every serious enquiry.
        </p>
        <div className="ml-auto flex flex-wrap gap-3">
          <ButtonLink to="/contact">Start a project →</ButtonLink>
          <ButtonLink to="/about" variant="ghost">
            How I work →
          </ButtonLink>
        </div>
      </Reveal>
    </main>
  );
}
