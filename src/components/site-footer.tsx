import { Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="mt-0 bg-secondary text-secondary-foreground">
      <div className="page-shell flex flex-col gap-10 py-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">{profile.available}</p>
          <Link
            to="/contact"
            className="mt-3 block font-display text-3xl font-semibold transition-colors hover:text-primary"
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
                className="text-sm text-secondary-foreground/60 transition-colors hover:text-primary"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="page-shell pb-8">
        <p className="text-xs text-secondary-foreground/50">
          © {new Date().getFullYear()} {profile.name}. {profile.location}.
        </p>
      </div>
    </footer>
  );
}
