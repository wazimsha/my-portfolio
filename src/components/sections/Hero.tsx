"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, Download } from "lucide-react";
import { PROFILE, STATS } from "@/data/portfolio";
import { Counter } from "@/components/fx/Counter";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center">
      <div className="h-40 w-40 animate-pulse rounded-full bg-lime/10 blur-2xl" />
    </div>
  ),
});

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden pt-28">
      {/* backdrop */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute left-1/2 top-[30%] h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-lime/20 blur-[160px] lg:left-[68%]" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-teal-500/10 blur-[140px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 pt-6 lg:pt-0">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.06] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-lime"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            Shopify Plus · Project Lead
          </motion.p>

          <h1 className="font-display text-[15vw] font-semibold leading-[0.88] tracking-[-0.04em] text-white sm:text-[11vw] lg:text-[7.4rem]">
            {["Senior", "Shopify", "Developer"].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={i === 1 ? "block text-gradient" : "block"}
                  initial={{ y: "110%", rotateX: -60 }}
                  animate={{ y: "0%", rotateX: 0 }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.12, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/60"
          >
            I&apos;m <span className="font-medium text-white">{PROFILE.name}</span>. {PROFILE.headline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-4 text-sm font-semibold text-[#08110a] shadow-[0_0_40px_-8px_rgba(149,191,71,0.8)] transition hover:shadow-[0_0_60px_-4px_rgba(149,191,71,0.9)]"
            >
              Explore my work
              <ArrowDownRight className="h-4 w-4 transition group-hover:rotate-[-45deg]" />
            </a>
            <a
              href={PROFILE.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: sceneY, scale: sceneScale }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.2 }}
          className="relative -mx-6 h-[460px] sm:h-[560px] lg:mx-0 lg:h-[680px]"
        >
          <HeroScene />
          {/* floating glass chips over the 3D scene */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.9, ease }}
            className="glass absolute right-4 top-10 rounded-2xl px-4 py-3 lg:right-0"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">Leading now</p>
            <p className="font-display text-xl font-semibold text-white">5 enterprise stores</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.9, ease }}
            className="glass absolute bottom-16 left-4 rounded-2xl px-4 py-3 lg:left-0"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">Stack</p>
            <p className="font-display text-base font-semibold text-white">Liquid · Remix · Hydrogen</p>
          </motion.div>
        </motion.div>
      </div>

      {/* stats strip */}
      <div className="mx-auto mt-4 max-w-7xl px-6 pb-16">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.1, duration: 0.8, ease }}
              className="bg-[#080b09] p-6 md:p-8"
            >
              <p className="font-display text-4xl font-semibold text-white md:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/50">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
