# Reegan Gladis P — 3D Cybernetic Developer Portfolio

[![Production Build](https://img.shields.io/badge/Build-Passing-00F0FF?style=for-the-badge&logo=vite&logoColor=black)](https://vitejs.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-8B5CF6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-00F0FF?style=for-the-badge&logo=three.js&logoColor=black)](https://threejs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-slate?style=for-the-badge)](LICENSE)

A high-performance, dark-futuristic 3D personal portfolio designed and engineered for **Reegan Gladis P** — **AI/ML Engineer**, **Full Stack Developer**, and **Salesforce Administrator** based in Bengaluru, India.

---

## ⚡ Overview & Design Philosophy

Inspired by modern creative developer platforms, SaaS interfaces, and cybernetic HUD aesthetics:
- **Interactive 3D Neural Sphere**: Built with Three.js, React Three Fiber, and Drei, featuring golden-spiral node lattices, `OrbitControls` drag rotation, clamped cursor tilt parallax, hover pulse lighting, and WebGL/reduced-motion fallbacks.
- **Editorial Typography**: Pairing **Space Grotesk** (headings), **Inter** (interface copy), and **JetBrains Mono** (technical metadata).
- **Dark Futuristic Color Space**: Deep midnight canvas (`#07090E`), cybernetic surface layers (`#0D111A`, `#151B28`), electric cyan (`#00F0FF`), and violet (`#8B5CF6`).
- **Isolated 3D Performance**: Dynamic `React.lazy()` route splitting ensures Three.js (`three-vendor.js`) loads exclusively on the homepage hero.

---

## 🚀 Key Features

- **All 10 Public GitHub Projects & Case Studies (`/projects`)**:
  1. **Learnova AI (LMS)** *(FastAPI, React 18, PostgreSQL, Redis, RAG/LangChain/FAISS Copilot — Live on Vercel)*
  2. **VertexERP AI** *(10+ Enterprise Modules, 80+ APIs, PostgreSQL RLS, Docker/CI/CD — Live on Vercel)*
  3. **ExcelR Track360** *(69,000+ Learner Records, 15-Business-Day SLA Tracking & QR Certificates)*
  4. **AI Healthcare Diagnosis System (MediAI Suite)** *(TensorFlow CNN, 7 Pathologies, Grad-CAM XAI, Dual LLM Voice Doctor)*
  5. **Leo AI** *(Desktop AI Companion, Always-On Wake Word, Live WMI Telemetry, Document AI)*
  6. **Cybersecurity Threat Detection & BI** *(Scikit-learn `RandomForestClassifier` + Power BI Dashboard)*
  7. **Second-Hand Car Price Prediction** *(72-Cell EDA + Scikit-learn Regression Pipeline)*
  8. **Blinkit Sales Analysis Dashboard** *(Microsoft Excel Sales KPI Dashboard & Report)*
  9. **Car Price Market Analysis Dashboard** *(Microsoft Excel Resale Market Intelligence Dashboard)*
  10. **3D Neural Developer Portfolio** *(React 18, TypeScript, Three.js, GSAP)*
  *Plus live public GitHub REST API integration syncing newly pushed repositories automatically.*
- **High-Resolution Certificate Archive (`/certificates`)**: Gallery of **13 authentic verified certificates** (EY & Microsoft, Simplilearn SkillUp, AI FOR TECHIES, Prinston Smart Engineers, Imarticus Learning, Anudip Foundation, Cloud Institution AWS, OfficeMaster Power BI, Mevi Technologies, St. Francis College/CampusTech, Infosys Springboard) with high-DPI image previews, zoomable lightbox (`100%–225%`), keyboard navigation, and original PDF/image downloads.
- **Interactive Technology Explorer (`/skills`)**: 9 technical domains (`AI and Machine Learning`, `Programming Languages`, `Frontend Development`, `Backend Development`, `Databases`, `Data Analytics`, `Salesforce Administration`, `Tools and Platforms` including `n8n` & `Docker`, and `Soft Skills`).
- **Dual-Channel Contact Portal (`/contact`)**: Zod + React Hook Form validation routing messages simultaneously to **Email** (`reegangladis@gmail.com`) and **WhatsApp** (`+91 8073385708`).
- **Verified Experience & Education**: Career track across ExcelR Edtech, Prinston Smart Engineers, and Anudip Foundation alongside MCA (JAIN University), BCA (8.77 CGPA), and 2nd PUC (86%).

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18.3, TypeScript 5.6, Vite 5.4 |
| **3D & Canvas** | Three.js 0.169, `@react-three/fiber` 8.17, `@react-three/drei` 9.114 |
| **Animation Engine** | GSAP 3.12, `@gsap/react` 2.1, ScrollTrigger |
| **Styling & Design System** | Tailwind CSS 3.4, PostCSS, Lucide React, clsx, tailwind-merge |
| **Form & State Management** | React Hook Form 7.53, Zod 3.23, `@hookform/resolvers` |
| **Routing & Architecture** | React Router DOM 6.26 (SPA mode with custom `ScrollToTop`) |
| **Hosting & CDN** | Vercel Serverless Edge Network with SPA rewrites & security headers |

---

## 💻 Getting Started

```bash
git clone https://github.com/reegangladis/Reegan-Portfolio.git
cd Reegan-Portfolio
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🔨 Available Scripts

- `npm run dev` — Starts the local development server with Vite HMR.
- `npm run build` — Runs `tsc && vite build` to emit production assets in `dist/`.
- `npm run preview` — Previews the production build locally.
- `npm run lint` — Runs ESLint across all TypeScript and React files.

---

## 🚢 Deployment (Vercel)

Configured cleanly via [vercel.json](vercel.json) with SPA fallback rewrites, asset caching, and HTTP security headers:
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

---

## 👤 Author & Contact

**Reegan Gladis P**  
AI/ML Engineer • Full Stack Developer • Salesforce Administrator  
Bengaluru, Karnataka, India  

- **Email**: [reegangladis@gmail.com](mailto:reegangladis@gmail.com)  
- **WhatsApp / Phone**: [+91 8073385708](https://wa.me/918073385708)  
- **GitHub**: [github.com/reegangladis](https://github.com/reegangladis)  
- **LinkedIn**: [linkedin.com/in/reegangladis](https://linkedin.com/in/reegangladis)  

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).
