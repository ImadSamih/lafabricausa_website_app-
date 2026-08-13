<div align="center">

# LA FABRICA — USA

**TRAIN WITH PURPOSE.**

The official app landing page for **La Fabrica USA**, a performance gym in Agadir, Morocco — built for people who refuse to stay the same.

![Next.js](https://img.shields.io/badge/Next.js-16.3-black?logo=next.js&logoColor=white&style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white&style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white&style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white&style=flat-square)

</div>

---

## Overview

A fast, single-page marketing site for the La Fabrica USA gym app. Dark, high-contrast, and editorial — big italic display type, lime-accented graphics, and a CSS-built phone mockup. No heavy imagery, everything is rendered in pure CSS.

Includes app store download links, legal pages, and Vercel Analytics.

## Tech Stack

- **Framework** — [Next.js 16](https://nextjs.org/) (App Router) with React 19
- **Language** — TypeScript
- **Styling** — Tailwind CSS v4 + custom global CSS
- **UI** — [shadcn/ui](https://ui.shadcn.com/) (Base UI primitives)
- **Icons** — [lucide-react](https://lucide.dev/)
- **Fonts** — Outfit & Plus Jakarta Sans (`next/font`)
- **Analytics** — `@vercel/analytics`

## Features

- Bold, responsive hero with CSS phone mockup and app-store badges
- Animated values ticker (`TRAIN WITH PURPOSE · RECOVER WITH INTENT`)
- Pure-CSS brand assets — logo mask, grid textures, sun, and phone frame
- Fully responsive, mobile-first layouts
- Accessibility-minded: `prefers-reduced-motion` support and semantic markup
- Privacy Policy & Terms of Service pages
- Dark color scheme, lime `#c8ff00` accent

## Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, analytics
│   ├── page.tsx            # Landing page (hero, ticker, footer)
│   ├── globals.css         # Design system + all page styling
│   ├── privacy-policy/     # Privacy policy page
│   └── terms-of-service/   # Terms of service page
├── components/ui/          # shadcn/ui primitives
├── lib/                    # Utilities (cn helper)
└── public/assets/          # Images (logo, store badges, phone mockup)
```

## Brand

| Token        | Value      |
| ------------ | ---------- |
| Background   | `#0f100a`  |
| Foreground   | `#f4f4ed`  |
| Card         | `#171811`  |
| Primary      | `#c8ff00`  |
| Border       | `#2c2e24`  |

## Links

- [Official Website](https://www.lafabricausa.com/)
- [Instagram — @lafabricausa](https://instagram.com/lafabricausa)

---

<div align="center">

© 2026 La Fabrica USA. All rights reserved. — **BUILD YOUR STANDARD.**

</div>
