# MeiMei — Portfolio

A single-page creative-director portfolio, adapted from the **MeiMei Academy** design.
Same visual system (deep-navy dark theme + warm-cream light theme, sticky sidebar rail,
sectioned scroll, count-up stats, marquee), reframed from a course landing page into a
portfolio.

## Stack

- **React 18 + TypeScript** (Vite)
- **Tailwind CSS v3** — the original design tokens are ported as CSS variables in
  [`src/index.css`](src/index.css) and exposed to Tailwind in [`tailwind.config.js`](tailwind.config.js),
  so the dark/light switch (and 5 latent color palettes) stay fully declarative.
- **Framer Motion** — scroll reveals ([`Reveal`](src/components/Reveal.tsx)), the hero
  stagger, the count-up stats ([`Counter`](src/components/Counter.tsx)), the marquee loop,
  and the animated gallery filter.
- **shadcn-style UI** — [`Button`](src/components/ui/button.tsx),
  [`Input`](src/components/ui/input.tsx), [`Textarea`](src/components/ui/textarea.tsx) and a
  Radix [`Select`](src/components/ui/select.tsx), all themed to the design tokens.
- **lucide-react** — all icons.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the build
```

## Where to make it yours

- **Projects** — [`src/lib/data.ts`](src/lib/data.ts) (`projects`, `caseStudies`,
  `services`, `capabilities`, `packages`, `testimonials`). Swap copy + images.
- **Images** — `public/images/*` were extracted from the source design. Drop in your own.
- **Contact delivery** — [`src/components/sections/Contact.tsx`](src/components/sections/Contact.tsx)
  has a marked `handleSubmit` placeholder (see the "Decision point" comment) — wire it to a
  mailto:, Formspree, Resend, or your own API.
- **Identity** — brand name lives in `Sidebar.tsx` / `Contact.tsx`; nav in `data.ts`.
