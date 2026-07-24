# 🚀 FeliMaker | Senior Software & AI Solutions Portfolio

Welcome to the official repository of my professional developer portfolio. This project showcase is a custom, high-performance, and lightweight website designed to present my journey, SaaS platforms, and advanced Artificial Intelligence integrations.

🔗 **Live Deployment:** [felimaker.com](https://felimaker.com)

---

## ⚡ Core Technical Stack

- **Core & Layout**: HTML5, Semantic DOM architecture.
- **Styling & Effects**: Vanilla CSS3, custom design tokens, glassmorphism, responsive grid systems, and subtle micro-animations.
- **Client Logic**: Pure Vanilla JavaScript (ES6+), zero heavy external libraries.
- **Bundler & Tooling**: Vite 8+ for optimized asset compilation, minification, and hot-reload.

---

## 🌟 Key Engineering Features

### 1. Dynamic Bilingual Switching (ES / EN)
- Employs a class-based toggle selector (`es-active` in the `<body>`) to switch between languages natively via CSS rules. 
- Updates the document lang code, titles, and SEO keywords dynamically via JavaScript for search engine indexing alignment.

### 2. Glassmorphic AJAX Modal Loader
- Uses asynchronous `fetch` APIs to query and inject standalone sub-pages (from `/projects` and `/certifications` folders) directly inside a reusable glassmorphic details modal.
- Includes smooth fade-in animations and asynchronous loading spinner states.

### 3. SEO & Accessibility (100/100 Lighthouse Audit)
- **JSON-LD Schema Markup**: Provides structured semantic details for Google rich snippets regarding Person and ProfilePage objects.
- **Headings Consolidation**: Features a single, well-structured `<h1>` tag in the main document.
- **Keyboard Access (A11y)**: Interactive project and certification cards support tab-focus (`tabindex="0"`) and are bound to keydown events (`Enter` / `Space`), allowing mouse-free navigation.
- **Strict Security**: Implements `rel="noopener noreferrer"` across all external outbound links.

### 4. Printable CV Integration
- Features a separate `@media print` CSS layout module that hides visual background mesh glow blobs, navigation menus, and floating buttons.
- Automatically restructures the page into a clean, black-and-white, professional CV resume ready for PDF download or print.

---

## 📁 Repository Structure

```bash
├── certifications/     # Standalone detail subpages for professional credentials
├── projects/           # Standalone detail subpages for SaaS and AI systems
├── cv/                 # Offline Tailwind-based printable curriculum variations
├── assets/             # Vendor assets, icons, and themes
├── index.html          # Main portfolio entrance and print CV template
├── styles.css          # Modular layout tokens and global theme sheets
├── script.js           # Client-side dynamic loading and toggling scripts
├── sitemap.xml         # Full site map containing main routes and subpages
└── robots.txt          # SEO crawling directives
```

---

## 🛠️ Local Development & Scripts

To run the dev server or bundle the production files locally, ensure you have Node.js installed, then execute:

```bash
# Install dependencies
npm install

# Start Vite hot-reload development server
npm run dev

# Bundle optimized static build output inside /dist
npm run build
```
