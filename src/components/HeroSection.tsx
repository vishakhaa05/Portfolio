import { motion } from "framer-motion";
import {
  Download,
  Mail,
  Github,
  Linkedin,
  MapPin,
  FolderGit2,
  Code2,
  Trophy,
  CheckCircle2,
  FileText
} from "lucide-react";

interface HeroSectionProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

const HeroSection = ({ onTabChange, activeTab }: HeroSectionProps) => {
  return (
    <section id="hero" className="w-full space-y-4">
      
      {/* Cover Banner */}
      <div className="relative h-44 sm:h-56 md:h-64 w-full rounded-3xl overflow-hidden border border-[#E9E5FF] shadow-xs">
        {/* Workspace Banner Background Image */}
        <img
          src="/cover_banner.jpg"
          alt="Developer Workspace"
          className="w-full h-full object-cover"
        />

        {/* Soft Lavender Overlay Wash */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F0ECFF]/85 via-[#FAF9FF]/70 to-[#F0ECFF]/80 backdrop-blur-[1px]" />

        {/* Left Quote (Diagonal handwriting style) */}
        <div className="absolute top-6 left-6 max-w-[220px] font-serif italic text-xs sm:text-sm font-semibold text-[#7C5CFC]/90 leading-snug -rotate-12 transform select-none pointer-events-none drop-shadow-2xs">
          "Small steps every day lead to big results." <span className="not-italic font-sans">♡</span>
        </div>

        {/* Right Handwritten Accent Quote (Diagonal style) */}
        <div className="absolute bottom-6 right-8 text-right font-serif text-sm sm:text-lg font-bold text-[#7C5CFC]/90 tracking-wide leading-tight -rotate-6 transform select-none pointer-events-none drop-shadow-2xs">
          Build<br />
          Create<br />
          Grow <span className="text-[#A78BFA]">♡</span>
        </div>
      </div>

      {/* Profile Header Main Card */}
      <div className="relative rounded-3xl bg-white border border-[#E9E5FF] p-6 sm:p-8 shadow-xs -mt-12 sm:-mt-16 z-10 mx-3 sm:mx-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Left Side: Avatar & Bio */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            
            {/* Avatar with Status Ring */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-white border-2 border-[#E9E5FF] shadow-md relative overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Vishakha"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              
              {/* Active Green Dot */}
              <div
                className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-[#43C98B] border-2 border-white shadow-xs"
                title="Online & Open to Opportunities"
              />
            </div>

            {/* Core Info */}
            <div className="space-y-1.5 max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E1E2E] tracking-tight">
                  Vishakha
                </h1>
                
                <span className="text-xs font-mono text-[#6B6B85]">
                  @vishakhaa05
                </span>

                {/* Open to Opportunities Badge */}
                <span className="px-3 py-0.5 rounded-full bg-[#F0ECFF] text-[#7C5CFC] text-[11px] font-semibold">
                  Open to Opportunities
                </span>
              </div>

              <h2 className="text-sm sm:text-base font-heading font-bold text-[#1E1E2E]">
                Frontend Developer <span className="text-[#7C5CFC] font-normal">|</span> MERN Stack Developer
              </h2>

              <p className="text-xs sm:text-sm text-[#6B6B85] leading-relaxed font-normal">
                I build responsive and user-friendly web applications with modern technologies and a strong focus on clean UI and practical solutions.
              </p>

              {/* Details & Links Bar */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B6B85] pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7C5CFC]" />
                  Mathura, Uttar Pradesh
                </span>

                <a
                  href="mailto:vishakhaagrawal0508@gmail.com"
                  className="flex items-center gap-1 hover:text-[#7C5CFC] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7C5CFC]" />
                  vishakhaagrawal0508@gmail.com
                </a>

                <div className="flex items-center gap-3 font-semibold text-[#1E1E2E]">
                  <a
                    href="https://github.com/vishakhaa05"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7C5CFC] transition-colors flex items-center gap-1"
                  >
                    <Github className="w-3.5 h-3.5 text-[#6B6B85]" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/vishakha-4a5a462a3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7C5CFC] transition-colors flex items-center gap-1"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-blue-600" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="/resume.pdf"
                    download="Vishakha_Resume.pdf"
                    className="hover:text-[#7C5CFC] transition-colors flex items-center gap-1"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#7C5CFC]" />
                    <span>Resume</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Stats & CTAs */}
          <div className="space-y-4 shrink-0 border-t lg:border-t-0 border-[#E9E5FF] pt-4 lg:pt-0">
            
            {/* 3 Stat Boxes */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-[#FAF9FF] border border-[#E9E5FF]">
                <FolderGit2 className="w-4 h-4 text-[#7C5CFC] mx-auto mb-1" />
                <div className="text-base sm:text-lg font-heading font-extrabold text-[#1E1E2E]">6</div>
                <div className="text-[10px] text-[#6B6B85] font-medium">Projects Built</div>
              </div>

              <div className="p-3 rounded-2xl bg-[#FAF9FF] border border-[#E9E5FF]">
                <Code2 className="w-4 h-4 text-[#7C5CFC] mx-auto mb-1" />
                <div className="text-base sm:text-lg font-heading font-extrabold text-[#1E1E2E]">12+</div>
                <div className="text-[10px] text-[#6B6B85] font-medium">Tech Stack</div>
              </div>

              <div className="p-3 rounded-2xl bg-[#FAF9FF] border border-[#E9E5FF]">
                <Trophy className="w-4 h-4 text-[#7C5CFC] mx-auto mb-1" />
                <div className="text-base sm:text-lg font-heading font-extrabold text-[#1E1E2E]">50+</div>
                <div className="text-[10px] text-[#6B6B85] font-medium">DSA Problems</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <a
                href="/resume.pdf"
                download="Vishakha_Resume.pdf"
                className="px-4 py-2.5 rounded-xl bg-[#7C5CFC] text-white text-xs font-semibold hover:bg-[#6b4ae0] transition-all shadow-xs flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>View Resume</span>
              </a>

              <a
                href="#contact"
                onClick={() => onTabChange && onTabChange("contact")}
                className="px-4 py-2.5 rounded-xl border border-[#E9E5FF] bg-white text-[#7C5CFC] text-xs font-semibold hover:bg-[#FAF9FF] transition-all flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Me</span>
              </a>

              <a
                href="https://github.com/vishakhaa05"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-[#E9E5FF] bg-white text-[#1E1E2E] hover:text-[#7C5CFC] hover:bg-[#FAF9FF] transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/vishakha-4a5a462a3"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-[#E9E5FF] bg-white text-blue-600 hover:bg-[#FAF9FF] transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
};

export default HeroSection;