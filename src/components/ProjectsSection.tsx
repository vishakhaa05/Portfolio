import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, FolderGit2, X, Sparkles, ArrowUpRight, CheckCircle2, Eye } from "lucide-react";

import adminImg from "/project1.png";
import taxImg from "/project2.png";
import ecommerceImg from "/project3.png";
import drumImg from "/project4.png";
import authImg from "/project5.png";
import thinkboardImg from "/project6.png";

export interface ProjectDetails {
  id: string;
  title: string;
  category: "Full Stack" | "Frontend" | "Backend";
  description: string;
  tech: string[];
  github: string;
  live?: string;
  image: string;
  problem: string;
  solution: string;
  features: string[];
  pinned?: boolean;
}

export const projectsData: ProjectDetails[] = [
  {
    id: "taxgenie",
    title: "TaxGenie AI",
    category: "Full Stack",
    pinned: true,
    description: "AI-assisted tax estimation and slab calculation platform providing dynamic progressive bracket estimations and financial reporting.",
    tech: ["React.js", "Node.js", "Express.js", "Tailwind CSS"],
    github: "https://github.com/vishakhaa05/TaxGenie",
    live: "https://tax-genie-mivb.vercel.app/",
    image: taxImg,
    problem: "Calculating progressive tax brackets manually is time-consuming and error-prone.",
    solution: "Developed an interactive web app processing income data dynamically and rendering real-time breakdown charts.",
    features: [
      "Dynamic tax slab formulas for progressive taxation.",
      "Real-time visual estimation as values are typed.",
      "Validated inputs with resilient edge-case handling.",
      "Mobile-responsive modern UI built with Tailwind CSS."
    ]
  },
  {
    id: "freshmart",
    title: "FreshMart — E-Commerce Platform",
    category: "Full Stack",
    pinned: true,
    description: "Full-stack e-commerce web application featuring user authentication, product catalog, cart management, checkout workflow, and MongoDB persistence.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Context API"],
    github: "https://github.com/vishakhaa05/e-commerce_platform",
    live: "https://e-commerce-platform-cg71.vercel.app/",
    image: ecommerceImg,
    problem: "Online stores need seamless cart synchronization without slow full-page reloads.",
    solution: "Designed a decoupled React SPA communicating with Express REST APIs and MongoDB, using React Context for real-time shopping cart updates.",
    features: [
      "User authentication and product catalog search/filters.",
      "Real-time shopping cart state management with dynamic pricing.",
      "Clean order placement and checkout simulation.",
      "Scalable MongoDB schemas for products, users, and orders."
    ]
  },
  {
    id: "thinkboard",
    title: "ThinkBoard Note-Taking Platform",
    category: "Full Stack",
    description: "Full-stack productivity platform featuring real-time note creation, edit/delete CRUD capabilities, responsive card grid dashboard, and REST API storage.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/vishakhaa05/ThinkBoard",
    live: "https://frontend-tau-black-49.vercel.app/",
    image: thinkboardImg,
    problem: "Managing daily developer notes and ideas requires a clean, fast dashboard with reliable backend synchronization.",
    solution: "Developed a full-stack CRUD application utilizing React, Node.js, Express, and MongoDB with route navigation and date formatting.",
    features: [
      "Full CRUD operations: create, read, update, and delete notes.",
      "Responsive card grid dashboard layout with dark/light aesthetics.",
      "Dedicated single-note viewing and quick editing views.",
      "Timestamp formatting and real-time MongoDB synchronization."
    ]
  },
  {
    id: "auth-system",
    title: "Advanced Authentication System",
    category: "Backend",
    description: "Secure user signup and authentication system built with Express.js and TypeScript, fortified with JWT tokens, bcrypt password hashing, and Redis-cached OTP email verification.",
    tech: ["Node.js", "TypeScript", "Express.js", "Redis", "JWT"],
    github: "https://github.com/vishakhaa05/Admin-Dashboard",
    image: authImg,
    problem: "Standard token authentication needs reliable OTP validation and short-lived session management before account access.",
    solution: "Engineered a type-safe TypeScript backend implementing JWT access tokens and Redis-managed OTP verification codes expiring in 5 minutes.",
    features: [
      "Type-safe API endpoints with payload schema validation.",
      "Bcryptjs password hashing with secure salt rounds.",
      "Redis caching layer for fast, automated OTP timeouts.",
      "Email verification dispatch architecture."
    ]
  },
  {
    id: "admin-dashboard",
    title: "React Admin Dashboard",
    category: "Frontend",
    description: "Responsive admin metrics control panel displaying analytical KPI cards, chart visualizers, sidebar navigation, and organized data tables.",
    tech: ["React.js", "JavaScript", "CSS3", "Vercel"],
    github: "https://github.com/vishakhaa05/Admin-Dashboard",
    live: "https://admin-dashboard-mxcq.vercel.app/",
    image: adminImg,
    problem: "Complex analytics panels often suffer from poor mobile readability and confusing navigation.",
    solution: "Built a responsive frontend control panel prioritizing visual hierarchy, readable data typography, and cross-device consistency.",
    features: [
      "Analytical KPI summary metrics cards.",
      "Responsive layout with collapsible mobile navigation.",
      "Clean data tables with hover interactions.",
      "High accessibility and readability standards."
    ]
  },
  {
    id: "drum-kit",
    title: "Virtual Drum Kit Machine",
    category: "Frontend",
    description: "Audio-visual web application translating keyboard inputs and click triggers into low-latency digital drum sounds with visual feedback.",
    tech: ["JavaScript", "HTML5 Audio", "CSS3", "DOM Events"],
    github: "https://github.com/vishakhaa05/Drum-Kit",
    image: drumImg,
    problem: "Browser audio events can introduce keypress latency if audio buffers are not properly handled.",
    solution: "Utilized pre-loaded HTML5 audio elements and low-latency DOM keyboard listeners for instantaneous playback.",
    features: [
      "Keyboard key bindings linked to digital drum instruments.",
      "Dynamic visual press animation states.",
      "Zero-dependency vanilla JavaScript event architecture.",
      "Clean retro pad UI design."
    ]
  }
];

const ProjectsSection = () => {
  const [filter, setFilter] = useState<"All" | "Full Stack" | "Frontend" | "Backend">("All");
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(null);

  const filteredProjects = projectsData.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="py-12 sm:py-16 scroll-mt-20">
      <div className="space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Curated Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground tracking-tight">
            Featured Projects & Apps
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Real-world full-stack web platforms, backend authentication services, and interactive frontend applications.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {(["All", "Full Stack", "Frontend", "Backend"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                filter === cat
                  ? "bg-primary text-white shadow-md shadow-primary/25"
                  : "bg-card/80 border border-border text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="bento-card overflow-hidden flex flex-col justify-between group"
            >
              {/* Browser Mockup Top Bar & Image Preview */}
              <div className="relative">
                {/* Browser Traffic Dots */}
                <div className="px-4 py-2.5 bg-muted/70 border-b border-border/60 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 inline-block" />
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground truncate max-w-[140px]">
                    {project.id}.dev
                  </span>
                  <div className="w-6" />
                </div>

                {/* Screenshot Area with Image Zoom & Ambient Glow on Hover */}
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Category Pill Tag */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/90 dark:bg-card/90 backdrop-blur-md border border-border text-[10px] font-semibold text-foreground flex items-center gap-1.5 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{project.category}</span>
                  </div>

                  {project.pinned && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-primary text-white text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                      <Sparkles className="w-3 h-3" />
                      <span>Featured</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-heading font-extrabold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-muted/60 text-muted-foreground border border-border/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity shadow-xs"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-card/70 hover:bg-muted text-foreground text-xs font-semibold transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
                    title="View project case study"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-2xl space-y-6"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-full text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 transition-colors"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Title */}
                <div className="space-y-1 pr-10">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-heading font-extrabold text-foreground pt-1">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Image */}
                <div className="rounded-2xl overflow-hidden h-56 bg-muted border border-border">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Problem & Solution */}
                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Problem & Context</h4>
                    <p className="text-muted-foreground leading-relaxed">{selectedProject.problem}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-foreground mb-1">Solution & Architecture</h4>
                    <p className="text-muted-foreground leading-relaxed">{selectedProject.solution}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-foreground mb-2">Key Features</h4>
                    <ul className="space-y-1.5">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-foreground mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((t) => (
                        <span key={t} className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-muted text-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal CTAs */}
                <div className="pt-4 border-t border-border flex items-center justify-end gap-3">
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold shadow-xs hover:opacity-90"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-muted text-foreground text-xs font-semibold hover:bg-muted/80"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default ProjectsSection;
