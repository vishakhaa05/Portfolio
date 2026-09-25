import { motion } from "framer-motion";

export interface TabItem {
  id: string;
  label: string;
}

export const profileTabs: TabItem[] = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

interface ProfileTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const ProfileTabs = ({ activeTab, onTabChange }: ProfileTabsProps) => {
  return (
    <div className="w-full border-b border-[#E9E5FF] px-3 sm:px-6 my-4 bg-transparent">
      <div className="flex items-center justify-start overflow-x-auto hide-scrollbar gap-6">
        {profileTabs.map((tab) => {
          const isActive = activeTab === tab.id || (tab.id === "overview" && activeTab === "home");
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`pb-3 text-xs sm:text-sm font-semibold transition-all relative whitespace-nowrap ${
                isActive ? "text-[#7C5CFC]" : "text-[#6B6B85] hover:text-[#1E1E2E]"
              }`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7C5CFC] rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProfileTabs;
