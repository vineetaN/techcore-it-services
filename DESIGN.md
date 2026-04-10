# Design Brief

## Direction & Tone
Premium tech B2B corporate — professional, trustworthy, confident. Like Linear's enterprise aesthetic: refined, intentional, minimal ornamentation. Dark-mode first with electric cyan accents and subtle depth.

## Color Palette
| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Primary | `0.55 0.08 260` steel blue | `0.65 0.14 260` bright navy | CTAs, primary UI, headlines |
| Secondary | `0.7 0.06 255` cool slate | `0.5 0.08 260` deeper blue | Supporting elements, secondary CTAs |
| Accent | `0.68 0.12 190` electric cyan | `0.72 0.18 190` bright cyan | Highlights, glow effects, focus states |
| Background | `0.98 0 0` near-white | `0.08 0.01 267` near-black | Page background, safe space |
| Card | `0.96 0 0` light grey | `0.14 0.02 267` elevated surface | Elevated surfaces, cards, modals |

## Typography
| Tier | Font | Weight | Size | Usage |
|------|------|--------|------|-------|
| Display | Bricolage Grotesque | 700 | 48–64px | Hero headline, section titles |
| Body | General Sans | 400 | 14–16px | Body copy, labels, descriptions |
| Mono | system monospace | 400 | 12–14px | Code, stats, technical content |

## Elevation & Depth
**Light:** Subtle shadows, minimal depth variation.  
**Dark:** Layered backgrounds (bg: 0.08, card: 0.14, elevated: 0.2) with 1px borders at 50% opacity. Glow accents on hover/focus (0–30px blur with accent color at 0.3–0.5 opacity).

## Structural Zones
| Zone | Background | Border | Shadow | Notes |
|------|-----------|--------|--------|-------|
| Hero | Gradient (primary→accent) | None | Subtle glow | Full-width, animated background orbs optional |
| Header | Card surface | Border-b (30% opacity) | Elevated-sm | Sticky, transparent in light mode |
| Content sections | Alternating (bg, card+10%, bg) | None | Elevated-md on cards | 16px padding between sections |
| Footer | Card surface | Border-t (30% opacity) | None | Slightly elevated from bg |

## Component Patterns
- **Service/Feature Cards:** surface-elevated, 8px radius, icon area, title, description. Hover: scale(1.02), glow-accent. Stagger animation on scroll.
- **CTAs:** Primary bg with gradient overlay. Secondary: outline + accent border. Both: glow on hover, smooth transitions.
- **Stat Blocks:** Large number, small label, optional icon. Fade-in on scroll, counter animation.
- **Case Study Cards:** Image area (16:9 aspect), industry tag (accent background), hover overlay with project details.
- **Testimonial Cards:** Quote, author name, role, avatar. Subtle shadow, color shift on hover (border accent).

## Motion
- **Page load:** Fade-in 0.4s on body. Stagger cards at 50ms intervals.
- **Scroll triggers:** Slide-up + fade-in on section entry (500ms easing).
- **Hover:** 0.3s smooth transitions. Cards: lift + glow. Buttons: glow + color shift.
- **Micro-interactions:** Link underlines appear on hover. Button focus states use ring-accent.

## Spacing & Rhythm
Desktop: 64px section gaps, 24px card padding. Mobile: 32px section gaps, 16px card padding. 8px baseline grid for consistent rhythm.

## Constraints
- No gradients on text except accent highlights.
- Glow effects only on accent color, max 0.5 opacity.
- Animations must respect `prefers-reduced-motion`.
- Min contrast ratio 4.5:1 for text, 3:1 for graphics.
- Max animation duration 0.5s for smooth feel.

## Signature Detail
Subtle animated gradient accent line beneath key headings — animates on scroll, reinforces brand color palette. Restrained but memorable.
