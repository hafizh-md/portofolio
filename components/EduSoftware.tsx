"use client";

import { useState } from "react";
import {
  SiFigma,
  SiXampp,
  SiLaravel,
  SiPhp,
  SiJavascript,
  SiMysql,
  SiTailwindcss,
  SiGit
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { GraduationCap, Award, Wrench } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function EduSoftware() {
  const [activeTab, setActiveTab] = useState("All");
  const { t } = useLanguage();

  const categories = [
    { key: "All", label: t.eduSoftware.categories.all },
    { key: "Languages", label: t.eduSoftware.categories.languages },
    { key: "Frameworks", label: t.eduSoftware.categories.frameworks },
    { key: "Tools", label: t.eduSoftware.categories.tools },
  ];

  const softwareList = [
    {
      name: "VS Code",
      category: "IDE & Editor",
      type: "Tools",
      icon: VscVscode,
      brandColor: "#007ACC",
      bgGradient: "from-sky-500/10 to-blue-500/5",
      borderColor: "hover:border-[#007ACC]",
      glowColor: "hover:shadow-[#007ACC]/25"
    },
    {
      name: "Figma",
      category: "UI/UX Design",
      type: "Tools",
      icon: SiFigma,
      brandColor: "#F24E1E",
      bgGradient: "from-orange-500/10 to-rose-500/5",
      borderColor: "hover:border-[#F24E1E]",
      glowColor: "hover:shadow-[#F24E1E]/25"
    },
    {
      name: "Laravel",
      category: "PHP Framework",
      type: "Frameworks",
      icon: SiLaravel,
      brandColor: "#FF2D20",
      bgGradient: "from-red-500/10 to-rose-500/5",
      borderColor: "hover:border-[#FF2D20]",
      glowColor: "hover:shadow-[#FF2D20]/25"
    },
    {
      name: "PHP",
      category: "Backend Language",
      type: "Languages",
      icon: SiPhp,
      brandColor: "#777BB4",
      bgGradient: "from-indigo-500/10 to-purple-500/5",
      borderColor: "hover:border-[#777BB4]",
      glowColor: "hover:shadow-[#777BB4]/25"
    },
    {
      name: "JavaScript",
      category: "Programming Language",
      type: "Languages",
      icon: SiJavascript,
      brandColor: "#F7DF1E",
      bgGradient: "from-yellow-500/10 to-amber-500/5",
      iconColor: "#D6BA00",
      borderColor: "hover:border-[#F7DF1E]",
      glowColor: "hover:shadow-[#F7DF1E]/25"
    },
    {
      name: "XAMPP",
      category: "Local Web Server",
      type: "Tools",
      icon: SiXampp,
      brandColor: "#FB7A24",
      bgGradient: "from-amber-500/10 to-orange-500/5",
      borderColor: "hover:border-[#FB7A24]",
      glowColor: "hover:shadow-[#FB7A24]/25"
    },
    {
      name: "MySQL",
      category: "Database System",
      type: "Tools",
      icon: SiMysql,
      brandColor: "#4479A1",
      bgGradient: "from-cyan-500/10 to-blue-500/5",
      borderColor: "hover:border-[#4479A1]",
      glowColor: "hover:shadow-[#4479A1]/25"
    },
    {
      name: "Tailwind CSS",
      category: "Styling Framework",
      type: "Frameworks",
      icon: SiTailwindcss,
      brandColor: "#06B6D4",
      bgGradient: "from-teal-500/10 to-cyan-500/5",
      borderColor: "hover:border-[#06B6D4]",
      glowColor: "hover:shadow-[#06B6D4]/25"
    },
    {
      name: "Git",
      category: "Version Control",
      type: "Tools",
      icon: SiGit,
      brandColor: "#F05032",
      bgGradient: "from-orange-500/10 to-red-500/5",
      borderColor: "hover:border-[#F05032]",
      glowColor: "hover:shadow-[#F05032]/25"
    }
  ];

  const filteredSoftware = activeTab === "All"
    ? softwareList
    : softwareList.filter((item) => item.type === activeTab);

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-slate-200/80">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* EDUCATION SECTION */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-6 h-6 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                {t.eduSoftware.eduBadge}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">
              {t.eduSoftware.eduTitle}
            </h2>
          </div>

          <div className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl overflow-hidden group border border-slate-700">
            {/* Background Decorative Element */}
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all duration-500" />

            <div className="flex items-start gap-4 relative z-10">
              <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 shrink-0">
                <Award className="w-7 h-7" />
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
                  {t.eduSoftware.campusType}
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
                  {t.eduSoftware.campusName}
                </h3>
                <p className="text-amber-200 font-medium text-base">
                  {t.eduSoftware.major}
                </p>
                <p className="text-slate-400 text-xs leading-relaxed pt-2 border-t border-slate-700/80">
                  {t.eduSoftware.eduDesc}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SOFTWARE & TOOLS SECTION */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Wrench className="w-6 h-6 text-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                  {t.eduSoftware.skillsBadge}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">
                {t.eduSoftware.skillsTitle}
              </h2>
            </div>

            {/* Filter Buttons */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/80">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveTab(cat.key)}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all duration-200 ${
                    activeTab === cat.key
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
                  }`}>
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Software Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {filteredSoftware.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.name}
                  className={`group relative p-4 rounded-xl border border-slate-200/90 bg-white hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${item.borderColor} ${item.glowColor} animate-in fade-in zoom-in-95 duration-200`}>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center bg-gradient-to-br ${item.bgGradient} transition-transform group-hover:scale-110 shrink-0`}>
                      <IconComponent
                        className="w-6 h-6"
                        style={{ color: item.iconColor || item.brandColor }}
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-800 text-sm tracking-tight truncate group-hover:text-slate-900">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 font-medium truncate">
                        {item.category}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
