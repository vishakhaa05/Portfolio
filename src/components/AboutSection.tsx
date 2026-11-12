import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award, MapPin, Download, Sparkles, Clock, Globe2, Code, ShieldCheck, ArrowUpRight } from "lucide-react";

const AboutSection = () => {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // IST time format
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-12 sm:py-16 scroll-mt-20">
      <div className="space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground tracking-tight">
            About Me & Bento Highlights
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            A quick visual dive into who I am, where I work, my academic achievements, and engineering values.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Bento Card 1: Main Story (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="md:col-span-8 bento-card p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-md shrink-0">
                <img
                  src="/profile.jpg"
                  alt="Vishakha"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-semibold">
                  <span>Frontend & MERN Developer</span>
                </div>
                <h3 className="text-2xl font-heading font-extrabold text-foreground">
                  Vishakha
                </h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span>Mathura, Uttar Pradesh, India</span>
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                I am a dedicated Software Developer pursuing my Bachelor of Technology in Computer Science Engineering (Specialization in Cyber Security) at <strong className="text-foreground font-semibold">B.S.A. College of Engineering & Technology, Mathura</strong> with an <strong className="text-primary font-bold">8.17 CGPA</strong>.
              </p>
              <p>
                Currently, I am a <strong className="text-foreground font-semibold">Software Developer Intern at Equipped Analytical Intelligence, Noida</strong>. I love engineering seamless frontend architectures with React and connecting them to robust RESTful APIs built on Node.js, Express, and MongoDB.
              </p>
            </div>

            {/* Quick Skill Tags */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-border/60">
              {["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Redux", "REST APIs"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-xl text-xs font-mono font-medium bg-muted/60 text-foreground border border-border/50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Bento Card 2: Live Status & Local Time (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="md:col-span-4 bento-card p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-primary" />
                  <span>Local Clock (IST)</span>
                </span>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-muted/40 border border-border/50 text-center space-y-1">
                <div className="text-2xl font-mono font-extrabold text-foreground tracking-tight">
                  {localTime || "12:00:00 PM"}
                </div>
                <div className="text-[11px] font-mono text-muted-foreground">
                  Mathura, India (UTC +5:30)
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-border/60">
              <div className="text-xs font-bold text-foreground">Current Availability</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Actively seeking full-time frontend / MERN developer roles and internships.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-1"
              >
                <span>Drop a message</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Bento Card 3: Academic Excellence (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="md:col-span-4 bento-card p-6 space-y-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>

            <div>
              <div className="text-2xl font-heading font-extrabold text-foreground">
                8.17 CGPA
              </div>
              <h4 className="font-heading font-bold text-sm text-foreground mt-0.5">
                B.Tech in Computer Science
              </h4>
              <p className="text-xs text-muted-foreground mt-1">
                B.S.A. College of Eng. & Tech., Mathura (2022 – 2026)
              </p>
            </div>

            <div className="pt-2 border-t border-border/60 text-xs text-muted-foreground flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              <span>Specialization in Cyber Security</span>
            </div>
          </motion.div>

          {/* Bento Card 4: Active Internship (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="md:col-span-4 bento-card p-6 space-y-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>

            <div>
              <div className="text-2xl font-heading font-extrabold text-foreground">
                Active Intern
              </div>
              <h4 className="font-heading font-bold text-sm text-foreground mt-0.5">
                Equipped Analytical Intelligence
              </h4>
              <p className="text-xs text-muted-foreground mt-1">
                Software Developer Intern • Noida (Jun 2024 – Present)
              </p>
            </div>

            <div className="pt-2 border-t border-border/60 text-xs text-muted-foreground flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-emerald-500" />
              <span>Full-Stack MERN Architecture</span>
            </div>
          </motion.div>

          {/* Bento Card 5: Problem Solving & DSA (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="md:col-span-4 bento-card p-6 space-y-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>

            <div>
              <div className="text-2xl font-heading font-extrabold text-foreground">
                50+ Solved
              </div>
              <h4 className="font-heading font-bold text-sm text-foreground mt-0.5">
                Data Structures & Algorithms
              </h4>
              <p className="text-xs text-muted-foreground mt-1">
                Continuous problem solving on LeetCode & coding platforms
              </p>
            </div>

            <div className="pt-2 border-t border-border/60 text-xs text-muted-foreground flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Analytical & Algorithmic Rigor</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
