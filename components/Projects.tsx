import Image from "next/image";
import { CheckCircle2, ExternalLink, Lock } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Worknest – SAE Digital Akademi",
      category: "Collaborative Project Management",
      description:
        "Sistem manajemen proyek kolaboratif berbasis web yang dikembangkan untuk SAE Digital Akademi dengan konsep yang serupa dengan platform seperti Trello. Sistem ini dirancang untuk membantu tim dalam mengelola proyek, membagi tugas, menentukan prioritas pekerjaan, serta memantau progres tugas secara terstruktur dalam satu platform.",
      highlights: [
        "Board Kanban & Pembagian Tugas Tim",
        "Sistem Penentuan Prioritas Pekerjaan",
        "Monitoring Progres & Produktivitas Real-Time",
        "Koordinasi & Kolaborasi Multi-Tim"
      ],
      tags: ["Web App", "Project Management", "Kanban System", "Collaborative Work"],
      link: "https://worknest-indonesia.com/",
      image: "/worknest.png",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200"
    },
    {
      title: "LMS Sekolah – SMKN 8 Medan",
      category: "Learning Management System",
      description:
        "Sistem informasi berbasis web yang dikembangkan untuk mendukung proses pembelajaran digital di lingkungan sekolah. Mengintegrasikan berbagai aktivitas pembelajaran seperti pengelolaan materi, pemberian dan pengumpulan tugas, serta pengelolaan aktivitas guru dan siswa ke dalam satu platform yang terstruktur dan efisien.",
      highlights: [
        "Pengelolaan & Akses Modul Materi Digital",
        "Pengumpulan & Penilaian Tugas Terintegrasi",
        "Pengelolaan Aktivitas Guru & Siswa",
        "Mendukung Transformasi Digital Sekolah"
      ],
      tags: ["LMS", "Education Tech", "School Portal", "Digital Assignment"],
      link: "https://loginlms.smkn8medan.sch.id/",
      image: "/lms.png",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200"
    }
  ];

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-slate-100">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 uppercase tracking-tight">
          PROJECTS
        </h2>
        <p className="text-slate-600 mt-3 text-base md:text-lg font-medium">
          Proyek Aplikasi Web Berbasis Produksi & Kolaborasi
        </p>
      </div>

      <div className="space-y-20">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`grid lg:grid-cols-12 gap-8 lg:gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}>
            {/* Image Card Container (Exact 1920 x 2400 Aspect Ratio Frame) */}
            <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
              <div className="relative w-full max-w-md lg:max-w-full mx-auto aspect-[1920/2400] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group bg-slate-900 flex flex-col">
                {/* Browser Header Bar */}
                <div className="bg-slate-800/90 px-4 py-2.5 flex items-center justify-between border-b border-slate-700/50 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                  </div>
                  <div className="bg-slate-950/60 px-4 py-0.5 rounded-md text-[11px] text-slate-400 font-mono flex items-center gap-2 max-w-xs truncate">
                    <Lock className="w-3 h-3 text-emerald-400" />
                    <span>{project.link.replace("https://", "")}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span className="text-[10px] uppercase font-semibold text-slate-300">Live</span>
                  </div>
                </div>

                {/* Preview Image Frame (Fits 1920 x 2400 px Image 100% Perfectly) */}
                <div className="relative w-full flex-1 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 800px) 100vw, 700px"
                    className="object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Details */}
            <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
              <span
                className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border mb-3 ${project.badgeColor}`}>
                {project.category}
              </span>
              <h4 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-4">
                {project.title}
              </h4>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base mb-6">
                {project.description}
              </p>

              {/* Highlights List */}
              <div className="mb-6">
                <h5 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-3">
                  Fitur & Keunggulan Utama:
                </h5>
                <ul className="space-y-2">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <div className="flex items-center gap-4">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-all shadow-md shadow-amber-100 hover:shadow-amber-200">
                  <span>Kunjungi Website Live</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
