import { PROCESS } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeading } from "@/components/fx/SectionHeading";

export function Process() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-32">
      <SectionHeading eyebrow="How I lead a project" title={<>Discover. Architect. Build. Ship.</>} />
      <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 md:grid-cols-4">
        {PROCESS.map((p, i) => (
          <Reveal key={p.step} delay={0.08 * i} className="h-full">
            <div className="group relative h-full bg-[#080b09] p-8 transition-colors duration-500 hover:bg-[#0c120d]">
              <p className="font-display text-6xl font-semibold text-white/10 transition-colors duration-500 group-hover:text-lime/40">
                {p.step}
              </p>
              <h3 className="mt-6 font-display text-2xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/55">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
