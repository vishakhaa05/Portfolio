import { motion } from "framer-motion";
import { Trophy, GraduationCap, Award } from "lucide-react";

const data = [
  {
    icon: GraduationCap,
    title: "B.Tech CSE",
    subtitle: "BSA College",
    date: "2022 - 2026",
    description:
      "Currently pursuing Computer Science Engineering with focus on development, DSA, and real-world projects.",
  },
  {
    icon: Award,
    title: "Full Stack Web Development",
    subtitle: "Udemy",
    date: "2024",
    description:
      "Completed full stack development including React, Node.js, MongoDB, and REST APIs.",
  },
  {
    icon: Award,
    title: "MongoDB Certification",
    subtitle: "GeeksforGeeks",
    date: "2024",
    description:
      "Learned database design, CRUD operations, and backend integration using MongoDB.",
  },
  {
    icon: Trophy,
    title: "500+ DSA Problems Solved",
    subtitle: "CodeChef & LeetCode",
    date: "2024",
    description:
      "Solved 500+ problems on CodeChef and 50+ on LeetCode.",
  },
];

const EducationSection = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6">

        {/* ✅ HEADING */}
        <h2 className="text-4xl font-bold text-center mb-12 
                       text-yellow-600 dark:text-yellow-400">
          Education, Achievements & Certifications
        </h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-8">

          {data.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="bg-white dark:bg-[#1a1a1a] 
                           border border-gray-300 dark:border-gray-700 
                           rounded-2xl p-6 shadow-md
                           hover:shadow-xl
                           hover:border-yellow-500
                           transition"
              >

                {/* ICON + TITLE */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-yellow-100 dark:bg-yellow-500/20 p-3 rounded-full">
                    <Icon className="text-yellow-600 dark:text-yellow-400" />
                  </div>

                  <h3 className="text-lg font-semibold 
                                 text-yellow-700 dark:text-yellow-300">
                    {item.title}
                  </h3>
                </div>

                {/* DATE */}
                <span className="inline-block text-xs 
                                 text-yellow-700 dark:text-yellow-300 
                                 border border-yellow-400 
                                 px-3 py-1 rounded-full mb-3">
                  {item.date}
                </span>

                {/* SUBTITLE */}
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  {item.subtitle}
                </p>

                {/* DESCRIPTION */}
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                  {item.description}
                </p>

                {/* BUTTON */}
                <button className="mt-5 px-5 py-2 border border-yellow-500 
                                   text-yellow-600 dark:text-yellow-400 
                                   rounded-full 
                                   hover:bg-yellow-500 hover:text-white 
                                   dark:hover:bg-yellow-400 dark:hover:text-black
                                   transition">
                  View
                </button>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default EducationSection;