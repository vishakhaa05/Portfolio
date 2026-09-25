import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  type: string;
  isCurrent?: boolean;
  location: string;
  icon: React.ComponentType<any>;
  points: string[];
  skills: string[];
}

const experiencesData: ExperienceItem[] = [
  {
    role: "Software Developer Intern",
    company: "Equipped Analytical Intelligence",
    duration: "06/2024 – Present",
    type: "Internship",
    isCurrent: true,
    location: "Noida, UP, India",
    icon: Briefcase,
    points: [
      "Currently designing and building full-stack web solutions using the MERN stack (React, Node.js, Express.js, MongoDB).",
      "Developing reusable, responsive React components and integrating secure backend RESTful APIs.",
      "Working closely with backend databases and caching layers to ensure quick data delivery and API responsiveness.",
      "Participating actively in debugging, version control (Git/GitHub), and production deployment workflows."
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "TypeScript", "REST APIs", "Git & GitHub", "Tailwind CSS"]
  },
  {
    role: "Full-Stack Developer Mentorship",
    company: "Professional Mentorship Program",
    duration: "10/2023 – 06/2024 (9 Months)",
    type: "Mentorship",
    isCurrent: false,
    location: "Remote",
    icon: Award,
    points: [
      "Developed and optimized full-stack web projects under the direct guidance of a professional senior staff engineer.",
      "Built responsive frontend layouts and modular React components utilizing modern UI frameworks and styling.",
      "Engineered secure backend services featuring JWT authentication, role-based access control, and database schemas.",
      "Collaborated in Git/GitHub code reviews, automated feature testing, debugging processes, and deployment scripts."
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Postman", "CSS3", "JavaScript ES6+"]
  },
  {
    role: "B.Tech in Computer Science Engineering (Cyber Security)",
    company: "B.S.A. College of Engineering & Technology",
    duration: "08/2022 – 05/2026",
    type: "Academics",
    isCurrent: false,
    location: "Mathura, UP, India",
    icon: GraduationCap,
    points: [
      "Specialization in Cyber Security with a cumulative 8.17 CGPA across core coursework.",
      "Focus on Object-Oriented Programming (OOP), Data Structures & Algorithms, Network Security, and Web Architectures."
    ],
    skills: ["Computer Science", "Cyber Security", "DSA", "OOPs", "Web Architecture"]
  }
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="space-y-6 scroll-mt-24">
      
      {/* Section Header Card */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-6 shadow-xs space-y-4">
        <div className="border-b border-[#E9E5FF] pb-3 space-y-1">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C5CFC] flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Experience Log</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1E2E]">
            Professional Experience
          </h2>
        </div>

        {/* Experience Cards */}
        <div className="space-y-4">
          {experiencesData.map((exp, index) => {
            const IconComp = exp.icon;
            return (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-5 hover:border-[#7C5CFC]/40 transition-all duration-300 relative overflow-hidden space-y-3"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 border-b border-[#E9E5FF] pb-3">
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC] shrink-0 mt-0.5">
                      <IconComp className="w-5 h-5" />
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-heading font-extrabold text-[#1E1E2E]">
                          {exp.role}
                        </h3>
                        {exp.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#43C98B]/15 text-[#43C98B] border border-[#43C98B]/30">
                            Active Position
                          </span>
                        )}
                      </div>

                      <div className="text-xs font-semibold text-[#1E1E2E]/80">
                        {exp.company}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#6B6B85]">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#7C5CFC]" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#7C5CFC] border border-[#E9E5FF] text-xs font-mono font-semibold shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="space-y-2.5">
                  <ul className="space-y-1.5 text-xs text-[#6B6B85] leading-relaxed">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#7C5CFC] shrink-0 mt-0.5" />
                        <span className="text-[#1E1E2E]/90">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Pills */}
                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-medium bg-white text-[#1E1E2E] border border-[#E9E5FF]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>

    </section>
  );
};

export default ExperienceSection;
