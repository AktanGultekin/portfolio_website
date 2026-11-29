export type Language = "tr" | "en";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  link?: string;
}

export interface Content {
  name: string;
  title: string;
  about: string;
  projects: Project[];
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
    about:
      "Bilgisayar Mühendisliği öğrencisiyim; LLM tabanlı uygulama geliştirme, robotik yazılım modülleri ve kullanıcı testinde staj deneyimine sahibim. C# (.NET), Python, React ve SQL konularında pratik projelerle bilgisayar görüşü, yapay zekâ destekli geliştirme süreçleri ve web prototipleme üzerine çalışıyorum.",
    projects: [
      {
        title: "EvArkadaşım – Akıllı Oda Arkadaşı Eşleştirme Platformu",
        description:
          "Bitirme projesi için AI destekli iş akışlarıyla tam frontend prototipi: 3 adımlı yaşam tarzı onboarding sihirbazı, çift yönlü ilan eşleştirme ve dinamik filtreleme/sıralama. Vitest birim testleri, localStorage oturum kalıcılığı ve GitHub Actions CI/CD hattı ile 6 kriterli uyumluluk puanlama modülü (0%–100%).",
        tags: ["React 19", "Vite 8", "Vitest"],
        link: "https://ev-arkadasi-sistemi.netlify.app",
      },
      {
        title: "OpenCV Yaklaşık Mesafe Hesaplayıcı",
        description:
          "Derinlik sensörü olmadan, 1280×720 2D web kamerası akışında OpenCV ve cvzone ile gerçek zamanlı göreli yakınlık tahmini prototipi. Hedef koordinatlarını ve bounding-box genişliğini UART seri iletişimi (115200 baud) üzerinden Arduino'ya 0°–180° servo açılarına eşliyor.",
        tags: ["Python", "OpenCV", "Arduino"],
        link: "https://github.com/AktanGultekin/OpenCV-Approximate-Distance-Calculator",
      },
      {
        title: "Borsa Takip (Stock Market Tracker)",
        description:
          "Yahoo Finance verisi ve Streamlit ile finansal veri çekme, işleme ve interaktif görselleştirme prototipi.",
        tags: ["Python", "Streamlit"],
        link: "https://github.com/AktanGultekin/borsa-takip",
      },
    ],
    experiences: [
      {
        role: "Staj Yazılım Geliştirici",
        company: "Humanas",
        period: "Haz 2026 – Ağu 2026",
        description:
          "Şirket ürünlerinde kullanıcı testi gerçekleştirip bulguları ürün iyileştirmelerini desteklemek için raporladım. C# (.NET 10) ile adayların GitHub depolarını çekip teknik başvuruları şirket rubriklerine göre Gemini ve Claude API'leri kullanarak değerlendiren, yapılandırılmış CSV ve Markdown raporları üreten yapay zekâ destekli uygulamanın ~%90–95'ini geliştirdim.",
      },
      {
        role: "Yazılım Geliştirici Stajyeri",
        company: "Lacivert Bilişim | İzmir, Türkiye",
        period: "Tem 2024 – Ağu 2024",
        description:
          "Python ile otonom restoran servis robotu Ar-Ge projesine (Lassist) katkıda bulundum. Google Speech Recognition ve RegEx ile konuşma-metne çeviri ve kural tabanlı diyalog işleme modülleri geliştirdim; monoküler OpenCV yüz yakınlık modülünü entegre ettim. İç mekân navigasyonu için LiDAR ve EKF tabanlı SLAM yaklaşımlarında teknik literatür ve mimari araştırması yaptım.",
      },
      {
        role: "Frontend Geliştirici Stajyeri",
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
    about:
      "Computer Science student with hands-on internship experience in LLM-powered application development, robotics software modules, and user testing. Skilled in C# (.NET), Python, React, and SQL, with practical projects in computer vision, AI-assisted development workflows, and web prototyping.",
    projects: [
      {
        title: "EvArkadaşım – Smart Roommate Matching Platform",
        description:
          "Complete frontend prototype for a team graduation project built with AI-assisted workflows: 3-step lifestyle onboarding wizard, bidirectional listing matching, and dynamic filtering/sorting. Includes a 6-criteria compatibility scoring module (0%–100%) with Vitest unit tests, localStorage session persistence, and a GitHub Actions CI/CD pipeline.",
        tags: ["React 19", "Vite 8", "Vitest"],
        link: "https://ev-arkadasi-sistemi.netlify.app",
      },
      {
        title: "OpenCV Approximate Distance Calculator",
        description:
          "Real-time relative proximity estimation prototype using OpenCV and cvzone on a 1280×720 2D webcam feed without depth sensors, mapping target coordinates and bounding-box width to 0°–180° servo angles via UART serial communication (115200 baud) to an Arduino.",
        tags: ["Python", "OpenCV", "Arduino"],
        link: "https://github.com/AktanGultekin/OpenCV-Approximate-Distance-Calculator",
      },
      {
        title: "Borsa Takip (Stock Market Tracker)",
        description:
          "Financial data fetching, processing, and interactive visualization prototype using Yahoo Finance data and Streamlit.",
        tags: ["Python", "Streamlit"],
        link: "https://github.com/AktanGultekin/borsa-takip",
      },
    ],
    experiences: [
      {
        role: "Intern Software Developer",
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
