import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] flex items-center"
    >
      {/* Subtle grid texture background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient glow left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/[0.02] blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-0">

          {/* ── LEFT: Text content ── */}
          <div className="flex flex-col gap-6 md:max-w-[55%]">

            {/* Eyebrow label */}
            <BlurFade delay={BLUR_FADE_DELAY * 1}>
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-white/30" />
                <span
                  className="text-xs uppercase tracking-[0.25em] text-white/40 font-light"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  Portfolio 2025
                </span>
              </div>
            </BlurFade>

            {/* Name */}
            <BlurFade delay={BLUR_FADE_DELAY * 2}>
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-black leading-[0.95] tracking-tight text-white uppercase"
                style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", letterSpacing: "-0.01em" }}
              >
                {DATA.name.split(" ").map((word, i) => (
                  <span key={i} className="block">
                    {word}
                  </span>
                ))}
              </h1>
            </BlurFade>

            {/* Title */}
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <p
                className="text-xl sm:text-2xl lg:text-3xl text-white/60 font-light tracking-wide"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Senior Frontend Engineer
              </p>
            </BlurFade>

            {/* Divider */}
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="h-px w-16 bg-white/20" />
            </BlurFade>

            {/* Description */}
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <p
                className="text-sm sm:text-base text-white/40 max-w-[460px] leading-relaxed font-light"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {DATA.description}
              </p>
            </BlurFade>

            {/* Social links + CTA */}
            <BlurFade delay={BLUR_FADE_DELAY * 6}>
              <div className="flex items-center gap-5 mt-2">

                {/* LinkedIn */}
                <a
                  href={DATA.contact?.social?.LinkedIn?.url ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center w-10 h-10 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href={DATA.contact?.social?.GitHub?.url ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center w-10 h-10 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
                  aria-label="GitHub"
                >
                  <svg className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>

                {/* Divider */}
                <div className="h-5 w-px bg-white/10" />

                {/* CTA button */}
                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white border border-white/20 rounded-full hover:border-white/60 transition-all duration-300 hover:bg-white/5 overflow-hidden"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className="relative z-10">Get in touch</span>
                  <svg className="w-3.5 h-3.5 relative z-10 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </BlurFade>
          </div>

          {/* ── RIGHT: Avatar with animated rings ── */}
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <div className="relative flex-shrink-0 flex items-center justify-center">

              {/* Outermost slow pulse ring */}
              <div
                className="absolute rounded-full border border-white/5 animate-ping"
                style={{
                  width: 420,
                  height: 420,
                  animationDuration: "3.5s",
                  animationTimingFunction: "ease-out",
                }}
              />

              {/* Middle decorative ring */}
              <div
                className="absolute rounded-full border border-white/[0.07]"
                style={{ width: 360, height: 360 }}
              />

              {/* Inner glow ring */}
              <div
                className="absolute rounded-full border border-white/[0.12]"
                style={{ width: 300, height: 300 }}
              />

              {/* Rotating dashed accent ring */}
              <div
                className="absolute rounded-full"
                style={{
                  width: 336,
                  height: 336,
                  border: "1px dashed rgba(255,255,255,0.08)",
                  animation: "spin 20s linear infinite",
                }}
              />

              {/* Rotating dot accent */}
              <div
                className="absolute"
                style={{
                  width: 336,
                  height: 336,
                  animation: "spin 12s linear infinite reverse",
                }}
              >
                <div
                  className="absolute bg-white rounded-full"
                  style={{ width: 5, height: 5, top: -2.5, left: "50%", transform: "translateX(-50%)" }}
                />
              </div>

              {/* Avatar itself */}
              <div className="relative" style={{ width: 260, height: 260 }}>
                {/* Soft shadow beneath */}
                <div
                  className="absolute inset-0 rounded-full bg-white/[0.04] blur-xl"
                  style={{ transform: "scale(1.15)" }}
                />
                <Avatar
                  className="w-full h-full ring-1 ring-white/10"
                  style={{ borderRadius: "50%" }}
                >
                  <AvatarImage
                    alt={DATA.name}
                    src={DATA.avatarUrl}
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    style={{ borderRadius: "50%" }}
                  />
                  <AvatarFallback
                    className="bg-white/5 text-white/40 text-4xl font-bold"
                    style={{ borderRadius: "50%" }}
                  >
                    {DATA.initials}
                  </AvatarFallback>
                </Avatar>
              </div>

            </div>
          </BlurFade>

        </div>

        {/* Bottom scroll hint */}
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
            <span
              className="text-[10px] uppercase tracking-[0.2em] text-white"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Scroll
            </span>
            <div className="w-px h-8 bg-white animate-pulse" />
          </div>
        </BlurFade>
      </div>

      {/* Keyframe for spin */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@300;400&display=swap');

        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}