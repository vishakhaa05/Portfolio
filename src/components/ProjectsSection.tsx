import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "React Admin Dashboard",
    description: "Built a responsive admin dashboard interface to manage and display structured data with reusable components for navigation, data cards, and tables.",
    tech: ["React", "JavaScript", "CSS", "Vercel"],
    github: "#",
    live: "#",
  },
  {
    title: "E-Commerce Web Platform",
    description: "Designed and built a responsive e-commerce UI with product listings, navigation, shopping cart, and product detail pages with state management.",
    tech: ["React", "Next.js", "Node.js", "CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Tax Genie Web Application",
    description: "Responsive tax calculator with dynamic rendering to update calculations and results in real time as users enter data.",
    tech: ["React", "JavaScript", "HTML", "CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Drum Kit Interactive App",
    description: "Interactive drum kit interface with keyboard and mouse events mapped to play different drum sounds on user interaction.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "#",
    live: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2 text-center">
            Projects
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-12 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass rounded-xl p-6 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-500"
            >
              {/* Project image placeholder */}
              <div className="w-full h-40 rounded-lg bg-secondary mb-5 flex items-center justify-center overflow-hidden">
                <span className="font-mono text-3xl text-primary/40 group-hover:text-primary/70 transition-colors">
                  {"</>"}
                </span>
              </div>

              <h3 className="text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button variant="ghost" size="sm" asChild>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4 mr-1" /> Code
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href={project.live} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4 mr-1" /> Demo
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
