"use client";

import { useState, useEffect } from "react";
import type { Language } from "@/data/content";

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="py-8 px-4 sm:px-6 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
        <p>
          © {year} Aktan Gültekin.{" "}
          {language === "tr" ? "Tüm hakları saklıdır." : "All rights reserved."}
        </p>

        {/* CV Download */}
        <a
          href="/cv.pdf"
          download="Aktan-Gultekin-CV.pdf"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-500/40 text-blue-600 dark:text-blue-400 text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
          </svg>
          {language === "tr" ? "CV'yi İndir" : "Download CV"}
        </a>

        <p className="text-xs">
          {language === "tr"
            ? "Next.js & Tailwind CSS ile geliştirildi"
            : "Built with Next.js & Tailwind CSS"}
        </p>
      </div>
    </footer>
  );
}
