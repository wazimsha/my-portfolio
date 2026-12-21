import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: React.ReactNode; intro?: string }) {
  return (
    <Reveal className="mb-14 max-w-3xl">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-lime">
        <span className="h-px w-10 bg-lime/60" />
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-white/55">{intro}</p>}
    </Reveal>
  );
}
