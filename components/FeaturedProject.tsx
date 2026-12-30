import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { featuredProject, projects } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Pill } from "./ui/Badge";
import { ImageSlider } from "./ui/ImageSlider";
import { ZoomableImage } from "./ui/ZoomableImage";

const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  trending: TrendingUp,
  layers: Layers,
  check: CheckCircle2,
};

export function FeaturedProject() {
  return (
    <Section
      id="project"
      eyebrow="Featured work"
      title="Projects"
      description="One project shown in depth, followed by recent work across enterprise systems and interactive learning."
      muted
    >
      <div className="overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-line p-8 sm:p-10 lg:col-span-7 lg:border-r">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.16em] text-fg-subtle">
                {featuredProject.client} · {featuredProject.date}
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                {featuredProject.title}
              </h3>
              <p className="mt-2 text-base font-medium text-accent">
                {featuredProject.subtitle}
              </p>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-fg-muted">
                {featuredProject.intro}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {featuredProject.stack.map((tech) => (
                  <Pill key={tech}>{tech}</Pill>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
              {featuredProject.pillars.map((pillar, i) => {
                const Icon = icons[pillar.icon] ?? CheckCircle2;
                return (
                  <Reveal key={pillar.title} delay={i * 0.07} className="bg-surface p-6">
                    <Icon className="h-5 w-5 text-accent" aria-hidden />
                    <h4 className="mt-4 text-sm font-semibold text-fg">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                      {pillar.body}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-6 bg-surface-muted/70 p-8 sm:p-10 lg:col-span-5">
            <Reveal>
              <figure>
                <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.05),0_10px_28px_-14px_rgba(0,0,0,0.25)]">
                  {/* Browser chrome so the screenshot reads as a shipped product. */}
                  <div className="flex items-center gap-1.5 border-b border-line bg-surface-muted px-3.5 py-2.5">
                    <span className="h-2 w-2 rounded-full bg-line-strong" />
                    <span className="h-2 w-2 rounded-full bg-line-strong" />
                    <span className="h-2 w-2 rounded-full bg-line-strong" />
                  </div>
                  <ZoomableImage
                    src="/project-dashboard.png"
                    alt="Sales analytics dashboard showing actual revenue against an SES forecast, top products and branch contribution"
                    width={2538}
                    height={1342}
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="w-full object-cover object-left-top"
                  />
                </div>
                <figcaption className="mt-3 text-xs leading-relaxed text-fg-subtle">
                  Analytics dashboard — actual revenue against the SES forecast
                  projection, with per-product and per-branch breakdowns.
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <figure>
                <div className="overflow-hidden rounded-xl border border-line bg-surface p-2">
                  <ZoomableImage
                    src="/project-architecture.png"
                    alt="System architecture: client sends an HMAC-SHA256 signed request through the API gateway to the service layer and MySQL, branching to a data aggregator and SES forecasting module"
                    width={1024}
                    height={637}
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="aspect-[16/6] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-xs leading-relaxed text-fg-subtle">
                  Request path — every call is signature-verified before it reaches the
                  service layer.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>

      {projects.map((project) => (
        <article
          key={project.title}
          className="mt-6 overflow-hidden rounded-3xl border border-line bg-surface"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="border-line p-8 sm:p-10 lg:col-span-7 lg:border-r">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.16em] text-fg-subtle">
                  {project.context} · {project.date}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-fg-muted">
                  {project.intro}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Pill key={tech}>{tech}</Pill>
                  ))}
                </div>
              </Reveal>

              <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <li key={h.title}>
                    <h4 className="flex items-center gap-2.5 text-sm font-semibold text-fg">
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600"
                      />
                      {h.title}
                    </h4>
                    <p className="mt-2 pl-4 text-sm leading-relaxed text-fg-muted">
                      {h.body}
                    </p>
                  </li>
                ))}
              </ul>

              {project.link ? (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-9 inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent-600 hover:text-accent"
                >
                  {project.link.label}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              ) : null}
            </div>

            <div className="flex flex-col gap-6 bg-surface-muted/70 p-8 sm:p-10 lg:col-span-5">
              {project.images.length > 2 ? (
                <Reveal>
                  <ImageSlider
                    images={project.images}
                    label={`${project.title} screenshots`}
                    note={`${project.images.length} screenshots`}
                    slideClassName="w-[88%]"
                    controlsBelow
                  />
                </Reveal>
              ) : (
                project.images.map((image, i) => (
                  <Reveal key={image.src} delay={i * 0.08}>
                    <figure>
                      <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.05),0_10px_28px_-14px_rgba(0,0,0,0.25)]">
                        <ZoomableImage
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          sizes="(min-width: 1024px) 460px, 100vw"
                          className="h-auto w-full"
                        />
                      </div>
                      <figcaption className="mt-3 text-xs leading-relaxed text-fg-subtle">
                        {image.caption}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))
              )}
            </div>
          </div>
        </article>
      ))}
    </Section>
  );
}
