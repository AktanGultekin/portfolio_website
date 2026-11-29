import type { Content, Language } from "@/data/content";

interface AboutProps {
  content: Content;
  language: Language;
}

export default function About({ content, language }: AboutProps) {
  const t = (key: string) => {
    const translations: Record<string, Record<Language, string>> = {
      about: { tr: "Hakkımda", en: "About Me" },
      location: { tr: "Konum", en: "Location" },
      phone: { tr: "Telefon", en: "Phone" },
    };
    return translations[key]?.[language] ?? key;
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8">{t("about")}</h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
          {content.about}
        </p>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {content.location}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-3C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <a href={`tel:${content.phone.replace(/\s/g, "")}`} className="hover:text-blue-500 transition-colors">
              {content.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}