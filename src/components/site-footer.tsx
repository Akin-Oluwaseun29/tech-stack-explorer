import { Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">{profile.available}</p>
          <Link
            to="/contact"
            className="mt-2 block font-display text-3xl text-foreground transition-colors hover:text-primary"
          >
            {profile.email}
          </Link>
        </div>
        <ul className="flex flex-wrap gap-5">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-8">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. {profile.location}.
        </p>
      </div>
    </footer>
  );
}
