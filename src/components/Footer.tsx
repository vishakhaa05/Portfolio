import { Github, Linkedin, Twitter, ArrowUp, Mail } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Vishakha. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          
          {/* GitHub */}
          <a 
            href="https://github.com/vishakhaa05" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-5 w-5" />
          </a>

          {/* LinkedIn */}
          <a 
            href="https://www.linkedin.com/in/vishakha-4a5a462a3" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-5 w-5" />
          </a>

           <a 
            href="mailto:vishakhaagrawal0508@gmail.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="h-5 w-5" />
          </a>

        </div>

        <button
          onClick={scrollToTop}
          className="p-2 rounded-full glass text-muted-foreground hover:text-primary hover:border-primary transition-all"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;