"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, translations, languages, LanguageOption } from "@/lib/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.id;
  currentLangConfig: LanguageOption;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("id");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("user_lang") as Language;
    if (saved && ["id", "en", "ar", "es", "zh"].includes(saved)) {
      setLanguageState(saved);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const currentConfig = languages.find((l) => l.code === language) || languages[0];
    document.documentElement.lang = language;
    document.documentElement.dir = currentConfig.dir;
    localStorage.setItem("user_lang", language);
  }, [language, mounted]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = translations[language] || translations.id;
  const currentLangConfig = languages.find((l) => l.code === language) || languages[0];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currentLangConfig }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
