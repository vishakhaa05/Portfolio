import { motion } from "framer-motion";

const skills = [
  { name: "React.js", level: 90 },
  { name: "JavaScript", level: 88 },
  { name: "Node.js", level: 80 },
  { name: "TypeScript", level: 75 },
  { name: "MongoDB", level: 78 },
  { name: "Express.js", level: 80 },
  { name: "HTML/CSS", level: 95 },
  { name: "Git & GitHub", level: 85 },
];

const techStack = [
  "React", "Next.js", "Node.js", "Express", "MongoDB", "SQL",
  "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3",
  "Git", "REST APIs", "Python",
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2 text-center">
            About Me
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-8 rounded-full" />

          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12 leading-relaxed">
            Developer with a solid foundation in JavaScript and modern web technologies. 
            Skilled in building high-performance applications using React, Node.js, Express, 
            and MongoDB. Passionate about creating beautiful, scalable user experiences and 
            understanding full-stack development from end to end.
          </p>
        </motion.div>

        {/* Skills */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="flex justify-between mb-1.5">
                <span className="text-sm font-medium text-foreground">{skill.name}</span>
                <span className="text-sm font-mono text-primary">{skill.level}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.08 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-heading font-semibold text-foreground text-center mb-6">
            Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full text-sm font-medium glass border border-primary/20 text-foreground hover:border-primary hover:text-primary transition-all duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
