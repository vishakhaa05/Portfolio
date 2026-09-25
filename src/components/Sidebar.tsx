import { useState } from "react";
import {
  Home,
  User,
  FolderGit2,
  LayoutGrid,
  Briefcase,
  Star,
  Mail,
  Github,
  Linkedin,
  FileText,
  Heart,
  Sparkles,
  CheckCircle2
} from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
}

export const navItems: NavItem[] = [
  { id: "overview", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: LayoutGrid },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "achievements", label: "Achievements", icon: Star },
  { id: "contact", label: "Contact", icon: Mail },
];

interface SidebarProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  return (
    <aside className="w-60 shrink-0 hidden lg:flex flex-col justify-between h-screen sticky top-0 bg-white border-r border-[#E9E5FF] p-5 shadow-xs z-30">
      
      {/* Top Branding & Navigation */}
      <div className="space-y-6">
        
        {/* Brand Logo */}
        <div className="px-2 pt-1">
          <a
            href="#overview"
            onClick={() => onTabChange("overview")}
            className="group flex items-center gap-1.5"
          >
            <span className="font-heading font-extrabold text-2xl tracking-tight text-[#1E1E2E]">
              Vishakha
            </span>
            <Heart className="w-4 h-4 text-[#7C5CFC] fill-[#7C5CFC]/20 transition-transform group-hover:scale-110" />
          </a>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id || (item.id === "overview" && activeTab === "home");
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#F0ECFF] text-[#7C5CFC] shadow-2xs"
                    : "text-[#6B6B85] hover:text-[#1E1E2E] hover:bg-[#FAF9FF]"
                }`}
              >
                <IconComp className={`w-4 h-4 ${isActive ? "text-[#7C5CFC]" : "text-[#6B6B85]"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Middle Decorative Lavender Quote Card */}
      <div className="my-4 p-4 rounded-2xl bg-[#FAF9FF] border border-[#E9E5FF] relative overflow-hidden text-center space-y-2">
        <div className="flex justify-center gap-1 text-[#7C5CFC]">
          <Sparkles className="w-4 h-4" />
        </div>

        <p className="text-xs font-serif italic font-bold text-[#1E1E2E] leading-snug">
          "Better Code, Bigger Dreams" <span className="text-[#7C5CFC]">♡</span>
        </p>

        {/* Delicate lavender botanical leaf line artwork */}
        <div className="pt-1 flex justify-center opacity-60">
          <svg className="w-10 h-8 text-[#A78BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2C6.5 2 2 6.5 2 12c0 5.5 4.5 10 10 10s10-4.5 10-10C22 6.5 17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8 0-4.4 3.6-8 8-8s8 3.6 8 8c0 4.4-3.6 8-8 8z" opacity="0.2"/>
            <path d="M12 6c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm0 10c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/>
          </svg>
        </div>
      </div>

      {/* Bottom Social Icons & Personal Message */}
      <div className="space-y-3 pt-3 border-t border-[#E9E5FF]">
        <div className="flex items-center justify-around text-[#6B6B85]">
          <a
            href="https://github.com/vishakhaa05"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg hover:text-[#7C5CFC] hover:bg-[#F0ECFF] transition-colors"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://www.linkedin.com/in/vishakha-4a5a462a3"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg hover:text-[#7C5CFC] hover:bg-[#F0ECFF] transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="mailto:vishakhaagrawal0508@gmail.com"
            className="p-1.5 rounded-lg hover:text-[#7C5CFC] hover:bg-[#F0ECFF] transition-colors"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <a
            href="/resume.pdf"
            download="Vishakha_Resume.pdf"
            className="p-1.5 rounded-lg hover:text-[#7C5CFC] hover:bg-[#F0ECFF] transition-colors"
            title="Resume"
          >
            <FileText className="w-4 h-4" />
          </a>
        </div>

        <p className="text-[11px] font-mono text-center text-[#6B6B85] flex items-center justify-center gap-1">
          Thanks for visiting! <span className="text-[#7C5CFC]">♡</span>
        </p>
      </div>

    </aside>
  );
};

export default Sidebar;
