# Portfolio by Yash Tupkar

A modern, responsive developer portfolio website built with React 18, Vite, Tailwind CSS, GSAP, and Lenis. Features an interactive Bento Grid, detailed project case studies, work experience timeline, GitHub contributions graph, and a Web3Forms contact form.

![Yash Tupkar — Portfolio Preview](./client/public/og-card.jpg)

## Deploy

Deployed on **Vercel** with SPA rewrites (`client/vercel.json`) and pre-rendered SEO/Open Graph meta tags generated at build time via `client/scripts/prerender-meta.mjs`.

- **Live:** [https://yashtupkar.online](https://yashtupkar.online)
- **Production build:**

  ```bash
  cd client
  npm run build
  ```

## Features

- **React 18 & Vite 6** for fast development and optimized production bundles
- **Tailwind CSS** with **Shadcn / Base UI** primitives
- **GSAP & Lenis** for smooth scrolling and scroll-triggered reveal animations
- **Responsive Design** tailored for desktop, tablet, and mobile viewports
- **Interactive Bento Grid** & live **GitHub Contributions** showcase
- **Project Case Studies** (`/projects` and `/project/:project_name`) with image galleries
- **Interactive Cursor Cat** (`react-cursor-cat`) & subtle interaction sounds
- **Contact Form** powered by **Web3Forms**
- **SEO, AEO & GEO Optimized** with pre-rendered route meta tags, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and `llms.txt`

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher)
- npm (or bun / pnpm)

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/yashtupkar/Yash-Tupkar-Portfolio.git
   cd "Yash-Tupkar-Portfolio/client"
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

5. Build for production (runs Vite build + static meta pre-rendering):

   ```bash
   npm run build
   npm run preview
   ```

## Configuration

Portfolio content, routing, and SEO metadata are centralized in `client/src/`:

- `client/src/data/portfolioData.js` — Personal info, bio, work experience, projects, achievements, and testimonials
- `client/src/pages/` — Route pages (`Home.jsx`, `About.jsx`, `Projects.jsx`, `ProjectDetails.jsx`, `ContactPage.jsx`, `PrivacyPolicyPage.jsx`, `TermsPage.jsx`)
- `client/src/components/` — UI sections (`Hero.jsx`, `BentoGrid.jsx`, `Work.jsx`, `GitHubContributions.jsx`, `ContactForm.jsx`, `Navbar.jsx`, `Footer.jsx`, etc.)
- `client/scripts/prerender-meta.mjs` — Pre-renders per-route `<title>`, Open Graph, Twitter Card, and JSON-LD tags into `dist/`
- `client/public/og-card.jpg` — Open Graph & social preview card image

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
