import { Linkedin, Mail } from "lucide-react";
import { gmailComposeUrl, navLinks, profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold tracking-tight text-fg">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-fg-subtle">
            © {new Date().getFullYear()} — All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-fg-subtle transition-colors duration-200 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send an email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-fg-subtle transition-colors duration-200 hover:border-accent-600 hover:text-accent"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-fg-subtle transition-colors duration-200 hover:border-accent-600 hover:text-accent"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
