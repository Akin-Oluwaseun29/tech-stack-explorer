import { createFileRoute, Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";
import portrait from "@/assets/portrait.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — ${profile.role}` },
      { name: "description", content: profile.tagline },
      { property: "og:title", content: `${profile.name} — ${profile.role}` },
      { property: "og:description", content: profile.tagline },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.role,
          email: `mailto:${profile.email}`,
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-24 pb-20 text-center sm:pt-32">
        <img
          src={portrait}
          alt={`Portrait of ${profile.name}`}
          className="mx-auto h-48 w-48 rounded-full object-cover sm:h-56 sm:w-56"
        />
        <p className="eyebrow mt-10">{profile.available}</p>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
          {profile.role.split("&").map((part, i) => (
            <span key={part}>
              {i > 0 && <span className="italic text-primary"> &amp; </span>}
              {part.trim()}
            </span>
          ))}
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
          {profile.tagline}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/work"
            className="rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
          >
            See my works
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-border px-8 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
          >
            Contact me
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-6">
        <div className="hairline pt-6">
          <h2 className="eyebrow">What I do</h2>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {profile.services.map((s) => (
            <div key={s.title}>
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-6">
        <div className="hairline flex items-baseline justify-between pt-6">
          <h2 className="eyebrow">Selected work</h2>
          <Link
            to="/work"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            All projects
          </Link>
        </div>

        <div className="mt-12 grid gap-16 sm:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <div key={project.slug} className={i === 0 ? "sm:col-span-2" : undefined}>
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-6 pb-24">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          Let's talk about your project
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          {profile.available}. Send a note with what you're building, your timeline and
          roughly what you have to spend, and I'll reply within two working days.
        </p>

        <div className="hairline mt-16 bg-secondary/40 p-8 sm:p-10">
          <h2 className="eyebrow">Book a call</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            Want to talk it through first? Pick a time that suits you — a quick
            30 minutes is enough to see if we're a good fit.
          </p>
          <a
            href={profile.bookingUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-block rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {profile.bookingLabel} ↗
          </a>
        </div>

        <div className="mt-12 grid gap-12 sm:grid-cols-2">
          <div className="hairline pt-6">
            <h2 className="eyebrow">Email</h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 block font-display text-3xl transition-colors hover:text-primary sm:text-4xl"
            >
              {profile.email}
            </a>
            <p className="mt-4 text-sm text-muted-foreground">{profile.location}</p>
          </div>

          <div className="hairline pt-6">
            <h2 className="eyebrow">Elsewhere</h2>
            <ul className="mt-4 divide-y divide-border">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-between py-3 text-sm transition-colors hover:text-primary"
                  >
                    {s.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
