import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, ChevronRight } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  type: string;
  points: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Software Developer Intern",
    company: "Equipped Analytical Intelligence",
    duration: "Ongoing",
    type: "Internship",
    points: [
      "Currently designing and building full-stack web solutions using the MERN stack (React, Node.js, Express.js, MongoDB).",
      "Developing reusable, responsive React components and integrating them with secure backend REST APIs.",
      "Working closely with backend databases and caching layers to ensure quick data delivery and API responsiveness.",
      "Participating actively in debugging, version control (Git/GitHub), and deployment workflows.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Professional Project Experience",
    duration: "9 Months (Mentored)",
    type: "Mentorship",
    points: [
      "Developed and optimized full-stack web projects under the guidance and supervision of a professional senior developer.",
      "Built responsive frontend layouts and modular React components utilizing standard UI frameworks and vanilla CSS styling.",
      "Engineered secure backend services featuring JWT authentication, database schemas, and API integration paths.",
      "Collaborated in Git/GitHub code reviews, feature testing, debugging processes, and production deployment scripts.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-muted/10 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2">
            Professional Experience
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            A chronological timeline of my internships, professional mentorships, and software engineering experience.
          </p>
        </motion.div>

        {/* Timeline Path */}
        <div className="relative border-l border-border pl-6 md:pl-10 ml-4 md:ml-10 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role + exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline marker with custom icon */}
              <span className="absolute -left-[45px] md:-left-[61px] top-2 w-9 h-9 rounded-full border border-border bg-background flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-300 shadow-sm z-20">
                <Briefcase className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
              </span>

              {/* Experience Card */}
              <div className="glass rounded-xl p-6 md:p-8 border border-border/50 hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-primary/5 relative">
                {/* Glow outline on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/0 to-primary/0 hover:from-primary/2 hover:to-transparent opacity-0 hover:opacity-100 transition-all duration-500 pointer-events-none" />

                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-primary/10 text-primary border border-primary/20">
                      {exp.type}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl md:text-2xl font-heading font-bold text-gradient-purple">
                  {exp.role}
                </h3>
                <h4 className="text-base font-semibold text-foreground/90 mt-1">
                  {exp.company}
                </h4>

                <ul className="mt-6 space-y-3.5">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                      <ChevronRight className="h-4.5 w-4.5 text-primary shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
