import { BadgeCheck } from "lucide-react";
import { certifications } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Credentials"
      title="Certifications"
      description="Independently assessed competency, verified by national and international bodies."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.08}>
            <div className="group flex h-full items-start gap-5 rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent-line">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-muted text-fg-subtle transition-colors duration-300 group-hover:border-accent-line group-hover:bg-accent-soft group-hover:text-accent">
                <BadgeCheck className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-base font-semibold leading-snug tracking-tight text-fg">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm text-fg-muted">{cert.issuer}</p>
                <p className="mt-3 text-xs text-fg-subtle">{cert.meta}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
