"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuitems = [
    { title: "Beranda", path: "/" },
    { title: "Pendidikan & Software", path: "#skills" },
    { title: "Pengalaman", path: "#experience" },
    { title: "Proyek Utama", path: "#projects" },
    { title: "Kontak", path: "#contact" },
  ];

  return (
    <header className="w-full border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-tight text-slate-900">
          Portofolio
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {menuitems.map((item, index) => (
            <Link
              key={index}
              href={item.path}
              className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">
              {item.title}
            </Link>
          ))}
          <Link
            href="#contact"
            className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm transition-all">
            Hubungi Saya
          </Link>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-700 focus:outline-none"
          aria-label="Toggle Navigation">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-5 py-4 space-y-3">
          {menuitems.map((item, index) => (
            <Link
              key={index}
              href={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-sm font-medium text-slate-700 hover:text-orange-500">
              {item.title}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center py-2.5 rounded-full bg-slate-900 text-white font-semibold text-xs">
            Hubungi Saya
          </Link>
        </div>
      )}
    </header>
  );
}
