"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Linkedin, Mail, MapPin, Printer } from "lucide-react";
import { gmailComposeUrl, profile, stats } from "@/lib/data";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };

  const item = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="top" className="relative pt-32 sm:pt-40">
      {/* Backdrop texture is owned globally by <SiteBackground />. */}
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 sm:pb-24 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-fg-muted">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-600 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-600" />
                </span>
                Available for engineering roles
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-subtle">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-7 text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 text-lg font-medium leading-snug text-fg-muted sm:text-xl"
            >
              {profile.role}
              <span className="mx-2.5 text-fg-faint">|</span>
              <span className="text-accent">{profile.tagline}</span>
            </motion.p>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted"
            >
              {profile.bio}
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 rounded-lg bg-fg px-5 py-3 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent-600"
              >
                View Experience
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent-600 hover:text-accent"
              >
                <Printer className="h-4 w-4" aria-hidden />
                Print CV
              </a>
              <div className="flex items-center gap-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong bg-surface text-fg-muted transition-colors duration-200 hover:border-accent-600 hover:text-accent"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send an email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong bg-surface text-fg-muted transition-colors duration-200 hover:border-accent-600 hover:text-accent"
                >
                  <Mail className="h-4.5 w-4.5" />
                </a>
              </div>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-12 grid max-w-sm grid-cols-2 gap-6 border-t border-line pt-8"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-fg">
                    {stat.value}
                  </dd>
                  <p className="mt-1 text-xs leading-snug text-fg-subtle">{stat.label}</p>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div variants={item} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              {/* Offset accent frame — depth without decoration. */}
              <span
                aria-hidden
                className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-2xl border border-accent-line sm:block"
              />

              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-muted shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_32px_-12px_rgba(0,0,0,0.18)]">
                <Image
                  src="/portrait.png"
                  alt={`Portrait of ${profile.name}`}
                  width={1024}
                  height={1536}
                  priority
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 100vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />

                {/* Name plate anchored to the image for an executive, credentialed feel. */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 pb-5 pt-14">
                  <p className="text-sm font-semibold tracking-tight text-white">
                    {profile.role}
                  </p>
                  {/* Sits on a photo gradient — stays light in both themes. */}
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-white/70">
                    Backend · Full-Stack
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
