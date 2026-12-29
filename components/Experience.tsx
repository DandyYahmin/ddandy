"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Building2, ChevronDown } from "lucide-react";
import { experiences } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { ZoomableImage } from "./ui/ZoomableImage";

export function Experience() {
  // Most recent role expanded by default; any card can be toggled independently.
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]);
  const reduceMotion = useReducedMotion();

  const toggle = (index: number) =>
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );

  return (
    <Section
      id="experience"
      eyebrow="Career"
      title="Work experience"
      description="Roles where I owned architecture, data integrity and the business logic that other teams depend on."
    >
      <ol className="relative">
        {/* Continuous timeline rail, hidden on small screens. */}
        <span
          aria-hidden
          className="absolute left-[15px] top-3 hidden h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-line via-line to-transparent sm:block"
        />

        {experiences.map((exp, index) => {
          const isOpen = openIndexes.includes(index);
          const panelId = `experience-panel-${index}`;

          return (
            <li key={exp.company} className="relative sm:pl-14">
              <Reveal delay={index * 0.06}>
                {/* Timeline node */}
                <span
                  aria-hidden
                  className={`absolute left-0 top-8 hidden h-8 w-8 items-center justify-center rounded-full border bg-surface sm:flex ${
                    exp.current
                      ? "border-accent-600 text-accent"
                      : "border-line text-fg-faint"
                  }`}
                >
                  <Building2 className="h-3.5 w-3.5" />
                </span>

                <div
                  className={`mb-5 overflow-hidden rounded-2xl border bg-surface transition-colors duration-300 ${
                    isOpen ? "border-line-strong" : "border-line"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-start justify-between gap-6 p-6 text-left transition-colors duration-200 hover:bg-surface-hover sm:p-7"
                  >
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="text-lg font-semibold tracking-tight text-fg">
                          {exp.company}
                        </span>
                        {exp.current ? (
                          <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-accent-700">
                            Present
                          </span>
                        ) : null}
                      </span>

                      <span className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
                        <span className="font-medium text-fg-muted">{exp.role}</span>
                        <span className="text-fg-faint">·</span>
                        <span className="text-fg-subtle">{exp.employment}</span>
                        <span className="text-fg-faint">·</span>
                        <span className="text-xs text-fg-subtle">
                          {exp.period}
                        </span>
                      </span>

                      <span className="mt-4 block max-w-2xl text-sm leading-relaxed text-fg-muted">
                        {exp.summary}
                      </span>
                    </span>

                    <span
                      className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 border-accent-600 bg-accent-600 text-white"
                          : "border-line text-fg-subtle"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        key="panel"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-line-soft px-6 pb-7 pt-6 sm:px-7">
                          <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                            {exp.highlights.map((h) => (
                              <div key={h.title}>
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
                              </div>
                            ))}
                          </div>

                          {exp.images ? (
                            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-line-soft pt-6 md:grid-cols-3">
                              {exp.images.map((image) => (
                                <figure key={image.src}>
                                  <div className="overflow-hidden rounded-lg border border-line bg-surface-muted">
                                    <ZoomableImage
                                      src={image.src}
                                      alt={image.alt}
                                      width={image.width}
                                      height={image.height}
                                      sizes="(min-width: 768px) 300px, 50vw"
                                      className="aspect-[2/1] w-full object-cover"
                                    />
                                  </div>
                                  <figcaption className="mt-2 text-xs leading-relaxed text-fg-subtle">
                                    {image.caption}
                                  </figcaption>
                                </figure>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
