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

        {/* Education */}
        <div className="mb-12">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.42a12.083 12.083 0 01.665 6.476A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.909 12.078 12.078 0 01.665-6.476L12 14z" />
            </svg>
            {language === "tr" ? "Eğitim" : "Education"}
          </h3>
          <div className="space-y-4">
            {content.education.map((edu, i) => (
              <div key={i} className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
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
