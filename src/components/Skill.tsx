import { motion } from "framer-motion";
import { Layout, Server, Database, Wrench, Cpu, CheckCircle2 } from "lucide-react";

interface SkillCategory {
  title: string;
  categoryTag: string;
  icon: React.ComponentType<any>;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    categoryTag: "@frontend_stack",
    icon: Layout,
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Redux", "TypeScript"],
  },
  {
    title: "Backend Architecture",
    categoryTag: "@backend_stack",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs", "TypeScript", "JWT Auth", "Redis"],
  },
  {
    title: "Databases & Storage",
    categoryTag: "@database_stack",
    icon: Database,
    skills: ["MongoDB", "Mongoose ORM", "MySQL"],
  },
  {
    title: "Tools & DevOps Platforms",
    categoryTag: "@devops_tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Postman", "Vercel", "Render", "Vite"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="space-y-6 scroll-mt-24">
      
      {/* Section Header */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-6 shadow-xs space-y-4">
        <div className="border-b border-[#E9E5FF] pb-3 space-y-1">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C5CFC] flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>Skill Tag Collections</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1E2E]">
            Technical Stack & Expertise
          </h2>
        </div>

        {/* Grouped Collection Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-5 hover:border-[#7C5CFC]/40 transition-all duration-300 space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC] group-hover:bg-[#7C5CFC] group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-heading font-extrabold text-sm text-[#1E1E2E]">
                        {category.title}
                      </h3>
                      <span className="text-[11px] font-mono text-[#7C5CFC] font-semibold">
                        {category.categoryTag}
                      </span>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white text-[#7C5CFC] border border-[#E9E5FF]">
                    {category.skills.length} Skills
                  </span>
                </div>

                {/* Tag Collection Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E9E5FF]">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-xl text-xs font-mono font-semibold bg-white text-[#1E1E2E] border border-[#E9E5FF] hover:border-[#7C5CFC]/40 hover:text-[#7C5CFC] transition-colors cursor-default flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#7C5CFC]" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </section>
  );
};

export default SkillsSection;
