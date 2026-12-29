import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { gmailComposeUrl, profile } from "@/lib/data";
import { Reveal } from "./ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-surface-muted/70">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-line bg-panel px-8 py-14 text-center sm:px-14">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-200">
              Get in touch
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-panel-fg sm:text-4xl">
              Open to backend and full-stack engineering opportunities
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-panel-fg-muted">
              If you are building something where data integrity, clean architecture and
              reliable automation matter, I would be glad to talk.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg bg-panel-fg px-5 py-3 text-sm font-medium text-panel transition-colors duration-200 hover:bg-accent-600 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden />
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border border-panel-fg/20 px-5 py-3 text-sm font-medium text-panel-fg transition-colors duration-200 hover:border-panel-fg/50"
              >
                <Linkedin className="h-4 w-4" aria-hidden />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
