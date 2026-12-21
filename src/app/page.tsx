import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Stores } from "@/components/sections/Stores";
import { Builds } from "@/components/sections/Builds";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { CursorGlow } from "@/components/fx/CursorGlow";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Stores />
        <Builds />
        <Experience />
        <Skills />
        <Process />
        <Contact />
      </main>
    </>
  );
}
