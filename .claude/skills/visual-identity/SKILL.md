---
name: visual-identity
description: "Build complete visual identity system — color palette, typography, logo direction, imagery style — based on brand strategy"
version: 1.0.0
category: brand
tags: [brand, visual, design, color, typography, logo]
---

# Visual Identity Skill

## When to Use This Skill

Activate when:
- Brand Discovery is complete (have brand essence + archetype)
- Building visual identity from scratch
- Rebranding existing visual system
- Need consistent colors/fonts for landing pages
- Designing logo direction (concept, not final art)

**Prerequisite**: Output from `brand-discovery` skill

## Visual System Components

### 1. Color Palette

**Structure**:
- 3 Primary colors (60% of visual usage)
- 5 Secondary colors (30%, accents)
- 3 Neutrals (10%, backgrounds + text)

**For each color, define**:
- Name (descriptive, e.g., "Sunset Orange" not "Color 1")
- Hex code
- RGB values
- Usage notes (CTAs, body, accents, etc.)

**Color psychology by archetype**:
- Hero/Outlaw: Bold reds, blacks, oranges
- Sage/Innocent: Blues, whites, soft pastels
- Lover/Magician: Purples, pinks, golds
- Caregiver/Everyman: Greens, warm yellows, earth tones
- Ruler/Creator: Deep blues, blacks, metallics

### 2. Typography

**Heading font**:
- Bold, distinctive, ≤ 50% web traffic-tested
- Vietnamese diacritical support REQUIRED
- Recommended: Inter, Manrope, Be Vietnam Pro, Poppins
- Weights: 600, 700 (Bold)

**Body font**:
- Highly readable at 14-16px
- Open Sans, Roboto, Inter (mixed weights)
- Weights: 400, 500

**Pairing rules**:
- Contrast: bold heading + clean body (not 2 bold or 2 clean)
- Same family OK (Inter Bold + Inter Regular)
- Max 2 fonts total (3+ = chaos)

### 3. Logo Direction

This skill provides DIRECTION, not final logo art. Output:
- 3-5 logo concept descriptions
- Mockup in Canva (text-based ok)
- Wordmark vs symbol vs combination
- Color usage in logo
- Min size + clear space rules

For final logo: recommend hiring designer or use Canva/Looka.

### 4. Imagery Style

Define:
- **Photography**: bright/moody, lifestyle/product, real people/abstract
- **Illustration**: flat/3D/hand-drawn (or none)
- **Iconography**: line/filled/duotone, weight, corner radius
- **Mood references**: 3-5 brands or websites that nail the vibe

### 5. Layout Principles

- Spacing system (4px or 8px grid)
- Border radius (sharp/soft)
- Shadow style (subtle/dramatic/none)
- Animation style (snappy/smooth/playful)

## Reference Files

- `references/color-systems-guide.md` — 60-30-10 rule, psychology, accessibility (WCAG AA)
- `references/vietnamese-typography-fonts.md` — Curated Vietnamese-friendly Google Fonts
- `references/logo-design-checklist.md` — Logo principles + brief template

## Best Practices

1. **WCAG AA contrast**: Body text minimum 4.5:1 contrast ratio. Check at https://webaim.org/resources/contrastchecker/

2. **60-30-10 rule**: 60% dominant color, 30% secondary, 10% accent. Prevents visual chaos.

3. **Mobile-first**: Test all colors/fonts at 375px width first.

4. **Vietnamese rendering**: Test fonts with characters: ô, ơ, ư, đ, ẫ, ặ. Some fonts have broken diacritics.

5. **Logo simplicity**: If you can't sketch it in 5 seconds from memory, it's too complex.

6. **Color count**: Total palette ≤ 11 colors (3 primary + 5 secondary + 3 neutral). More = chaos.

## Output Format

```markdown
# Visual Identity: [Brand Name]

## Color Palette

### Primary
1. **[Name]** — #HEXCODE
   - RGB: (r, g, b)
   - Usage: [where to use]
   - Psychology: [why this color]

[3 primary colors total]

### Secondary
[5 colors with same structure]

### Neutrals
- **White**: #FFFFFF
- **Black**: #0A0A0A (not pure black — softer)
- **Gray-100**: #F7F7F7
- **Gray-500**: #6B7280
- **Gray-900**: #1F2937

### Color Usage Matrix
| Element | Color |
|---------|-------|
| Primary CTA button | [name] |
| Secondary button | [name] |
| Hero background | [name] |
| Body text | [name] |
| Headings | [name] |
| Links | [name] |
| Success state | [name] |
| Error state | [name] |

## Typography

### Heading
- **Font**: [Name]
- **Google Fonts**: [URL]
- **Weights**: 600, 700
- **Size scale**: H1 48px, H2 36px, H3 28px, H4 22px

### Body
- **Font**: [Name]
- **Weights**: 400, 500
- **Size**: 16px desktop, 14px mobile
- **Line height**: 1.6

### Pairing rationale
[Why these 2 fonts work together]

## Logo Direction

### Concept 1: [Name]
- Style: [Wordmark / Symbol / Combination]
- Description: [text mockup]
- When to use: [primary header, social profile, etc.]

[3-5 concepts]

### Logo Rules
- Min size: 80px wide
- Clear space: 20px on all sides
- Don't: stretch, recolor outside palette, add effects

## Imagery Style

- **Photography**: [bright/moody, lifestyle/product, real/abstract]
- **Illustration**: [style description]
- **Iconography**: [line/filled, weight, corner radius]

### Mood References (3-5)
1. [Brand/website] — what we like about it
2. [Brand/website] — what we like about it

## Layout System

- **Spacing**: 8px grid (8, 16, 24, 32, 48, 64, 96, 128)
- **Border radius**: 8px default, 4px for inputs, 16px for cards
- **Shadow**: subtle (0 2px 8px rgba(0,0,0,0.08))
- **Max width**: 1200px content, 600px text

## Color Tokens (CSS)

```css
:root {
  --color-primary: #HEXCODE;
  --color-secondary: #HEXCODE;
  --color-accent: #HEXCODE;
  --color-text: #1F2937;
  --color-bg: #FFFFFF;
  --font-heading: 'Inter', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  --spacing-unit: 8px;
  --radius-default: 8px;
}
```
```

## Vietnamese Market Considerations

- **Red + gold**: Associated with luck/prosperity — good for finance, F&B, retail
- **White**: Clean, modern (in VN white is not death like in some cultures)
- **Avoid pure black** for backgrounds — feels harsh; use #0A0A0A or #1F2937
- **Vietnamese font priorities**: Be Vietnam Pro, Manrope, Inter, Roboto — all have proper ô/ơ/ư/đ support

## Integration Notes

Outputs feed into:
- `landing-page-builder` skill (uses CSS tokens)
- `content-creation` skill (color references for graphics)
- `vercel-deployment` skill (theme variables)
- `brand-voice` skill (visual consistency check)
