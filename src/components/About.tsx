import type { Content, Language } from "@/data/content";
import Reveal from "./Reveal";

interface AboutProps {
  content: Content;
  language: Language;
}

export default function About({ content, language }: AboutProps) {
  const t = (key: string) => {
    const translations: Record<string, Record<Language, string>> = {
      about: { tr: "Hakkımda", en: "About Me" },
      interests: { tr: "İlgilerim", en: "Interests" },
      languages: { tr: "Diller", en: "Languages" },
    };
    return translations[key]?.[language] ?? key;
  };

  const paragraphs = content.about.split("\n\n");

  return (
    <section id="about" className="pt-16 pb-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">{t("about")}</h2>
        </Reveal>

        {paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 100}>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              {p}
            </p>
          </Reveal>
        ))}

        {/* Interests */}
        <Reveal delay={200}>
          <div className="mb-8">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-500 mb-3">
              {t("interests")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {content.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 text-sm font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Languages */}
        <Reveal delay={300}>
          <div className="mb-8">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-500 mb-3">
              {t("languages")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {content.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="px-3 py-1.5 text-sm font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  {lang.name} · {lang.level}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}