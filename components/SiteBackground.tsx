/**
 * Fixed, non-interactive page backdrop.
 * Three stacked layers, all low-contrast by design — texture that reads as
 * depth without ever competing with the content sitting on top of it.
 * Fixed rather than scrolling so it costs nothing to repaint.
 */
export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* 1 — dot matrix, fading out past the fold so lower sections stay calm */}
      <div className="absolute inset-0 bg-dots opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]" />

      {/**
       * 2 — two accent glows anchored near the hero.
       * No blur filter: a radial gradient is already a smooth falloff, and
       * stacking a 64px Gaussian on top of one is what turns light into smudge.
       * The shape is defined entirely by the colour stops, so it keeps a
       * readable core and a clean edge instead of dissolving into the page.
       */}
      <div
        className="absolute -top-48 right-[-10%] h-[560px] w-[560px]"
        style={{
          background:
            "radial-gradient(circle at center, var(--glow-core) 0%, var(--glow-a) 28%, var(--glow-edge) 52%, transparent 68%)",
        }}
      />
      <div
        className="absolute left-[-12%] top-[16%] h-[440px] w-[440px]"
        style={{
          background:
            "radial-gradient(circle at center, var(--glow-b) 0%, var(--glow-edge) 45%, transparent 66%)",
        }}
      />

      {/* 3 — fine film grain, keeps large flat areas from looking digital-flat */}
      <div
        className="absolute inset-0"
        style={{
          opacity: "var(--noise-opacity)",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
