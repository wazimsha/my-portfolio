"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { EXPERIENCE } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeading } from "@/components/fx/SectionHeading";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-6 py-32">
      <SectionHeading
        eyebrow="Experience"
        title={
          <>
            From intern to <span className="text-gradient">project lead</span>.
          </>
        }
      />

      <div ref={ref} className="relative">
        {/* progress rail */}
        <div className="absolute left-[11px] top-2 h-full w-px bg-white/10 md:left-[calc(30%+11px)]" />
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-[11px] top-2 h-full w-px origin-top bg-gradient-to-b from-lime via-lime to-teal-400 md:left-[calc(30%+11px)]"
        />

        <div className="space-y-16">
          {EXPERIENCE.map((r, i) => (
            <Reveal key={r.company} delay={0.05 * i}>
              <div className="relative grid gap-4 pl-12 md:grid-cols-[30%_1fr] md:gap-12 md:pl-0">
                <div className="md:pr-12 md:text-right">
                  <p className="font-mono text-sm text-white/50">{r.period}</p>
                  <p className="mt-1 font-display text-xl font-semibold text-white">{r.company}</p>
                  {r.current && (
                    <span className="mt-2 inline-flex rounded-full bg-lime/15 px-3 py-1 text-xs font-semibold text-lime">
                      Current
                    </span>
                  )}
                </div>
                <span
                  className={`absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-full border md:left-[30%] ${
                    r.current ? "border-lime bg-lime/20" : "border-white/20 bg-[#07090a]"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${r.current ? "bg-lime" : "bg-white/40"}`} />
                </span>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-7 md:ml-12">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">{r.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-white/60">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-lime/70" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <li key={t} className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[11px] text-white/60">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal>
        <div className="mt-16 flex flex-col gap-2 rounded-[1.5rem] border border-white/10 p-7 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-xl font-semibold text-white">B.E. Computer Science</p>
          <p className="text-white/50">Anna University · 2022</p>
        </div>
      </Reveal>
    </section>
  );
}
