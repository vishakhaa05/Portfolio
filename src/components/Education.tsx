import { motion } from "framer-motion";
import { GraduationCap, Award, Trophy, Calendar, Shield, Sparkles } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details: string;
  extra?: string;
}

interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

interface AchievementItem {
  title: string;
  detail: string;
  highlight?: string;
}

const educationData: EducationItem[] = [
  {
    degree: "Bachelor of Technology in Computer Science Engineering",
    institution: "B.S.A. College of Engineering and Technology, Mathura",
    duration: "Aug 2022 - May 2026",
    details: "Specialization: Cyber Security",
    extra: "Academic Performance: 8.17 CGPA",
  },
  {
    degree: "Senior Secondary (Class XII)",
    institution: "PLA Girls Inter College",
    duration: "Apr 2020 - Mar 2022",
    details: "Science & Mathematics Stream",
  },
];

const certificationData: CertificationItem[] = [
  {
    title: "FullStack Development Bootcamp",
    issuer: "Udemy",
    date: "2024",
  },
  {
    title: "MongoDB Certification",
    issuer: "GeeksforGeeks",
    date: "2024",
  },
  {
    title: "Introduction to Generative AI Studio",
    issuer: "Simplilearn",
    date: "2024",
  },
];

const achievementData: AchievementItem[] = [
  {
    title: "Coding Profiles & DSA solving",
    detail: "Solved 50+ algorithmic problems across CodeChef & LeetCode platforms.",
    highlight: "LeetCode & CodeChef Active Solver",
  },
  {
    title: "Google Cloud Arcade Facilitator Program",
    detail: "Achieved the Ultimate Milestone badge across Google Cloud learning tracks.",
    highlight: "Ultimate Milestone Badge",
  },
  {
    title: "Industrial Visit to Apps Squad",
    detail: "Gained direct exposure to agile workflows, deployment pipelines, and backend containerization.",
  },
];

const EducationSection = () => {
  return (
    <section id="achievements" className="space-y-6 scroll-mt-24">
      
      {/* Container Card */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-6 shadow-xs space-y-6">
        
        {/* Section Header */}
        <div className="border-b border-[#E9E5FF] pb-3 space-y-1">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C5CFC] flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5" />
            <span>Accomplishments & Academics</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1E2E]">
            Achievements & Education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: EDUCATION */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#E9E5FF]">
              <div className="p-1.5 rounded-lg bg-[#F0ECFF] text-[#7C5CFC]">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-heading font-extrabold text-[#1E1E2E]">
                Education Journey
              </h3>
            </div>

            <div className="space-y-3">
              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#7C5CFC] flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {edu.duration}
                    </span>
                    {edu.extra && (
                      <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold rounded-full bg-white text-[#7C5CFC] border border-[#E9E5FF]">
                        {edu.extra}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs font-heading font-extrabold text-[#1E1E2E]">
                      {edu.degree}
                    </h4>
                    <p className="text-[11px] font-semibold text-[#6B6B85] mt-0.5">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="text-[11px] text-[#6B6B85] pt-2 border-t border-[#E9E5FF] flex items-center gap-1.5">
                    <Shield className="h-3 w-3 text-[#7C5CFC]" />
                    <span>{edu.details}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: ACHIEVEMENTS & CERTIFICATIONS */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Achievements */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E9E5FF]">
                <div className="p-1.5 rounded-lg bg-[#F0ECFF] text-[#7C5CFC]">
                  <Trophy className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-heading font-extrabold text-[#1E1E2E]">
                  Verified Achievements
                </h3>
              </div>

              <div className="space-y-3">
                {achievementData.map((ach, index) => (
                  <motion.div
                    key={ach.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-4 space-y-1.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="p-1 rounded-lg bg-[#F0ECFF] text-[#7C5CFC] shrink-0 mt-0.5">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-heading font-extrabold text-[#1E1E2E]">
                          {ach.title}
                        </h4>
                        <p className="text-[11px] text-[#6B6B85] leading-relaxed">
                          {ach.detail}
                        </p>
                        {ach.highlight && (
                          <span className="inline-block mt-1 px-2.5 py-0.5 text-[10px] font-mono font-bold rounded-full bg-white text-[#7C5CFC] border border-[#E9E5FF]">
                            {ach.highlight}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E9E5FF]">
                <div className="p-1.5 rounded-lg bg-[#F0ECFF] text-[#7C5CFC]">
                  <Award className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-heading font-extrabold text-[#1E1E2E]">
                  Certifications
                </h3>
              </div>

              <div className="grid sm:grid-cols-3 gap-2.5">
                {certificationData.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-3 space-y-1"
                  >
                    <h4 className="text-xs font-heading font-extrabold text-[#1E1E2E] line-clamp-2">
                      {cert.title}
                    </h4>
                    <div className="text-[10px] text-[#6B6B85] font-semibold">
                      {cert.issuer}
                    </div>
                    <div className="text-[10px] font-mono text-[#7C5CFC] font-bold pt-0.5">
                      {cert.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default EducationSection;
