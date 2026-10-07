# Portfolio — Marc Angelo N. Palomares

Personal portfolio site of **Marc Angelo N. Palomares**, a Computer Science student at Gordon College. It showcases featured projects (SmartScribe, Drip Fit Co., Serenote, LinkGuard, LingkodBayan), technical skills, and a contact form.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) components (Radix UI)
- [next-themes](https://github.com/pacocoursey/next-themes) for dark/light mode
- [nodemailer](https://nodemailer.com/) for the contact form
- [Vercel Analytics](https://vercel.com/analytics)

## Features

- **SEO-ready**: full metadata (OpenGraph/Twitter cards, canonical URL), `sitemap.ts`, `robots.ts`, and JSON-LD `Person` structured data, plus a favicon (`app/icon.svg`).
- **Scroll-reveal animations** driven by a single `IntersectionObserver` (`components/scroll-reveal.tsx`). Content stays visible without JavaScript and when the user prefers reduced motion.
- **Scroll-spy navigation** that highlights the active section, with an accessible mobile menu.
- **Dark / light theme toggle** (defaults to dark) with no hydration mismatch.
- **Accessible**: skip-to-content link, visible focus outlines, ARIA roles on form feedback, `prefers-reduced-motion` support.
- **Contact form** backed by a server action with input validation, length limits, and HTML-escaped email output.

## Getting started

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> `--legacy-peer-deps` is required because `vaul` (used by the shadcn drawer component) declares peer support only up to React 18, while this project uses React 19.

## Environment variables

The contact form (`app/actions/send-email.ts`) needs SMTP credentials in `.env.local`:

```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your@email.com
SMTP_PASS=your-password
```

Without them the rest of the site works fine — only form submission will fail.

## Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the development server   |
| `npm run build`   | Production build               |
| `npm run start`   | Serve the production build     |

## Project structure

```
app/                 # App Router: layout (metadata/JSON-LD), page, API actions, sitemap/robots
components/          # Sections: hero, about, projects, skills, contact, footer, navigation
components/ui/       # shadcn/ui primitives
public/              # Project screenshots and assets
```
