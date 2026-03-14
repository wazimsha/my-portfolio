import BlurFade from "@/components/magicui/blur-fade";
import Marquee from "@/components/ui/marquee";

const BLUR_FADE_DELAY = 0.04;

// Categorized Skills Data
const skillCategories = [
  {
    title: "Languages",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SASS"],
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
    iconColor: "text-blue-400"
  },
  {
    title: "Frameworks & Libraries",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    skills: ["React.js", "Angular", "Redux", "Next.js", "Shopify Polaris", "Hydrogen"],
    color: "from-purple-500/20 to-fuchsia-500/20",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-400"
  },
  {
    title: "UI & Styling",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    skills: ["Tailwind CSS", "Bootstrap", "Material UI", "Polaris"],
    color: "from-pink-500/20 to-rose-500/20",
    borderColor: "border-pink-500/30",
    iconColor: "text-pink-400"
  },
  {
    title: "Enterprise DXP & CMS",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    skills: ["Sitecore 10", "Sitecore XM Cloud", "Optimizely CMS", "Shopify (Headless)"],
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "border-emerald-500/30",
    iconColor: "text-emerald-400"
  },
  {
    title: "Tools & Platforms",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    skills: ["Git", "Webpack", "Vite", "npm/yarn", "Docker", "Postman"],
    color: "from-orange-500/20 to-amber-500/20",
    borderColor: "border-orange-500/30",
    iconColor: "text-orange-400"
  }
];

// Flat array for the automated text marquee
const allSkills = skillCategories.flatMap(cat => cat.skills);

export function SkillsSection() {
  return (
    <section id="skills" className="relative w-full py-14 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        
        {/* Section Header */}
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center justify-center text-center space-y-4 mb-12">
            <div className="inline-block rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-foreground shadow-sm transition-all hover:bg-white/10">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent font-semibold">
                Expertise
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              Skills & Technologies
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-lg">
              From crafting seamless user interfaces to integrating powerful headless architectures, here is the tech stack I use to bring ideas to life.
            </p>
          </div>
        </BlurFade>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 w-full">
          {skillCategories.map((category, idx) => (
             <div 
                key={idx} 
                className={idx > 2 ? 'md:col-span-1 lg:col-span-3' : 'md:col-span-1 lg:col-span-2'}
             >
                 <BlurFade delay={BLUR_FADE_DELAY * (4 + idx)} className="h-full">
                    <div className={`group relative flex flex-col h-full p-6 md:p-8 rounded-3xl border bg-white/5 dark:bg-black/40 backdrop-blur-xl transition-all duration-500 overflow-hidden ${category.borderColor} hover:bg-white/10 hover:shadow-2xl hover:-translate-y-1`}>
                        
                        {/* Background Glowing Blob */}
                        <div className={`absolute -right-12 -top-12 w-40 h-40 blur-[50px] rounded-full opacity-30 bg-gradient-to-br transition-all duration-700 group-hover:opacity-60 group-hover:scale-150 ${category.color}`}></div>
                        
                        {/* Card Header */}
                        <div className="relative z-10 flex items-center gap-4 mb-6">
                            <div className={`p-3 rounded-2xl border bg-white/5 backdrop-blur-sm ${category.borderColor}`}>
                                <div className={category.iconColor}>
                                  {category.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-foreground tracking-tight">
                                {category.title}
                            </h3>
                        </div>

                        {/* Badges Container */}
                        <div className="relative z-10 flex flex-wrap gap-2.5 mt-auto">
                            {category.skills.map((skill, i) => (
                                <span 
                                    key={i}
                                    className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-white/10 bg-white/5 text-foreground/80 transition-all duration-300 hover:text-white hover:border-white/30 hover:bg-white/10"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                 </BlurFade>
             </div>
          ))}
        </div>

        {/* Subtle Background Marquee - Replaced the dummy SVGs with dynamic flowing text */}
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <div className="relative mt-20 md:mt-32 opacity-20 hover:opacity-40 transition-opacity duration-700 mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)">
             <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent z-10"></div>
             <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent z-10"></div>
             
             <Marquee className="max-w-full [--duration:50s]" pauseOnHover>
                {allSkills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="mx-8 text-2xl md:text-4xl font-black uppercase tracking-widest text-foreground outline-text stroke-white"
                  >
                     {skill} <span className="text-primary/50 ml-8">•</span>
                  </span>
                ))}
             </Marquee>
          </div>
        </BlurFade>

      </div>
    </section>
  );
}
