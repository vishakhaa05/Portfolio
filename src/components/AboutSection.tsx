import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Target, User } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="space-y-6 scroll-mt-24">
      
      {/* Social Profile Header Card for About Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="rounded-3xl border border-[#E9E5FF] bg-white p-6 shadow-xs space-y-6"
      >
        
        {/* Title Header */}
        <div className="flex items-center justify-between border-b border-[#E9E5FF] pb-4">
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C5CFC] flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>Developer Biography</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1E2E]">
              About Vishakha
            </h2>
          </div>

          <span className="px-3 py-1 rounded-full bg-[#FAF9FF] border border-[#E9E5FF] text-[#7C5CFC] text-xs font-mono font-bold">
            @vishakhaa05
          </span>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Natural Bio Story */}
          <div className="lg:col-span-7 space-y-3.5 text-[#6B6B85] leading-relaxed text-xs sm:text-sm">
            <p>
              I am a dedicated Software Developer specializing in <strong className="text-[#1E1E2E] font-semibold">Frontend & Full-Stack MERN development</strong>. I am currently pursuing my Bachelor of Technology in Computer Science Engineering (Specialization in Cyber Security) at <strong className="text-[#1E1E2E] font-semibold">B.S.A. College of Engineering and Technology, Mathura</strong>, maintaining an 8.17 CGPA.
            </p>

            <p>
              Currently, I work as a <strong className="text-[#7C5CFC] font-semibold">Software Developer Intern at Equipped Analytical Intelligence, Noida</strong>, where I actively build responsive React interfaces, design modular component hierarchies, and integrate secure backend REST APIs with MongoDB.
            </p>

            <p>
              My engineering philosophy focuses on clarity, maintainability, and user-centric design: building interfaces that are smooth and responsive while keeping backend code structured and reliable.
            </p>

            <div className="pt-2">
              <div className="text-xs font-bold text-[#1E1E2E] mb-2">Core Technical Specialties:</div>
              <div className="flex flex-wrap gap-1.5">
                {["React.js", "Node.js & Express", "MongoDB", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Redux Toolkit", "RESTful APIs"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-xl text-xs font-mono font-semibold bg-[#F0ECFF] text-[#7C5CFC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Bio Highlight Cards */}
          <div className="lg:col-span-5 space-y-3">
            
            {/* Academic Card */}
            <div className="p-4 rounded-2xl bg-[#FAF9FF] border border-[#E9E5FF] space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xs sm:text-sm text-[#1E1E2E]">B.Tech Computer Science</h3>
                  <p className="text-[11px] text-[#6B6B85]">B.S.A. College, Mathura (2022 - 2026)</p>
                </div>
              </div>
              <div className="text-xs text-[#6B6B85] pt-2 border-t border-[#E9E5FF] flex items-center justify-between">
                <span>Cyber Security</span>
                <span className="font-mono font-bold text-[#7C5CFC]">8.17 CGPA</span>
              </div>
            </div>

            {/* Internship Card */}
            <div className="p-4 rounded-2xl bg-[#FAF9FF] border border-[#E9E5FF] space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC]">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xs sm:text-sm text-[#1E1E2E]">Software Developer Intern</h3>
                  <p className="text-[11px] text-[#6B6B85]">Equipped Analytical Intelligence, Noida</p>
                </div>
              </div>
              <div className="text-xs text-[#6B6B85] pt-2 border-t border-[#E9E5FF] flex items-center justify-between">
                <span>Active Internship (MERN)</span>
                <span className="font-mono text-[#43C98B] font-semibold">Jun 2024 – Present</span>
              </div>
            </div>

            {/* Goal Card */}
            <div className="p-4 rounded-2xl bg-[#FAF9FF] border border-[#E9E5FF] space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC]">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xs sm:text-sm text-[#1E1E2E]">Career Goals</h3>
                  <p className="text-[11px] text-[#6B6B85]">Building Modern Software Products</p>
                </div>
              </div>
              <p className="text-xs text-[#6B6B85] pt-2 border-t border-[#E9E5FF] leading-relaxed">
                Eager to join high-impact engineering teams, build production-grade web applications, and grow as a full-stack engineer.
              </p>
            </div>

          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default AboutSection;