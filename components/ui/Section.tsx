import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  /** Alternating band background for visual rhythm. */
  muted?: boolean;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  muted = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={muted ? "border-y border-line bg-surface-muted/70" : ""}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-relaxed text-fg-muted">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
