"use client";

import { Bot, Code2, Plug, Server, ShoppingBag, Users } from "lucide-react";
import { SKILLS } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";
import { Tilt } from "@/components/fx/Tilt";
import { SectionHeading } from "@/components/fx/SectionHeading";

const ICONS = { bag: ShoppingBag, plug: Plug, code: Code2, server: Server, spark: Bot, team: Users } as const;

const RING = [
  "Liquid", "Shopify Plus", "Remix", "Hydrogen", "GraphQL", "Flow", "Metaobjects", "Polaris",
  "Storefront API", "Webhooks", "TypeScript", "BullMQ", "Oxygen", "Markets",
];

/** A ring of skills rotating in real CSS 3D space. */
function SkillRing() {
  const radius = 330;
  return (
    <div className="relative mx-auto mb-10 h-[200px] w-full max-w-4xl [perspective:1400px] max-md:scale-[0.6] md:h-[300px]" aria-hidden>
      <div className="absolute inset-0 grid place-items-center">
        <div className="h-24 w-24 rounded-full bg-lime/30 blur-3xl" />
      </div>
      <div className="absolute left-1/2 top-[38%] [transform-style:preserve-3d] [transform:rotateX(-12deg)]">
        <div className="spin-y [transform-style:preserve-3d]">
          {RING.map((s, i) => (
            <span
              key={s}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-lime/30 bg-[#0b0f0c]/90 px-5 py-2.5 font-mono text-base text-lime [backface-visibility:hidden]"
              style={{ transform: `rotateY(${(360 / RING.length) * i}deg) translateZ(${radius}px)` }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl overflow-x-clip px-6 py-32">
      <SectionHeading
        eyebrow="Capabilities"
        title={
          <>
            The full Shopify stack,
            <br />
            <span className="text-white/40">end to end.</span>
          </>
        }
      />
      <SkillRing />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((g, i) => {
          const Icon = ICONS[g.icon as keyof typeof ICONS];
          return (
            <Reveal key={g.group} delay={0.05 * i}>
              <Tilt max={7}>
                <div className="h-full rounded-[1.5rem] border border-white/10 bg-[#0b0e0c] p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime/10 text-lime">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">{g.group}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-white/70">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Tilt>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
