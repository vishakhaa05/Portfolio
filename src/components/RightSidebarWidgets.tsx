import {
  GraduationCap,
  Briefcase,
  MapPin,
  Heart,
  ExternalLink,
  Laptop,
  Send,
  UserCheck,
  Cpu
} from "lucide-react";

interface RightSidebarWidgetsProps {
  onTabChange: (tabId: string) => void;
}

const RightSidebarWidgets = ({ onTabChange }: RightSidebarWidgetsProps) => {
  return (
    <aside className="w-full space-y-6">
      
      {/* 1. Quick Info Card */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-[#E9E5FF]">
          <UserCheck className="w-4 h-4 text-[#7C5CFC]" />
          <h3 className="font-heading font-extrabold text-sm text-[#1E1E2E]">
            Quick Info
          </h3>
        </div>

        <div className="space-y-3.5 text-xs">
          {/* Education */}
          <div className="flex items-start gap-3">
            <GraduationCap className="w-4 h-4 text-[#7C5CFC] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-[#1E1E2E] block">Education</span>
              <p className="text-[#6B6B85] leading-relaxed">
                B.Tech CSE (First Division with Honors)<br />
                <span className="font-medium text-[#1E1E2E]">B.S.A. College of Engineering & Technology</span>
              </p>
            </div>
          </div>

          {/* Internship */}
          <div className="flex items-start gap-3">
            <Briefcase className="w-4 h-4 text-[#7C5CFC] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-[#1E1E2E] block">Internship</span>
              <p className="text-[#6B6B85] leading-relaxed">
                Software Developer Intern @ Equipped AI<br />
                <span className="font-medium text-[#7C5CFC]">Noida, UP (2024 – Present)</span>
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#7C5CFC] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-[#1E1E2E] block">Location</span>
              <p className="text-[#6B6B85]">Mathura / Noida, Uttar Pradesh</p>
            </div>
          </div>

          {/* Interests */}
          <div className="flex items-start gap-3">
            <Heart className="w-4 h-4 text-[#7C5CFC] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-[#1E1E2E] block">Interests</span>
              <p className="text-[#6B6B85]">Web Development, UI/UX, Tech Content, Problem Solving</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Skills Widget */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E9E5FF]">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#7C5CFC]" />
            <h3 className="font-heading font-extrabold text-sm text-[#1E1E2E]">
              Skills
            </h3>
          </div>
          <button
            onClick={() => onTabChange("skills")}
            className="text-[11px] font-semibold text-[#7C5CFC] hover:underline"
          >
            View all →
          </button>
        </div>

        <div className="space-y-3 text-xs">
          {/* Frontend */}
          <div>
            <span className="text-[11px] font-bold text-[#1E1E2E] block mb-1.5">• Frontend</span>
            <div className="flex flex-wrap gap-1.5">
              {["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Redux"].map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-xl text-[11px] font-mono bg-[#F0ECFF] text-[#7C5CFC] font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div>
            <span className="text-[11px] font-bold text-[#1E1E2E] block mb-1.5">• Backend</span>
            <div className="flex flex-wrap gap-1.5">
              {["Node.js", "Express.js", "REST APIs"].map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-xl text-[11px] font-mono bg-[#F0ECFF] text-[#7C5CFC] font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Database */}
          <div>
            <span className="text-[11px] font-bold text-[#1E1E2E] block mb-1.5">• Database</span>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-xl text-[11px] font-mono bg-[#F0ECFF] text-[#7C5CFC] font-medium">
                MongoDB
              </span>
            </div>
          </div>

          {/* Tools */}
          <div>
            <span className="text-[11px] font-bold text-[#1E1E2E] block mb-1.5">• Tools</span>
            <div className="flex flex-wrap gap-1.5">
              {["Git", "GitHub", "Postman", "Vercel", "Render"].map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-xl text-[11px] font-mono bg-[#F0ECFF] text-[#7C5CFC] font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Current Focus Card */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-[#E9E5FF]">
          <Laptop className="w-4 h-4 text-[#7C5CFC]" />
          <h3 className="font-heading font-extrabold text-sm text-[#1E1E2E]">
            Current Focus
          </h3>
        </div>

        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF9FF] border border-[#E9E5FF]">
          <div className="p-2.5 rounded-xl bg-[#F0ECFF] text-[#7C5CFC] shrink-0">
            <Laptop className="w-4 h-4" />
          </div>
          <p className="text-xs text-[#6B6B85] leading-relaxed font-normal">
            Building more projects, strengthening DSA and preparing for better opportunities in the tech industry. <span className="text-[#7C5CFC]">♡</span>
          </p>
        </div>
      </div>

      {/* 4. Let's Connect Card */}
      <div className="rounded-3xl bg-white border border-[#E9E5FF] p-5 shadow-xs space-y-3 relative overflow-hidden">
        <div className="flex items-center gap-2 pb-2 border-b border-[#E9E5FF]">
          <Send className="w-4 h-4 text-[#7C5CFC]" />
          <h3 className="font-heading font-extrabold text-sm text-[#1E1E2E]">
            Let's Connect
          </h3>
        </div>

        <p className="text-xs text-[#6B6B85] leading-relaxed">
          Interested in working together or discussing an opportunity? Feel free to reach out!
        </p>

        <a
          href="#contact"
          onClick={() => onTabChange("contact")}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#7C5CFC] text-white font-semibold text-xs hover:bg-[#6b4ae0] transition-all shadow-xs"
        >
          <span>Send Message →</span>
        </a>

        {/* Decorative Delicate Heart Artwork */}
        <div className="pt-2 flex justify-end opacity-40">
          <svg className="w-16 h-8 text-[#A78BFA]" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10,20 C20,5 35,5 45,20 C55,35 70,35 80,20 C90,5 95,25 90,35" />
          </svg>
        </div>
      </div>

    </aside>
  );
};

export default RightSidebarWidgets;
