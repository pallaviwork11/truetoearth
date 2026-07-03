# Ochre — Build Plan

A warm, editorial, premium product-discovery site. Calm, chic, magazine-like. Every visual token from your spec is treated as a hard constraint.

## Design system (src/styles.css)

Replace the default shadcn tokens with the Ochre palette (all in oklch, mapped via `@theme inline`):

- `--background` → cream `#FBF7F0`
- `--foreground` → warm charcoal-brown `#3A322B`
- `--primary` → ochre `#D89B4A` (buttons, links, CTAs)
- `--secondary` → terracotta `#C06B4F`
- `--accent` → blush `#F0DDD6` (used sparingly: tag pills, hover states)
- `--muted` → soft cream tint of background
- `--card` → white, with a soft shadow token `--shadow-soft`
- `--eco` → sage `#8A9A7B` (only for checkmarks / leaf icon)
- `--radius` → `1rem` (16px)

Fonts loaded via `<link>` in `__root.tsx` head:
- Headlines: **Fraunces** (high-contrast serif, weights 400/500/600, optical size on)
- Body: **Inter** (400/500/600)

Register `--font-serif` and `--font-sans` in `@theme` so `font-serif` / `font-sans` utilities work.

## Routes

```
src/routes/
  __root.tsx          # header + footer shell, font links, updated meta
  index.tsx           # Landing
  skincare.tsx        # Category page
  shoes.tsx           # Category page
  about.tsx           # Editorial trust page
```

Each route sets its own `head()` with unique title + description + og tags. Header nav: Ochre wordmark (serif) · Skincare · Shoes · About. Footer: mission one-liner + About + contact email.

## Reusable components

`src/components/ProductCard.tsx` — the core reusable unit. Props:
```ts
{ image, brand, name, priceBand: '€'|'€€'|'€€€',
  tags: { label, tone: 'materials'|'value'|'labor'|'allrounder' }[],
  facts: { materials, certification, madeIn },
  whyPicked: string, shopUrl: string }
```
Layout: rounded image left (stacks on mobile), serif brand+name, price band right-aligned, tag pills row (ochre / terracotta / blush backgrounds with charcoal text), three-fact row separated by center dots, italic serif "Why we picked it" line, ochre "Shop →" button opening in new tab (`target="_blank" rel="noopener"`).

Other small components:
- `SiteHeader`, `SiteFooter` (used in `__root.tsx`)
- `CategoryTile` (active vs. "Coming soon" greyed variant with ribbon)
- `HowItWorksStep`
- `EmailSignupBand` (blush background, client-side only — captures email into local state and shows a thank-you; no backend)

## Landing page composition

1. Hero — centered, generous top padding. Big Fraunces headline "The genuinely better versions of things you already buy". Charcoal subtext. Ochre CTA "Find your swap" scrolling to the category grid.
2. "How it works" — 3 numbered steps in a row (stack on mobile), serif numerals, thin divider.
3. Category grid — 5 tiles: **Skincare** and **Shoes** active (link to routes, hover lift); **Clothing, Bags, Food** greyed with small blush "Coming soon" ribbon.
4. Email signup band — full-width blush `#F0DDD6` section, serif heading "One better swap a week", inline email input + ochre submit.
5. Footer.

## Category pages (Skincare, Shoes)

Short italic serif intro line, then 5 stacked `ProductCard`s with comfortable vertical spacing (space-y-8). Placeholder product imagery generated via `imagegen` (warm editorial still-life style, cream background) — one per product, saved under `src/assets/`.

## About page

Editorial long-form: intro paragraph, then four sections — **Materials**, **Certifications**, **Labor ethics**, **Durability** — each with a serif subhead and warm prose explaining the selection criteria. Narrow max-width (~640px) for readability. Small sage leaf icon accents.

## Responsiveness

- Hero headline scales via `text-4xl sm:text-5xl md:text-7xl`.
- Category grid: 1 col mobile → 2 col sm → 3 col md.
- Product card: image stacks above text on mobile, side-by-side from `sm:` up. Uses the `grid-cols-[minmax(0,1fr)_auto]` pattern for the brand-row + price-band.
- Generous padding scales down but never feels cramped.

## Technical notes

- All colors via semantic tokens — no hardcoded hex in components.
- Soft shadow utility: `shadow-[0_8px_30px_-12px_rgba(58,50,43,0.12)]` exposed as `shadow-soft` via a small `@utility` in styles.css.
- No backend, no auth — email signup is UI-only (local state + toast). Can be wired to Lovable Cloud later.
- Placeholder images generated once and imported; five per category = 10 images total, plus one hero still-life.

## Out of scope (this pass)

- Real email capture / database
- Actual affiliate link tracking
- Search / filtering on category pages
- Admin editing UI

Approve and I'll build it.