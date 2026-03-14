import BlurFade from "@/components/magicui/blur-fade";
import '../../app/globals.css';
import bg from '../../../public/bg-gradient.svg';
import Image from 'next/image';

const BLUR_FADE_DELAY = 0.04;

export function WorkExperienceSection() {
  // Condensed and categorized skills
  const skills = [
    "React", "TypeScript", "Tailwind CSS", "NextUI", "Shopify Polaris", 
    "GraphQL", "Node.js", "PostgreSQL", "Optimizely", "Sitecore", "Together AI"
  ];

  // Synthesized experience into strong, thematic highlights
  const highlights = [
    {
      title: "Frontend & Performance Optimization",
      desc: "Optimized React applications utilizing code splitting, lazy loading, and memoization, reducing page load times by up to 30%. Built scalable modern UI components using Storybook, NextUI, and Tailwind CSS for the NXA Project.",
      gradient: "from-blue-500/10 to-transparent hover:from-blue-500/20 hover:to-blue-500/5",
      borderColor: "border-blue-500/20 hover:border-blue-500/50",
      iconColor: "text-blue-400"
    },
    {
      title: "Enterprise CMS & Client Integrations",
      desc: "Enhanced UI/UX for major live projects (LEGRAND AV, LPSRE, ADI GLOBAL). Integrated robust frontends with enterprise-level CMS platforms like Sitecore and Optimizely PaaS for seamless usability.",
      gradient: "from-purple-500/10 to-transparent hover:from-purple-500/20 hover:to-purple-500/5",
      borderColor: "border-purple-500/20 hover:border-purple-500/50",
      iconColor: "text-purple-400"
    },
    {
      title: "Shopify & Headless E-commerce",
      desc: "Spearheaded frontend development for the SPECX Shopify App using Polaris. Collaborated on headless storefronts and maintained vast systems for catalog imports, bulk updates, and inventory management.",
      gradient: "from-emerald-500/10 to-transparent hover:from-emerald-500/20 hover:to-emerald-500/5",
      borderColor: "border-emerald-500/20 hover:border-emerald-500/50",
      iconColor: "text-emerald-400"
    },
    {
      title: "Full-Stack Automation & AI",
      desc: "Integrated Together AI to automate product description generation and drive advanced AI error analysis modules. Managed scalable backend workflows utilizing Node.js, BullMQ, and PostgreSQL.",
      gradient: "from-orange-500/10 to-transparent hover:from-orange-500/20 hover:to-orange-500/5",
      borderColor: "border-orange-500/20 hover:border-orange-500/50",
      iconColor: "text-orange-400"
    }
  ];

  return (
    <section id="experience" className="relative w-full py-12 md:py-20">
      {/* Background Glow Effect */}
      <div className="absolute w-[600px] h-[600px] opacity-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] pointer-events-none hidden md:block mix-blend-screen">
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <Image 
            src={bg} 
            alt="Background Glow" 
            className="w-full h-full object-cover" 
            priority
          />
        </BlurFade>
      </div>

      <div className="flex flex-col gap-y-10 relative z-10 w-full max-w-5xl mx-auto px-4 md:px-0">
        
        {/* Section Header */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col space-y-3 items-start">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Work Experience
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-[600px]">
              My professional journey in building scalable, performance-driven web applications and robust e-commerce architectures.
            </p>
          </div>
        </BlurFade>

        {/* The Premium Single Experience Card */}
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="group relative rounded-3xl border border-white/10 bg-white/5 dark:bg-black/40 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-white/20">
            {/* Animated top gradient line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 opacity-60 rounded-t-3xl transition-opacity duration-500 group-hover:opacity-100"></div>
            
            <div className="p-6 sm:p-8 md:p-10">
              {/* Header inside Card */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
                <div className="space-y-1.5">
                  <h3 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                    Associate Software Engineer
                  </h3>
                  <div className="flex items-center gap-2">
                    <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-semibold text-lg">
                      Nishtech Digital India Pvt Ltd
                    </p>
                  </div>
                </div>
                <div>
                  <div className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-400 whitespace-nowrap shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse mr-2.5"></span>
                    Jan 2023 - Present
                  </div>
                </div>
              </div>

              {/* High-Level Overview Paragraph */}
              <p className="text-muted-foreground/90 text-sm sm:text-base leading-relaxed mb-8 max-w-4xl">
                I primarily focus on frontend development and modern tech stack integration, building accessible, responsive, and performance-optimized UIs. Operating across live client-facing enterprise projects and internal initiatives, I leverage modern frameworks, headless CMS platforms, and AI connections to deliver seamless digital experiences.
              </p>

              {/* Badge Area */}
              <div className="flex flex-wrap gap-2.5 mb-10">
                {skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-white/10 bg-white/5 text-foreground/80 transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Achievements / Domains Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {highlights.map((item, idx) => (
                  <BlurFade key={idx} delay={BLUR_FADE_DELAY * (6 + idx * 2)}>
                    <div 
                      className={`relative h-full p-6 rounded-2xl border ${item.borderColor} bg-gradient-to-br ${item.gradient} transition-all duration-500 hover:-translate-y-1 hover:shadow-xl`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`text-lg sm:text-xl drop-shadow-md ${item.iconColor} font-bold`}>
                          ✦
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-foreground/90 leading-tight">
                           {item.title}
                        </h4>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </BlurFade>
                ))}
              </div>

            </div>
          </div>
        </BlurFade>

      </div>
    </section>
  );
}
