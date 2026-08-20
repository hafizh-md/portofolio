import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="py-16 md:py-24 border-b border-slate-100 overflow-hidden">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Introduction Text */}
        <div className="lg:col-span-7 pr-0 lg:pr-12">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight uppercase leading-none mb-6">
            INTRODUCTION
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal max-w-xl">
            Halo, saya <strong className="text-slate-900 font-bold">Muhammad Hafizh</strong>! Saya seorang <strong className="text-slate-900 font-bold">Web Developer</strong> lulusan <strong className="text-slate-900 font-bold">Politeknik Negeri Medan</strong>. Berpengalaman dalam merancang dan membangun aplikasi web interaktif, sistem manajemen proyek kolaboratif, serta platform Learning Management System (LMS). Berdedikasi untuk menciptakan solusi digital yang efisien, terstruktur, dan mudah digunakan.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <Link
              href="#projects"
              className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-md transition-all">
              Lihat Proyek Utama
            </Link>
            <Link
              href="#experience"
              className="px-6 py-3 rounded-full border border-slate-300 text-slate-700 font-semibold text-sm hover:border-slate-900 transition-all">
              Pengalaman
            </Link>
          </div>
        </div>

        {/* Right Column: Circular Profile Image Frame with Generous Spacing */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end pl-0 lg:pl-10">
          <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-2.5 bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-400 shadow-2xl shrink-0">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-white bg-slate-100 relative">
              <Image
                src="/hafizh.png"
                alt="Muhammad Hafizh Profile"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 320px"
                className="object-cover object-center rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
