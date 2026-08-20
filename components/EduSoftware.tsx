"use client";

import Image from "next/image";

export default function EduSoftware() {
  const softwareList = [
    { name: "Figma", slug: "figma", color: "bg-[#F24E1E] text-white" },
    { name: "VS Code", slug: "visualstudiocode", color: "bg-[#007ACC] text-white" },
    { name: "XAMPP", slug: "xampp", color: "bg-[#FB7A24] text-white" },
    { name: "Laravel", slug: "laravel", color: "bg-[#FF2D20] text-white" },
    { name: "PHP", slug: "php", color: "bg-[#777BB4] text-white" },
    { name: "JavaScript", slug: "javascript", color: "bg-[#F7DF1E] text-slate-900" },
  ];

  return (
    <section id="skills" className="py-12 md:py-16 border-b border-slate-200/80">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* EDUCATION SECTION */}
        <div className="lg:col-span-6 space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight uppercase">
            EDUCATION
          </h2>
          <div className="pt-1">
            <h3 className="text-lg md:text-xl font-bold text-slate-900 uppercase">
              POLITEKNIK NEGERI MEDAN
            </h3>
            <p className="text-slate-600 font-medium text-sm md:text-base">
              D3 Manajemen Informatika
            </p>
          </div>
        </div>

        {/* SOFTWARE SECTION */}
        <div className="lg:col-span-6 space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight uppercase">
            SOFTWARE
          </h2>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {softwareList.map((item, index) => (
              <div
                key={index}
                title={item.name}
                className={`w-11 h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center shadow-sm hover:scale-110 transition-transform ${item.color}`}>
                <img
                  src={`https://cdn.simpleicons.org/${item.slug}/ffffff`}
                  alt={item.name}
                  className="w-6 h-6 object-contain"
                  onError={(e) => {
                    // Fallback to text if icon CDN fails
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
