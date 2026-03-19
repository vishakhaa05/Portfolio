import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

// 👉 import your images
import adminImg from "/project1.png";
import ecommerceImg from "/project3.png";
import taxImg from "/project2.png";
import drumImg from "/project4.png";

const projects = [
  {
    title: "React Admin Dashboard",
    description: "Built a responsive admin dashboard interface to manage and display structured data with reusable components for navigation, data cards, and tables.",
    tech: ["React", "JavaScript", "CSS", "Vercel"],
    github: "https://github.com/vishakhaa05/Admin-Dashboard",
    live: "https://admin-dashboard-mxcq.vercel.app/",
    image: adminImg,
  },
  {
    title: "E-Commerce Web Platform",
    description: "Designed and built a responsive e-commerce UI with product listings, navigation, shopping cart, and product detail pages with state management.",
    tech: ["React", "Next.js", "Node.js", "CSS"],
    github: "https://github.com/vishakhaa05/e-commerce_platform",
    live: "https://e-commerce-platform-llu4.vercel.app/",
    image: ecommerceImg,
  },
  {
    title: "Tax Genie Web Application",
    description: "Responsive tax calculator with dynamic rendering to update calculations in real time.",
    tech: ["React", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/vishakhaa05/TaxGenie",
    live: "https://tax-genie-mivb.vercel.app/",
    image: taxImg,
  },
  {
    title: "Drum Kit Interactive App",
    description: "Interactive drum kit interface with keyboard and mouse events.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/vishakhaa05/drum_kit",
    live: "https://drum-kit-seui.vercel.app/",
    image: drumImg,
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

              {/* ✅ Image Section */}
              <div className="relative w-full h-40 rounded-lg overflow-hidden mb-5">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-primary/40">
                    No Image
                  </div>
                )}

                {/* 🔥 Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-sm">
                  View Project
                </div>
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
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-1" /> Code
                  </a>
                </Button>

                <Button variant="ghost" size="sm" asChild>
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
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