"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { languages, Language } from "@/lib/translations";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t, currentLangConfig } = useLanguage();
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const menuitems = [
    { title: t.nav.home, path: "/" },
    { title: t.nav.skills, path: "#skills" },
    { title: t.nav.experience, path: "#experience" },
    { title: t.nav.projects, path: "#projects" },
    { title: t.nav.contact, path: "#contact" },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-tight text-slate-900">
          {t.nav.brand}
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

          {/* Language Selector Dropdown */}
          <div className="relative" ref={langDropdownRef}>
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-all">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>{currentLangConfig.flag} {currentLangConfig.name}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-white border border-slate-200 shadow-xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setIsLangOpen(false);
                    }}
                    className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                      language === l.code
                        ? "bg-orange-50 text-orange-600 font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}>
                    <span className="flex items-center gap-2">
                      <span>{l.flag}</span>
                      <span>{l.nativeName}</span>
                    </span>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold">{l.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            href="#contact"
            className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm transition-all">
            {t.nav.contactMe}
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          {/* Mobile Language Switcher Quick Pill */}
          <div className="relative" ref={langDropdownRef}>
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
              <span>{currentLangConfig.flag}</span>
              <span className="uppercase text-[11px] font-bold">{currentLangConfig.code}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-white border border-slate-200 shadow-xl p-1.5 z-50">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setIsLangOpen(false);
                    }}
                    className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                      language === l.code
                        ? "bg-orange-50 text-orange-600 font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}>
                    <span className="flex items-center gap-2">
                      <span>{l.flag}</span>
                      <span>{l.nativeName}</span>
                    </span>
                    <span className="text-[10px] uppercase text-slate-400">{l.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 text-slate-700 focus:outline-none"
            aria-label="Toggle Navigation">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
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
            {t.nav.contactMe}
          </Link>
        </div>
      )}
    </header>
  );
}
