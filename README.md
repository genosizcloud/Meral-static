# Meral Exports & Imports Pvt. Ltd. — Corporate Website

Official corporate website for **Meral Exports & Imports Pvt. Ltd.** (Kochi, Kerala, India).

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript + React 19
- **Styling:** Tailwind CSS v4 (`@theme inline` design tokens in `src/app/globals.css`)
- **3D & Motion:** Three.js + React Three Fiber + Drei (`/our-brands` interactive sphere), Framer Motion
- **Data Visualization:** D3 (`d3-geo`, `d3-selection`, `d3-zoom`) + TopoJSON (`world-atlas`)
- **Email Delivery:** `POST /api/inquiry` via Resend API or SMTP (`nodemailer`)
- **Fonts:** `Syne` (`next/font/google`) and `Manrope` (`public/fonts/manrope-variable.woff2`)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables (copy `.env.example` to `.env.local` for local enquiry emails):
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Validation commands:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

## Key Routes

- `/` — Corporate homepage (`HeroSlider`, business verticals, product slider, `WhyMeralSection`, `WorldMap`)
- `/products` & `/products/catalog` — Frozen & Dried categories and full 53-product export catalogue
- `/products/[category]/[slug]` — Individual product specification pages (SSG)
- `/our-brands` — Interactive 3D Product Universe (`Taste n Pick` & `Vanameya`)
- `/global-presence` — Export corridors & interactive world trade map
- `/about`, `/blog`, `/contact` — Corporate overview, trade briefings, WhatsApp (`+91 9495965955`), and Trade RFQ form

See [DEPLOYMENT_READINESS.md](./DEPLOYMENT_READINESS.md) for Vercel deployment and environment variable instructions.
