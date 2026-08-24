import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      company: "SAE Digital Akademi",
      role: "Web Developer (Internship / Magang)",
      period: "Februari 2026 – April 2026",
      logo: "/sae-logo.jpg",
      description:
        "Bertanggung jawab mengembangkan sistem manajemen proyek kolaboratif berbasis web 'WorkNest' yang dirancang khusus untuk mempermudah alokasi pekerjaan, penentuan prioritas tugas, dan pemantauan progres tim secara terstruktur di SAE Digital Akademi.",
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

              {/* Timeline Content Box */}
              <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:pr-10 sm:text-right flex flex-col items-start sm:items-end">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-3">
                  {exp.period}
                </span>

                {/* Company Logo & Name Header */}
                <div className="flex items-center gap-3 mb-2 flex-row-reverse sm:flex-row">
                  <div className="text-left sm:text-right">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">{exp.company}</h3>
                    <p className="text-sm font-semibold text-amber-600">{exp.role}</p>
                  </div>
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-white p-1 border border-slate-200 shadow-md shrink-0 group hover:scale-105 transition-transform">
                    <Image
                      src={exp.logo}
                      alt={`${exp.company} Logo`}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full sm:w-1/2 pl-12 sm:pl-10 mt-2 sm:mt-0">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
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
