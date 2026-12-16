# wt-store-playful: Retail Store & E-commerce, "Playful Illustrated"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the **Retail Store & E-commerce** family in the **Playful Illustrated** style: bright cheerful colours, rounded bouncy cards (`motion` + `lottie-react`), custom vector category illustrations, hover image swap on products, and zero-CLS `<HeavyEffect>` lazy-loading.

Signature moment: **Bright illustrated categories, bouncy cards; also suits pet and gift shops.**

The demo is a fictional Indian toy shop (**Tara Toy Box**, Indiranagar, Bengaluru, INR prices). Client sites and other retail niches are created by editing only `content/*.json`, `data/*.json`, `public/images/`, and theme tokens.

Frontend only. Cart, wishlist, coupons, search, and checkout are UI-only (`localStorage` / `sessionStorage`) with mock responses from `data/*.json` and `src/lib/forms.ts`.

Also read `AGENTS.md`: this project uses Next.js 16 (App Router, static export).

## Niches this template suits

Any retail store or e-commerce brand where warmth, colour, playful illustrations, and approachable merchandising drive conversions (32+ categories):

- **Toys, Kids & Gifting**: Toy shops (demo), gift shops, invitation designers, stationery shops, bookstores, party & festive hampers.
- **Pets & Nature**: Pet shops, pet supply stores, plant nurseries, florists, landscaping nurseries, organic farms, organic food stores.
- **Food, Apparel & Lifestyle**: Sweet shops and mithai stores, boutiques, clothing stores, saree shops, footwear stores, jewellery & artificial jewellery stores, watch shops, optical stores, home decor stores, handicraft stores, kitchenware stores, furniture stores, mattress stores, grocery stores, pharmacies, sports shops, electronics stores, automobile accessories stores, printing & publishing companies.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix Dialog/Sheet/Checkbox) · next/font · zod 4 · react-hook-form · `motion` (Framer Motion LazyMotion) · `lottie-react` (via `<HeavyEffect>`) · pnpm.

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor reads comes from `content/site.json`, `content/legal.json`, or `data/*.json`.
2. **All data access goes through `src/lib/data.ts`.** Server-only async getters validated by zod (`src/lib/schema.ts`). Pages and components never import JSON directly.
3. **Strict zod schemas.** `pnpm validate` (`scripts/validate-content.ts`) validates all schemas, cross-file references (`collection` slugs, `relatedSlugs`, internal links), and `/public/images` paths.
4. **Static-export safe.** `output: "export"`; dynamic routes (`/collections/[slug]`, `/product/[slug]`, `/legal/[slug]`) use `generateStaticParams` and `dynamicParams = false`.
5. **Performance budget.**
   - Above-the-fold Hero has no reveal animation (`preload` + `fetchPriority="high"` on the hero image).
   - No `backdrop-blur` on fixed/sticky elements.
   - `<LottieBadge>` uses `<HeavyEffect>` (`src/components/motion/heavy-effect.tsx`): renders a crisp static SVG poster immediately and only loads `lottie-react` near the viewport when `features.lite` is false, `prefers-reduced-motion` is off, and `saveData` is off.
   - `CartDrawer` and `QuickViewModal` are dynamically imported (`src/components/store/store-overlays.tsx`) only when opened.
   - `features.lite: true` disables bouncy card spring hover, reveal animations, and Lottie.
6. **Honest content.** Sample testimonials, team members, and stats carry `"sample": true` and show a visible "Sample" badge.

## Switching the colour preset and font pairing

- **Colour preset:** Edit `content/site.json` → `theme.colorPreset`:
  - `"tangerine"` (default): Warm sunshine cream canvas + bright coral-tangerine primary + marigold highlight. Ideal for toy shops, gift shops, sweet shops, stationery.
  - `"berry"`: Vibrant berry-plum primary + sky/mint highlights. Ideal for boutiques, invitation designers, party gifts, pet grooming & shops.
  - `"meadow"`: Fresh meadow teal-emerald primary + sunny amber highlight. Ideal for plant nurseries, organic food stores, pet supply stores, sports & outdoor shops.
  Presets are defined in `src/theme/presets.ts` and `src/theme/tokens.ts`.
- **Fonts:** Change the single export in `src/theme/fonts.ts`:
  - `./font-pairings/playful` (default): `Fredoka` rounded headings + `Nunito` body.
  - `./font-pairings/friendly`: `Baloo 2` display headings + `Quicksand` body.
  *(Only the active pairing is imported so `next/font` only preloads the active fonts.)*

## Sections

Every section in `src/components/sections/` accepts `copy` / `data` props and `SectionBaseProps` (`id`, `tone?: "default" | "surface"`). Section order per page is controlled by `content/site.json` → `pages.<page>.sections` via `SectionList` (`src/components/sections/registry.tsx`).

### Shared sections (`SHARED_SECTION_KEYS`)

| Key | Component | Props (besides `id`, `tone`) | Data source |
| --- | --- | --- | --- |
| `trustBadges` | `TrustBadgesSection` | `copy`, `badges` | `data/trust-badges.json` |
| `collections` | `CollectionsSection` | `copy`, `collections`, `learnMoreLabel` | `data/collections.json` (featured; includes `illustration` & `accentTone`) |
| `featuredProducts` | `FeaturedProductsSection` | `copy`, `products`, `viewAllLabel?`, `viewAllHref?` | `data/products.json` (featured) |
| `editorialStory` | `EditorialStorySection` | `story`, `externalLabel` | `site.json` → `blocks.editorialStory` |
| `stats` | `StatsBand` | `stats`, `title` | `data/stats.json` |
| `reviews` | `Testimonials` | `testimonials`, `sampleLabel` | `data/testimonials.json` |
| `faq` | `FaqList` | `faqs`, `headingLevel?` | `data/faqs.json` |
| `team` | `TeamGrid` | `team`, `sampleLabel` | `data/team.json` |
| `cta` | `CtaBand` | `title`, `subtitle?`, `primary`, `secondary?`, `externalLabel` | `site.json` → `blocks.cta` |

### Store UI blocks (`src/components/store/`)

| Component | Purpose | Key Props |
| --- | --- | --- |
| `ProductCard` | Bouncy rounded card with hover image swap, wishlist heart, quick view | `product`, `sizes?` |
| `QuickViewModal` | Lazy-loaded modal with variant picker, add to bag, WhatsApp ask | Reads from `useStore()` |
| `VariantPicker` | Accessible radiogroup for edition/size variants | `variants`, `selectedId`, `onSelect`, `label` |
| `CartDrawer` | Lazy-loaded slide-over mini-cart with qty controls, coupon field, checkout CTA | Reads from `useStore()` |
| `CouponField` | Mock coupon validation (`PLAY10`, `TOYBOX200`) | Reads from `useStore()` |
| `TrustStrip` | Compact 4-item trust row (safety, COD, returns, gift wrap) | `items`, `className?` |
| `WhatsAppProductButton` | Prefilled WhatsApp enquiry link for the active product & variant | `whatsappDigits`, `template`, `productTitle`, `variantLabel`, `sku`, `price`, `label` |

## Pages & routes

`/` · `/shop` · `/collections` · `/collections/[slug]` · `/product/[slug]` · `/checkout` · `/order-success` · `/wishlist` · `/search` · `/about` · `/faq` · `/contact` · `/legal/[slug]` (`privacy-policy`, `terms-and-conditions`, `returns`, `shipping`) · `404`

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | Business info, `business.category`, contact/address/hours, nav, footer, `theme.colorPreset`, `features`, `store` config (currency, shipping thresholds, `sizeChart`, `trustStrip`, `whatsappProductTemplate`), `blocks`, `pages`, `ui.store` labels |
| `content/legal.json` | Privacy, terms, returns (`slug: "returns"`), and shipping (`slug: "shipping"`) templates |
| `data/collections.json` | Store collections (`slug`, `title`, `subtitle`, `description`, `image`, `illustration`, `accentTone`, `featured`) |
| `data/products.json` | Product catalogue (`slug`, `sku`, `title`, `collection`, `category`, `price`, `images` >= 2, `variants` with `edition`/`size`, `specs`, `description`, `care`) |
| `data/coupons.json` | Promo codes (`code`, `type`, `value`, `minOrder`, `label`) |
| `data/trust-badges.json` | 4 trust highlights shown on Home |
| `data/testimonials.json` | Customer reviews (`sample: true` until real) |
| `data/faqs.json` | Store FAQs |
| `data/stats.json`, `data/team.json` | Brand numbers and team (`sample: true` until real) |
| `public/images/` | Optimised WebP images (run `pnpm images` to convert JPG/PNG) |
