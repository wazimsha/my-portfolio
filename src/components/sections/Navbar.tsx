"use client";

import React, { useState, useEffect } from "react";

// Moved outside the component so it doesn't trigger useEffect dependency warnings!
const navItems = ["Home", "About", "Experience", "Skills", "Projects", "Contact"];

const GlassNavbar = () => {
  const [activeItem, setActiveItem] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  // 1. Scroll Spy & Navbar Minimizer
  useEffect(() => {
    const handleScroll = () => {
      // Minimize navbar slightly when scrolling down
      setScrolled(window.scrollY > 20);

      // Scroll Spy: Automatically update active tab based on scroll position
      const scrollPosition = window.scrollY + 100; // Small offset for the fixed navbar

      navItems.forEach((item) => {
        const section = document.getElementById(item.toLowerCase());
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveItem(item);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // Clean empty dependency array works perfectly now

  // 2. Custom Smooth Scroll Handler
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, item: string) => {
    e.preventDefault(); // Stop the default `#` jump
    setActiveItem(item);
    
    // Smooth scroll logic
    const targetId = item.toLowerCase();
    const element = document.getElementById(targetId);
    
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className={`fixed top-6 right-6 md:right-10 z-[100] transition-all duration-500 ${scrolled ? "top-4" : "top-8"}`}>
      
      <nav className="flex items-center p-1 sm:p-1.5 gap-1 bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.1)] rounded-full group hover:bg-white/10 transition-colors duration-500">
        
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={(e) => handleScrollTo(e, item)}
            className={`relative px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 ease-out overflow-hidden ${
              activeItem === item
                ? "text-white shadow-[0_0_15px_rgba(255,255,255,0.1),inset_0_1px_1px_rgba(255,255,255,0.3)] border border-white/20 bg-white/10"
                : "text-white/50 hover:text-white hover:bg-white/10 border border-transparent hover:scale-105 active:scale-95"
            }`}
          >
            <span className="relative z-10">{item}</span>
            {activeItem === item && (
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-sm -z-0" />
            )}
          </a>
        ))}
      </nav>

    </div>
  ); 
};

export default GlassNavbar;
