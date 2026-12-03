import type { Content, Language } from "@/data/content";

interface EducationProps {
  content: Content;
  language: Language;
}

export default function Education({ content, language }: EducationProps) {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 bg-gray-50 dark:bg-gray-950/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          {language === "tr" ? "Eğitim" : "Education"}
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-12 max-w-xl mx-auto">
          {language === "tr"
            ? "Akademik geçmişim"
            : "My academic background"}
        </p>

        <div className="space-y-4">
          {content.education.map((edu, i) => (
            <div key={i} className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="text-xs font-medium text-blue-500 uppercase tracking-wide">
                {edu.period}
              </span>
              <h4 className="text-lg font-semibold mt-1">{edu.degree}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                {edu.school}
              </p>
              {edu.gpa && (
                <span className="inline-block text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full mb-2">
                  GPA: {edu.gpa}
                </span>
              )}
              {edu.description && (
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {edu.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}