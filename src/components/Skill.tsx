import { useState } from "react";
import { motion } from "framer-motion";
import { Layout, Server, Database, Wrench, Cpu, CheckCircle2, Sparkles, Terminal } from "lucide-react";

interface SkillCategory {
  id: string;
  title: string;
  badge: string;
  description: string;
  icon: React.ComponentType<any>;
  skills: Array<{ name: string; level: string; isCore?: boolean }>;
}

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    badge: "UI / UX & React",
    description: "Designing modular, responsive & high-performance web interfaces",
    icon: Layout,
    skills: [
      { name: "React.js", level: "Advanced", isCore: true },
      { name: "TypeScript", level: "Proficient", isCore: true },
      { name: "JavaScript (ES6+)", level: "Advanced", isCore: true },
      { name: "Tailwind CSS", level: "Advanced", isCore: true },
      { name: "Redux Toolkit", level: "Proficient" },
      { name: "HTML5 / Semantic", level: "Advanced" },
      { name: "CSS3 / Animations", level: "Advanced" },
      { name: "Responsive UI", level: "Advanced" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Server APIs",
    badge: "Node & Express",
    description: "Building scalable RESTful services, secure middleware & authentication",
    icon: Server,
    skills: [
      { name: "Node.js", level: "Proficient", isCore: true },
      { name: "Express.js", level: "Advanced", isCore: true },
      { name: "RESTful APIs", level: "Advanced", isCore: true },
      { name: "JWT Authentication", level: "Proficient", isCore: true },
      { name: "TypeScript Backend", level: "Proficient" },
      { name: "Redis Caching", level: "Intermediate" },
      { name: "API Security", level: "Proficient" },
    ],
  },
  {
    id: "database",
    title: "Databases & Storage",
    badge: "NoSQL & SQL",
    description: "Data modeling, schema design, queries, and optimization",
    icon: Database,
    skills: [
      { name: "MongoDB", level: "Advanced", isCore: true },
      { name: "Mongoose ORM", level: "Advanced", isCore: true },
      { name: "MySQL", level: "Proficient" },
      { name: "Schema Design", level: "Proficient" },
      { name: "Database Indexing", level: "Intermediate" },
    ],
  },
  {
    id: "tools",
    title: "Dev Tools & DevOps",
    badge: "CI/CD & Cloud",
    description: "Version control, automated pipelines & modern developer tooling",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub", level: "Advanced", isCore: true },
      { name: "Postman API", level: "Advanced", isCore: true },
      { name: "Vite Bundler", level: "Advanced" },
      { name: "Vercel Platform", level: "Advanced" },
      { name: "Render Cloud", level: "Proficient" },
      { name: "VS Code", level: "Expert" },
    ],
  },
];

const Skill = () => {
  const [activeTab, setActiveTab] = useState<string>("all");

  const displayedCategories = activeTab === "all"
    ? skillCategories
    : skillCategories.filter((c) => c.id === activeTab);

  return (
    <section id="skills" className="py-12 sm:py-16 scroll-mt-20">
      <div className="space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Tech Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground tracking-tight">
            Skills & Technical Stack
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Technologies and tooling I use daily to build robust, scalable, and responsive digital products.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === "all"
                ? "bg-primary text-white shadow-xs"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            All Disciplines
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeTab === cat.id
                  ? "bg-primary text-white shadow-xs"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.title.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Bento Grid Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bento-card p-6 sm:p-7 space-y-5 flex flex-col justify-between group"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-primary group-hover:text-white transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-extrabold text-foreground">
                        {category.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-muted/80 text-primary border border-border/60 shrink-0">
                    {category.badge}
                  </span>
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/60">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        skill.isCore
                          ? "bg-primary/10 border border-primary/30 text-primary font-semibold hover:bg-primary/20"
                          : "bg-muted/60 border border-border/50 text-foreground hover:bg-muted"
                      }`}
                    >
                      {skill.isCore && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                      <span>{skill.name}</span>
                    </div>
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

export default Skill;
