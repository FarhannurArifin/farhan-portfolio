# Farhannur Arifin — Portfolio

Personal portfolio website: projects, journey, education, hobby stories, and a visitor comment wall.

**Live:** https://farhanarifin.pages.dev

![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?logo=greensock&logoColor=black)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare%20Pages-F38020?logo=cloudflarepages&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-100%20%2F%20100%20%2F%20100%20%2F%20100-0cce6b?logo=lighthouse&logoColor=white)

![Portfolio preview](public/img/karya/portofolio-desktop.webp)

## Features

- **Scroll-driven opener** with a layered parallax photo.
- **Projects** shown in laptop + phone mockups using real screenshots.
- **Learn the stack**: every tech chip opens a beginner-friendly page (`/teknologi/<name>`) explaining what it is, its main parts, what it is for, a code example, and links to the official docs.
- **Journey** as a 3D photo tunnel: photos fly toward the camera as you scroll.
- **Education** timeline that highlights the item you are reading.
- **Hobby stories** in an Instagram-style viewer (tap, hold to pause, swipe down to close).
- **Visitor comments** stored in Cloudflare D1, with optional profile photo (crop & zoom before upload).
- Dark / light theme via a pull-cord switch, custom cursor on desktop, smooth scroll (Lenis).
- Accessible and fast: Lighthouse 100 on mobile, respects `prefers-reduced-motion`, works without JavaScript.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | [Astro](https://astro.build) (static output) + TypeScript |
| Styling | Plain CSS with design tokens (`src/styles/tokens.css`) |
| Motion | GSAP ScrollTrigger, Lenis, CSS scroll-driven animations |
| Backend | Cloudflare Pages Functions (`functions/api`) |
| Database | Cloudflare D1 (SQLite) — migrations in `migrations/` |
| Hosting | Cloudflare Pages |

## Project structure

```text
.
├── functions/api/        # Serverless API (comments, photo upload)
├── migrations/           # D1 database schema
├── public/               # Static files: images, fonts, theme script
└── src/
    ├── components/       # Reusable UI (Story viewer, Icons, Header…)
    │   └── beranda/      # Home page sections (Hero, Projects, Journey…)
    ├── content/          # Site text (situs.ts) & tech lessons (teknologi.ts)
    ├── layouts/          # Page shell (<head>, nav, scripts)
    ├── pages/            # Routes: /, /hobi/[slug], /teknologi/[slug]
    ├── scripts/          # Client-side interactions (TypeScript)
    └── styles/           # Design tokens & global CSS
```

## Run locally

Requirements: Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
```

To test the comment API with a local D1 database:

```bash
npx wrangler pages dev dist
```

## Deploy

```bash
npm run deploy     # build + upload to Cloudflare Pages
```

## Credits

- Technology logos: [Simple Icons](https://simpleicons.org) (CC0).
- Built with AI-assisted ("vibe") coding.

## License

© Farhannur Arifin. All rights reserved.
The code is public so you can read and learn from it. Personal photos, text, and branding may not be reused.
