# wt-store-playful

Web Tattva foundation template for the **Retail Store & E-commerce** family in the **Playful Illustrated** style.

- **Demo niche:** Tara Toy Box (toy shop in Indiranagar, Bengaluru; INR pricing)
- **Visual style:** Bright illustrated categories, bouncy spring cards (`motion` + `lottie-react` via `<HeavyEffect>`), rounded typography (`Fredoka` + `Nunito`), and 3 colour presets (`tangerine`, `berry`, `meadow`)
- **Also suits:** Pet shops, gift shops, sweet shops, stationery, bookstores, plant nurseries, boutiques, and 30+ retail niches

## Screenshots

| Desktop (`1440×900`) | Mobile (`360×800`) | Key Interaction (Quick View / Cart) |
| --- | --- | --- |
| ![Desktop](docs/screenshots/desktop.png) | ![Mobile](docs/screenshots/mobile.png) | ![Interaction](docs/screenshots/interaction.png) |

## Quick Start

```bash
pnpm install
pnpm validate
pnpm dev
```

## Scripts

- `pnpm dev` — Start local development server
- `pnpm validate` — Validate `content/*.json` and `data/*.json` with Zod + cross-file checks
- `pnpm lint` — Run ESLint
- `pnpm typecheck` — Run Next.js typegen + TypeScript strict check
- `pnpm build` — Validate and build static export to `out/`
- `pnpm images` — Convert `.jpg`/`.png` files in `public/images/` to WebP
