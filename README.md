# KS.Catalog 💻✨
> A highly polished, reactive storefront and portfolio concept designed for seamless workspace exploration, showcasing modern frontend architecture and interactive performance.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white&style=flat-round)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white&style=flat-round)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?logo=tailwind-css&logoColor=white&style=flat-round)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.x-FF00C1?logo=framer&logoColor=white&style=flat-round)](https://www.framer.com/motion/)

---

## 📖 Project Overview

**KS.Catalog** is a premium curated workspace hardware and wearables storefront concept developed by **Kashish Singh**. Built with **React**, **TypeScript**, **Framer Motion**, and **Tailwind CSS**, it demonstrates professional, modular engineering, high-contrast visual design, smooth micro-interactions, and instant client-side transitions.

This storefront provides a complete custom mock shopping cycle—from real-time catalog searching and multi-attribute filters (by categories, sorting criteria, and real-time range sliders) to custom product details with alternate matches and a fully integrated, interactive checkout simulation drawer.

---

## ✨ Key Features

- 🌟 **Ambient Hero & Curated Hub**: Immerse yourself in a beautiful deep indigo space-themed dashboard presenting quick statistics, high-converting category banners, and hand-picked collection cards.
- 🔍 **Interactive Catalog Engine**: Fully-functional live search bar combined with interactive category selectors. Filter instantly by title, specifications, and maximum pricing boundaries.
- 🎚️ **Dynamic Price Slider & Sorting**: Tight, instant-feedback range controls up to maximum product thresholds combined with flexible sorting dropdowns (Featured, Price: Low-to-High, Price: High-to-Low, High Customer Ratings).
- 🛒 **Interactive Mini-Cart Drawer**: Seamlessly increment or decrement item quantities, remove items via micro-animations, check shipping thresholds, and trigger a secure simulation order sequence.
- 📦 **Dynamic Product Matrix**: Detail pages presenting dynamic image gallery switcher cards, custom highlight bullet points, technical specifications grids, and responsive "Simulated Addition" notifications.
- 📝 **Interactive Developer Inquiry Form**: Connect with Kashish Singh immediately through a beautifully-validated message dispatch hub supporting error check constraints and confirmation modal pop-ups.

---

## 🛠️ Technology Stack

- **Framework**: [React 18+](https://react.dev) initialized over [Vite](https://vitejs.dev)
- **Programming Language**: [TypeScript](https://www.typescriptlang.org) (Ensures complete compile-time type-safety)
- **Styling Paradigm**: [Tailwind CSS Custom Utility Classes](https://tailwindcss.com) with high-contrast color values (`slate`, `indigo`, `emerald`)
- **Animations Engine**: [motion/react](https://www.npmjs.com/package/motion) (Advanced inertia physics, spring transitions, and layouts)
- **Vector Icons Pack**: [lucide-react](https://lucide.dev)

---

## 📁 Project Directory Anatomy

```bash
src/
├── components/
│   ├── Navbar.tsx         # Responsive header, mobile drawer menu & mini-cart drawer
│   └── ProductCard.tsx    # Staggered cards featuring interactive hover lift & quick-add
├── pages/
│   ├── Home.tsx           # Dashboard landing hub, statistics, and category selectors
│   ├── Products.tsx       # Live search engine, multi-attribute filter suite & pricing slider
│   ├── ProductDetails.tsx # Multi-image gallery widget, specs lists & alternate matching recommendations
│   └── Contact.tsx        # Profile showcase alongside the interactive inquiry form validation
├── data.ts                # Structured mock databases representing profiles and performance peripherals
├── types.ts               # Complete TypeScript types and strict interfaces
├── index.css              # Custom Font Imports & Tailwind configuration mapping
└── main.tsx               # Primary browser render entry point
```

---

## 🚀 Getting Started

To spin up a local development server, run the following commands sequentially:

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Module
```bash
npm run dev
```
Your local environment will serve the live reload engine at `http://localhost:3000`.

### 3. Build & Compile for Production Deployment
```bash
npm run build
```
The application compiles fully-optimized static bundles directly into the `/dist` directory.

### 4. Execute Linter Audits
```bash
npm run lint
```
Performs typechecking and rules audits to guarantee pristine code quality.

---

## 🎓 About the Developer

**Kashish Singh**  
*Computer Science and Engineering (Artificial Intelligence & Machine Learning) Student*  
- **Email**: `kashishsingh2308@gmail.com`  
- **LinkedIn**: [Kashish Singh's LinkedIn](https://linkedin.com/in/kashish-singh-cse)  
- **GitHub**: [Kashish Singh's Repository Space](https://github.com/kashishsingh2308)  

> *"I specialize in synthesizing intelligent data pipelines with ultra-responsive, modular client architectures. This catalog reflects neat design, tight state structures, and premium interfaces optimized for production-grade web layouts."*
