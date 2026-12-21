import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Icons } from "@/components/icons";
import { Reveal } from "@/components/fx/Reveal";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden pb-10 pt-32">
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_bottom,rgba(149,191,71,0.22),transparent_65%)]" />
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-lime">
            <span className="h-px w-10 bg-lime/60" /> Contact
          </p>
          <h2 className="font-display text-[13vw] font-semibold leading-[0.9] tracking-[-0.04em] text-white md:text-[8.5rem]">
            Let&apos;s build your
            <br />
            <span className="text-gradient">next store.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex items-center justify-between rounded-[1.5rem] bg-lime p-7 text-[#08110a] transition hover:scale-[1.02]"
            >
              <span>
                <Mail className="mb-6 h-6 w-6" />
                <span className="block font-display text-2xl font-semibold">Email me</span>
                <span className="text-sm opacity-70">{PROFILE.email}</span>
              </span>
              <ArrowUpRight className="h-7 w-7 transition group-hover:rotate-45" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-[1.5rem] border border-white/15 p-7 text-white transition hover:bg-white/5"
            >
              <span>
                <Icons.linkedin className="mb-6 h-6 w-6" />
                <span className="block font-display text-2xl font-semibold">LinkedIn</span>
                <span className="text-sm text-white/50">sharoon-wazim-k</span>
              </span>
              <ArrowUpRight className="h-7 w-7 transition group-hover:rotate-45" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-[1.5rem] border border-white/15 p-7 text-white transition hover:bg-white/5"
            >
              <span>
                <Icons.github className="mb-6 h-6 w-6" />
                <span className="block font-display text-2xl font-semibold">GitHub</span>
                <span className="text-sm text-white/50">wazimsha</span>
              </span>
              <ArrowUpRight className="h-7 w-7 transition group-hover:rotate-45" />
            </a>
          </div>
        </Reveal>

        <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Senior Shopify Developer.</p>
          <p className="font-mono text-xs">Built with Next.js · React Three Fiber · Framer Motion</p>
        </footer>
      </div>
    </section>
  );
}
