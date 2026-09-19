import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Info, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import adminImg from "/project1.png";
import taxImg from "/project2.png";
import ecommerceImg from "/project3.png";
import drumImg from "/project4.png";
import authImg from "/project5.png";
import thinkboardImg from "/project6.png";


interface ProjectDetails {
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
  challenges: string;
  learnings: string;
}

const projects: ProjectDetails[] = [
  {
    title: "ThinkBoard Note-Taking Platform",
    category: "Full Stack",
    description: "Full-stack note management platform featuring real-time note creation, edit/delete capabilities, responsive grid dashboard, and REST API storage.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Vite"],
    github: "https://github.com/vishakhaa05/ThinkBoard",
    live: "https://frontend-tau-black-49.vercel.app/",
    image: thinkboardImg,
    problem: "Organizing daily notes and learning logs requires a fast, distraction-free dashboard with real-time backend synchronization and clean card rendering.",
    solution: "Developed a full-stack SPA using React, Vite, and Tailwind CSS backed by Express.js REST API endpoints and a MongoDB database. Implemented dynamic CRUD routes and responsive dark-mode styling.",
    features: [
      "Responsive card grid dashboard with custom neon accent borders.",
      "Complete CRUD functionality: create, view, edit, and delete notes seamlessly.",
      "Dedicated creation (/create) and single note management (/note/:id) routes.",
      "Formatted date timestamps and snippet previews for fast scanning.",
    ],
    challenges: "Synchronizing client-side routes smoothly with REST API response cycles without triggering unnecessary re-renders.",
    learnings: "Deepened expertise in designing RESTful APIs, React Router navigation, Tailwind CSS component styling, and Vercel deployment workflows.",
  },
  {
    title: "E-Commerce Web Platform (Dummy Store)",
    category: "Full Stack",
    description: "Full-stack e-commerce store with user authentication, product listings, interactive shopping cart, checkout workflow, and MongoDB database storage.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "CSS3"],
    github: "https://github.com/vishakhaa05/e-commerce_platform",
    live: "https://e-commerce-platform-cg71.vercel.app/",
    image: ecommerceImg,
    problem: "Traditional e-commerce platforms can be heavy and laggy, resulting in high shopping cart abandonment. E-commerce applications require highly responsive state synchronization for adding, modifying, and calculating cart pricing in real-time.",
    solution: "I designed a decoupled architecture featuring a React-powered SPA for fluid frontend transitions and an Express-MongoDB server for catalog storage. Global cart state is synchronized via React Context to support instant updates.",
    features: [
      "User authentication and profile state management.",
      "Responsive catalogs with dynamic search and product filter options.",
      "Interactive shopping cart with instant quantity editing and pricing totals.",
      "MongoDB database schemas for catalog items and checkout orders.",
    ],
    challenges: "Handling database read/write lag during cart updates while preventing unnecessary re-renders in React's component tree.",
    learnings: "Mastered building clean RESTful APIs, securing routes, designing flexible MongoDB document models, and utilizing memoization patterns to avoid re-renders.",
  },
  {
    title: "Advanced Authentication System",
    category: "Full Stack",
    description: "Secure user signup and login system using Express.js and TypeScript, fortified with JWT tokens, password hashing, and Redis-cached OTP email verification.",
    tech: ["Node.js", "TypeScript", "Express.js", "Redis", "JWT", "Mailtrap"],
    github: "https://github.com/vishakhaa05/Admin-Dashboard",
    image: authImg, // updated high quality layout
    problem: "Standard token authentication is vulnerable to replay attacks and lacks fast expiration paths. User registration forms need reliable, automated email checking before accounts are activated.",
    solution: "Built a TypeScript-backed server implementing short-lived JWT access tokens and Redis-managed OTP verification codes that expire in 5 minutes. Mailtrap simulates real-time email dispatch safely.",
    features: [
      "Type-safe API routes and environment variable validation.",
      "Secure password storage with salt-rounds and bcryptjs hashing.",
      "Redis caching layer for lightning-fast OTP generation, checking, and timeouts.",
      "Mailtrap service integration for simulated OTP email verifications.",
    ],
    challenges: "Synchronizing the Redis connection pool correctly on server startup and handling TypeScript type guards for route request payloads.",
    learnings: "Acquired deep understanding of token signatures, secure HTTP-only cookies, Redis cache key expiration patterns, and type-safe server development in TypeScript.",
  },
  {
    title: "Tax Genie Web Application",
    category: "Frontend",
    description: "Responsive tax calculator interface built to process user income inputs and estimate taxation structures instantly via dynamic rendering formulas.",
    tech: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
    github: "https://github.com/vishakhaa05/TaxGenie",
    live: "https://tax-genie-mivb.vercel.app/",
    image: taxImg,
    problem: "Calculating complex income tax brackets manually is slow and prone to errors. Traditional online calculators require page submissions or manual recalculation clicks.",
    solution: "Developed a pure client-side calculator that listens to numeric inputs, updates state dynamically, and recalculates brackets in real time. Built using semantic inputs with instant chart highlights.",
    features: [
      "Dynamic tax calculations based on progressive tax slab formulas.",
      "Real-time visual estimation as numbers are typed.",
      "Intuitive input forms with robust boundary checks and error validation.",
      "Fully responsive responsive styling matching both mobile and desktop screens.",
    ],
    challenges: "Adapting math formulas for different income thresholds without cluttering the React component logic with giant conditional checks.",
    learnings: "Improved React state handling, form validation patterns, clean code design patterns, and responsive table sizing.",
  },
  {
    title: "React Admin Dashboard",
    category: "Frontend",
    description: "Responsive admin metrics control panel to display analytical data, chart components, sidebar navigation systems, and tables.",
    tech: ["React.js", "JavaScript (ES6+)", "CSS3", "Vercel"],
    github: "https://github.com/vishakhaa05/Admin-Dashboard",
    live: "https://admin-dashboard-mxcq.vercel.app/",
    image: adminImg,
    problem: "Admin panels often suffer from cluttered dashboards, low contrast, and un-optimized table grid layouts that do not translate well to mobile screens.",
    solution: "Designed a clean, modern grid-based interface with reusable navigation, cards, and data presentation blocks. Built to render key business metrics, chart placeholders, and table entries with fluid accessibility.",
    features: [
      "Reusable component architecture for sidebar menus and stat cards.",
      "Responsive layout wrapping data tables cleanly inside flex containers.",
      "Theme variables matching high-contrast dark backgrounds.",
      "Seamless single-command deployment setup on Vercel.",
    ],
    challenges: "Ensuring the sidebar navigation retracts smoothly on small displays without covering main dashboard content or causing horizontal layout overflow.",
    learnings: "Deepened expertise in designing flexible layouts, crafting reusable React hooks for viewport dimensions, and structuring dashboard component directories.",
  },
  {
    title: "Drum Kit Interactive App",
    category: "Frontend",
    description: "Playable drum pad dashboard featuring mouse clicks and keyboard event listener mapping to play high-fidelity sound clips instantly.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/vishakhaa05/drum_kit",
    live: "https://drum-kit-seui.vercel.app/",
    image: drumImg,
    problem: "Interactive web games require quick audio responses. Delayed audio playback when pressing keyboard triggers ruins the immersive user experience.",
    solution: "Utilized modern vanilla JavaScript key down event listeners to instantly trigger native audio buffer elements. Designed hover states on drum buttons to trigger CSS scale effects concurrently.",
    features: [
      "Keyboard key listener mapping (W, A, S, D, J, K, L) to play unique instruments.",
      "Mouse-click triggers on active drum items.",
      "Active key animations using temporary class lists.",
      "Preloaded audio assets for minimal latency.",
    ],
    challenges: "Preventing audio clipping and sound overlaps when keys are clicked rapidly in succession.",
    learnings: "Mastered DOM event listeners, active audio preloading, and managing CSS keyframes inside vanilla JavaScript scripts.",
  },
];

const ProjectsSection = () => {
  const [filter, setFilter] = useState<"All" | "Full Stack" | "Frontend">("All");
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(null);

  const filteredProjects = projects.filter((p) => {
    if (filter === "All") return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="section-padding bg-background relative overflow-hidden">
      {/* Background visual element */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2">
            Projects Portfolio
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
            A hand-picked selection of full-stack systems and frontend applications I built, reflecting clean architecture and user-centric features.
          </p>
        </motion.div>

        {/* Filter Controls */}
        <div className="flex justify-center items-center gap-2 mb-12 flex-wrap">
          {(["All", "Full Stack", "Frontend"] as const).map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "ghost"}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-xs md:text-sm font-semibold transition-all duration-300 ${filter === cat
                  ? "bg-primary text-primary-foreground shadow-md hover:brightness-110"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="group glass rounded-xl p-5 border border-border/50 hover:border-primary/20 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Project Image */}
                  <div className="relative w-full h-44 rounded-lg overflow-hidden mb-5 bg-muted">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground/60 text-sm">
                        No Image Available
                      </div>
                    )}
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-background/80 text-foreground backdrop-blur-sm border border-border/40 z-10">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 text-[10px] font-bold rounded bg-primary/10 text-primary border border-primary/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-border/30 gap-2">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 px-2 text-xs" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3.5 w-3.5 mr-1" />
                        Code
                      </a>
                    </Button>
                    {project.live && (
                      <Button variant="ghost" size="sm" className="h-8 px-2 text-xs" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5 mr-1" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2 text-xs text-primary hover:text-primary hover:bg-primary/10"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Info className="h-3.5 w-3.5 mr-1" />
                    Details
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Details Dialog / Modal */}
      <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>
        {selectedProject && (
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto glass border border-border/50 text-foreground">
            <DialogHeader className="mb-4">
              <div className="flex items-center gap-3 mb-1.5">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-primary/20 text-primary border border-primary/20">
                  {selectedProject.category}
                </span>
              </div>
              <DialogTitle className="text-xl md:text-2xl font-heading font-bold text-gradient-purple">
                {selectedProject.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground pt-1.5 leading-relaxed">
                {selectedProject.description}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 text-sm">
              {/* Problem */}
              <div>
                <h4 className="font-heading font-bold text-foreground mb-1.5">The Challenge / Problem</h4>
                <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">{selectedProject.problem}</p>
              </div>

              {/* Solution */}
              <div>
                <h4 className="font-heading font-bold text-foreground mb-1.5">My Approach / Solution</h4>
                <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">{selectedProject.solution}</p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="font-heading font-bold text-foreground mb-1.5">Key Features Implemented</h4>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground text-xs md:text-sm">
                  {selectedProject.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              {/* Technical Challenges */}
              <div>
                <h4 className="font-heading font-bold text-foreground mb-1.5">Technical Obstacles & Solutions</h4>
                <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">{selectedProject.challenges}</p>
              </div>

              {/* Learnings */}
              <div>
                <h4 className="font-heading font-bold text-foreground mb-1.5">Key Takeaways</h4>
                <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">{selectedProject.learnings}</p>
              </div>

              {/* Tech stack badging */}
              <div className="pt-2">
                <h4 className="font-heading font-bold text-foreground mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 text-xs font-semibold rounded bg-muted text-muted-foreground border border-border/40"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Resource Links */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/20 justify-end">
                <Button variant="outline" size="sm" asChild>
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <Github className="h-4 w-4 mr-1.5" />
                    GitHub Source Code
                  </a>
                </Button>
                {selectedProject.live && (
                  <Button variant="default" size="sm" asChild className="bg-primary text-primary-foreground hover:brightness-110">
                    <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="flex items-center">
                      <ExternalLink className="h-4 w-4 mr-1.5" />
                      Live Demo Website
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;