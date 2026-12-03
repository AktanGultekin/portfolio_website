export type Language = "tr" | "en";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  liveLink?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  link?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  description?: string;
  gpa?: string;
}

export interface Content {
  name: string;
  title: string;
  tagline: string;
  about: string;
  interests: string[];
  languages: { name: string; level: string }[];
  projects: Project[];
  skills: SkillCategory[];
  education: Education[];
  experiences: Experience[];
  email: string;
  phone: string;
  location: string;
  socialLinks: { label: string; url: string }[];
}

export const content: Record<Language, Content> = {
  tr: {
    name: "Aktan Gültekin",
    title: "Yazılım Geliştirici",
    tagline:
      "İzmir'de bilgisayar bilimleri öğrencisiyim; yapay zekâ ve full-stack odaklı yazılım geliştiriyorum.",
    about:
      "Üniversite yıllarım boyunca üç farklı stajda ürün ekiplerinin içine dahil oldum: kullanıcı testinden otonom servis robotu Ar-Ge'sine, LLM destekli değerlendirme araçlarından stok yönetimi arayüzüne kadar. Bu süreçte hem C# (.NET) ve Python ile backend modüllerini, hem de React tabanlı web arayüzlerini uçtan uca geliştirmeyi öğrendim.\n\nŞu an bitirme projem olan AI destekli eşleştirme platformu üzerinde çalışırken; yapay zekâ, agentic kodlama, robotik ve veri bilimi alanlarındaki merakımı pratik prototiplerle beslemeye devam ediyorum.",
    interests: [
      "Yapay Zekâ",
      "Agentic Kodlama",
      "Robotik",
      "Bilgisayar Görüşü",
      "Veri Bilimi",
      "Full-Stack Geliştirme"
    ],
    languages: [
      { name: "Türkçe", level: "Ana dil" },
      { name: "İngilizce", level: "B2" },
      { name: "Almanca", level: "A1" },
    ],
    projects: [
      {
        title: "EvArkadaşım – Akıllı Oda Arkadaşı Eşleştirme Platformu",
        description:
          "Bitirme projesi için AI destekli iş akışlarıyla tam frontend prototipi: 3 adımlı yaşam tarzı onboarding sihirbazı, çift yönlü ilan eşleştirme ve dinamik filtreleme/sıralama. Vitest birim testleri, localStorage oturum kalıcılığı ve GitHub Actions CI/CD hattı ile 6 kriterli uyumluluk puanlama modülü (0%–100%). Proje geliştirme aşamasında olduğundan kaynak kodu şu an için gizlidir.",
        tags: ["React 19", "Vite 8", "Vitest"],
        liveLink: "https://ev-arkadasi-sistemi.netlify.app",
      },
      {
        title: "OpenCV Yaklaşık Mesafe Hesaplayıcı",
        description:
          "Derinlik sensörü olmadan, 1280×720 2D web kamerası akışında OpenCV ve cvzone ile gerçek zamanlı göreli yakınlık tahmini prototipi. Hedef koordinatlarını ve bounding-box genişliğini UART seri iletişimi (115200 baud) üzerinden Arduino'ya 0°–180° servo açılarına eşliyor.",
        tags: ["Python", "OpenCV", "Arduino"],
        link: "https://github.com/AktanGultekin/OpenCV-Approximate-Distance-Calculator",
      },
      {
        title: "ASCII 3D Model Generator",
        description:
          "PyQt5 ve Python ile geliştirilmiş, STL 3D modellerini gerçek zamanlı ASCII karakterleriyle görüntüleyen masaüstü uygulaması. Yüzey normalleri üzerinden ışıklandırma, X/Y/Z ekseninde döndürme ve %1–%400 yakınlaştırma desteği.",
        tags: ["Python", "PyQt5", "NumPy"],
        link: "https://github.com/AktanGultekin/Ascii3DModelGenerator",
      },
    ],
    skills: [
      {
        title: "Programlama Dilleri & Web",
        skills: ["C# (.NET 10)", "Python", "Java", "SQL (MSSQL, MySQL)", "JavaScript (React 18/19, Vite 8)"],
      },
      {
        title: "Yapay Zekâ & Bilgisayar Görüşü",
        skills: ["LLM Entegrasyonu (Gemini, Claude)", "Local LLMs (Qwen3.8, LM Studio)", "Agentic Workflows (VS Code + Cline)", "OpenCV", "cvzone", "NumPy", "Google Speech Recognition"],
      },
      {
        title: "Araçlar",
        skills: ["Git / GitHub", "GitHub Actions (CI/CD)", "Vitest", "ESLint", "Jupyter Notebook", "Linux"],
      },
    ],
    education: [
      {
        degree: "Bilgisayar Bilimleri (Lisans)",
        school: "Dokuz Eylül Üniversitesi | İzmir, Türkiye",
        period: "2023 – Günümüz",
        description:
          "Yazılım geliştirme, yapay zekâ ve robotik alanlarında derinleşiyorum; bitirme projem AI destekli eşleştirme platformu üzerine.",
        gpa: "2.72 / 4.00",
      },
      {
        degree: "Bilgisayar Programcılığı (Ön Lisans)",
        school: "İzmir Ekonomi Üniversitesi | İzmir, Türkiye",
        period: "2020 – 2022",
        description:
          "Temel programlama mantığı, veri yapıları, veritabanı yönetimi ve web geliştirme üzerine yoğun bir müfredatla donanım kazandım.",
        gpa: "3.38 / 4.00",
      },
    ],
    experiences: [
      {
        role: "Stajyer Yazılım Geliştirici",
        company: "Humanas",
        period: "Haz 2026 – Ağu 2026",
        description:
          "Şirket ürünlerinde kullanıcı testi gerçekleştirip bulguları ürün iyileştirmelerini desteklemek için raporladım. C# (.NET 10) ile adayların GitHub depolarını çekip teknik başvuruları şirket rubriklerine göre Gemini ve Claude API'leri kullanarak değerlendiren, yapılandırılmış CSV ve Markdown raporları üreten yapay zekâ destekli uygulamanın ~%90–95'ini geliştirdim.",
      },
      {
        role: "Stajyer Yazılım Geliştirici ",
        company: "Lacivert Bilişim | İzmir, Türkiye",
        period: "Tem 2024 – Ağu 2024",
        description:
          "Python ile otonom restoran servis robotu Ar-Ge projesine (Lassist) katkıda bulundum. Google Speech Recognition ve RegEx ile konuşma-metne çeviri ve kural tabanlı diyalog işleme modülleri geliştirdim; monoküler OpenCV yüz yakınlık modülünü entegre ettim. İç mekân navigasyonu için LiDAR ve EKF tabanlı SLAM yaklaşımlarında teknik literatür ve mimari araştırması yaptım.",
      },
      {
        role: "Stajyer Frontend Geliştirici ",
        company: "Lacivert Bilişim | İzmir, Türkiye",
        period: "Haz 2022 – Ağu 2022",
        description:
          "React 18, React-Bootstrap ve Axios ile dış REST API üzerinden 3 görünümlü tek sayfa stok yönetimi web arayüzü (giriş, çıkış, raporlama) geliştirdim.",
        link: "https://lacivertjuniortask.netlify.app",
      },
    ],
    email: "aktansoftware@gmail.com",
    phone: "+90 553 301 13 34",
    location: "İzmir / Urla, Türkiye",
    socialLinks: [
      { label: "GitHub", url: "https://github.com/AktanGultekin" },
      { label: "LinkedIn", url: "https://linkedin.com/in/aktangultekin" },
    ],
  },
  en: {
    name: "Aktan Gültekin",
    title: "Software Developer",
    tagline:
      "Computer science student in İzmir, building AI and full-stack focused software.",
    about:
      "Throughout my university years I've been embedded in product teams across three internships: from user testing to autonomous service robot R&D, from LLM-powered evaluation tools to stock management interfaces. Along the way I learned to build backend modules in C# (.NET) and Python as well as React-based web frontends end to end.\n\nI'm currently working on my graduation project, an AI-powered matching platform, while feeding my curiosity in artificial intelligence, agentic coding, robotics, and data science with hands-on prototypes.",
    interests: [
      "Artificial Intelligence",
      "Agentic Coding",
      "Robotics",
      "Computer Vision",
      "Data Science",
      "Full-Stack Development"
    ],
    languages: [
      { name: "Turkish", level: "Native" },
      { name: "English", level: "B2" },
      { name: "German", level: "A1" }
    ],
    projects: [
      {
        title: "EvArkadaşım – Smart Roommate Matching Platform",
        description:
          "Complete frontend prototype for a team graduation project built with AI-assisted workflows: 3-step lifestyle onboarding wizard, bidirectional listing matching, and dynamic filtering/sorting. Includes a 6-criteria compatibility scoring module (0%–100%) with Vitest unit tests, localStorage session persistence, and a GitHub Actions CI/CD pipeline. Source code is currently private as the project is still in development.",
        tags: ["React 19", "Vite 8", "Vitest"],
        liveLink: "https://ev-arkadasi-sistemi.netlify.app",
      },
      {
        title: "OpenCV Approximate Distance Calculator",
        description:
          "Real-time relative proximity estimation prototype using OpenCV and cvzone on a 1280×720 2D webcam feed without depth sensors, mapping target coordinates and bounding-box width to 0°–180° servo angles via UART serial communication (115200 baud) to an Arduino.",
        tags: ["Python", "OpenCV", "Arduino"],
        link: "https://github.com/AktanGultekin/OpenCV-Approximate-Distance-Calculator",
      },
      {
        title: "ASCII 3D Model Generator",
        description:
          "Desktop application built with PyQt5 and Python that renders STL 3D models in real-time using ASCII characters. Features surface-normal-based lighting, X/Y/Z axis rotation, and 1%–400% zoom support.",
        tags: ["Python", "PyQt5", "NumPy"],
        link: "https://github.com/AktanGultekin/Ascii3DModelGenerator",
      },
    ],
    skills: [
      {
        title: "Languages & Web",
        skills: ["C# (.NET 10)", "Python", "Java", "SQL (MSSQL, MySQL)", "JavaScript (React 18/19, Vite 8)"],
      },
      {
        title: "AI & Computer Vision",
        skills: ["LLM Integration (Gemini, Claude)", "Local LLMs (Qwen3.8, LM Studio)", "Agentic Workflows (VS Code + Cline)", "OpenCV", "cvzone", "NumPy", "Google Speech Recognition"],
      },
      {
        title: "Tools",
        skills: ["Git / GitHub", "GitHub Actions (CI/CD)", "Vitest", "ESLint", "Jupyter Notebook", "Linux"],
      },
    ],
    education: [
      {
        degree: "B.Sc. in Computer Science",
        school: "Dokuz Eylül University | İzmir, Türkiye",
        period: "2023 – Present",
        description:
          "Specializing in software development, AI, and robotics; my graduation project is an AI-powered matching platform.",
        gpa: "2.72 / 4.00",
      },
      {
        degree: "Associate Degree in Computer Programming",
        school: "İzmir University of Economics | İzmir, Türkiye",
        period: "2020 – 2022",
        description:
          "Built a strong foundation in programming fundamentals, data structures, database management, and web development.",
        gpa: "3.38 / 4.00",
      },
    ],
    experiences: [
      {
        role: " Software Developer Intern",
        company: "Humanas",
        period: "Jun 2026 – Aug 2026",
        description:
          "Carried out user testing on company products and reported findings to support product improvements. Developed ~90–95% of an AI-powered application in C# (.NET 10) that fetches candidate GitHub repositories and evaluates technical submissions against company rubrics using Gemini and Claude APIs, generating structured CSV and Markdown reports.",
      },
      {
        role: "Software Developer Intern",
        company: "Lacivert Bilişim | İzmir, Türkiye",
        period: "Jul 2024 – Aug 2024",
        description:
          "Contributed to an autonomous restaurant service robot R&D project (Lassist) using Python. Developed speech-to-text and rule-based dialogue processing modules using Google Speech Recognition and RegEx, and integrated a monocular OpenCV face-proximity module. Conducted technical literature and architecture research on LiDAR and EKF-based SLAM approaches for indoor navigation.",
      },
      {
        role: "Frontend Developer Intern",
        company: "Lacivert Bilişim | İzmir, Türkiye",
        period: "Jun 2022 – Aug 2022",
        description:
          "Developed a 3-view single-page stock management web interface (inflow, outflow, reporting) using React 18, React-Bootstrap, and Axios via an external REST API.",
        link: "https://lacivertjuniortask.netlify.app",
      },
    ],
    email: "aktansoftware@gmail.com",
    phone: "+90 553 301 13 34",
    location: "İzmir / Urla, Türkiye",
    socialLinks: [
      { label: "GitHub", url: "https://github.com/AktanGultekin" },
      { label: "LinkedIn", url: "https://linkedin.com/in/aktangultekin" },
    ],
  },
};
