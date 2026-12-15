# wt-store-luxury

Web Tattva foundation template for **Retail Store & E-commerce** in the **Minimal Luxury** style (demo: **Kaveri Atelier**, a Jaipur fine jewellery house).

## Features

- **Minimal Luxury Aesthetic**: Serif headings (`Cormorant Garamond` / `Playfair Display`), warm alabaster palette, generous whitespace, and editorial product photography with slow hover zoom & image swap.
- **3 Colour Presets & 2 Font Pairings**: Switch between `champagne`, `emerald`, and `obsidian` in `content/site.json` (`theme.colorPreset`), and `editorial` or `modern` fonts in `src/theme/fonts.ts`.
- **Complete Storefront Pages**:
  - Home (configurable section order via `site.json`)
  - Shop (category & metal filters, sorting, pagination)
  - Collections & Collection Detail pages
  - Product Detail (interactive image zoom gallery, variant picker, size guide, WhatsApp "Ask about this product", trust strip, specs/care, related products)
  - Slide-over Cart Drawer with quantity controls & promo codes (`HERITAGE10`, `ATELIER2500`)
  - Checkout UI (address, delivery method, mock payment step) & Order Success
  - Wishlist, Instant Search, About, FAQ, Contact, and Policy pages (`/legal/shipping`, `/legal/returns`, `/legal/privacy-policy`, `/legal/terms-and-conditions`)
- **Static Export & Performance**: Built for Next.js 16 static export (`output: "export"`), `features.lite` mode, `prefers-reduced-motion` support, and lazy-loaded modals/drawers.

## Commands

```bash
pnpm install
pnpm dev          # Start local dev server
pnpm validate     # Validate all JSON content & cross-file references
pnpm lint         # Run ESLint
pnpm typecheck    # Run Next typegen + TypeScript check
pnpm build        # Validate + static export to out/
pnpm preview      # Serve out/ locally
pnpm images       # Convert JPG/PNG in public/images/ to optimised WebP
```

## Screenshots

- `docs/screenshots/desktop.png` — Desktop Home & Editorial Product Grid
- `docs/screenshots/mobile.png` — Mobile (360px) Shop & Navigation
- `docs/screenshots/interaction.png` — Product Detail / Cart Drawer interaction
