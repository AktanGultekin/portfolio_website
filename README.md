# Portfolio Website

Personal portfolio site for **Aktan GÜLTEKİN** — Software Developer. Built with [Next.js 16](https://nextjs.org), React 19 and Tailwind CSS 4.

**Live demo:** <https://portfolio-website-rose-beta-25.vercel.app/>

## Features

- 🌐 **Bilingual** — Turkish / English toggle
- 🌙 **Dark mode** — system-aware with manual override
- 📱 **Fully responsive** — mobile-first design
- ✨ **Scroll animations** — IntersectionObserver-based reveal effects
- 🧭 **Active section tracking** — navbar highlights the current section
- ⬆️ **Back to top** button

## Sections

| Section | Description |
|---------|-------------|
| **Hero / About** | Name, title, short bio, social links (GitHub, LinkedIn) |
| **Projects** | 3 featured projects with tags and external links |
| **Skills** | Categorized tech stack (Languages & Web, Data & AI, Tools) |
| **Experience** | Work history + education timeline |
| **Contact** | Email link + social media |

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **UI:** React 19, Tailwind CSS 4
- **Language:** TypeScript
- **Font:** Geist (via `next/font`)
- **Deployment:** Vercel

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (metadata, fonts)
│   ├── page.tsx            # Main page — assembles all sections
│   └── icon.svg            # Favicon
├── components/
│   ├── Navbar.tsx          # Fixed navbar with language & dark mode toggles
│   ├── Hero.tsx            # Intro / about section
│   ├── Projects.tsx        # Project cards grid
│   ├── Skills.tsx          # Categorized skills display
│   ├── Experience.tsx      # Work experience + education timeline
│   ├── Contact.tsx         # Contact info & social links
│   ├── Footer.tsx          # Footer with copyright
│   ├── Reveal.tsx          # Scroll-triggered animation wrapper
│   └── BackToTop.tsx       # Floating back-to-top button
├── data/
│   └── content.ts          # All site content (TR & EN) — single source of truth
└── lib/
    └── utils.ts            # Shared utilities
```

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Customization

All site content (text, projects, skills, experience, contact info) lives in a single file:

```
src/data/content.ts
```

Edit this file to update any text in both Turkish and English. No component changes needed.

## Deploy on Vercel

The easiest way to deploy is via the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme):

1. Push this repo to GitHub
2. Import it in Vercel
3. Deploy — no extra configuration needed

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
