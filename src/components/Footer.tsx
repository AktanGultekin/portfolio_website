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
        <p className="text-xs">
          {language === "tr"
            ? "Next.js & Tailwind CSS ile geliştirildi"
            : "Built with Next.js & Tailwind CSS"}
        </p>
      </div>
    </footer>
  );
}
