import { ArrowUpRight } from "lucide-react";
import { STORES } from "@/data/portfolio";
import { Tilt } from "@/components/fx/Tilt";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeading } from "@/components/fx/SectionHeading";
import { cn } from "@/lib/utils";

export function Stores() {
  return (
    <section id="work" className="relative mx-auto max-w-7xl px-6 py-32">
      <SectionHeading
        eyebrow="Currently leading · Codilar Technologies"
        title={
          <>
            Five enterprise stores.
            <br />
            <span className="text-gradient">One lead developer.</span>
          </>
        }
        intro="Leading delivery for global retail brands on Shopify and Shopify Plus: client communication, architecture, custom themes, automation and a team of developers, all running at the same time."
      />

      <div className="grid gap-6 md:grid-cols-6">
        {STORES.map((s, i) => (
          <Reveal
            key={s.name + s.region}
            delay={0.06 * i}
            className={cn(i < 2 ? "md:col-span-3" : "md:col-span-2")}
          >
            <Tilt max={8}>
              <article
                className="group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0e0c] p-7"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* brand light */}
                <div
                  aria-hidden
                  className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
                  style={{ background: `radial-gradient(circle, ${s.accent[0]}, transparent 70%)` }}
                />
                {/* mini storefront mock */}
                <div
                  style={{ transform: "translateZ(40px)" }}
                  className="relative mb-8 overflow-hidden rounded-xl border border-white/10 bg-black/40"
                >
                  <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="ml-3 h-3 flex-1 rounded-full bg-white/[0.06]" />
                  </div>
                  <div
                    className="relative flex h-28 items-end p-4"
                    style={{ background: `linear-gradient(135deg, ${s.accent[1]}, #0b0e0c 80%)` }}
                  >
                    <div className="absolute right-4 top-4 grid grid-cols-3 gap-1.5">
                      {Array.from({ length: 6 }).map((_, k) => (
                        <span key={k} className="h-5 w-5 rounded bg-white/10" />
                      ))}
                    </div>
                    <span className="font-display text-2xl font-bold uppercase tracking-tight text-white/90">
                      {s.name}
                    </span>
                  </div>
                </div>

                <div style={{ transform: "translateZ(25px)" }} className="relative mt-auto">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: s.accent[0] }}>
                    {s.tag}
                  </p>
                  <h3 className="mt-2 flex items-start justify-between gap-4 font-display text-3xl font-semibold tracking-tight text-white">
                    <span>
                      {s.name}
                      <span className="mt-1 block text-base font-normal tracking-normal text-white/45">{s.region}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-white/30 transition group-hover:rotate-45 group-hover:text-white" />
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <li key={p} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}

        <Reveal delay={0.3} className="md:col-span-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] border border-lime/20 bg-lime/[0.05] p-8 md:flex-row md:items-center">
            <p className="max-w-2xl text-lg text-white/70">
              Weekly client meetings, requirement gathering, timelines and risk management, plus code reviews and pre-release QA for a team of two.
            </p>
            <a href="#contact" className="shrink-0 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-[#08110a]">
              Discuss a project
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
