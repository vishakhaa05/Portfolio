import { motion } from "framer-motion";
import Typewriter from "./Typewriter";
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Code2, GraduationCap } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center section-padding pt-24 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#FF8BCB]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 relative z-10">
        
        {/* TEXT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="text-sm font-mono text-primary font-semibold mb-4 tracking-widest uppercase">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-heading font-bold text-gradient mb-4">
            Vishakha
          </h1>

          <h2 className="text-2xl md:text-3xl font-heading font-medium text-foreground mb-6">
            Full Stack Web Developer (MERN)
          </h2>

          <div className="text-lg md:text-xl text-muted-foreground mb-8 h-8">
            <Typewriter
              texts={[
                "Building Scalable Web Apps 🚀",
                "Crafting Premium UI/UX ✨",
                "React • Node.js • MongoDB",
                "TypeScript • Redis • Socket.IO",
              ]}
            />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
            <Button variant="hero" size="lg" asChild>
              <a href="#projects">View My Work</a>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <a href="/resume.pdf" download="Vishakha_Resume.pdf">
                Download Resume
              </a>
            </Button>
            <Button variant="ghost" size="lg" asChild className="hover:bg-primary/10 hover:text-primary">
              <a href="#contact">Contact Me</a>
            </Button>
          </div>

          {/* Socials & Coding Profiles */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            {/* GitHub */}
            <a
              href="https://github.com/vishakhaa05"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
              title="GitHub Profile"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/vishakha-4a5a462a3"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            {/* LeetCode */}
            <a
              href="https://leetcode.com/u/Vishakha0508//"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
              title="LeetCode Profile"
            >
              <Code2 className="h-4 w-4 text-orange-500" />
              <span>LeetCode</span>
            </a>

            {/* CodeChef */}
            <a
              href="https://www.codechef.com/users/vish_ag_05"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
              title="CodeChef Profile"
            >
              <GraduationCap className="h-4 w-4 text-amber-600" />
              <span>CodeChef</span>
            </a>
          </div>
        </motion.div>

        {/* PHOTO DISPLAY */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-shrink-0"
        >
          <div className="relative group">
            {/* Glow Background */}
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition duration-500" />

            {/* Gradient Outer Border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#7C5CFC] via-[#FF8BCB] to-[#6C63FF] opacity-70 blur-[3px] group-hover:opacity-100 transition duration-500" />

            {/* Profile Image Container */}
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-[6px] border-background z-10 shadow-2xl">
              <img
                src="/profile.jpg"
                alt="Vishakha"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Tiny Floating Badge */}
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-[#7C5CFC] to-[#FF8BCB] text-white p-2 rounded-full shadow-lg border-2 border-background z-20 animate-bounce">
              <Code2 className="h-5 w-5" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Down Scroll Arrow */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer z-10"
        onClick={() => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <ArrowDown className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
      </motion.div>
    </section>
  );
};

export default HeroSection;