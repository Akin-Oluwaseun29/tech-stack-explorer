import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const description = "Email, paid media and creative strategy case studies built around commercial outcomes.";

export const Route = createFileRoute("/work/")({
  head: () => ({ meta: [
    { title: `Work — ${profile.name}` }, { name: "description", content: description },
    { property: "og:title", content: `Work — ${profile.name}` }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: WorkIndex,
});

function WorkIndex() {
  return (
    <div>
      <header className="page-shell section-space pb-16">
        <p className="eyebrow">Selected work</p>
        <h1 className="mt-7 max-w-4xl font-display text-5xl font-semibold leading-[1.04] sm:text-7xl">Campaigns designed to move people and numbers.</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>
      </header>
      <section className="page-shell pb-32">
        <div className="space-y-28">
          {projects.map((project, index) => (
            <article key={project.slug} className="grid items-center gap-9 border-t border-border pt-10 lg:grid-cols-12">
              <Link to="/work/$slug" params={{ slug: project.slug }} className={`group overflow-hidden bg-surface ${index % 3 === 1 ? "lg:col-span-5 lg:col-start-2" : "lg:col-span-7"} ${index % 2 ? "lg:order-2" : ""}`}>
                <img src={project.image} alt={project.imageAlt} className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] ${index % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"}`} />
              </Link>
              <div className="lg:col-span-5 lg:px-8">
                <p className="eyebrow">{String(index + 1).padStart(2, "0")} — {project.client}</p>
                <p className="mt-4 text-sm text-muted-foreground">{project.tags.join(" / ")}</p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">{project.title}</h2>
                <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">{project.summary}</p>
                <Link to="/work/$slug" params={{ slug: project.slug }} className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] hover:text-primary">View case study <ArrowRight className="size-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}