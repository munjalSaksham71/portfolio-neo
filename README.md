# Saksham Munjal — Portfolio

A cinematic, editorial-dark portfolio built around scroll-pinned narrative,
WebGL atmosphere, and magnetic micro-interactions. Designed to feel like a
publication; engineered to load like a static site.

## Stack

- **Next.js 15** (App Router, RSC, static)
- **TypeScript** + **Tailwind CSS v3**
- **motion** (framer-motion v11) — component motion, layout, gestures
- **GSAP** + **ScrollTrigger** — scroll-pinned sequences and word-by-word reveals
- **Lenis** — buttery smooth scroll
- **OGL** — lightweight WebGL for the hero gradient mesh shader
- **lucide-react** — icons
- Fonts: **Instrument Serif** (display, italic) + **Geist Sans** + **Geist Mono**

## Design tokens

| Token | Value |
| --- | --- |
| `bg_base` | `#0A0A0F` (rich near-black, warm-leaning) |
| `bg_surface` | `#12121A` |
| `text_primary` | `#F2EFE9` (warm cream — never pure white) |
| `text_secondary` | `#8B8B94` |
| `accent_molten` | `#FF5E1A` (single hero accent) |
| `accent_glow` | `#FFB57A` (radial gradient blooms) |
| `accent_electric` | `#6EE7FF` (used sparingly) |

A subtle SVG film-grain overlay sits at ~6% opacity on every surface for the
editorial texture.

## Sections

1. **Intro Loader** — name peel reveal, sessionStorage gated
2. **Hero** — OGL liquid gradient mesh (mouse-reactive), split-text name reveal,
   magnetic CTAs, live Bengaluru clock
3. **Tech Marquee** — infinite scroller, pauses on hover
4. **About** — scroll-pinned word-by-word bio reveal, tilting portrait, four
   operating principles
5. **Impact Stats** — count-up serif numbers triggered on view
6. **Experience** — scroll-pinned timeline with crossfading cards and parallax
   aurora
7. **Selected Work** — vertical scroll converts to horizontal; 3D-tilt project
   cards with full-screen case-study modal
8. **Skills Bento** — asymmetric grid with hover elevation
9. **Contact** — massive serif CTA, magnetic socials, Bengaluru clock, footer

A custom dot+ring cursor with `mix-blend-difference` follows the pointer on
fine-pointer devices and morphs into contextual labels (`Open`, `View case`,
`Close`).

## Accessibility & motion

- All heavy motion gates behind `prefers-reduced-motion: reduce` (Lenis, OGL,
  ScrollTrigger pins, count-up animations all bail to fades / static states)
- Visible molten focus ring on every interactive
- Semantic landmarks (`header`, `main`, `section[aria-label]`, `footer`)
- Skip-to-content link as the first focusable element
- Custom cursor disabled on coarse pointers (touch)

## Develop

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build

```bash
npm run build
npm run start
```

## Deploy

This repo is Vercel-ready (`vercel.json` ships sane security headers and
caching for `/resume.pdf`). Push to a GitHub repo, import in Vercel, done.

```bash
vercel --prod
```

## Project structure

```
app/                 # routes, fonts, metadata, robots/sitemap
components/
  cursor/            # custom dot + ring cursor
  loader/            # intro loader
  nav/               # sticky nav with scroll progress
  hero/              # OGL shader + hero composition
  marquee/           # infinite tech strip
  about/             # pinned bio + portrait tilt
  stats/             # count-up impact numbers
  experience/        # pinned timeline
  work/              # horizontal-scroll projects + modal
  skills/            # bento grid
  contact/           # contact section + local clock
  ui/                # shared primitives (magnetic button, split text, etc.)
data/                # experience, projects, skills (typed)
lib/                 # hooks, utils, motion presets
public/              # resume.pdf, portrait.png
```

## Customizing

- Update `data/experience.ts`, `data/projects.ts`, and `data/skills.ts` to
  reflect new roles, work, or tooling.
- Swap `public/portrait.png` and `public/resume.pdf` with your own.
- Tweak palette in `tailwind.config.ts` and `app/globals.css` together.

## License

© 2026 Saksham Munjal — personal use only. Code released under MIT for
reference.
