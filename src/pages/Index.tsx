import { useEffect } from "react";
import CodeBackground from "@/components/CodeBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import Skill from "@/components/Skill";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import Education from "@/components/Education";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // Default to dark mode
    const stored = localStorage.getItem("theme");
    if (!stored) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  }, []);

  return (
    <div className="relative min-h-screen">
      <CodeBackground />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <Skill />
        <ExperienceSection />
        <ProjectsSection />
        <Education />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
