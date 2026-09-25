import { motion } from "framer-motion";
import { Sparkles, ExternalLink, Github, Zap, CheckCircle2, ArrowRight, Code2, Layers, Award, Terminal } from "lucide-react";
import taxImg from "/project2.png";
import ecommerceImg from "/project3.png";
import thinkboardImg from "/project6.png";
import adminImg from "/project1.png";

interface OverviewSectionProps {
  onSelectTab: (tab: string) => void;
}

const OverviewSection = ({ onSelectTab }: OverviewSectionProps) => {
  return (
    <div className="space-y-6">
      
      {/* 1. Featured Project Card */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-6 shadow-xs space-y-4">
        
        <div className="flex items-center gap-2 pb-2 border-b border-[#E9E5FF]">
          <Zap className="w-4 h-4 text-[#7C5CFC]" />
          <h2 className="font-heading font-extrabold text-base text-[#1E1E2E]">
            Featured Project
          </h2>
        </div>

        {/* 2-Column Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Left: Project Image Frame */}
          <div className="md:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden bg-[#FAF9FF] border border-[#E9E5FF] relative group shadow-2xs">
            <img
              src={taxImg}
              alt="TaxGenie AI"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Right: Project Information */}
          <div className="md:col-span-7 space-y-3">
            <div className="flex items-center gap-2">
              <h3 className="font-heading font-extrabold text-lg text-[#1E1E2E]">
                TaxGenie AI
              </h3>
              <a
                href="https://tax-genie-mivb.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7C5CFC] hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs font-semibold text-[#7C5CFC]">
              AI-powered tax management application
            </p>

            <p className="text-xs text-[#6B6B85] leading-relaxed">
              Helps users manage taxes easily with AI assistance, CSV import and automated tracking.
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["React", "Node.js", "MongoDB", "Express", "Gemini AI"].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-xl text-[11px] font-mono bg-[#F0ECFF] text-[#7C5CFC] font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href="https://tax-genie-mivb.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#7C5CFC] text-white font-semibold text-xs hover:bg-[#6b4ae0] transition-all flex items-center gap-1.5 shadow-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>

              <a
                href="https://github.com/vishakhaa05/TaxGenie"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl border border-[#E9E5FF] bg-white text-[#1E1E2E] font-semibold text-xs hover:bg-[#FAF9FF] transition-all flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* 2. Recent Activity Section */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E9E5FF]">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#7C5CFC]" />
            <h2 className="font-heading font-extrabold text-base text-[#1E1E2E]">
              Recent Activity
            </h2>
          </div>

          <span className="text-[11px] font-mono text-[#6B6B85]">
            Verified Dev Logs
          </span>
        </div>

        {/* Timeline Items */}
        <div className="space-y-4 relative pl-3 border-l-2 border-[#E9E5FF]">
          
          {/* Activity 1 */}
          <div className="relative pl-4 space-y-1">
            <div className="absolute -left-[19px] top-1.5 w-3 h-3 rounded-full bg-[#7C5CFC] ring-4 ring-white" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-xs font-bold text-[#1E1E2E]">
                Built a new feature in TaxGenie AI – CSV import & AI suggestions
              </h4>
              <span className="text-[10px] font-mono text-[#6B6B85]">Sep 2025</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">React</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">Node.js</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">MongoDB</span>
            </div>
          </div>

          {/* Activity 2 */}
          <div className="relative pl-4 space-y-1">
            <div className="absolute -left-[19px] top-1.5 w-3 h-3 rounded-full bg-[#A78BFA] ring-4 ring-white" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-xs font-bold text-[#1E1E2E]">
                Completed 30 days of #GeekStreak60
              </h4>
              <span className="text-[10px] font-mono text-[#6B6B85]">Sep 2025</span>
            </div>
            <p className="text-[11px] text-[#6B6B85]">Day 10 done | Working towards consistency</p>
          </div>

          {/* Activity 3 */}
          <div className="relative pl-4 space-y-1">
            <div className="absolute -left-[19px] top-1.5 w-3 h-3 rounded-full bg-[#7C5CFC] ring-4 ring-white" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-xs font-bold text-[#1E1E2E]">
                Explored Next.js for real-time chat application
              </h4>
              <span className="text-[10px] font-mono text-[#6B6B85]">Aug 2025</span>
            </div>
            <p className="text-[11px] text-[#6B6B85]">Added authentication using Kinde and Redis</p>
          </div>

          {/* Activity 4 */}
          <div className="relative pl-4 space-y-1">
            <div className="absolute -left-[19px] top-1.5 w-3 h-3 rounded-full bg-[#A78BFA] ring-4 ring-white" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-xs font-bold text-[#1E1E2E]">
                Completed Full Stack Web Development Bootcamp
              </h4>
              <span className="text-[10px] font-mono text-[#6B6B85]">Jun 2025</span>
            </div>
            <p className="text-[11px] text-[#6B6B85]">Focused on MERN stack and real-world projects</p>
          </div>

        </div>

        <div className="pt-2 border-t border-[#E9E5FF]">
          <button
            onClick={() => onSelectTab("experience")}
            className="text-xs font-semibold text-[#7C5CFC] hover:underline flex items-center gap-1"
          >
            <span>View all activity →</span>
          </button>
        </div>

      </div>

      {/* 3. My Projects Grid */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E9E5FF]">
          <h2 className="font-heading font-extrabold text-base text-[#1E1E2E]">
            My Projects
          </h2>
          <button
            onClick={() => onSelectTab("projects")}
            className="text-xs font-semibold text-[#7C5CFC] hover:underline"
          >
            View all →
          </button>
        </div>

        {/* 4 Cards Row on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1 */}
          <div className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-3 space-y-2 hover:border-[#7C5CFC]/40 transition-all group">
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white border border-[#E9E5FF]">
              <img src={taxImg} alt="TaxGenie AI" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex items-center justify-between">
              <h4 className="font-heading font-bold text-xs text-[#1E1E2E]">TaxGenie AI</h4>
              <a href="https://tax-genie-mivb.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-[#6B6B85] hover:text-[#7C5CFC]">
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex flex-wrap gap-1">
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">React</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">Node.js</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-3 space-y-2 hover:border-[#7C5CFC]/40 transition-all group">
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white border border-[#E9E5FF]">
              <img src={ecommerceImg} alt="FreshMart" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex items-center justify-between">
              <h4 className="font-heading font-bold text-xs text-[#1E1E2E]">FreshMart</h4>
              <a href="https://e-commerce-platform-cg71.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-[#6B6B85] hover:text-[#7C5CFC]">
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex flex-wrap gap-1">
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">React</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">Express</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-3 space-y-2 hover:border-[#7C5CFC]/40 transition-all group">
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white border border-[#E9E5FF]">
              <img src={thinkboardImg} alt="ThinkBoard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex items-center justify-between">
              <h4 className="font-heading font-bold text-xs text-[#1E1E2E]">ThinkBoard</h4>
              <a href="https://frontend-tau-black-49.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-[#6B6B85] hover:text-[#7C5CFC]">
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex flex-wrap gap-1">
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">React</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">MongoDB</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="rounded-2xl border border-[#E9E5FF] bg-[#FAF9FF] p-3 space-y-2 hover:border-[#7C5CFC]/40 transition-all group">
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white border border-[#E9E5FF]">
              <img src={adminImg} alt="Admin Dashboard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex items-center justify-between">
              <h4 className="font-heading font-bold text-xs text-[#1E1E2E]">Admin Control</h4>
              <a href="https://admin-dashboard-mxcq.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-[#6B6B85] hover:text-[#7C5CFC]">
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex flex-wrap gap-1">
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">React</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F0ECFF] text-[#7C5CFC]">Vercel</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default OverviewSection;
