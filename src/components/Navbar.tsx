import { useState, useEffect } from "react";
import { Menu, X, Download, Copy, Check, Sparkles, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface NavbarProps {
  activeSection?: string;
}

const Navbar = ({ activeSection }: NavbarProps) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("vishakhaagrawal0508@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard!", {
      description: "vishakhaagrawal0508@gmail.com",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Stack" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 pt-4 pb-2">
      <div
        className={`max-w-5xl mx-auto rounded-full transition-all duration-300 px-4 sm:px-6 py-2.5 flex items-center justify-between border ${
          scrolled
            ? "bg-background/80 dark:bg-background/80 backdrop-blur-xl border-border/80 shadow-lg shadow-primary/5"
            : "bg-background/50 dark:bg-card/40 backdrop-blur-md border-border/50 shadow-xs"
        }`}
      >
        {/* Brand Logo with Pulsing Live Status */}
        <a
          href="#"
          className="flex items-center gap-2.5 group"
          aria-label="Vishakha - Home"
        >
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-400 p-[1.5px] shadow-sm group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-background dark:bg-card flex items-center justify-center font-bold text-xs font-mono text-primary">
              V
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-background animate-pulse" />
          </div>

          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-sm tracking-tight text-foreground flex items-center gap-1">
              Vishakha
            </span>
            <span className="text-[10px] font-mono text-muted-foreground -mt-0.5 hidden sm:inline">
              Software Dev
            </span>
          </div>
        </a>

        {/* Desktop Nav Links (Pill Style) */}
        <nav className="hidden md:flex items-center gap-1 px-2 py-1 rounded-full bg-muted/40 border border-border/40">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "text-primary dark:text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 rounded-full bg-primary/15 dark:bg-primary/25 border border-primary/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Right Actions (Copy Email, ThemeToggle, Resume) */}
        <div className="hidden sm:flex items-center gap-2">
          {/* Quick Copy Email Pill */}
          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/50 transition-colors"
            title="Click to copy email address"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-500 font-semibold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <ThemeToggle />

          <a
            href="/resume.pdf"
            download="Vishakha_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 shadow-xs hover:shadow-primary/20 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 sm:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-full text-foreground bg-muted/60 border border-border hover:bg-muted transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="sm:hidden mt-2 max-w-5xl mx-auto rounded-3xl border border-border bg-background/95 dark:bg-card/95 backdrop-blur-2xl p-4 shadow-xl space-y-3"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-2.5 rounded-2xl text-sm font-semibold text-foreground hover:bg-muted transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-border flex items-center gap-2">
              <button
                onClick={handleCopyEmail}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl text-xs font-semibold bg-muted text-foreground border border-border"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Copied!" : "Copy Email"}</span>
              </button>

              <a
                href="/resume.pdf"
                download="Vishakha_Resume.pdf"
                onClick={() => setOpen(false)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
