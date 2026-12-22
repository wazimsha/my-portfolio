import { BUILDS } from "@/data/portfolio";
import { Tilt } from "@/components/fx/Tilt";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeading } from "@/components/fx/SectionHeading";

export function Builds() {
  return (
    <section id="builds" className="relative mx-auto max-w-7xl px-6 py-32">
      <SectionHeading
        eyebrow="Apps · APIs · Automation"
        title={
          <>
            Beyond the theme:
            <br />
            <span className="text-white/40">apps and systems I&apos;ve built.</span>
          </>
        }
        intro="Embedded Shopify apps, Admin API pipelines, headless storefronts and AI-powered automation that take repetitive work off merchants' plates."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {BUILDS.map((b, i) => (
          <Reveal key={b.title} delay={0.06 * i} className={i === 0 ? "lg:col-span-2" : ""}>
            <Tilt max={9}>
              <article
                className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-8"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div aria-hidden className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
                <span
                  aria-hidden
                  className="absolute -right-4 -top-10 font-display text-[9rem] font-bold leading-none text-white/[0.03] transition-colors duration-700 group-hover:text-lime/[0.08]"
                >
                  0{i + 1}
                </span>
                <div style={{ transform: "translateZ(30px)" }} className="relative">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">{b.kicker}</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">{b.title}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-white/60">{b.description}</p>
                </div>
                <div style={{ transform: "translateZ(45px)" }} className="relative mt-auto pt-8">
                  {b.highlight && (
                    <p className="mb-4 inline-flex rounded-full bg-lime/10 px-3 py-1 text-xs font-semibold text-lime">
                      {b.highlight}
                    </p>
                  )}
                  <ul className="flex flex-wrap gap-2">
                    {b.stack.map((t) => (
                      <li key={t} className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-white/70">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
