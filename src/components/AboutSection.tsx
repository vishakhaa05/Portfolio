import { motion } from "framer-motion";
import { useState } from "react";

const AboutSection = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientY - top - height / 2) / 20;
    const y = (e.clientX - left - width / 2) / 20;
    setRotate({ x: -x, y: y });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section id="about" className="section-padding">
      <div className="max-w-5xl mx-auto flex justify-center">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          animate={{ y: [0, -8, 0] }} // floating effect
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          viewport={{ once: true }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`
          }}
          className="relative w-full max-w-2xl p-8 md:p-10 rounded-2xl 
                     bg-white/5 backdrop-blur-xl 
                     border border-white/10 
                     shadow-xl 
                     transition-all duration-300 cursor-pointer"
        >

          {/* 🔥 Glow Effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-0 hover:opacity-20 blur-2xl transition duration-500"></div>

          {/* Content */}
          <div className="relative z-10">

            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient text-center mb-6">
              About Me
            </h2>

            <div className="w-16 h-1 bg-primary mx-auto mb-6 rounded-full" />

            <p className="text-center text-muted-foreground leading-relaxed">
              Developer with strong skills in React, Node.js, and MongoDB.
              Passionate about building scalable and beautiful web applications.
              I enjoy turning complex problems into simple, elegant solutions
              while focusing on performance and user experience.
            </p>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;