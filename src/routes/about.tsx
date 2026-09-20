import { createFileRoute, Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import portrait from "@/assets/akin-portrait.jpg";

const description = `About ${profile.name} — ${profile.role} based in ${profile.location}.`;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${profile.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `About — ${profile.name}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <section className="page-shell section-space">
      <p className="eyebrow">01 — About</p>
      <h1 className="mt-7 max-w-4xl font-display text-5xl font-semibold uppercase leading-[1.04] sm:text-7xl">The marketer<br />behind the campaigns.</h1>

      <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_26rem]">
        <div className="hairline pt-6">
          <div className="max-w-2xl space-y-6">
            {profile.intro.map((p) => (
              <p key={p} className="text-lg leading-8 text-muted-foreground">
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
              className="mt-16 inline-flex border-b border-primary pb-1 text-sm font-semibold uppercase tracking-[0.08em] text-primary"
          >
            Work with me
          </Link>
        </div>

        <figure>
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width={1200}
            height={1504}
            loading="lazy"
            className="aspect-4/5 w-full border border-border bg-surface object-cover"
          />
          <figcaption className="mt-4 flex flex-col gap-1 text-xs font-semibold uppercase tracking-[0.1em]"><span>Akin Oluwaseun</span><span className="text-muted-foreground">Growth marketer / direct response</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
