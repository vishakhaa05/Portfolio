import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { GraduationCap, Code2, Trophy } from "lucide-react";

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

const education = [
  {
    degree: "Bachelor of Technology in Computer Science Engineering",
    specialization: "Specialization in Cyber Security, GPA 8+",
    institution: "B.S.A College Of Engineering And Technology",
    period: "Aug 2022 - May 2026",
  },
  {
    degree: "Senior Secondary School",
    specialization: "",
    institution: "PLA Girls Inter College",
    period: "Apr 2021 - Mar 2023",
  },
];

const certifications = [
  "FullStack Development Bootcamp by Udemy",
  "Introduction to Generative AI Studio by Simplilearn",
  "MongoDB from GeeksForGeeks",
];

const achievements = [
  "Solved 500+ coding problems on CodeChef and 50+ on LeetCode, strengthening algorithmic thinking and competitive programming skills.",
  "Industrial visit to Apps Squard — real-time exposure to modern software development workflows, mobile app deployment strategies, and agile team dynamics.",
  "Achieved Ultimate Milestone in Google Cloud Arcade Facilitator Program.",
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

        {/* Tabs: Skills & Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Tabs defaultValue="skills" className="mb-16">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-secondary/50 backdrop-blur-sm border border-primary/10">
              <TabsTrigger value="skills" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2">
                <Code2 className="h-4 w-4" /> Skills
              </TabsTrigger>
              <TabsTrigger value="education" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground gap-2">
                <GraduationCap className="h-4 w-4" /> Education
              </TabsTrigger>
            </TabsList>

            <TabsContent value="skills" className="mt-8">
              {/* Skill Bars */}
              <div className="grid md:grid-cols-2 gap-6 mb-12">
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
            </TabsContent>

            <TabsContent value="education" className="mt-8 space-y-8">
              {/* Education Cards */}
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="glass rounded-xl p-6 border border-primary/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                    <h4 className="text-lg font-heading font-semibold text-foreground">{edu.degree}</h4>
                    <span className="text-sm font-mono text-primary shrink-0">{edu.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm">{edu.institution}</p>
                  {edu.specialization && (
                    <p className="text-muted-foreground text-sm mt-1">{edu.specialization}</p>
                  )}
                </motion.div>
              ))}

              {/* Certifications */}
              <div className="mt-8">
                <h3 className="text-xl font-heading font-semibold text-foreground text-center mb-6">
                  Certifications
                </h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {certifications.map((cert) => (
                    <span
                      key={cert}
                      className="px-4 py-2 rounded-full text-sm font-medium glass border border-primary/20 text-foreground"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2 text-center">
            Achievements
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-8 rounded-full" />

          <div className="grid gap-5 max-w-3xl mx-auto">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex items-start gap-4 glass rounded-xl p-5 border border-primary/10 hover:border-primary/30 transition-all duration-300"
              >
                <Trophy className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-muted-foreground text-sm leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
