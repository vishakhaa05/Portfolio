import { Github, Linkedin, Mail, ArrowUp, Sparkles, Heart } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/60 py-10 px-4 sm:px-6 bg-card/40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-muted-foreground">
        
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2 font-heading font-extrabold text-foreground text-sm">
            <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-primary to-purple-400 text-white flex items-center justify-center text-xs font-bold font-mono shadow-xs">
              V
            </span>
            <span>Vishakha</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-0.5" />
          </div>
          <span className="hidden sm:inline text-border">•</span>
          <p>
            Designed & Developed by <strong className="text-foreground">Vishakha</strong> © {new Date().getFullYear()}
          </p>
        </div>

        {/* Social Links & Back to Top */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/vishakhaa05"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title="GitHub"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://www.linkedin.com/in/vishakha-4a5a462a3"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-muted-foreground hover:text-blue-500 hover:bg-muted transition-colors"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="mailto:vishakhaagrawal0508@gmail.com"
            className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
            title="Email"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <div className="h-4 w-px bg-border" />

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-card/80 hover:bg-muted text-foreground transition-all shadow-xs font-semibold text-xs"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-primary" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
