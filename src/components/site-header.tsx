import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/about", label: "About", hash: undefined },
  { to: "/", label: "Services", hash: "services" },
  { to: "/work", label: "Work", hash: undefined },
  { to: "/contact", label: "Contact", hash: undefined },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="page-shell flex h-20 items-center justify-between">
        <Link to="/" className="font-display text-sm font-bold uppercase tracking-[0.08em]">
          {profile.name}
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            l.hash ? (
              <Link key={l.label} to="/" hash={l.hash} className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-primary">{l.label}</Link>
            ) : (
              <Link key={l.label} to={l.to} className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-xs font-semibold uppercase tracking-[0.08em] text-primary" }}>{l.label}</Link>
            )
          ))}
          <Button asChild size="default" className="ml-2 uppercase tracking-[0.06em]">
            <a href={profile.bookingUrl} target="_blank" rel="noreferrer noopener">Let's talk →</a>
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="eyebrow md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border px-5 py-5 md:hidden">
          <ul className="flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.to}>
                {l.hash ? (
                  <Link to="/" hash={l.hash} onClick={() => setOpen(false)} className="font-display text-2xl">{l.label}</Link>
                ) : (
                  <Link to={l.to} onClick={() => setOpen(false)} className="font-display text-2xl">{l.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
