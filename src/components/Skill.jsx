import { motion } from "framer-motion";

const leftSkills = [
  { name: "React.js", level: 90 },
  { name: "Node.js", level: 80 },
  { name: "MongoDB", level: 78 },
  { name: "HTML/CSS", level: 95 },
];

const rightSkills = [
  { name: "JavaScript", level: 88 },
  { name: "TypeScript", level: 75 },
  { name: "Express.js", level: 80 },
  { name: "Git & GitHub", level: 85 },
];

const techStack = [
  "React", "Next.js", "Node.js", "Express", "MongoDB", "SQL",
  "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3",
  "Git", "REST APIs",
];

// 🔥 Skill Bar
const SkillBar = ({ skill, i }) => (
  <div>
    <div className="flex justify-between mb-2">
      <span className="text-gray-500 text-sm font-medium">{skill.name}</span>
      <span className="text-yellow-400 text-sm font-semibold">{skill.level}%</span>
    </div>

    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-yellow-400 rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          delay: i * 0.2,
        }}
      />
    </div>
  </div>
);

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 text-center mb-12">
          Skills
        </h2>

        {/* 🔥 TWO CARDS */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">

          {/* LEFT CARD */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-xl 
                       bg-[#1a1a1a] 
                       border border-gray-700 
                       hover:border-yellow-400 
                       transition-all duration-300 space-y-6"
          >
            {leftSkills.map((skill, i) => (
              <SkillBar key={i} skill={skill} i={i} />
            ))}
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-xl 
                       bg-[#1a1a1a] 
                       border border-gray-700 
                       hover:border-yellow-400 
                       transition-all duration-300 space-y-6"
          >
            {rightSkills.map((skill, i) => (
              <SkillBar key={i} skill={skill} i={i} />
            ))}
          </motion.div>

        </div>

        {/* 🔥 Technologies */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-yellow-400 mb-6">
            Technologies
          </h3>

          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 text-sm rounded-full 
                           bg-[#1a1a1a] 
                           border border-gray-700 
                           text-gray-500 
                           transition-all duration-300
                           hover:text-yellow-400
                           hover:border-yellow-400
                           hover:ring-1 hover:ring-yellow-400"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;