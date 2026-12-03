import type { Content, Language } from "@/data/content";
import Reveal from "./Reveal";

interface HeroProps {
  content: Content;
  language: Language;
}

export default function Hero({ content, language }: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-[70vh] flex items-center justify-center relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Avatar with pulse ring */}
        <Reveal delay={0}>
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-pulse-ring" />
            <img
              src="/avatar.jpg"
              alt={content.name}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-xl relative z-10 hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="text-sm font-medium text-blue-500 mb-4 tracking-wide uppercase">
            {language === "tr" ? "Merhaba, ben" : "Hi, I'm"}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6">
            {content.name}
          </h1>
        </Reveal>

        <Reveal delay={300}>
          <h2 className="text-2xl sm:text-3xl text-gray-500 dark:text-gray-400 font-light mb-8">
            {content.title}
          </h2>
        </Reveal>

        <Reveal delay={400}>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-10">
            {content.tagline}
          </p>
        </Reveal>

        {/* CTA Buttons */}
        <Reveal delay={500}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25"
            >
              {language === "tr" ? "Projelerimi Gör" : "View My Work"}
            </a>
            <a
              href="/cv.pdf"
              download="Aktan-Gultekin-CV.pdf"
              className="px-8 py-3 border border-blue-600 text-blue-600 dark:text-blue-400 font-medium rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
              </svg>
              {language === "tr" ? "CV'yi İndir" : "Download CV"}
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-gray-300 dark:border-gray-600 font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {language === "tr" ? "İletişime Geç" : "Get In Touch"}
            </a>
          </div>
        </Reveal>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
