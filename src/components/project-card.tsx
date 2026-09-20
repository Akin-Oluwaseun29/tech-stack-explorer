import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className="group block"
    >
      <div className="overflow-hidden bg-surface">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1408}
          height={1056}
          loading={index === 0 ? undefined : "lazy"}
          className="aspect-4/3 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl font-semibold leading-tight transition-colors group-hover:text-primary sm:text-3xl">
          {project.title}
        </h3>
        <span className="eyebrow shrink-0">{project.year}</span>
      </div>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {project.summary}
      </p>
    </Link>
  );
}
