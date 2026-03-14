import BlurFade from "@/components/magicui/blur-fade";

const BLUR_FADE_DELAY = 0.04;

export function ProjectsSection() {
  // Hardcoded for maximum custom UI control instead of a generic map
  const featuredProjects = [
    {
      title: "Optijewels E-Commerce",
      description: "A fully functional, headless jewelry e-commerce storefront built from scratch during the Optimizely SaaS Hackathon. Features lightning-fast performance and highly scalable architecture.",
      tech: ["Next.js", "Tailwind CSS", "Shopify Hydrogen", "Optimizely", "Contentful"],
      link: "https://newoptisaas-frontend.vercel.app/",
      type: "Hackathon Winner / Live Demo",
      gradient: "from-purple-500/20 via-fuchsia-500/10 to-transparent",
      borderColor: "border-purple-500/30 group-hover:border-purple-500/60",
      buttonColor: "bg-purple-500/20 hover:bg-purple-500/40 text-purple-300"
    },
    {
      title: "NXA Zoskin Platform",
      description: "Modernized the internal UI architecture leveraging a robust modern tech stack to build scalable, maintainable, and highly interactive UI components.",
      tech: ["React", "Storybook", "NextUI", "Tailwind CSS", "Optimizely CMS"],
      link: "#", // Add link if available, or hide button
      type: "Internal UI Initiative",
      gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
      borderColor: "border-cyan-500/30 group-hover:border-cyan-500/60",
      buttonColor: "bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300"
    }
  ];

  const enterpriseVault = [
    { name: "LEGRAND AV", tech: "Sitecore / Frontend UI" },
    { name: "LPSRE", tech: "Enterprise CMS Integration" },
    { name: "ADI GLOBAL", tech: "Performance & DX" },
    { name: "SPECX App", tech: "Shopify Polaris / Extensions" },
    { name: "ERP Integrations", tech: "PostgreSQL / BullMQ / Node" },
  ];

  return (
    <section id="projects" className="relative w-full py-24 px-4 md:px-8 overflow-hidden">
      
      {/* Ambient Background Glows */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none opacity-50" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none opacity-40" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center justify-center text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-medium text-foreground tracking-wide uppercase">Featured Work</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white uppercase" style={{ fontFamily: "'Bebas Neue', 'Arial Black', sans-serif", letterSpacing: "0.02em" }}>
              Selected Projects
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg font-light leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              A showcase of my latest front-end builds, hackathon architecture, and confidential global enterprise solutions.
            </p>
          </div>
        </BlurFade>

        {/* ── TIER 1: FEATURED SPOTLIGHTS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, idx) => (
            <BlurFade key={idx} delay={BLUR_FADE_DELAY * (4 + idx)}>
              <div className={`group relative flex flex-col h-full rounded-3xl border ${project.borderColor} bg-gradient-to-br bg-white/5 dark:bg-black/40 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden`}>
                
                {/* Dynamic Gradient Wash on Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none`} />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    {project.type}
                  </span>
                  
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground/90 text-sm sm:text-base leading-relaxed mb-8 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-xs font-medium rounded-md border border-white/10 bg-white/5 text-foreground/80 backdrop-blur-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4 mt-auto">
                    {project.link !== "#" && (
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${project.buttonColor} backdrop-blur-md`}
                      >
                        Visit Live App
                        <svg className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>

                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        {/* ── TIER 2: THE ENTERPRISE VAULT (Confidential Projects) ── */}
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <div className="relative rounded-3xl border border-white/10 bg-black/60 backdrop-blur-2xl p-8 md:p-12 overflow-hidden shadow-2xl">
            
            {/* Security/Grid Graphic Background */}
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-emerald-500/10 to-transparent opacity-40 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  {/* Glowing Lock Icon */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                    Enterprise Vault
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm max-w-xl leading-relaxed">
                  Confidential, massive-scale B2B systems and client-facing architecture where I engineered core frontend logic, performance optimizations, and headless CMS integrations.
                </p>
              </div>
            </div>

            {/* Glowing Tech Pills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 relative z-10">
              {enterpriseVault.map((item, idx) => (
                <div key={idx} className="group relative flex flex-col p-5 rounded-2xl border border-white/5 bg-white/5 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-400 group-hover:animate-pulse" />
                    <h4 className="text-sm font-bold text-foreground/90 uppercase tracking-wider">{item.name}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground border-t border-white/5 pt-2 mt-auto">
                    {item.tech}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </BlurFade>

      </div>
    </section>
  );
}
