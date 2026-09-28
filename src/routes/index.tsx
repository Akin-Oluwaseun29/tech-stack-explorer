import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import portrait from "@/assets/akin-portrait.jpg";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const approaches = [
  ["Understand", "Clarify the business, the customer, the offer and the real commercial target."],
  ["Diagnose", "Find where attention, intent or revenue is leaking across the customer journey."],
  ["Strategize", "Build the message, channel and conversion plan around the highest-leverage opportunity."],
  ["Launch", "Turn the strategy into campaigns, creative and lifecycle experiences that can be tested."],
  ["Measure", "Read the signals that matter to the business—not vanity metrics in isolation."],
  ["Optimize", "Scale what compounds, repair what stalls and keep learning close to execution."],
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — ${profile.role}` },
      { name: "description", content: profile.tagline },
      { property: "og:title", content: `${profile.name} — ${profile.role}` },
      { property: "og:description", content: profile.tagline },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    updateArrows();
  }, []);

  const scrollByCard = (direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    const step = card ? card.clientWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <>
      <section className="page-shell grid min-h-[calc(100vh-5rem)] items-center gap-16 py-16 lg:grid-cols-[1.45fr_0.75fr] lg:py-20">
        <div className="reveal-up">
          <p className="eyebrow">Growth marketing × direct response</p>
          <h1 className="mt-7 max-w-4xl font-display text-[2.75rem] font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            I turn attention into customers — and customers into repeat revenue.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{profile.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/work">See my work <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/contact">Contact me</Link></Button>
          </div>
        </div>
        <figure className="reveal-up relative mx-auto w-full max-w-[430px] lg:mr-0">
          <span className="absolute -left-5 top-8 z-10 bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">01</span>
          <div className="border border-border bg-surface p-2">
            <img src={portrait} alt="Akin Oluwaseun" width={1200} height={1500} className="aspect-4/5 w-full object-cover" />
          </div>
          <figcaption className="mt-4 flex justify-between gap-4 text-xs font-semibold uppercase tracking-[0.1em]">
            <span>Akin Oluwaseun</span><span className="text-muted-foreground">Growth marketer / direct response</span>
          </figcaption>
        </figure>
      </section>

      <section className="bg-secondary text-secondary-foreground">
        <div className="page-shell section-space">
          <p className="eyebrow">01 — Philosophy</p>
          <div className="mt-12 max-w-5xl space-y-5 font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">
            <p>Good marketing gets attention.</p>
            <p className="text-secondary-foreground/50">Great marketing gives attention somewhere to go.</p>
            <p><span className="text-primary">That’s where</span> strategy, messaging, offers and conversion come together.</p>
          </div>
        </div>
      </section>

      <section id="services" className="page-shell section-space scroll-mt-24">
        <p className="eyebrow">02 — Services</p>
        <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">Built around the whole conversion journey.</h2>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">Strategy is only useful when it changes what the customer sees, feels and does next.</p>
        </div>
        <div className="mt-16 grid border-l border-t border-border sm:grid-cols-2">
          {profile.services.map((service, index) => (
            <article key={service.title} className={`group min-h-72 border-b border-r border-border p-7 transition-colors duration-300 hover:bg-secondary hover:text-secondary-foreground sm:p-9 ${index === profile.services.length - 1 ? "sm:col-span-2" : ""}`}>
              <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-16 font-display text-3xl font-semibold sm:text-4xl">{service.title}</h3>
              <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground transition-colors group-hover:text-secondary-foreground/70">{service.detail}</p>
              <ArrowRight className="mt-7 text-primary transition-transform group-hover:translate-x-2" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="bg-secondary text-secondary-foreground">
        <div className="page-shell section-space pb-0">
          <p className="eyebrow">03 — Selected work</p>
          <div className="mt-6 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">Here are my successful growth marketing campaigns</h2>
            <div className="flex shrink-0 gap-3">
              <button type="button" aria-label="Previous case studies" onClick={() => scrollByCard(-1)} disabled={!canPrev} className="flex size-12 items-center justify-center border border-secondary-foreground/30 transition-colors duration-300 hover:border-primary hover:bg-primary disabled:cursor-not-allowed disabled:opacity-30">
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next case studies" onClick={() => scrollByCard(1)} disabled={!canNext} className="flex size-12 items-center justify-center border border-secondary-foreground/30 transition-colors duration-300 hover:border-primary hover:bg-primary disabled:cursor-not-allowed disabled:opacity-30">
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <div
          ref={trackRef}
          onScroll={updateArrows}
          className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-24 pl-[max(2rem,calc((100vw_-_1240px)/2_+_2rem))] pr-[max(2rem,calc((100vw_-_1240px)/2_+_2rem))] [scroll-padding-left:max(2rem,calc((100vw_-_1240px)/2_+_2rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, index) => (
            <article key={project.slug} className="w-[82vw] max-w-[540px] shrink-0 snap-start sm:w-[540px]">
              <Link to="/work/$slug" params={{ slug: project.slug }} className="group block overflow-hidden bg-surface">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1280}
                  height={960}
                  loading={index === 0 ? undefined : "lazy"}
                  className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] ${index % 2 ? "aspect-[4/5]" : "aspect-[4/3]"}`}
                />
              </Link>
              <p className="eyebrow mt-7">{String(index + 1).padStart(2, "0")} — {project.client}</p>
              <p className="mt-3 text-sm text-secondary-foreground/55">{project.tags.join(" / ")}</p>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">{project.title}</h3>
              <p className="mt-4 max-w-md text-base leading-7 text-secondary-foreground/65">{project.summary}</p>
              <Link to="/work/$slug" params={{ slug: project.slug }} className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors hover:text-primary">View case study <ArrowRight className="size-4" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell section-space">
        <p className="eyebrow">04 — Approach</p>
        <div className="mt-6 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="max-w-lg font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">A clear path from problem to growth.</h2>
          <Accordion type="single" collapsible className="border-t border-border">
            {approaches.map(([title, detail], index) => (
              <AccordionItem value={title} key={title}>
                <AccordionTrigger className="py-7 hover:no-underline">
                  <span className="flex items-baseline gap-6 text-left"><span className="eyebrow">{String(index + 1).padStart(2, "0")}</span><span className="font-display text-2xl font-semibold uppercase sm:text-3xl">{title}</span></span>
                </AccordionTrigger>
                <AccordionContent className="pl-14 text-base leading-7 text-muted-foreground">{detail}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="contact" className="bg-secondary text-secondary-foreground">
        <div className="page-shell section-space">
          <p className="eyebrow">05 — Contact</p>
          <h2 className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-[1.04] sm:text-7xl">Have a growth problem worth solving?</h2>
          <p className="mt-7 max-w-xl text-lg leading-8 text-secondary-foreground/65">Bring the business challenge. We’ll work out where strategy, message and execution need to meet.</p>
          <div className="mt-12 flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-background hover:text-foreground"><a href={profile.bookingUrl} target="_blank" rel="noreferrer noopener">Book a 30-minute call <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="outline" className="border-secondary-foreground text-secondary-foreground hover:bg-background hover:text-foreground"><a href={`mailto:${profile.email}`}>Email me</a></Button>
          </div>
        </div>
      </section>
    </>
  );
}