import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";

const description = "Selected product design, brand identity and front-end projects.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: `Work — ${profile.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `Work — ${profile.name}` },
      { property: "og:description", content: description },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-24 sm:pt-32">
      <p className="eyebrow">Work</p>
      <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        Projects, start to finish
      </h1>
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      <div className="mt-16 grid gap-16 sm:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
