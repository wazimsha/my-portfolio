import BlurFade from "@/components/magicui/blur-fade";

const BLUR_FADE_DELAY = 0.04;

const highlights = [
  {
    title: "Performance Optimization",
    description: "Code splitting, lazy loading & memoization resulting in up to 30% faster load times.",
    icon: (
      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: "from-blue-500/10 to-cyan-500/10",
    borderColor: "border-blue-500/20 group-hover:border-blue-500/50"
  },
  {
    title: "Seamless Integrations",
    description: "Robust data flow utilizing REST APIs, GraphQL, and Together AI for smart automation.",
    icon: (
      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    gradient: "from-emerald-500/10 to-teal-500/10",
    borderColor: "border-emerald-500/20 group-hover:border-emerald-500/50"
  },
  {
    title: "Shopify Ecosystem",
    description: "Expertise in custom apps, Polaris design system, and headless Hydrogen storefronts.",
    icon: (
      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    gradient: "from-purple-500/10 to-fuchsia-500/10",
    borderColor: "border-purple-500/20 group-hover:border-purple-500/50"
  },
];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "10+", label: "Projects Shipped" },
  { value: "30%", label: "Faster Load Times" },
];

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-20 px-4 md:px-8">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none opacity-50" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center justify-center text-center space-y-3 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", letterSpacing: "0.05em" }}>
              ABOUT ME
            </h2>
            <div className="h-1 w-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
          </div>
        </BlurFade>

        {/* Main Glass Concept */}
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="relative rounded-3xl border border-white/10 bg-white/5 dark:bg-black/40 backdrop-blur-xl shadow-2xl p-8 md:p-10 lg:p-12 overflow-hidden">
            
            {/* Top Shine Effect */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

              {/* ── LEFT: The Rewritten Professional Bio ── */}
              <div className="lg:col-span-3 space-y-6">
                <h3 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 tracking-tight leading-snug">
                  Passionate about building things that work <span className="text-cyan-400">beautifully.</span>
                </h3>

                <div className="space-y-4 text-muted-foreground/90 text-sm sm:text-base leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  <p>
                    I&apos;m a Frontend Developer based in Kerala, India, with over 3 years of experience building scalable, high-performance web applications. Specializing in React, TypeScript, and Tailwind CSS, I have deep expertise in the Shopify ecosystem—from custom app development to headless commerce with Hydrogen.
                  </p>
                  <p>
                    I thrive at the intersection of clean architecture and intuitive user experiences. My work spans optimizing core frontend performance, seamlessly integrating GraphQL/REST APIs, and wiring up next-generation AI workflows using Together AI to automate complex processes.
                  </p>
                  <p>
                    Beyond writing code, I am a collaborative team player fluent in agile methodologies. Whether leading code reviews, speaking publicly, or managing technical events, I bring both deep technical execution and strong communication to every project I join.
                  </p>
                </div>
              </div>

              {/* ── RIGHT: Stats Grid ── */}
              <div className="lg:col-span-2 flex flex-col justify-center gap-4">
                {stats.map((stat, idx) => (
                  <BlurFade key={stat.label} delay={BLUR_FADE_DELAY * (6 + idx)}>
                    <div className="group flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 p-5 md:p-6 shadow-lg">
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider group-hover:text-white transition-colors">
                        {stat.label}
                      </p>
                      <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                        {stat.value}
                      </p>
                    </div>
                  </BlurFade>
                ))}
              </div>

            </div>

            {/* Divider */}
            <hr className="border-white/10 my-10 md:my-12" />

            {/* ── BOTTOM: Highlights ── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {highlights.map((item, idx) => (
                <BlurFade key={item.title} delay={BLUR_FADE_DELAY * (8 + idx)}>
                  <div className={`group flex flex-col h-full rounded-2xl border ${item.borderColor} bg-gradient-to-br ${item.gradient} p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl`}>
                    
                    {/* Icon Header */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10">
                        {item.icon}
                      </div>
                      <h4 className="text-base font-bold text-foreground/90 tracking-wide">
                        {item.title}
                      </h4>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-auto">
                      {item.description}
                    </p>
                  </div>
                </BlurFade>
              ))}
            </div>

          </div>
        </BlurFade>

      </div>
    </section>
  );
}
