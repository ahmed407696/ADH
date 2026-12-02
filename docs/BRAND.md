# ADI HASH — Brand Identity Guidelines (Phase 2)

## 1. Logo

**Concept:** A flat-top **hexagon** (engineering, power cells, precision) enclosing a geometric **lightning bolt** (energy, electricity, instant power). The hexagon's six faces also evoke a "hash" grid — tying to the brand name.

**Files**
- `public/logo.svg` — full lockup (mark + wordmark), light-background variant.
- `public/favicon.svg` — mark on a dark rounded square.
- React component: `src/components/brand/Logo.tsx` — supports `variant: "dark" | "light"` and `hideWordmark`.

**Clear space:** at least the height of the hexagon on every side.
**Minimum size:** 28 px height on screen; never place on conflicting backgrounds.

## 2. Color system

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0B0F14` | Near-black charcoal — primary dark surfaces, text on light |
| `ink-soft` | `#141A22` | Slightly lifted dark panels |
| `ink-muted` | `#4A5568` | Muted text, borders on dark |
| `silver` | `#F4F6F9` | Light backgrounds, cards on dark |
| `white` | `#FFFFFF` | Text on dark, lightest surfaces |
| `brand` | `#2E7BFF` | Electric blue — primary accent, CTAs, links |
| `brand-bright` | `#22D3EE` | Electric cyan — gradients, glow accents |
| `brand-deep` | `#1B4FD8` | Deep blue — hover states, gradient ends |

Gradient: `linear-gradient(135deg, #2E7BFF, #22D3EE)` for the bolt, hero glows, and CTA hover.

## 3. Typography

| Role | Font | Notes |
|---|---|---|
| Display / headings | **Sora** (700–800) | Geometric, technical, premium |
| Body / UI | **Inter** (400–600) | Highly legible, international |
| Numbers / specs | tabular figures (Inter) | Datasheet tables align |

Both are self-hosted via `next/font` (no runtime external requests, no layout shift).

## 4. Design language

- **Premium industrial + futuristic tech.** Deep charcoal canvases, metallic silver cards, electric-blue energy accents.
- **Subtle gradients and glows** (radial blue glow behind hero, grid textures), never flat primary colors.
- **Rounded-but-precise corners** (12–20 px), generous spacing scale.
- **Restrained motion**: 200–400 ms easing curves, scroll-reveal fades, hover lifts. No heavy parallax.
- **Spec-forward**: datasheet tables in clean grids with tabular numbers.
- **Accessibility**: all text meets WCAG AA contrast; focus states visible; motion respects `prefers-reduced-motion`.

## 5. Photography direction

- Dark, dramatic, high-detail generator photography on charcoal backgrounds.
- Rim lighting in electric blue where possible.
- Real generator imagery: open canopy gensets, control panels, industrial installations.
- All sample product imagery is AI-generated placeholder and must be replaced with real product photos before launch.
