import { useState, useEffect } from "react";
import { Menu, X, Code2, Download, CheckCircle2 } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const Navbar = ({ activeTab, onTabChange }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { id: "overview", label: "Overview" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E9E5FF] dark:border-border bg-[#FAF9FF]/90 dark:bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3">
        
        {/* Social Brand Logo with Verified Badge */}
        <a
          href="#hero"
          onClick={() => onTabChange && onTabChange("overview")}
          className="group inline-flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-xl bg-[#7C5CFC] text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-[#7C5CFC]/30">
            V
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-base tracking-tight text-foreground flex items-center gap-1">
              Vishakha
              <span className="text-[#7C5CFC] text-xs">✓</span>
            </span>
            <span className="text-[10px] font-mono text-[#7C5CFC] -mt-1 font-semibold">
              @vishakhaa05
            </span>
          </div>
        </a>

        {/* Desktop Quick Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="/resume.pdf"
            download="Vishakha_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C5CFC] px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-[#7C5CFC]/20 hover:bg-[#6b4ae0] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          <div className="h-4 w-[1px] bg-[#E9E5FF] dark:bg-border" />

          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-xl text-foreground hover:bg-[#FAF9FF] border border-[#E9E5FF] dark:border-border"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-[#E9E5FF] dark:border-border bg-card md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setOpen(false);
                    onTabChange && onTabChange(item.id);
                  }}
                  className={`text-left text-sm font-semibold py-1.5 px-3 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? "bg-[#7C5CFC] text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-[#FAF9FF]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-[#E9E5FF] dark:border-border">
                <a
                  href="/resume.pdf"
                  download="Vishakha_Resume.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C5CFC] py-2 text-xs font-semibold text-white"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
