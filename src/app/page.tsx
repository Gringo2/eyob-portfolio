"use client";
import React, { useState } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechStack } from "@/components/sections/TechStack";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { Footer } from "@/components/ui/footer";
import { NeuroBackground } from "@/components/ui/neuro-background";
import { SystemSplash } from "@/components/ui/system-splash";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { SystemStatus } from "@/components/ui/system-status";
import { SystemSpecs } from "@/components/ui/system-specs";
import { AnimatePresence, motion } from "framer-motion";
import {
  IconHome,
  IconUser,
  IconBriefcase,
  IconCode,
  IconMail,
  IconBook
} from "@tabler/icons-react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const navItems = [
    { name: "Home", link: "/", icon: <IconHome className="h-4 w-4 text-neutral-500 dark:text-white" /> },
    { name: "About", link: "#about", icon: <IconUser className="h-4 w-4 text-neutral-500 dark:text-white" /> },
    { name: "Journey", link: "#experience", icon: <IconBriefcase className="h-4 w-4 text-neutral-500 dark:text-white" /> },
    { name: "Projects", link: "#projects", icon: <IconCode className="h-4 w-4 text-neutral-500 dark:text-white" /> },
    { name: "Blog", link: "#blog", icon: <IconBook className="h-4 w-4 text-neutral-500 dark:text-white" /> },
    { name: "Contact", link: "#contact", icon: <IconMail className="h-4 w-4 text-neutral-500 dark:text-white" /> },
  ];

  return (
    <main className="bg-black text-white selection:bg-blue-500/30">
      <AnimatePresence mode="wait">
        {isLoading && (
          <SystemSplash key="splash" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1.5 }}
        className="relative"
      >
        {!isLoading && (
          <>
            <FloatingNav navItems={navItems} />
            <SystemStatus />
          </>
        )}

        <div className="fixed inset-0 z-0 pointer-events-none">
          <NeuroBackground />
        </div>

        <div className="relative z-10">
          <HeroSection />
          <AboutSection />
          <TechStack />
          <ExperienceSection />
          <ProjectsSection />
          <BlogSection />
          <ContactSection />
          <Footer />
        </div>
        <div className="system-specs-root">
          <SystemSpecs />
        </div>
      </motion.div>
    </main>
  );
}
