import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import { getProject, projects } from "@/data/projects";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    const title = `${project.title} — ${profile.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:url", content: `/work/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/work/${params.slug}` }],
    };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="page-shell section-space">
      <Link to="/work" className="eyebrow transition-colors hover:text-foreground">
        ← Work
      </Link>

      <h1 className="mt-7 max-w-4xl font-display text-5xl font-semibold leading-[1.04] sm:text-7xl">
        {project.title}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
        {project.summary}
      </p>

      <img
        src={project.image}
        alt={project.imageAlt}
        width={1408}
        height={1056}
        className="mt-16 aspect-4/3 w-full bg-surface object-cover"
      />

      <div className="mt-16 grid gap-14 lg:grid-cols-[18rem_1fr]">
        <dl className="hairline space-y-6 pt-6">
          <div>
            <dt className="eyebrow">Year</dt>
            <dd className="mt-1 text-sm">{project.year}</dd>
          </div>
          <div>
            <dt className="eyebrow">Client</dt>
            <dd className="mt-1 text-sm">{project.client}</dd>
          </div>
          <div>
            <dt className="eyebrow">Role</dt>
            <dd className="mt-1 text-sm">{project.role}</dd>
          </div>
          <div>
            <dt className="eyebrow">Discipline</dt>
            <dd className="mt-1 text-sm">{project.tags.join(", ")}</dd>
          </div>
        </dl>

        <div className="hairline pt-6">
          <div className="max-w-2xl space-y-6">
            {project.body.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>

          <h2 className="mt-14 eyebrow">Outcomes</h2>
          <ul className="mt-5 space-y-3">
            {project.outcomes.map((o, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="text-primary">—</span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {next && (
        <div className="hairline mt-24 pt-6">
          <p className="eyebrow">Next project</p>
          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            className="mt-3 inline-block font-display text-4xl font-semibold transition-colors hover:text-primary sm:text-5xl"
          >
            {next.title}
          </Link>
        </div>
      )}
    </article>
  );
}
