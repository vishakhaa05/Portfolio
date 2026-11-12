import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import Skill from "@/components/Skill";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    // Default to trendy dark theme if not previously chosen, while respecting user toggle
    const stored = localStorage.getItem("theme");
    if (!stored || stored === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // IntersectionObserver to highlight active navigation link
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased bg-grid-pattern relative overflow-x-hidden selection:bg-primary/25 selection:text-primary">
      
      {/* Subtle Ambient Glowing Orbs */}
      <div 
        className="fixed top-0 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div 
        className="fixed bottom-1/4 right-10 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Top Floating Glassmorphic Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Single-Column Portfolio Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        <HeroSection />
        <AboutSection />
        <Skill />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      {/* Modern Developer Footer */}
      <Footer />
    </div>
  );
};

export default Index;
