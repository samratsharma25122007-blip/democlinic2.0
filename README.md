# ClinicSell — Design Preview

A single-section design preview for **ClinicSell**, a modern multi-specialty
clinic website. This is an intentionally limited teaser (hero section only)
built to showcase the visual direction — the animated "liquid glass" look over
a live background, with staggered slide-in reveals on load.

> This is a preview, not the full product. The complete website includes
> services, doctor profiles, patient testimonials, an appointment booking flow,
> and more.

## Stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) + `tw-animate-css`
- [lucide-react](https://lucide.dev) icons

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # serve the production build
```

## Structure

```
src/
├── components/
│   ├── ui/
│   │   └── liquid-glass.tsx   # the liquid-glass component (kept verbatim)
│   └── landing/
│       ├── background.tsx     # fixed animated background + glass SVG filter
│       ├── glass.tsx          # glass primitives (GlassPanel, GlassChip)
│       ├── navbar.tsx         # brand mark only
│       ├── hero.tsx           # the hero section
│       └── index.tsx          # assembles the preview
├── lib/utils.ts
├── App.tsx
├── index.css
└── main.tsx
```
