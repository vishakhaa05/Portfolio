import { motion } from "framer-motion";
import { Database, Layers, Sparkles, GraduationCap } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Aesthetic ambient lighting */}
      <div className="absolute top-1/4 left-10 w-[250px] h-[250px] rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2">
            About Me
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Two Column Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Mini Glass Feature Cards */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Card 1: MERN */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl p-5 border border-border/50 hover:border-primary/20 flex gap-4 transition-all duration-300 shadow-sm cursor-default"
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0 self-start">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-heading font-bold text-foreground">
                  Full-Stack MERN
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Building reactive client-side interfaces and structured Express.js services.
                </p>
              </div>
            </motion.div>

            {/* Card 2: Backend & Database */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl p-5 border border-border/50 hover:border-primary/20 flex gap-4 transition-all duration-300 shadow-sm cursor-default"
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0 self-start">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-heading font-bold text-foreground">
                  Backend & Database Design
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Designing optimized MongoDB and MySQL schemas with Redis caching layers.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Premium UI/UX */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl p-5 border border-border/50 hover:border-primary/20 flex gap-4 transition-all duration-300 shadow-sm cursor-default"
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0 self-start">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-heading font-bold text-foreground">
                  Premium UI & Interactivity
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Crafting fluid micro-animations, dark modes, and interactive web layouts.
                </p>
              </div>
            </motion.div>

          </div>

          {/* RIGHT: Statement & Academic Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-heading font-light text-foreground leading-tight">
              Building clean, performant code for <strong className="font-bold text-gradient">modern web architectures</strong>.
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              I am a web developer focused on designing robust backend services and reactive frontend experiences. I aim to write highly maintainable, clean code that translates visual ideas and application requirements into secure, responsive digital products.
            </p>

            {/* Academic pill tags */}
            <div className="pt-4 flex flex-wrap gap-3">
              <span className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-muted border border-border/50 text-foreground">
                <GraduationCap className="h-4 w-4 text-primary" />
                BSA College Mathura
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-muted border border-border/50 text-foreground">
                ★ 8.17 CGPA
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-muted border border-border/50 text-foreground">
                Class of 2026
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;