import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import HeroSection from "@/components/HeroSection";
import ProfileTabs from "@/components/ProfileTabs";
import OverviewSection from "@/components/OverviewSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import Skill from "@/components/Skill";
import ExperienceSection from "@/components/ExperienceSection";
import Education from "@/components/Education";
import ContactSection from "@/components/ContactSection";
import RightSidebarWidgets from "@/components/RightSidebarWidgets";
import Footer from "@/components/Footer";
import { Menu, X, Heart } from "lucide-react";
import { navItems } from "@/components/Sidebar";

const Index = () => {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Default to light lavender & white theme
    const stored = localStorage.getItem("theme");
    if (!stored) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else if (stored === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);

    const element = document.getElementById(tabId);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FAF9FF] text-[#1E1E2E] font-sans antialiased selection:bg-[#F0ECFF] selection:text-[#7C5CFC]">
      
      {/* 1. Fixed Left Sidebar on Desktop */}
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* 2. Main Dashboard Area */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        
        {/* Mobile Top Navbar (shown on small screens < 1024px) */}
        <header className="lg:hidden sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E9E5FF] px-4 py-3 flex items-center justify-between">
          <a href="#overview" onClick={() => handleTabChange("overview")} className="flex items-center gap-1 font-heading font-extrabold text-lg text-[#1E1E2E]">
            <span>Vishakha</span>
            <Heart className="w-4 h-4 text-[#7C5CFC] fill-[#7C5CFC]/20" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl border border-[#E9E5FF] bg-white text-[#1E1E2E]"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-white p-6 space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E9E5FF] pb-4">
              <span className="font-heading font-extrabold text-xl">Vishakha ♡</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-[#1E1E2E]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="space-y-2 pt-2">
              {navItems.map((item) => {
                const IconComp = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold ${
                      isActive ? "bg-[#F0ECFF] text-[#7C5CFC]" : "text-[#6B6B85]"
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Dashboard Main Scrollable Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          
          {/* Profile Cover Banner & Header Card */}
          <HeroSection onTabChange={handleTabChange} activeTab={activeTab} />

          {/* Profile Navigation Tabs Bar */}
          <ProfileTabs activeTab={activeTab} onTabChange={handleTabChange} />

          {/* 2-Column Dashboard Layout (Left Content + Right Widgets) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT MAIN CONTENT COLUMN (8 cols) */}
            <div className="lg:col-span-8 space-y-8">
              <OverviewSection onSelectTab={handleTabChange} />
              <AboutSection />
              <ProjectsSection />
              <Skill />
              <ExperienceSection />
              <Education />
              <ContactSection />
            </div>

            {/* RIGHT SIDEBAR WIDGETS COLUMN (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <RightSidebarWidgets onTabChange={handleTabChange} />
            </div>

          </div>

        </main>

        <Footer />
      </div>

    </div>
  );
};

export default Index;
