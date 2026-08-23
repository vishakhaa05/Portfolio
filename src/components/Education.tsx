import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, ExternalLink, Trophy, Shield } from "lucide-react";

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
  credentialUrl?: string;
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
    detail: "Solved 500+ algorithmic problems across CodeChef & LeetCode.",
    highlight: "LeetCode & CodeChef Active Solver",
  },
  {
    title: "Google Cloud Arcade Facilitator Program",
    detail: "Achieved the Ultimate Milestone in Google Cloud tracks.",
    highlight: "Ultimate Milestone Badge",
  },
  {
    title: "Industrial Visit to Apps Squad",
    detail: "Gained direct exposure to agile workflows, deployment practices, and backend containerization.",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="section-padding relative overflow-hidden">
      {/* Background radial ambient lights */}
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2">
            Education & Certifications
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            My academic journey, industry certifications, and key coding accomplishments.
          </p>
        </motion.div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* LEFT: EDUCATION */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground">
                Education
              </h3>
            </div>

            <div className="relative border-l border-border pl-6 ml-3 space-y-8">
              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline point */}
                  <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-colors duration-300" />

                  <div className="glass rounded-xl p-6 border border-border/50 hover:border-primary/20 transition-all duration-300">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-primary flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {edu.duration}
                      </span>
                      {edu.extra && (
                        <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-primary/10 text-primary border border-primary/20">
                          {edu.extra}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-heading font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-semibold text-muted-foreground mt-1">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-muted-foreground/80 mt-2 flex items-center gap-1.5">
                      <Shield className="h-3 w-3 text-primary/70" />
                      {edu.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: CERTIFICATIONS & ACHIEVEMENTS */}
          <div className="space-y-8">
            {/* Certifications */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground">
                  Certifications
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                {certificationData.map((cert, index) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="glass rounded-xl p-5 border border-border/50 hover:border-primary/20 transition-all duration-300 group"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="text-sm font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-muted-foreground font-semibold mt-1">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-muted-foreground px-2 py-0.5 rounded bg-muted">
                        {cert.date}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Trophy className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground">
                  Achievements
                </h3>
              </div>

              <div className="space-y-4">
                {achievementData.map((ach, index) => (
                  <motion.div
                    key={ach.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="glass rounded-xl p-5 border border-border/50 hover:border-primary/20 transition-all duration-300"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 text-primary text-xs">✦</div>
                      <div>
                        <h4 className="text-sm font-heading font-bold text-foreground">
                          {ach.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                          {ach.detail}
                        </p>
                        {ach.highlight && (
                          <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-bold rounded bg-primary/10 text-primary">
                            {ach.highlight}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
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
