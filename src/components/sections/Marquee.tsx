import { MARQUEE } from "@/data/portfolio";

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0a0d0b] py-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max marquee-track gap-12 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-3xl font-medium tracking-tight text-white/25 md:text-5xl">
            {t}
            <span className="h-2.5 w-2.5 rotate-45 bg-lime/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
