"use client";

import { Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="my-16 md:py-24">
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 p-8 md:p-14 rounded-3xl text-center shadow-xl text-white relative overflow-hidden">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
          {t.contact.title}
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
          {/* Email Contact */}
          <a
            href="mailto:hafizhm950@gmail.com"
            className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 transition-transform hover:scale-105">
            <div className="w-8 h-8 rounded-lg bg-white text-red-500 flex items-center justify-center shrink-0 shadow-sm">
              <Mail className="w-5 h-5" />
            </div>
            <span className="text-sm md:text-base font-semibold text-white tracking-wide">
              hafizhm950@gmail.com
            </span>
          </a>

          {/* WhatsApp Contact */}
          <a
            href="https://wa.me/6282276761494"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 transition-transform hover:scale-105">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <MessageCircle className="w-5 h-5" />
            </div>
            <span className="text-sm md:text-base font-semibold text-white tracking-wide">
              0822-7676-1494
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
