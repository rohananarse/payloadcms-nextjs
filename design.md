# Sampada Engineering - Design System

## Project Overview

**Project Name:** Sampada Engineering Digital Evolution  
**Framework:** Next.js 14+ (App Router)  
**Styling:** Tailwind CSS v3  
**Language:** TypeScript (strict mode)

---

## Design Tokens

### Colors

#### Primary Colors
- `primary_container`: `#ff6b00`
- `on_primary_fixed_variant`: `#7a3000`
- `inverse_primary`: `#a04100`
- `primary_fixed`: `#ffdbcc`
- `primary_fixed_dim`: `#ffb693`

#### Surface Colors (Dark Mode)
- `surface`: `#131313` — Main background
- `surface-container`: `#20201f` — Card backgrounds
- `on-surface`: `#e5e2e1` — Text on dark surfaces

#### Accent Colors
- `primary`: `#ffb693` — Orange accent
- `secondary`: `#b8c8da` — Steel blue
- `tertiary`: `#ffb4ac` — Red accent

### Typography

#### Headline Md
- Family: Hanken Grotesk
- Size: 32px
- Weight: 600
- Line Height: 40px

#### Label Caps
- Family: JetBrains Mono
- Size: 12px
- Weight: 500
- Line Height: 16px

#### Display Lg
- Family: Hanken Grotesk
- Size: 64px
- Weight: 800
- Line Height: 72px

#### Body Lg
- Family: Inter
- Size: 18px
- Weight: 400
- Line Height: 28px

#### Headline Lg Mobile
- Family: Hanken Grotesk
- Size: 32px
- Weight: 700
- Line Height: 40px

#### Body Md
- Family: Inter
- Size: 16px
- Weight: 400
- Line Height: 24px

#### Headline Lg
- Family: Hanken Grotesk
- Size: 48px
- Weight: 700
- Line Height: 56px


### Spacing Scale

- `base`: `8px` — Base spacing unit
- `xs`: `8px` — Extra small
- `sm`: `16px` — Small
- `md`: `24px` — Medium
- `lg`: `32px` — Large
- `xl`: `48px` — Extra large
- `2xl`: `64px` — 2X large

### Border Radius

- `sm`: `4px`
- `md`: `8px`
- `lg`: `12px`
- `full`: `9999px`

---

## Component Library

### Navbar

**Stitch Element:** Top Navigation  
**Screens:** All 4  
**File:** components/layout/Navbar.tsx

---

### Footer

**Stitch Element:** Footer Navigation  
**Screens:** All 4  
**File:** components/layout/Footer.tsx

---

### HeroSection

**Stitch Element:** Hero Banner  
**Screens:** Home  
**File:** components/sections/HeroSection.tsx

---

### CTASection

**Stitch Element:** Call to Action  
**Screens:** Home, Capabilities  
**File:** components/sections/CTASection.tsx

---

### FeaturesSection

**Stitch Element:** Features Grid  
**Screens:** Capabilities, Products  
**File:** components/sections/FeaturesSection.tsx

---

### Button

**Stitch Element:** Primary/Secondary Button  
**Screens:** All 4  
**File:** components/ui/Button.tsx

---

### Badge

**Stitch Element:** Status Badge  
**Screens:** All 4  
**File:** components/ui/Badge.tsx

---

### Card

**Stitch Element:** Feature/Product Card  
**Screens:** All 4  
**File:** components/ui/Card.tsx

---

### Input

**Stitch Element:** Form Input  
**Screens:** Contact  
**File:** components/ui/Input.tsx

---

### SectionHeader

**Stitch Element:** Section Title & Desc  
**Screens:** All 4  
**File:** components/ui/SectionHeader.tsx

---

## Routes & Pages

| Page | Route | File |
|---|---|---|
| Home | `/` | `app/page.tsx` |
| Capabilities | `/capabilities` | `app/capabilities/page.tsx` |
| Products | `/products` | `app/products/page.tsx` |
| Contact | `/contact` | `app/contact/page.tsx` |

---

## Layout

### Desktop
- Width: 1280px max
- Columns: 12
- Gutter: 24px
- Margins: 64px (left/right)

### Mobile
- Width: 100%
- Columns: 4
- Gutter: 16px
- Margins: 20px (left/right)

### Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## Responsive Behavior

- **Mobile-first approach** using Tailwind's responsive prefixes
- **Hamburger menu** on mobile, full nav on `md:` and up
- **Grid layouts:** 1 column mobile → 2 columns tablet → 3+ columns desktop
- **Images:** Always use `next/image` with responsive sizes

---

## Dark Mode

- Primary Background: `#131313`
- Surface Containers: `#20201f` to `#353535`
- Text: `#e5e2e1` (high contrast white)
- Accents: Safety Orange `#ff6b00`

---

## Key Features

1. **Precision Typography** — Bold Hanken Grotesk for headlines, clean Inter for body
2. **Dark Industrial Aesthetic** — Deep charcoal base with safety orange highlights
3. **Responsive Grid System** — 12-column desktop, 4-column mobile
4. **Glass Morphism** — Subtle blur effects for depth
5. **Accessibility First** — High contrast, clear hierarchy, semantic HTML

---

## Implementation Notes

- **No inline styles** — Use Tailwind tokens only
- **No hardcoded colors** — Define in `tailwind.config.ts`
- **No <img> tags** — Always use Next.js `<Image>`
- **No <a> tags** — Always use Next.js `<Link>`
- **TypeScript strict** — All files are `.tsx` with proper typing
- **Components as modules** — One component per file, export as default
