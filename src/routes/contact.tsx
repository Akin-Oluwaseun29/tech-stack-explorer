import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/profile";

const description = `Get in touch with ${profile.name} about design and front-end work.`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${profile.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `Contact — ${profile.name}` },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-24 sm:pt-32">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        Let's talk about your project
      </h1>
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
  );
}
