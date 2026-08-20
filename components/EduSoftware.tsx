"use client";

export default function EduSoftware() {
  const softwareList = [
    {
      name: "Figma",
      color: "bg-[#F24E1E] text-white",
      svg: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4zm0-20C5.792 4 4 5.792 4 8s1.792 4 4 4h4V4H8zM16 4c-2.208 0-4 1.792-4 4v4h4c2.208 0 4-1.792 4-4s-1.792-4-4-4zm-4 8c0 2.208 1.792 4 4 4s4-1.792 4-4-1.792-4-4-4h-4v4z" />
        </svg>
      )
    },
    {
      name: "VS Code",
      color: "bg-[#007ACC] text-white",
      svg: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.12a.999.999 0 0 0-1.276.084L.277 7.42a1.002 1.002 0 0 0 .041 1.472l4.17 3.65-4.17 3.65a1.002 1.002 0 0 0-.041 1.472l1.372 1.326a.999.999 0 0 0 1.276.084l4.12-3.12 9.46 8.63a1.49 1.49 0 0 0 1.705.29l4.94-2.377A1.5 1.5 0 0 0 24 21.26V2.74a1.5 1.5 0 0 0-.85-1.353zm-6.65 15.545l-7.39-5.632 7.39-5.632v11.264z" />
        </svg>
      )
    },
    {
      name: "XAMPP",
      color: "bg-[#FB7A24] text-white",
      svg: (
        <span className="font-extrabold text-xs tracking-tighter uppercase font-mono">
          XAMPP
        </span>
      )
    },
    {
      name: "Laravel",
      color: "bg-[#FF2D20] text-white",
      svg: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M.647 3.513L11.353 9.69v11.96L.647 15.474V3.513zm22.706 0L12.647 9.69v11.96l10.706-6.177V3.513zm-11.353.475l9.53-5.5L12 3.988l-9.53-5.5 9.53 5.5z" />
        </svg>
      )
    },
    {
      name: "PHP",
      color: "bg-[#777BB4] text-white",
      svg: (
        <span className="font-black text-xs tracking-tighter uppercase font-sans">
          PHP
        </span>
      )
    },
    {
      name: "JavaScript",
      color: "bg-[#F7DF1E] text-slate-900",
      svg: (
        <span className="font-black text-sm tracking-tighter uppercase font-mono">
          JS
        </span>
      )
    }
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
                {item.svg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
