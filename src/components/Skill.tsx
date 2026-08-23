import { motion } from "framer-motion";
import { Code, Globe, Server, Database, Wrench, Cpu } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ComponentType<any>;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code,
    skills: ["JavaScript (ES6+)", "TypeScript"],
  },
  {
    title: "Frontend Development",
    icon: Globe,
    skills: ["React.js", "HTML5", "CSS3", "Responsive Design", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "RESTful APIs", "Socket.IO"],
  },
  {
    title: "Databases & Caching",
    icon: Database,
    skills: ["MongoDB", "MySQL", "Redis (Pub/Sub)"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "Vercel", "Postman"],
  },
  {
    title: "Core Concepts",
    icon: Cpu,
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Authentication (JWT, OTP)",
      "API Integration & Debugging",
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-muted/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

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
            Technical Stack
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            A comprehensive overview of the programming languages, libraries, databases, and core methodologies I work with.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass rounded-xl p-6 border border-border/50 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-primary/5 group"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-background border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors duration-200 cursor-default"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
