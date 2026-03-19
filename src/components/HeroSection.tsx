import { motion } from "framer-motion";
import Typewriter from "./Typewriter";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center section-padding pt-24"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12">
        
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="text-sm font-mono text-muted-foreground mb-4 tracking-widest uppercase">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-heading font-bold text-gradient mb-4">
            Vishakha
          </h1>

          <h2 className="text-2xl md:text-3xl font-heading font-medium text-foreground mb-6">
            Full Stack Developer
          </h2>

          <div className="text-lg md:text-xl text-muted-foreground mb-8 h-8">
            <Typewriter
              texts={[
                "Building Scalable Web Apps 🚀",
                "Crafting Beautiful UI ✨",
                "React • Node • MongoDB",
                "Turning Ideas into Code 💡",
              ]}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button variant="hero" size="lg" asChild>
              <a href="#projects">View Projects</a>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </motion.div>

        {/* PHOTO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-shrink-0"
        >
          <div className="relative group">

            {/* 🌟 Glow background */}
            <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-2xl group-hover:bg-yellow-400/30 transition duration-500" />

            {/* 🌈 Gradient ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 via-green-400 to-yellow-500 opacity-60 blur-md group-hover:opacity-90 transition duration-500" />

            {/* 🖼️ Profile Image */}
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-background z-10">
              <img
                src="/profile.jpg"   // ✅ no error now
                alt="Vishakha"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* ⚡ Badge */}
            {/* <div className="absolute -bottom-3 -right-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
              ⚡ Dev
            </div> */}

          </div>
        </motion.div>
      </div>

      {/* ⬇️ Scroll */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;