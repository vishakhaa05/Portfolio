import { Github, Linkedin, Mail, ArrowUp, Heart } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-[#E9E5FF] dark:border-border py-8 px-6 bg-[#FAF9FF] dark:bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        
        <div className="flex items-center gap-2">
          <span className="font-heading font-extrabold text-sm text-foreground">Vishakha</span>
          <span className="text-[#7C5CFC] font-bold">✓</span>
          <span className="font-mono text-[#7C5CFC]">@vishakhaa05</span>
          <span>• Frontend & MERN Developer</span>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="https://github.com/vishakhaa05" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-[#7C5CFC] transition-colors flex items-center gap-1 font-semibold"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a 
            href="https://www.linkedin.com/in/vishakha-4a5a462a3" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors flex items-center gap-1 font-semibold"
          >
            <Linkedin className="h-4 w-4 text-blue-600" />
            <span>LinkedIn</span>
          </a>

          <a 
            href="mailto:vishakhaagrawal0508@gmail.com" 
            className="hover:text-[#7C5CFC] transition-colors flex items-center gap-1 font-semibold"
          >
            <Mail className="h-4 w-4 text-[#7C5CFC]" />
            <span>Email</span>
          </a>
        </div>

        <button
          onClick={scrollToTop}
          className="px-3.5 py-1.5 rounded-xl border border-[#E9E5FF] bg-card text-foreground hover:border-[#7C5CFC]/40 transition-all flex items-center gap-1.5 font-semibold text-xs shadow-sm"
          aria-label="Back to top"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#7C5CFC]" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;