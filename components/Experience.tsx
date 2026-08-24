import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      company: "SAE Digital Akademi",
      role: "Web Developer (Internship / Magang)",
      period: "Februari 2026 – April 2026",
      logo: "/sae-logo.png",
      description:
        "Bertanggung jawab mengembangkan sistem manajemen proyek kolaboratif berbasis web 'Worknest' yang dirancang khusus untuk mempermudah alokasi pekerjaan, penentuan prioritas tugas, dan pemantauan progres tim secara terstruktur di SAE Digital Akademi.",
      achievements: [
        "Mengembangkan platform Worknest (Trello-like board sistem)",
        "Merancang sistem penentuan prioritas & delegasi tugas tim",
        "Mengoptimalkan koordinasi kolaboratif antar-anggota tim SAE Akademi"
      ]
    }
  ];

  return (
    <section id="experience" className="py-16 md:py-24 border-b border-slate-100">
      <div className="text-center mb-16">
        <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-amber-600 uppercase tracking-tight">
          EXPERIENCES
        </h2>
        <p className="text-slate-500 mt-2 text-base md:text-lg font-medium">
          Pengalaman & Magang Industri
        </p>
      </div>

      <div className="max-w-3xl mx-auto relative">
        {/* Vertical Line */}
        <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 border-r-2 border-dashed border-amber-300"></div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative flex flex-col sm:flex-row items-center">
              {/* Dot Indicator */}
              <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-amber-500 border-4 border-white shadow-md z-10"></div>

              {/* Timeline Content Box - Period & Role */}
              <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:pr-10 sm:text-right flex flex-col items-start sm:items-end">
                <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-2">
                  {exp.period}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">{exp.company}</h3>
                <p className="text-sm font-semibold text-amber-600">{exp.role}</p>
              </div>

              {/* Timeline Detail Card (Logo on Left side with Circular Rounded Border) */}
              <div className="w-full sm:w-1/2 pl-12 sm:pl-10 mt-3 sm:mt-0">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm hover:shadow-md transition-all">
                  {/* Logo + Company Header Row inside Card */}
                  <div className="flex items-center gap-3.5 mb-4 pb-4 border-b border-slate-200/80">
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-white p-1 border-2 border-amber-400 shadow-md shrink-0 group hover:scale-105 transition-transform">
                      <Image
                        src={exp.logo}
                        alt={`${exp.company} Logo`}
                        fill
                        className="object-contain rounded-full p-0.5"
                      />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-base sm:text-lg leading-tight">
                        {exp.company}
                      </h4>
                      <span className="inline-block text-xs font-medium text-slate-500">
                        {exp.role}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <ul className="space-y-2">
                    {exp.achievements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
