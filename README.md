# 🌱 Vian Agro Science — Sustainable Plant Care & Advanced Bio-Fertilizers

> **Experience the Future of Plant Care.** High-efficiency NPK Liquid Gel Fertilizers, Biostimulants, and Organic Agricultural Solutions engineered for sustainable crop yields and soil vitality.

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?logo=greensock&logoColor=white)](https://greensock.com/)
[![License](https://img.shields.io/badge/License-Private-red)](#)

---

## 📖 Overview

**Vian Agro Science** is a high-performance web platform for a modern agrochemical and biological plant nutrition manufacturer. The application presents an interactive showcase of patented liquid gel fertilizers, bio-stimulants, and crop growth stage nutrition guides, alongside key commercial business verticals, certifications, and global export infrastructure.

---

## ✨ Key Features

- **Full-Bleed Video Hero**: Looping background video header with high-contrast typography, interactive CTAs, and smooth-scroll anchors.
- **Interactive Multi-Category Mega Menu**: Categorized directory for NPK Liquid Gels, Organic Blends, Micronutrient Suspensions, and FCO Biostimulants.
- **Explore Business Verticals**: Dedicated showcase for *Crop Science*, *Food Processing*, and *Interstate Supply Chain* with customized visual cards.
- **Panoramic 4-Pillar Showcase**: Interactive multi-column layout highlighting Agriculture, Company, Vian Crop Solution, and Import & Export with animated hover expansion.
- **Why Choose Vian Agro Science**: Framed agri-visual presentation covering zero-residue formulations, slow-release emulsion tech, and international quality standards.
- **Interactive 3D Principles Deck**: 4 core values (*Ecology*, *Care*, *Health*, *Fairness*) with an interactive card deck that fans out on hover/touch.
- **Crop Growth Stage Navigator**: Tailored nutrition guidance spanning Leafy, Vegetative, Flowering, Fruit Sizing, and Post-Harvest stages.
- **Digital Flipbook Catalogs**: Slide-out drawer with direct access to digital product brochures and company profile catalogs.
- **Client Testimonials Carousel**: Dynamic feedback carousel from commercial farm directors, agronomists, and agri-business managers.
- **Strategic Alliances & Certifications**: Visual accreditation badges including ICAR Research, ISO 9001:2015, and FCO regulatory standards.
- **Newsletter & Contact Hub**: Interactive subscription and inquiry section with live feedback states.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **[React 19](https://react.dev/)** | Component architecture and state management |
| **[Vite 8](https://vitejs.dev/)** | Next-generation frontend tooling and fast HMR |
| **[Tailwind CSS v4](https://tailwindcss.com/)** | Modern utility-first styling with native CSS variables |
| **[GSAP](https://greensock.com/gsap/) (`@gsap/react`)** | High-performance animation engine |
| **[Framer Motion](https://www.framer.com/motion/)** | Smooth UI transitions and interactions |
| **[Lucide React](https://lucide.dev/)** | Clean, lightweight icon suite |
| **[Oxlint](https://oxc.rs/)** | Ultra-fast JS/JSX linting |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` (comes with Node) or `yarn` / `pnpm`

### Installation & Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/vas.git
   cd vas
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to view the site.

4. **Lint the code:**
   ```bash
   npm run lint
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```
   The compiled assets will be output to the `dist/` folder.

6. **Preview production build locally:**
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```
VAS/
├── public/                     # Static media & SVGs
│   ├── Video/                  # Hero background video assets
│   ├── favicon.svg             # Leaf emblem favicon
│   └── icons.svg
├── src/
│   ├── assets/                 # Photography and imagery
│   │   ├── about-ferti.jpg
│   │   ├── crop-science.jpg
│   │   ├── pharmaceuticals.jpg
│   │   ├── consumer-health.jpg
│   │   ├── farmer-fertilizer.jpg
│   │   └── syngenta-banner.jpg
│   ├── components/             # Reusable UI sections
│   │   ├── Header.jsx          # Mega menu, mobile navigation, search
│   │   ├── HeroBanner.jsx      # Video hero section with scroll prompt
│   │   ├── HomeAbout.jsx       # Welcome & brand story
│   │   ├── ExploreBusinesses.jsx # 3 business verticals
│   │   ├── SyngentaShowcase.jsx# 4 hover pillar panoramic section
│   │   ├── WhyChoose.jsx       # Key differentiators & farm visual
│   │   ├── Principles.jsx      # Fan-out principles card deck
│   │   ├── StrategicAlliance.jsx # ICAR, ISO, FCO certifications
│   │   ├── ClientTestimonials.jsx# Interactive review carousel
│   │   ├── ContactSection.jsx  # Newsletter subscription & contact
│   │   ├── FloatingCatalog.jsx # Slide-out PDF / Flipbook drawer
│   │   └── Footer.jsx          # Global links, socials, and copyright
│   ├── App.jsx                 # Top-level page layout
│   ├── App.css                 # Supplementary styles
│   ├── index.css               # Design tokens, fonts, & Tailwind imports
│   └── main.jsx                # Application root entry point
├── index.html                  # HTML template with SEO meta tags & fonts
├── package.json                # Project dependencies and npm scripts
└── vite.config.js              # Vite configuration
```

---

## 📄 License

This project is proprietary and confidential. All rights reserved.
