import { createFileRoute, Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import portrait from "@/assets/portrait.jpg";

const description = `About ${profile.name} — ${profile.role} based in ${profile.location}.`;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${profile.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `About — ${profile.name}` },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-24 sm:pt-32">
      <p className="eyebrow">About</p>
      <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        {profile.role}, based in {profile.location}
      </h1>

      <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_20rem]">
        <div className="hairline pt-6">
          <div className="max-w-2xl space-y-6">
            {profile.intro.map((p) => (
              <p key={p} className="text-base leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>

          <h2 className="mt-16 eyebrow">Experience</h2>
          <ul className="mt-6 divide-y divide-border">
            {profile.experience.map((e) => (
              <li key={e.period} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-4">
                <span className="eyebrow w-32 shrink-0">{e.period}</span>
                <span className="font-display text-xl">{e.title}</span>
                <span className="text-sm text-muted-foreground">{e.place}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 eyebrow">Skills</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <li key={s} className="border border-border px-3 py-1.5 text-sm text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="mt-16 inline-flex border-b border-primary pb-1 text-sm text-primary"
          >
            Work with me
          </Link>
        </div>

        <div>
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width={1200}
            height={1504}
            loading="lazy"
            className="w-full bg-surface object-cover"
          />
        </div>
      </div>
    </section>
  );
}
