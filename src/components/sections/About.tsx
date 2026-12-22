import Image from "next/image";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Tilt } from "@/components/fx/Tilt";
import { Reveal } from "@/components/fx/Reveal";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <Tilt max={10} className="mx-auto max-w-md">
            <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-3 shadow-[0_40px_120px_-30px_rgba(149,191,71,0.35)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
                <Image
                  src={PROFILE.photo}
                  alt={`Portrait of ${PROFILE.name}`}
                  fill
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover object-[50%_30%]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090a] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-display text-2xl font-semibold text-white">{PROFILE.name}</p>
                  <p className="text-sm text-white/60">{PROFILE.roleLong}</p>
                </div>
              </div>
              {/* depth layers: these sit "above" the card in 3D */}
              <div
                style={{ transform: "translateZ(70px)" }}
                className="glass absolute -right-6 top-10 rounded-2xl px-4 py-3"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">Shopify</p>
                <p className="font-display text-lg font-semibold text-lime">Plus Expert</p>
              </div>
              <div
                style={{ transform: "translateZ(90px)" }}
                className="glass absolute -left-8 top-1/2 rounded-2xl px-4 py-3"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">Mentoring</p>
                <p className="font-display text-lg font-semibold text-white">2 developers</p>
              </div>
              <div
                style={{ transform: "translateZ(50px)" }}
                className="glass absolute -bottom-6 right-8 flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/80"
              >
                <MapPin className="h-4 w-4 text-lime" /> {PROFILE.location}
              </div>
            </div>
          </Tilt>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-lime">
              <span className="h-px w-10 bg-lime/60" /> About
            </p>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              Code on the store.
              <br />
              <span className="text-white/40">Calm on the client call.</span>
            </h2>
          </Reveal>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/60">
            {PROFILE.summary.map((p, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {[
                ["Themes", "Liquid · Dawn · OS 2.0"],
                ["Apps", "Remix · Polaris"],
                ["Headless", "Hydrogen · Oxygen"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="font-display text-lg font-semibold text-white">{k}</p>
                  <p className="mt-1 text-xs text-white/50">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
