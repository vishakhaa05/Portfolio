import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2, Sparkles } from "lucide-react";

interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  isCurrent?: boolean;
  icon: React.ComponentType<any>;
  points: string[];
  skills: string[];
}

const timelineData: TimelineItem[] = [
  {
    title: "Software Developer Intern",
    organization: "Equipped Analytical Intelligence",
    period: "Jun 2024 – Present",
    location: "Noida, UP, India",
    type: "Internship",
    isCurrent: true,
    icon: Briefcase,
    points: [
      "Architecting full-stack web features using the MERN stack (React, Node.js, Express.js, MongoDB).",
      "Developing modular, reusable React components with clean state management and responsive styling.",
      "Designing and integrating secure backend RESTful API endpoints for seamless frontend-backend communication.",
      "Actively collaborating in code reviews, bug fixes, Git version control, and production builds."
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "TypeScript", "REST APIs", "Tailwind CSS"]
  },
  {
    title: "Full-Stack Developer Mentorship",
    organization: "Professional Engineering Mentorship",
    period: "Oct 2023 – Jun 2024",
    location: "Remote",
    type: "Mentorship",
    icon: Award,
    points: [
      "Engineered and optimized full-stack web projects under the direct guidance of senior engineers.",
      "Implemented secure JWT authentication systems, password encryption, and role-based permissions.",
      "Constructed normalized database models and designed REST APIs tested with Postman.",
      "Participated in automated testing, debugging workflows, and agile feature delivery."
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Postman", "JavaScript (ES6+)"]
  },
  {
    title: "B.Tech in Computer Science Engineering (Cyber Security)",
    organization: "B.S.A. College of Engineering & Technology",
    period: "Aug 2022 – May 2026",
    location: "Mathura, UP, India",
    type: "Academics",
    icon: GraduationCap,
    points: [
      "Specialization in Cyber Security maintaining an 8.17 CGPA across academic semesters.",
      "Deep study of Data Structures & Algorithms, Object-Oriented Programming (OOP), and Operating Systems.",
      "Active participant in technical workshops, coding challenges, and web development hackathons."
    ],
    skills: ["Data Structures & Algorithms", "OOP", "Cyber Security", "Web Architecture", "Computer Science"]
  }
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-12 sm:py-16 scroll-mt-20">
      <div className="space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground tracking-tight">
            Experience & Education Timeline
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            My journey through software engineering internships, senior developer mentorship, and academic training.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-3xl mx-auto pl-6 sm:pl-8 border-l-2 border-primary/30 dark:border-primary/20 space-y-10">
          {timelineData.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title + item.organization}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative group"
              >
                {/* Timeline Glowing Node Dot */}
                <div className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-8 h-8 rounded-full border-2 border-background flex items-center justify-center shadow-xs transition-all duration-300 ${
                  item.isCurrent
                    ? "bg-primary text-white ring-4 ring-primary/25 scale-110"
                    : "bg-card text-muted-foreground border-border group-hover:border-primary group-hover:text-primary group-hover:scale-105"
                }`}>
                  <Icon className="w-4 h-4" />
                </div>

                {/* Bento Style Timeline Card */}
                <div className="bento-card p-6 sm:p-7 space-y-4">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-heading font-extrabold text-foreground group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        {item.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Present</span>
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-primary">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-1 text-xs text-muted-foreground font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        <span>{item.period}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        <span>{item.location}</span>
                      </span>
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-muted/60 text-muted-foreground border border-border/40"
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
