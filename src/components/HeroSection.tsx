import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Github, Linkedin, Download, MapPin, Sparkles, Code2, Terminal, Copy, Check, ExternalLink } from "lucide-react";
import Typewriter from "./Typewriter";
import { toast } from "sonner";

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<"code" | "output">("code");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("vishakhaagrawal0508@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard!", {
      description: "vishakhaagrawal0508@gmail.com",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const techBadges = [
    "React.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Redux Toolkit",
    "REST APIs",
    "Git",
    "Vite",
  ];

  return (
    <section id="hero" className="relative pt-6 sm:pt-14 pb-16 lg:pb-24 overflow-hidden">
      
      {/* Ambient Neon Blurred Mesh Backdrop */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1100px] h-[600px] pointer-events-none -z-10 opacity-30 dark:opacity-40"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-primary via-fuchsia-500/30 to-cyan-400/30 rounded-full blur-[140px] mix-blend-multiply dark:mix-blend-screen" />
        <img
          src="/laptop_code.jpg"
          alt=""
          className="w-full h-full object-cover rounded-full filter blur-[100px] opacity-40 scale-110"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Bold Trendy Intro */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          {/* Trendy Status Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card/80 dark:bg-card/50 backdrop-blur-md border border-border/80 shadow-xs text-xs font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-muted-foreground">Available for Opportunities</span>
            <span className="text-border">•</span>
            <span className="text-primary font-mono text-[11px]">Mathura, IN</span>
          </div>

          {/* Main Huge Typography Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-foreground leading-[1.1]">
              Hi, I'm <span className="text-gradient-trendy">Vishakha</span> 👋
              <br />
              <span className="text-foreground/90 text-3xl sm:text-4xl lg:text-5xl font-bold">
                Building scalable web apps with
              </span>
            </h1>

            {/* Typewriter Highlight Line */}
            <div className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-primary min-h-[44px] flex items-center justify-center lg:justify-start">
              <Typewriter
                texts={[
                  "Full-Stack MERN Architecture",
                  "Modern React & TypeScript",
                  "Pixel-Perfect Tailwind UI",
                  "Secure REST APIs & Node.js"
                ]}
                speed={60}
                pauseTime={2000}
              />
            </div>
          </div>

          {/* Narrative Elevator Pitch */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
            Software Developer Intern at <strong className="text-foreground font-semibold">Equipped Analytical Intelligence</strong> and Computer Science undergraduate with <strong className="text-foreground font-semibold">8.17 CGPA</strong>. I turn complex ideas into clean, fast, and delightful web applications.
          </p>

          {/* CTAs Bar */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-primary via-purple-600 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={handleCopyEmail}
              className="px-5 py-3 rounded-full bg-card/80 dark:bg-card/50 backdrop-blur-md border border-border/80 text-foreground font-semibold text-sm hover:bg-muted/80 transition-all flex items-center gap-2 shadow-xs hover:scale-[1.02] active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-500">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-primary" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href="/resume.pdf"
              download="Vishakha_Resume.pdf"
              className="px-5 py-3 rounded-full border border-border/70 bg-card/40 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all flex items-center gap-2 text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </a>
          </div>

          {/* Social Proof & Profiles */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>Mathura, Uttar Pradesh, India</span>
            </div>

            <div className="h-3 w-px bg-border hidden sm:block" />

            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/vishakhaa05"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-card border border-border hover:text-primary hover:border-primary/40 hover:scale-110 transition-all shadow-xs"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/vishakha-4a5a462a3"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-card border border-border hover:text-blue-500 hover:border-blue-500/40 hover:scale-110 transition-all shadow-xs"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-blue-600" />
              </a>

              <a
                href="mailto:vishakhaagrawal0508@gmail.com"
                className="p-2.5 rounded-full bg-card border border-border hover:text-primary hover:border-primary/40 hover:scale-110 transition-all shadow-xs"
                title="Email"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4 text-primary" />
              </a>
            </div>
          </div>

        </motion.div>

        {/* Right Column: Ultra-Trendy Glassmorphic Laptop & Code Mockup with Blurred Backdrop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5 relative flex justify-center"
        >
          {/* Intense Ambient Glow Halo behind the laptop */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 via-fuchsia-500/25 to-cyan-400/25 rounded-[36px] blur-3xl -z-10" />

          {/* Futuristic Glassmorphic Device Container */}
          <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-white/20 dark:border-white/10 bg-card/90 dark:bg-card/75 backdrop-blur-2xl shadow-2xl group transition-all duration-500 hover:border-primary/50">
            
            {/* Top Mac-Style Window Bar */}
            <div className="px-4 py-3 border-b border-border/60 bg-muted/70 flex items-center justify-between select-none">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400 inline-block shadow-2xs" />
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block shadow-2xs" />
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block shadow-2xs" />
                <span className="ml-2 text-[11px] font-mono text-muted-foreground flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-primary" />
                  <span>vishakha.config.ts</span>
                </span>
              </div>

              {/* Code / Output Toggle Tabs */}
              <div className="flex items-center bg-background/80 dark:bg-card/80 p-0.5 rounded-lg border border-border/50 text-[10px] font-mono">
                <button
                  onClick={() => setActiveTab("code")}
                  className={`px-2 py-0.5 rounded-md transition-colors ${
                    activeTab === "code" ? "bg-primary text-white font-bold" : "text-muted-foreground"
                  }`}
                >
                  Code
                </button>
                <button
                  onClick={() => setActiveTab("output")}
                  className={`px-2 py-0.5 rounded-md transition-colors ${
                    activeTab === "output" ? "bg-primary text-white font-bold" : "text-muted-foreground"
                  }`}
                >
                  Output
                </button>
              </div>
            </div>

            {/* Screen Area with Blurred Laptop & IDE Backdrop */}
            <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-950">
              
              {/* Laptop with Code Image with soft blur vignette */}
              <img
                src="/laptop_code.jpg"
                alt="Laptop with code on screen"
                className="w-full h-full object-cover filter brightness-[0.55] contrast-[1.15] scale-105 group-hover:scale-110 transition-transform duration-700"
              />

              {/* Blurred Glass Frosted Overlay */}
              <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[2.5px] p-5 flex flex-col justify-between font-mono text-xs">
                {activeTab === "code" ? (
                  <div className="space-y-1.5 text-slate-300 leading-relaxed font-mono">
                    <p className="text-slate-500">// Vishakha Agrawal • Full-Stack Developer</p>
                    <p>
                      <span className="text-purple-400">interface</span>{" "}
                      <span className="text-cyan-300">Developer</span> &#123;
                    </p>
                    <p className="pl-4">
                      name: <span className="text-amber-300">"Vishakha"</span>;
                    </p>
                    <p className="pl-4">
                      role: <span className="text-amber-300">"Software Developer Intern"</span>;
                    </p>
                    <p className="pl-4">
                      stack: <span className="text-emerald-400">["React", "Node", "MongoDB", "TS"]</span>;
                    </p>
                    <p className="pl-4">
                      cgpa: <span className="text-purple-300">8.17</span>;
                    </p>
                    <p>&#125;;</p>
                    <p className="text-emerald-400 pt-1">
                      export const ready = true;
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 py-2 text-slate-200">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                      <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Active Build</div>
                      <div className="text-sm font-bold text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Equipped Analytical Intelligence</span>
                      </div>
                      <p className="text-[11px] text-slate-300">MERN Stack Web Developer Intern</p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/10">
                      <span>Live Deployments</span>
                      <span className="text-emerald-400 font-bold">6 Projects Active</span>
                    </div>
                  </div>
                )}

                {/* Bottom Status Ticker */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                    Status: Online & Ready
                  </span>
                  <span className="text-slate-400">UTF-8 • Mathura</span>
                </div>
              </div>
            </div>

            {/* Laptop Base Metallic Accent Lip */}
            <div className="h-3.5 bg-muted/80 border-t border-border flex items-center justify-center">
              <div className="w-20 h-1 rounded-full bg-border" />
            </div>

            {/* Floating Glassmorphic Pill 1: Top Left */}
            <div className="absolute -top-3.5 -left-3.5 px-3.5 py-1.5 rounded-full bg-card/90 dark:bg-card/90 backdrop-blur-xl border border-border/80 shadow-xl flex items-center gap-2 text-xs font-semibold text-foreground">
              <Code2 className="w-3.5 h-3.5 text-primary" />
              <span>Full-Stack MERN</span>
            </div>

            {/* Floating Glassmorphic Pill 2: Bottom Right */}
            <div className="absolute -bottom-3.5 -right-3.5 px-3.5 py-1.5 rounded-full bg-card/90 dark:bg-card/90 backdrop-blur-xl border border-border/80 shadow-xl flex items-center gap-2 text-xs font-semibold text-foreground">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>8.17 CGPA</span>
            </div>

          </div>

        </motion.div>

      </div>

      {/* Tech Stack Marquee / Badges Strip */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="pt-10 border-t border-border/50"
      >
        <div className="text-center text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
          Core Technologies & Engineering Stack
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {techBadges.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-card/60 dark:bg-card/40 backdrop-blur-md border border-border/60 text-foreground hover:border-primary/40 hover:text-primary transition-colors shadow-2xs"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

    </section>
  );
};

export default HeroSection;
