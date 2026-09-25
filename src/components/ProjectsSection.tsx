import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, FolderGit2, CheckCircle2, X, Pin, ArrowRight } from "lucide-react";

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
    description: "AI-powered tax management application designed to automate tax calculations, slab estimations, and financial document tracking.",
    tech: ["React.js", "Node.js", "Express.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/vishakhaa05/TaxGenie",
    live: "https://tax-genie-mivb.vercel.app/",
    image: taxImg,
    problem: "Calculating progressive tax brackets manually is time-consuming and error-prone.",
    solution: "Developed an interactive application that processes income data dynamically, calculates slab brackets in real time, and renders clear breakdown charts.",
    features: [
      "Dynamic progressive tax slab calculation formulas.",
      "Real-time visual taxation estimation as values are typed.",
      "Clean input forms with robust edge-case validation.",
      "Responsive layout for mobile and desktop screens."
    ]
  },
  {
    id: "freshmart",
    title: "FreshMart — E-Commerce Platform",
    category: "Full Stack",
    pinned: true,
    description: "Full-stack e-commerce web application with user authentication, product listings, interactive shopping cart, checkout workflow, and MongoDB persistence.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Context API"],
    github: "https://github.com/vishakhaa05/e-commerce_platform",
    live: "https://e-commerce-platform-cg71.vercel.app/",
    image: ecommerceImg,
    problem: "Shopping platforms require fluid cart state synchronization without triggering full-page reloads.",
    solution: "Architected a decoupled React SPA backed by Express REST API endpoints and a MongoDB catalog. Cart state is managed via React Context for instant UI updates.",
    features: [
      "User profile state and catalog product management.",
      "Product filtering and real-time search functionality.",
      "Interactive cart management with dynamic price calculation.",
      "Structured MongoDB schemas for products and orders."
    ]
  },
  {
    id: "thinkboard",
    title: "ThinkBoard Note-Taking Platform",
    category: "Full Stack",
    description: "Full-stack note management platform featuring real-time note creation, edit/delete CRUD capabilities, responsive grid dashboard, and REST API storage.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/vishakhaa05/ThinkBoard",
    live: "https://frontend-tau-black-49.vercel.app/",
    image: thinkboardImg,
    problem: "Managing daily developer notes and learning logs requires a distraction-free dashboard with fast backend synchronization.",
    solution: "Engineered a React + Express application utilizing MongoDB for persistent note storage with CRUD operations and route parameter navigation.",
    features: [
      "Responsive card grid dashboard with dark mode accents.",
      "Complete CRUD functionality: create, read, edit, and delete notes.",
      "Dedicated single-note routes and creation views.",
      "Formatted date timestamps and snippet previews."
    ]
  },
  {
    id: "auth-system",
    title: "Advanced Authentication System",
    category: "Backend",
    description: "Secure user signup and login system built with Express.js and TypeScript, fortified with JWT tokens, password hashing, and Redis-cached OTP email verification.",
    tech: ["Node.js", "TypeScript", "Express.js", "Redis", "JWT"],
    github: "https://github.com/vishakhaa05/Admin-Dashboard",
    image: authImg,
    problem: "Standard token authentication needs reliable OTP validation and short-lived session management before account access.",
    solution: "Built a type-safe TypeScript backend implementing JWT access tokens and Redis-managed OTP verification codes expiring in 5 minutes.",
    features: [
      "Type-safe API endpoints with payload validation.",
      "Bcryptjs password hashing with salt rounds.",
      "Redis caching layer for lightning-fast OTP timeouts.",
      "Simulated email verification dispatch via Mailtrap."
    ]
  },
  {
    id: "admin-dashboard",
    title: "React Admin Dashboard",
    category: "Frontend",
    description: "Responsive admin metrics control panel displaying analytical data cards, chart components, sidebar navigation, and data tables.",
    tech: ["React.js", "JavaScript", "CSS3", "Vercel"],
    github: "https://github.com/vishakhaa05/Admin-Dashboard",
    live: "https://admin-dashboard-mxcq.vercel.app/",
    image: adminImg,
    problem: "Admin control panels often suffer from low-contrast, cluttered table layouts on mobile screens.",
    solution: "Created a clean control panel focused on data readability, structured navigation, and responsive tablet/mobile viewports.",
    features: [
      "Analytical summary metrics cards.",
      "Collapsible sidebar navigation for smaller viewports.",
      "Formatted data grids with hover highlights.",
      "High contrast readability standards."
    ]
  },
  {
    id: "drum-kit",
    title: "Virtual Drum Kit Machine",
    category: "Frontend",
    description: "Audio-visual web application translating keyboard inputs and click triggers into low-latency digital drum sounds.",
    tech: ["JavaScript", "HTML5 Audio", "CSS3", "DOM Events"],
    github: "https://github.com/vishakhaa05/Drum-Kit",
    image: drumImg,
    problem: "Browser audio events can introduce keypress latency if sound buffers are reloaded repeatedly.",
    solution: "Utilized pre-loaded HTML5 audio elements and low-latency DOM keyboard listeners for instant sound playback.",
    features: [
      "Keyboard key mapping bound to drum samples.",
      "Visual button press animation feedback.",
      "Zero-dependency vanilla JavaScript event handling.",
      "Clean drum pad interface design."
    ]
  }
];

const ProjectsSection = () => {
  const [filter, setFilter] = useState<"All" | "Full Stack" | "Frontend" | "Backend">("All");
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(null);

  const filteredProjects = projectsData.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="space-y-6 scroll-mt-24">
      
      {/* Outer Card */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-6 shadow-xs space-y-6">
        
        {/* Section Header & Category Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E9E5FF] pb-4">
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C5CFC] flex items-center gap-1.5">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Project Showcase</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1E2E]">
              My Projects
            </h2>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(["All", "Full Stack", "Frontend", "Backend"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                  filter === cat
                    ? "bg-[#7C5CFC] text-white shadow-xs"
                    : "bg-[#FAF9FF] text-[#6B6B85] hover:text-[#1E1E2E] border border-[#E9E5FF]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Small Compact Cards Grid (3 Columns Desktop, 2 Tablet, 1 Mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => setSelectedProject(project)}
              className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-3.5 hover:border-[#7C5CFC]/50 hover:bg-white transition-all duration-300 shadow-2xs hover:shadow-md cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                {/* Compact Thumbnail Frame */}
                <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-white border border-[#E9E5FF] relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between pointer-events-none">
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-white/90 text-[#7C5CFC] border border-[#E9E5FF] shadow-2xs">
                      {project.category}
                    </span>
                    {project.pinned && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#7C5CFC] text-white flex items-center gap-0.5">
                        <Pin className="w-2 h-2 fill-current" />
                        <span>Pinned</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Project Header Info */}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-extrabold text-sm text-[#1E1E2E] group-hover:text-[#7C5CFC] transition-colors">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-3.5 h-3.5 text-[#6B6B85] group-hover:text-[#7C5CFC] transition-colors shrink-0 ml-1" />
                  </div>

                  <p className="text-[11px] text-[#6B6B85] leading-snug line-clamp-2 mt-1">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom Tech Pills & Click Cue */}
              <div className="pt-2.5 mt-2.5 border-t border-[#E9E5FF] flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md text-[9px] font-mono font-semibold bg-[#F0ECFF] text-[#7C5CFC]"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded-md text-[9px] font-mono font-semibold bg-[#F0ECFF] text-[#7C5CFC]">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

                <span className="text-[10px] font-bold text-[#7C5CFC] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                  <span>Details</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Pop-Up Modal Drawer with Complete Details & Links */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl bg-white border border-[#E9E5FF] rounded-3xl shadow-2xl overflow-hidden z-10 my-6 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="bg-[#FAF9FF] px-6 py-4 border-b border-[#E9E5FF] flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-[#1E1E2E]">
                    {selectedProject.title}
                  </h3>
                  <span className="text-xs text-[#7C5CFC] font-mono font-bold">
                    Category: {selectedProject.category}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-xl text-[#6B6B85] hover:text-[#1E1E2E] hover:bg-[#F0ECFF] transition-colors border border-[#E9E5FF]"
                  aria-label="Close Pop-up"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#6B6B85]">
                {/* Full Project Screenshot */}
                <div className="aspect-video w-full rounded-2xl overflow-hidden border border-[#E9E5FF] bg-[#FAF9FF]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Problem & Solution Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#FAF9FF] p-4 rounded-2xl border border-[#E9E5FF] space-y-1">
                    <h4 className="font-bold text-[#1E1E2E] text-xs">Problem</h4>
                    <p className="leading-relaxed">{selectedProject.problem}</p>
                  </div>
                  <div className="bg-[#FAF9FF] p-4 rounded-2xl border border-[#E9E5FF] space-y-1">
                    <h4 className="font-bold text-[#1E1E2E] text-xs">Solution</h4>
                    <p className="leading-relaxed">{selectedProject.solution}</p>
                  </div>
                </div>

                {/* Key Features */}
                <div className="space-y-2">
                  <h4 className="font-bold text-[#1E1E2E] text-xs">Key Implementation Features</h4>
                  <ul className="space-y-1.5">
                    {selectedProject.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#7C5CFC] shrink-0 mt-0.5" />
                        <span className="text-[#1E1E2E]/90">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Badges */}
                <div className="space-y-2">
                  <h4 className="font-bold text-[#1E1E2E] text-xs">Tech Stack</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-xl bg-[#F0ECFF] text-[#7C5CFC] font-mono text-xs font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer with Action Links */}
              <div className="bg-[#FAF9FF] px-6 py-4 border-t border-[#E9E5FF] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl border border-[#E9E5FF] bg-white text-[#1E1E2E] font-semibold text-xs flex items-center gap-1.5 hover:border-[#7C5CFC]/40 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repo</span>
                  </a>

                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-[#7C5CFC] text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-[#6b4ae0] transition-opacity shadow-xs"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl border border-[#E9E5FF] bg-white text-xs font-semibold hover:bg-[#FAF9FF]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;