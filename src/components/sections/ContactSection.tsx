import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export function ContactSection() {
  const email = "sharoonwazimk@gmail.com"; // Replace with your actual email
  const linkedInUrl = "https://www.linkedin.com/in/sharoon-wazim-k/"; // Replace with your LinkedIn URL

  return (
    <section id="contact" className="relative w-full py-24 px-4 md:px-8 overflow-hidden">
      
      {/* Cinematic Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/10 via-purple-500/10 to-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center justify-center text-center space-y-6 mb-16">
            
            {/* Pulsing Availability Status Indicator */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.15)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-emerald-400 tracking-wide uppercase">
                Available for New Roles
              </span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", letterSpacing: "0.02em" }}>
              Let&apos;s Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Together.</span>
            </h2>
            
            <p className="max-w-[500px] text-muted-foreground md:text-lg font-light leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Whether you have a massive enterprise project, a headless e-commerce vision, or just want to chat tech—my inbox is always open.
            </p>
          </div>
        </BlurFade>

        {/* ── Contact Action Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mx-auto relative z-20">
          
          {/* Card 1: Email */}
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <Link href={`mailto:${email}`} className="group relative flex flex-col items-center justify-center p-8 md:p-10 rounded-3xl border border-white/10 bg-white/5 dark:bg-black/40 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] hover:border-purple-500/50 overflow-hidden">
                {/* Glow Wash */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-white mb-2">Shoot me an Email</h3>
                    <p className="text-purple-300/80 font-mono text-sm tracking-tight">{email}</p>
                  </div>
                </div>
            </Link>
          </BlurFade>

          {/* Card 2: LinkedIn */}
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <Link href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="group relative flex flex-col items-center justify-center p-8 md:p-10 rounded-3xl border border-white/10 bg-white/5 dark:bg-black/40 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(56,189,248,0.2)] hover:border-blue-500/50 overflow-hidden">
                {/* Glow Wash */}
                <div className="absolute inset-0 bg-gradient-to-bl from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-white mb-2">Connect on LinkedIn</h3>
                    <p className="text-blue-300/80 text-sm">Let&apos;s expand the network</p>
                  </div>
                </div>
            </Link>
          </BlurFade>

        </div>

        {/* Minimal Footer Sign-off */}
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <div className="mt-24 text-center border-t border-white/5 pt-8">
            <p className="text-sm font-medium text-muted-foreground/60 uppercase tracking-widest">
              Built with React, Tailwind & Framer Motion
            </p>
            <p className="text-xs text-muted-foreground/40 mt-2">
              © 2026. All rights reserved.
            </p>
          </div>
        </BlurFade>

      </div>
    </section>
  );
}
