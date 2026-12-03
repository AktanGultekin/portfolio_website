import type { Content, Language } from "@/data/content";
import Reveal from "./Reveal";

interface ContactProps {
  content: Content;
  language: Language;
}

export default function Contact({ content, language }: ContactProps) {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {language === "tr" ? "İletişim" : "Contact"}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-xl mx-auto">
            {language === "tr"
              ? "Bir proje mi düşünüyorsunuz? Birlikte çalışalım!"
              : "Have a project in mind? Let's work together!"}
          </p>
        </Reveal>

        {/* Email CTA */}
        <Reveal delay={100}>
          <a
            href={`mailto:${content.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {content.email}
          </a>
        </Reveal>

        {/* Location & Phone */}
        <Reveal delay={200}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <p className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {content.location}
            </p>
            <a href={`tel:${content.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-blue-500 transition-all duration-300 hover:scale-105">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-3C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {content.phone}
            </a>
          </div>
        </Reveal>

        {/* Social Links */}
        <Reveal delay={300}>
          <div className="mt-8 flex items-center justify-center gap-6">
            {content.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-all duration-300 hover:scale-110"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
