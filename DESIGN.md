# Design Brief

## Tone & Differentiation
Futuristic gaming showcase — bold, confident, immersive. Premium dark aesthetic with electric neon accents used sparingly on interactive elements and highlights. Sharp geometric forms signal precision; zero soft rounded corners.

## Palette

| Token | OKLCH | Purpose |
| --- | --- | --- |
| background | `0.1 0 0` | Deep charcoal base |
| foreground | `0.96 0 0` | High-contrast white text |
| card | `0.14 0 0` | Elevated surfaces |
| primary | `0.54 0.22 263` | Cyan accent (neon highlight) |
| accent | `0.64 0.28 283` | Magenta pop (CTAs, active states) |
| border | `0.22 0 0` | Subtle dividers |
| destructive | `0.65 0.19 22` | Error/alert red |

## Typography
**Display:** Bricolage Grotesque — bold, geometric, gaming-forward heading hierarchy
**Body:** General Sans — modern, clean, readable body copy and labels
**Mono:** Geist Mono — code and technical content

## Elevation & Depth
Layered via borders (thin 1-2px), not diffuse shadows. Cards use `border-border` with `bg-card`. Interactive elements get thin `border-accent` on hover. Neon glow (`box-shadow: 0 0 20px oklch(var(--accent) / 0.3)`) only on active/hover states for buttons and game cards.

## Structural Zones

| Zone | Treatment | Purpose |
| --- | --- | --- |
| Header/Nav | `bg-card` with `border-b-border` | Navigation anchoring |
| Hero | `bg-background` full-width | Game showcase hero image |
| Content cards | `bg-card border-border` or `border-accent` on hover | Game tiles, news sections |
| Footer | `bg-card border-t-border` | Subtle footer grounding |

## Spacing & Rhythm
Mobile-first: `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px). Card grid uses 2 columns mobile, 3 at md, 4 at lg. Gutters: 16px mobile, 24px desktop. Vertical rhythm via `gap-6` / `gap-8`.

## Component Patterns
**Buttons:** `.gaming-button` — uppercase display font, accent background, border, sharp corners, hover glow.
**Cards:** `.gaming-card` — minimal border, hover transition to `.neon-border` (accent border + glow).
**Navigation:** Simple horizontal list, active item underline in accent color.
**Text:** High contrast foreground on background; secondary text via `text-muted-foreground`.

## Motion
`.transition-smooth` (0.3s cubic-bezier) on all interactive elements. Hover: border + glow fade-in. No bouncing or playful easing — professional, direct.

## Constraints
- No gradients, no diffuse shadows, no rounded buttons.
- Neon accents reserved for CTAs and active states only.
- Sharp corners (`rounded-sm` / 4px max) enforce gaming aesthetic.
- All colors via CSS variables; no hardcoded hex or rgb values in components.
- Dark mode only (no light mode variant needed).

## Signature Detail
Electric cyan primary accent (`0.54 0.22 263`) paired with magenta secondary (`0.64 0.28 283`) creates high-energy gaming vibe. Thin, sharp borders with glowing borders on interactive hover signal premium, responsive experience.
