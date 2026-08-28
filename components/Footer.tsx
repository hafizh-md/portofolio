"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="my-12 border-t border-slate-100 pt-8 text-center">
      <p className="text-sm text-slate-500 font-medium">
        {t.footer.copyright} {new Date().getFullYear()} {t.footer.allRights}
      </p>
      <p className="text-xs text-slate-400 mt-2">
        {t.footer.builtWith}
      </p>
    </footer>
  );
}
