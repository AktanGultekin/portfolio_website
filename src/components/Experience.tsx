import type { Content, Language } from "@/data/content";

interface ExperienceProps {
  content: Content;
  language: Language;
}

export default function Experience({ content, language }: ExperienceProps) {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 bg-gray-50 dark:bg-gray-950/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          {language === "tr" ? "Deneyim" : "Experience"}
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-12 max-w-xl mx-auto">
          {language === "tr"
            ? "Kariyer yolculuğum"
            : "My career journey"}
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-800" />

          <div className="space-y-12">
            {content.experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col sm:flex-row ${
                  index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-blue-500/20 z-10" />

                <div
                  className={`ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm`}
                >
                  <span className="text-xs font-medium text-blue-500 uppercase tracking-wide">
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-semibold mt-1">{exp.role}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    {exp.company}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {exp.description}
                  </p>
                  {exp.link && (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {language === "tr" ? "Projeye Git" : "View Project"}
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
