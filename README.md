# My Portfolio Website 🚀

A modern, interactive 3D portfolio website built with React, TypeScript, Three.js, and GSAP.

![Portfolio Preview](public/images/preview.png)

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Build tool & dev server |
| **Three.js / R3F** | 3D graphics & WebGL |
| **GSAP** | Animations |
| **WebGL** | GPU-accelerated rendering |

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** v18 or higher → [Download](https://nodejs.org/)
- **npm** v9 or higher (comes with Node.js)

Verify your installation:
```bash
node -v
npm -v
```

---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

The site will be available at **http://localhost:5173** (or the next available port).  
It is also exposed on your local network — the terminal will show the exact URLs.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local dev server with hot-reload |
| `npm run build` | Type-check and build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check code quality |

---

## ⚠️ GSAP Plugin Note

This repo uses **GSAP Trial plugins** (`gsap-trial`) so the code runs locally without a GSAP Club membership.

> **The trial build adds a banner and cannot be used for public hosting.**  
> To deploy publicly, replace `gsap-trial` with a licensed GSAP Club install.  
> See: [GSAP Installation Docs](https://gsap.com/docs/v3/Installation/)

---

## Project Structure

```
portfolio/
├── public/          # Static assets (images, 3D models, fonts)
├── src/             # Source code
│   ├── components/  # React components
│   ├── assets/      # Imported assets
│   └── main.tsx     # App entry point
├── index.html       # HTML entry point
├── vite.config.ts   # Vite configuration
└── tsconfig.json    # TypeScript configuration
```

---

## License

This project is open source and available under the [MIT License](LICENSE).
